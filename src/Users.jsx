const Users = ({ users, vacations, places }) => {
  if (places.length === 0) {
    return null;
  }
  return (
    <div>
      <h1>Users</h1>
      <ul>
        {users.map((user) => {
          const vacationCount = vacations.filter((vacation) => {
            return vacation.user_id === user.id;
          });

          return (
            <li>
              <div>{user.name}</div>
              <div>Vacations Count: {vacationCount.length}</div>
              {vacationCount.length > 0
                ? vacationCount.map((vacation) => {
                    return (
                      <div>
                        {
                          places.find((place) => {
                            return vacation.place_id === place.id;
                          }).name
                        }
                      </div>
                    );
                  })
                : ""}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Users;
