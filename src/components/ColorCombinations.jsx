import { useState, useEffect } from 'react';

function ColorCombinations({ room, onSave, onBack, onViewFavorites }) {
  const [combinations, setCombinations] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // Simulate fetching data
    setCombinations([
      { id: 1, name: 'Ocean Breeze', colors: ['#B3E5FC', '#0277BD'] },
      { id: 2, name: 'Sunny Delight', colors: ['#FFF59D', '#FF6F00'] },
    ]);
  }, [room]);

  if (!combinations.length) return <div>Loading...</div>;

  const currentCombination = combinations[currentIndex];

  return (
    <div className="card">
      <button className="button mb-4" onClick={onBack}>Back</button>
      <div className="mb-4">
        <h2 className="text-xl font-bold">{currentCombination.name}</h2>
        <div className="flex">
          {currentCombination.colors.map(color => (
            <div key={color} className="w-16 h-16" style={{ backgroundColor: color }}></div>
          ))}
        </div>
      </div>
      <button className="button" onClick={() => onSave(currentCombination)}>Save</button>
      <button className="button ml-4" onClick={() => setCurrentIndex((currentIndex + 1) % combinations.length)}>Next</button>
      <button className="button ml-4" onClick={onViewFavorites}>View Favorites</button>
    </div>
  );
}

export default ColorCombinations;
