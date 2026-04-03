import { useState } from "react";
import classes from "./Form.module.css";

import SucessMessage from "./SucessMessage";

export default function Form() {
  const [fullname, setFullname] = useState("");

  const [email, setEmail] = useState("");

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  function handleFormSubmit(event) {
    event.preventDefault();

    setIsLoggedIn(true);
    setTimeout(() => {
      setFullname("");
      setEmail("");
    }, 2000);
  }

  function handleFullnameChange(event) {
    setFullname(event.target.value);

    console.log(event.target.value);
  }

  function handleEmailChange(event) {
    setEmail(event.target.value);

    console.log(event.target.value);
  }

  //   function handleFormSubmit(event) {
  //     event.preventDefault();

  //     const formData = new FormData(event.target);

  //     const data = Object.fromEntries(formData.entries());

  //     console.log(data);
  //   }
  return isLoggedIn ? (
    <SucessMessage fullname={fullname} email={email} onLogout />
  ) : (
    <form className={classes.form} onSubmit={handleFormSubmit}>
      <div className={classes.formControl}>
        <label htmlFor="fullname">Full Name</label>
        <input
          type="text"
          id="fullname"
          name="fullname"
          required
          value={fullname}
          onChange={handleFullnameChange}
        />
      </div>
      <div className={classes.formControl}>
        <label htmlFor="email">Email</label>
        <input
          type="text"
          id="email"
          name="email"
          required
          value={email}
          onChange={handleEmailChange}
        />
      </div>
      <button type="submit">Login</button>
    </form>
  );
}
