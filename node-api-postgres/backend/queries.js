const Pool = require("pg").Pool;
const pool = new Pool({
  user: "me",
  host: "localhost",
  database: "api",
  password: "password",
  port: 5432,
});
const getUsers = (request, response) => {
  pool.query("SELECT * FROM users ORDER BY id ASC", (error, results) => {
    if (error) {
      throw error;
    }
    response.status(200).json(results.rows);
  });
};

const getUserById = (request, response) => {
  const id = parseInt(request.params.id);

  pool.query("SELECT * FROM users WHERE id = $1", [id], (error, results) => {
    if (error) {
      throw error;
    }
    response.status(200).json(results.rows);
  });
};

const createUser = (request, response) => {
  const { nm_users, email, dt_b_day, gender, ative, city, state } =
    request.body;

  if (!nm_users) {
    response.status(422).json({ message: `O nome é obrigatório` });
    return;
  }
  if (!email) {
    response.status(422).json({ message: `O e-mail é obrigatório` });
    return;
  }
  if (!dt_b_day) {
    response
      .status(422)
      .json({ message: `A data de nascimento é obrigatória` });
    return;
  }

  pool.query(
    "INSERT INTO users (nm_users, email, dt_b_day, gender, ative, city, state) VALUES ($1, $2, $3, $4, $5, $6, $7)",
    [nm_users, email, dt_b_day, gender, ative, city, state],
    (error, results) => {
      if (error) {
        throw error;
      }
      response.status(201).send(`User added with ID: ${results.insertId}`);
    }
  );
};

const updateUser = (request, response) => {
  const id = parseInt(request.params.id);
  const { nm_users, email, dt_b_day, gender, ative, city, state } =
    request.body;

  pool.query(
    "UPDATE users SET nm_users = $2, email = $3, dt_b_day = $4, gender = $5, ative = $6, city = $7, state = $8 WHERE id = $1",
    [id, nm_users, email, dt_b_day, gender, ative, city, state],
    (error, results) => {
      if (error) {
        throw error;
      }
      response.status(200).send(`User modified with ID: ${id}`);
    }
  );
};

const deleteUser = (request, response) => {
  const id = parseInt(request.params.id);

  pool.query("DELETE FROM users WHERE id = $1", [id], (error, results) => {
    if (error) {
      throw error;
    }
    response.status(200).json({ message: "Usuário removido com sucesso!" });
    return;
  });
};

module.exports = {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
