import { createContext } from "react";

import useAuth from "../hooks/useAuth";

const Context = createContext();

function UserProvider({ children }) {
  const { home } = useAuth();
  const { Message } = useAuth();

  return (
    <Context.Provider value={{ home, Message }}>{children}</Context.Provider>
  );
}

export { Context, UserProvider };
