import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { ItemCard } from "./components/ItemCard";
import { NewItemForm } from "./components/NewItemForm";
import { ClaimList } from "./components/ClaimList";
import { usePrevious } from "./hooks/usePrevious";
import { useToggle } from "./hooks/useToggle";
import type { Item, Claim } from "./types/index";
import "./App.css";

const mockItems: Item[] = [
  {
    id: 1,
    title: "Blue backpack",
    description: "Lost near the library stairs",
    location: "Library entrance",
    type: "lost",
    reportedBy: "Jane Dela Cruz",
    reportedAt: "2026-07-24",
    isClaimed: false,
  },
  {
    id: 2,
    title: "Silver MacBook",
    description: "Found in the engineering building",
    location: "Engineering Building",
    type: "found",
    reportedBy: "Campus Security",
    reportedAt: "2026-07-23",
    isClaimed: false,
  },
  {
    id: 3,
    title: "Gray hoodie",
    description: "Lost inside the cafeteria",
    location: "Main cafeteria",
    type: "lost",
    reportedBy: "Samuel Reyes",
    reportedAt: "2026-07-22",
    isClaimed: false,
  },
];

const mockClaims: Claim[] = [];

function App() {
  const [items, setItems] = useState<Item[]>([]);
  const [claims, setClaims] = useState<Claim[]>([]);
  const [message, setMessage] = useState("Loading campus lost & found data...");
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [showFound, toggleShowFound] = useToggle(true);
  const searchRef = useRef<HTMLInputElement | null>(null);
  const previousMessage = usePrevious(message);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setItems(mockItems);
      setClaims(mockClaims);
      setMessage("Campus lost & found data loaded.");
      setIsLoading(false);
    }, 150);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    searchRef.current?.focus();
  }, []);

  const filteredItems = items.filter((item) => {
    const query = search.trim().toLowerCase();
    return (
      query === "" ||
      item.title.toLowerCase().includes(query) ||
      item.description?.toLowerCase().includes(query) ||
      item.location.toLowerCase().includes(query) ||
      item.reportedBy.toLowerCase().includes(query)
    );
  });

  const lostItems = filteredItems.filter((item) => item.type === "lost");
  const foundItems = filteredItems.filter((item) => item.type === "found");

  const addItem = (itemData: Omit<Item, "id" | "reportedAt" | "isClaimed">) => {
    const nextId = items.length > 0 ? Math.max(...items.map((item) => item.id)) + 1 : 1;
    const newItem: Item = {
      id: nextId,
      reportedAt: new Date().toLocaleDateString("en-US"),
      isClaimed: false,
      ...itemData,
    };
    setItems((currentItems) => [...currentItems, newItem]);
    setMessage(`Added ${itemData.type} item: ${itemData.title}`);
  };

  const claimItem = (itemId: number) => {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === itemId ? { ...item, isClaimed: true } : item,
      ),
    );

    const claimedItem = items.find((item) => item.id === itemId);
    if (!claimedItem) {
      return;
    }

    const nextClaimId = claims.length > 0 ? Math.max(...claims.map((claim) => claim.id)) + 1 : 1;
    const claim: Claim = {
      id: nextClaimId,
      itemId,
      claimerName: "Campus Security",
      status: "verified",
      requestedAt: new Date().toLocaleDateString("en-US"),
    };
    setClaims((currentClaims) => [claim, ...currentClaims]);
    setMessage(`Marked ${claimedItem.title} as claimed.`);
  };

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
  };

  return (
    <main className="tracker-shell">
      <header className="tracker-header">
        <div>
          <p className="eyebrow">Campus Lost & Found</p>
          <h1>Track lost and found items on campus</h1>
          <p className="intro">
            Report items, search items, and mark them claimed when they are returned.
          </p>
        </div>
        <div className="status-banner">
          <p>{message}</p>
          {previousMessage && <p className="previous-status">Previously: {previousMessage}</p>}
        </div>
      </header>

      <section className="grid-layout">
        <div className="panel panel-primary">
          <NewItemForm onAddItem={addItem} />
        </div>

        <div className="panel">
          <div className="section-header">
            <div className="filter-row">
              <div>
                <h2>Lost items</h2>
                <p>Items reported as missing by campus users.</p>
              </div>
              <div className="search-group">
                <label>
                  Search items
                  <input
                    ref={searchRef}
                    type="search"
                    value={search}
                    onChange={handleSearchChange}
                    placeholder="Search title, location, reporter"
                  />
                </label>
              </div>
            </div>
          </div>
          {isLoading ? (
            <p>Loading lost items...</p>
          ) : lostItems.length === 0 ? (
            <p>No lost items match your search.</p>
          ) : (
            <div className="card-list">
              {lostItems.map((item) => (
                <ItemCard key={item.id} item={item} onClaim={claimItem} />
              ))}
            </div>
          )}
        </div>

        <div className="panel">
          <div className="section-header">
            <div className="header-with-toggle">
              <div>
                <h2>Found items</h2>
                <p>Items recovered by staff or students.</p>
              </div>
              <button type="button" className="toggle-button" onClick={toggleShowFound}>
                {showFound ? "Hide" : "Show"} found items
              </button>
            </div>
          </div>
          {showFound && (
            <>
              {isLoading ? (
                <p>Loading found items...</p>
              ) : foundItems.length === 0 ? (
                <p>No found items match your search.</p>
              ) : (
                <div className="card-list">
                  {foundItems.map((item) => (
                    <ItemCard key={item.id} item={item} onClaim={claimItem} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <section className="panel bottom-panel">
        <ClaimList claims={claims} items={items} />
      </section>
    </main>
  );
}

export default App;
