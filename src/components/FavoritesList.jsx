function FavoritesList({ favorites, onBack }) {
  if (favorites.length === 0) {
    return (
      <div className="card">
        <button className="button mb-4" onClick={onBack}>Back</button>
        <p>No favorites added yet.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <button className="button mb-4" onClick={onBack}>Back</button>
      <h2 className="text-2xl font-bold mb-4">Favorites</h2>
      <ul>
        {favorites.map((item) => (
          <li key={item.id} className="mb-4">
            <h3 className="text-xl font-semibold">{item.name}</h3>
            <div className="flex">
              {item.colors.map(color => (
                <div key={color} className="w-16 h-16" style={{ backgroundColor: color }}></div>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FavoritesList;
