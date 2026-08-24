function RoomSelection({ onSelect, onContinue }) {
  const rooms = ['Living Room', 'Bedroom', 'Kitchen', 'Bathroom'];

  return (
    <div className="card">
      <h1 className="text-2xl font-bold mb-4">Select a Room Type</h1>
      <ul>
        {rooms.map((room) => (
          <li key={room} className="mb-3">
            <button className="button" onClick={() => { onSelect(room); onContinue(); }}>{room}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RoomSelection;
