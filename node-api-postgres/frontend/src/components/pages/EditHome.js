import { useContext, useState } from "react";

import Input from "../form/input";
import "./Home.module.css";

// context
import { Context } from "../../context/UserContext";

//layout
import Message from "../layout/Message";
import TableUsers from "./TableUsers";
import StatesAndCities from "../form/StatesAndCities";

// validation

function Home() {
  const [user, setUser] = useState();

  const { home } = useContext(Context);

  function handleOnChange(e) {
    setUser({ ...user, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.target.reset();
    e.preventDefault();
    home(user);
    setTimeout(() => {
      window.location.reload();
    }, 3000);
  }
  // console.log(formValues);

  return (
    <section>
      <form className="col-sm-8" onSubmit={handleSubmit}>
        <h2 className="col-sm-8">Cadastro de Usuário</h2>
        <Message />
        <Input
          text="Nome"
          type="text"
          name="nm_users"
          placeholder="Digite o seu nome"
          handleOnChange={handleOnChange}
        />
        <Input
          text="E-mail"
          type="email"
          name="email"
          placeholder="Digite o seu e-mail"
          handleOnChange={handleOnChange}
        />
        <Input
          text="Data de Nascimento"
          type="date"
          name="dt_b_day"
          handleOnChange={handleOnChange}
        />
        <div>
          <StatesAndCities handleOnChange={handleOnChange} />

          <Input
            text="Masculino"
            type="radio"
            name="gender"
            value="Masculino"
            handleOnChange={handleOnChange}
          />
          <Input
            text="Feminino"
            type="radio"
            name="gender"
            value="Feminino"
            handleOnChange={handleOnChange}
          />
        </div>

        <Input
          text="Ativo"
          type="checkbox"
          name="ative"
          value="Ativo"
          handleOnChange={handleOnChange}
        />

        <button id="submit" className="submit">
          Enviar
        </button>
      </form>
      <TableUsers item={user} />
    </section>
  );
}

export default Home;
