import { useState } from 'react';
import RoomSelection from './components/RoomSelection';
import ColorCombinations from './components/ColorCombinations';
import FavoritesList from './components/FavoritesList';

function App() {
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [view, setView] = useState('room-selection');

  const saveToFavorites = (combination) => {
    setFavorites([...favorites, combination]);
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      {view === 'room-selection' && <RoomSelection onSelect={setSelectedRoom} onContinue={() => setView('color-combinations')} />}
      {view === 'color-combinations' && selectedRoom && (
        <ColorCombinations room={selectedRoom} onSave={saveToFavorites} onBack={() => setView('room-selection')} onViewFavorites={() => setView('favorites-list')} />
      )}
      {view === 'favorites-list' && (
        <FavoritesList favorites={favorites} onBack={() => setView(selectedRoom ? 'color-combinations' : 'room-selection')} />
      )}
    </div>
  );
}

export default App;
