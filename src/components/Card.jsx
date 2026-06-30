import { Bookmark } from "lucide-react";
import React from "react";

const Card = (props) => {
  return (
    <div className="card">
      <div>
        <div className="top">
          <img src={props.img} alt="logo" />
          <button>
            <span>Save</span>
            <Bookmark />
          </button>
        </div>
        <div className="center">
          <h3>
            {props.company} <span>{props.time}</span>
          </h3>
          <h2>{props.role}</h2>
          <div className="label">
            <h4>{props.label1}</h4>
            <h4>{props.label2}</h4>
          </div>
        </div>
      </div>

      <div className="bottom">
        <div className="left">
          <h3>{props.rate}</h3>
          <p>{props.location}</p>
        </div>
        <button>Apply now</button>
      </div>
    </div>
  );
};

export default Card;
