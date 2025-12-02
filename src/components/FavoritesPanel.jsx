import React from "react";

export default function FavoritesPanel({ favorites }) {
  if (!favorites.length) return null;
  return (
    <div className="my-4 p-2 border rounded bg-gray-100">
      <h2 className="font-bold mb-2">Favorites</h2>
      <ul className="flex gap-2">
        {favorites.map(f => (
          <li key={f.id} className="bg-yellow-300 px-2 py-1 rounded">{f.name}</li>
        ))}
      </ul>
    </div>
  );
}
