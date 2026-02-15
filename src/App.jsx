import { useState } from "react";
import "./App.css";

function App() {
  // Etat unique pour toutes les données
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  // Etat pour savoir quelle page afficher
  const [currentPage, setCurrentPage] = useState("login"); // login / register / profile

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setCurrentPage("profile"); // Affiche la page Profil
  };

  const hiddenPassword = "*".repeat(formData.password.length);

  return (
    <div className="container">
      {currentPage === "login" && (
        <form onSubmit={handleSubmit} className="form">
          <h2>Login</h2>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />
          <button type="submit">Login</button>
          <p className="link" onClick={() => setCurrentPage("register")}>
            Don't have an account? Register
          </p>
        </form>
      )}

      {currentPage === "register" && (
        <form onSubmit={handleSubmit} className="form">
          <h2>Register</h2>
          <input
            type="text"
            name="name"
            placeholder="Nom"
            value={formData.name}
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />
          <button type="submit">Register</button>
          <p className="link" onClick={() => setCurrentPage("login")}>
            Already have an account? Login
          </p>
        </form>
      )}

      {currentPage === "profile" && (
        <div className="profile">
          <h2>Profil</h2>
          <p><strong>Nom :</strong> {formData.name}</p>
          <p><strong>Email :</strong> {formData.email}</p>
          <p><strong>Password :</strong> {hiddenPassword}</p>
          <button onClick={() => setCurrentPage(formData.name ? "register" : "login")}>
            Modifier
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
