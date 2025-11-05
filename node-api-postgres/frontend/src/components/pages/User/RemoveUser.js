import React, { useState } from "react";
import axios from "axios";

function RemoveUser({ user }) {
  const [state] = useState(user.id);

  const handleRemove = (evt) => {
    evt.preventDefault();

    axios.delete(`http://localhost:5000/users/${state}`).then((response) => {
      //   console.log(response);
      //   console.log(response.data);
    });
    setTimeout(() => {
      window.location.reload();
    }, 0);
  };

  return (
    <div>
      <div>
        <form onSubmit={handleRemove}>
          <button type="submit">Excluir</button>
        </form>
      </div>
    </div>
  );
}

export default RemoveUser;
