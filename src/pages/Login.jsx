import { Link, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { login } from "../components/AuthService";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Login = ({setToken}) => {
  let navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const mutation = useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      toast.success("Login successful!");
      setToken(data);
      navigate("/homepage");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleChange = (e) => {
    setFormData((prev) => {
      const updatedForm = { ...prev, [e.target.name]: e.target.value };
      console.log("Form State:", updatedForm);
      return updatedForm;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <button type="submit" disabled={mutation.isLoading}>
          {mutation.isLoading ? "Logging in..." : "Login"}
        </button>
      </form>
      <p>
        Don't have an account?  
        <Link to="/signup"> Sign Up</Link>
      </p>
    </div>
  );
};

export default Login;
