const Places = ({ places, vacations }) => {
  return (
    <div>
      <h1>Places</h1>
      <ul>
        {places.map((place) => {
          const visitedCount = vacations.filter((vacation) => {
            return vacation.place_id === place.id;
          });
          return (
            <li>
              <div>{place.name}</div>
              <div>Times people visited: {visitedCount.length}</div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Places;
