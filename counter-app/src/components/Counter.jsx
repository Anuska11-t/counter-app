import { use } from "react";
import { useState } from "react";

import classes from "./Counter.module.css";

export default function Counter() {
  const [count, setCount] = useState(0);

  function incrementCount() {
    setCount(count + 1);
  }
  function decrementCount() {
    if (count > 0) setCount(count - 1);
  }

  return (
    <div>
      <h1 className={classes.h1}>Counter:{count}</h1>
      <button onClick={incrementCount} className={classes.button}>Increment </button>
      {/* /{count > 0 ? <button onClick={decrementCount} className={classes.button}>Decrement </button> : <></>} */}
       {count > 0 && <button onClick={decrementCount} className={classes.button}>Decrement</button>}
    </div>
  );
}
