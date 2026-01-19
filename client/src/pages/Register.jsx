import { useRef } from "react";
import axios from "../axiosConfig";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const usernameDom = useRef();
  const firstnameDom = useRef();
  const lastnameDom = useRef();
  const emailDom = useRef();
  const passwordDom = useRef();

  async function handleSubmit(e) {
    e.preventDefault();
    const usernameValue = usernameDom.current.value;
    const firstValue = firstnameDom.current.value;
    const lastValue = lastnameDom.current.value;
    const emailValue = emailDom.current.value;
    const passValue = passwordDom.current.value;
    if (
      !usernameValue ||
      !firstValue ||
      !lastValue ||
      !emailValue ||
      !passValue
    ) {
      alert("please provide all required information");
      return;
    }
    try {
      await axios.post("/user/register", {
        username: usernameValue,
        firstname: firstValue,
        lastname: lastValue,
        email: emailValue,
        password: passValue,
      });
      alert("register successfull. please login");
      navigate("/login");
    } catch (error) {
      alert("something went wrong!");
      console.log(error.response);
    }
  }
  return (
    <section>
      <form onSubmit={handleSubmit}>
        <div>
          <span>username :---</span>
          <input ref={usernameDom} type="text" placeholder="username" />
        </div>
        <br />

        <div>
          <span>First name :---</span>
          <input type="text" placeholder="first name" />
        </div>
        <br />

        <div>
          <span>last name :---</span>
          <input type="last name" placeholder="last name" />
        </div>
        <br />

        <div>
          <span>email :---</span>
          <input type="email" placeholder="email" />
        </div>
        <br />

        <div>
          <span>password :---</span>
          <input type="password" placeholder="password" />
        </div>
        <button type="submit">Register</button>
      </form>
    </section>
  );
}

export default Register;
