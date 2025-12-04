import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";
import Users from "./Users";
import Places from "./Places";
import BookVacation from "./BookVacation";

function App() {
  const [vacations, setVacations] = useState([]);
  const [users, setUsers] = useState([]);
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const { data } = await axios.get("/api/users");
      setUsers(data);
    };
    fetchUsers();
  }, []);
  useEffect(() => {
    const fetchVacations = async () => {
      const { data } = await axios.get("/api/vacations");
      setVacations(data);
    };
    fetchVacations();
  }, []);
  useEffect(() => {
    const fetchPlaces = async () => {
      const { data } = await axios.get("/api/places");
      setPlaces(data);
    };
    fetchPlaces();
  }, []);
  return (
    <div>
      <h1>Vacation Planner</h1>
      <BookVacation
        users={users}
        places={places}
        vacations={vacations}
        setVacations={setVacations}
      />
      <main>
        <Users users={users} vacations={vacations} places={places} />
        <Places places={places} vacations={vacations} />
      </main>
    </div>
  );
}

export default App;
