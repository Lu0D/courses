import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function EditUser({ user }) {
  const [state] = useState(user.id);

  const handleEdit = (evt) => {
    evt.preventDefault();
    // console.log(state);

    axios.get(`http://localhost:5000/users/${state}`).then((response) => {
      // console.log(response);
      console.log(response.data);
    });
  };

  return (
    <div>
      <div>
        <Link to="/users/edit">
          <form onSubmit={handleEdit}>
            <button type="submit">Editar</button>
          </form>
        </Link>
      </div>
    </div>
  );
}

// axios.put(`http://localhost:5000/users/${state}`).then((response) => {
//   //   console.log(response);
//   //   console.log(response.data);
// });
// setTimeout(() => {
//   window.location.reload();
// }, 3000);

// {
//     nm_users: this.state.nm_users,
//     email: this.state.email,
//     dt_b_day: this.state.dt_b_day,
//     gender: this.state.gender,
//     ative: this.state.ative,
//     city: this.state.city,
//     state: this.state.state,
// };
