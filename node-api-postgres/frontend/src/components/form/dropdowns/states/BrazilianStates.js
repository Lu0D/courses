import { useEffect, useState } from "react";
import { fetchState } from "../../../../helpers/ibge";

const BrazilianStates = ({ onChange = () => {} }) => {
  const [states, setStates] = useState([]);
  useEffect(() => {
    fetchState().then((states) => {
      setStates(states);
    });
  }, []);

  return (
    <select id="state" name="state" onChange={onChange}>
      <option value="">Selecione um estado...</option>
      {states &&
        states.map((state) => {
          const { sigla, nome } = state;
          return (
            <option key={sigla} value={sigla}>
              {nome}
            </option>
          );
        })}
    </select>
  );
};

export default BrazilianStates;
