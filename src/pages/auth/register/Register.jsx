import { useFormik } from "formik";
import "./Register.css";
import axios from "axios";
import { registerSchema } from "../../../schemas/register/RegisterSchema";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const Register = () => {
  const baseUrl = "http://localhost:3000/users";
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);

  const getUsers = async () => {
    try {
      const { data } = await axios(baseUrl);
      setUsers(data);
    } catch (error) {
      console.error("error:", error);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  const { values, handleChange, handleSubmit, resetForm, errors } = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
      isLogined: false,
    },
    validationSchema: registerSchema,

    onSubmit: async (values) => {
      try {
        console.log("information:", values);

        const { username, email } = values;

        const existUser = users.find(
          (u) => u.username === username || u.email === email
        );

        if (existUser) {
          toast.error("!");
          return;
        }

        
        await axios.post(baseUrl, values);

        toast.success("Succesfull!");
        resetForm();

        setTimeout(() => {
          navigate("/login");
        }, 1500);
      } catch (error) {
        console.error("error:", error);
        toast.error("no connection!");
      }
    },
  });

  const { firstName, lastName, username, email, password, confirmPassword } =
    values;

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleSubmit}>
        <h2>Register</h2>

        
        <div>
          <div className="label-container">
            <label htmlFor="firstName">Name</label>
            {errors.firstName && (
              <span className="error">{errors.firstName}</span>
            )}
          </div>
          <input
            type="text"
            id="firstName"
            onChange={handleChange}
            value={firstName}
            style={errors.firstName ? { borderColor: "red" } : null}
          />
        </div>

        
        <div>
          <div className="label-container">
            <label htmlFor="lastName">Surname</label>
            {errors.lastName && (
              <span className="error">{errors.lastName}</span>
            )}
          </div>
          <input
            type="text"
            id="lastName"
            onChange={handleChange}
            value={lastName}
            style={errors.lastName ? { borderColor: "red" } : null}
          />
        </div>

        
        <div>
          <div className="label-container">
            <label htmlFor="username">Username</label>
            {errors.username && (
              <span className="error">{errors.username}</span>
            )}
          </div>
          <input
            type="text"
            id="username"
            onChange={handleChange}
            value={username}
            style={errors.username ? { borderColor: "red" } : null}
          />
        </div>

        
        <div>
          <div className="label-container">
            <label htmlFor="email">Email</label>
            {errors.email && <span className="error">{errors.email}</span>}
          </div>
          <input
            type="email"
            id="email"
            onChange={handleChange}
            value={email}
            style={errors.email ? { borderColor: "red" } : null}
          />
        </div>

       
        <div>
          <div className="label-container">
            <label htmlFor="password">Password</label>
            {errors.password && (
              <span className="error">{errors.password}</span>
            )}
          </div>
          <input
            type="password"
            id="password"
            onChange={handleChange}
            value={password}
            style={errors.password ? { borderColor: "red" } : null}
          />
        </div>

        
        <div>
          <div className="label-container">
            <label htmlFor="confirmPassword">Confirm Password</label>
            {errors.confirmPassword && (
              <span className="error">{errors.confirmPassword}</span>
            )}
          </div>
          <input
            type="password"
            id="confirmPassword"
            onChange={handleChange}
            value={confirmPassword}
            style={errors.confirmPassword ? { borderColor: "red" } : null}
          />
        </div>

        <p style={{ paddingTop: "5px" }}>
          Already have an account?{" "}
          <Link style={{ color: "aqua" }} to="/login">
            Sign In
          </Link>
        </p>

        <button className="register-btn" type="submit">
          Sign Up
        </button>
      </form>
    </div>
  );
};

export default Register;
