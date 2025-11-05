import React from "react";

export default function Card(props) {
  return (
    <div className="card">
      <img src={`../images/${props.coverImg}`} className="card--image" />
      <div className="card--stats">
        <div className="card--IMM">
          <img src="../images/star.png" className="card--star" />
          <span className="card--location">{props.location}</span>
          <span className="card--maps">{props.maps}</span>
        </div>
        <p>{props.title}</p>
        <span className="card--date">
          {props.date}
          <br></br> <br></br>
        </span>
        <span className="card--description">{props.description}</span>
      </div>
    </div>
  );
}
