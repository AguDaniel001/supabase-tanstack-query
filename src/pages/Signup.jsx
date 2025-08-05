import { Link } from 'react-router-dom'
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { signUp } from "../components/AuthService";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Signup = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    domainName: "",
    email: "",
    password: ""
  });

  const mutation = useMutation({
    mutationFn: signUp,
    onSuccess: () => {
      toast.success("Signup successful! Check your email.");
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
      <h2>Signup</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={formData.firstName}
          onChange={handleChange}
          required
        /> <br />
        <input
          type="text"
          name="domainName"
          placeholder="www.yourwebsite.com"
          value={formData.domainName}
          onChange={handleChange}
          // required
        /> <br />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        /> <br />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        /> <br />
        <button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? "Signing up..." : "Signup"}
        </button>
        <p>Already have an account?
          <Link to='/'> Login</Link>
        </p>
      </form>
    </div>
  );
};

export default Signup;
