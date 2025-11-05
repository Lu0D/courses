import { useState } from "react";

import BrazilianCities from "./dropdowns/cities/BrazilianCities";
import BrazilianStates from "./dropdowns/states/BrazilianStates";

function StatesAndCities(props) {
  const [formValues, setformValues] = useState({});

  const handleInputChange = (e) => {
    e.preventDefault();
    const { value, name } = e.target;
    setformValues({ ...formValues, [name]: value });
  };

  // console.log(formValues, "fomrformValues");

  return (
    <div>
      <label htmlFor="state">Estado:</label>
      <BrazilianStates
        id="state"
        name="state"
        onChange={(e) => {
          handleInputChange(e);
          props.handleOnChange(e);
        }}
      />
      <label htmlFor="city">Cidade:</label>
      <BrazilianCities
        id="city"
        name="city"
        state={formValues.state}
        onChange={props.handleOnChange}
      />
    </div>
  );
}

export default StatesAndCities;
