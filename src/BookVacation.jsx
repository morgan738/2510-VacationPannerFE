import axios from "axios";

const BookVacation = ({ users, places, vacations, setVacations }) => {
  const bookVacation = async (formData) => {
    const user_id = formData.get("user");
    const place_id = formData.get("place");
    const start_date_data = formData.get("start_date");
    console.log(start_date_data);
    const start_date = new Date(start_date_data);
    const newVacation = {
      user_id,
      place_id,
      start_date,
    };
    const { data } = await axios.post("/api/vacations", newVacation);
    console.log(data);
    setVacations([...vacations, data]);
  };
  return (
    <form action={bookVacation}>
      <label>
        Choose a user
        <select name="user">
          {users.map((user) => {
            return <option value={user.id}>{user.name}</option>;
          })}
        </select>
      </label>

      <label>
        Choose a place
        <select name="place">
          {places.map((place) => {
            return <option value={place.id}>{place.name}</option>;
          })}
        </select>
      </label>
      <label>
        Start Date:
        <input type="date" name="start_date" />
      </label>
      <button>Book the vacation!</button>
    </form>
  );
};

export default BookVacation;
