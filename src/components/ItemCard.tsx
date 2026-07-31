import type { MouseEvent } from "react";
import type { Item } from "../types/index";

export interface ItemCardProps {
  item: Item;
  onClaim: (itemId: number) => void;
}

export function ItemCard({ item, onClaim }: ItemCardProps) {
  const handleClaim = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    onClaim(item.id);
  };

  return (
    <article className={`card ${item.type}`}>
      <div className="card-title">
        <h3>{item.title}</h3>
        <span>{item.type === "lost" ? "Lost" : "Found"}</span>
      </div>
      <p>{item.description}</p>
      <p>
        <strong>Location:</strong> {item.location}
      </p>
      <p>
        <strong>Reported by:</strong> {item.reportedBy}
      </p>
      <p>
        <strong>Date:</strong> {item.reportedAt}
      </p>
      <p className="status">
        Status: {item.isClaimed ? "Claimed" : "Available"}
      </p>
      {!item.isClaimed && (
        <button type="button" onClick={handleClaim}>
          Mark as Claimed
        </button>
      )}
    </article>
  );
}
