import type { Claim, Item } from "../types/index";

export interface ClaimListProps {
  claims: Claim[];
  items: Item[];
}

export function ClaimList({ claims, items }: ClaimListProps) {
  if (claims.length === 0) {
    return (
      <section className="card status-card">
        <h2>Claim history</h2>
        <p>No claims yet. Once an item is marked claimed, it appears here.</p>
      </section>
    );
  }

  return (
    <section className="card status-card">
      <h2>Claim history</h2>
      <ul>
        {claims.map((claim) => {
          const item = items.find((itemData) => itemData.id === claim.itemId);
          return (
            <li key={claim.id}>
              <strong>{claim.claimerName}</strong> claimed{' '}
              <em>{item ? item.title : "item"}</em> on {claim.requestedAt}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
