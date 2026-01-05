import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Container from "../components/Container";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const data = await login(email, password);
      console.log("LOGIN RESPONSE:", data);

      if (data.mustSetPassword) {
        navigate(`/set-password?userId=${data.userId}`);
        return;
      }

      // Only check role if mustSetPassword is false
      if (data.user?.role === "ADMIN") {
        navigate("/admin");
      } else {
        navigate("/myposts");
      }
    } catch {
      setError("Invalid credentials");
    }
  };

  return (
    <Container>
      <h2>Login</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={submit}>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          required
        />

        <input
          id="password"
          name="password"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          required
        />

        <button type="submit">Login</button>
      </form>
    </Container>
  );
}
