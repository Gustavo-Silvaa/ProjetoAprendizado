import './style.css'
import { useState } from 'react'
import { Link } from "react-router-dom";

function Home() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);

  const togglePassword = () => {
    setShowPass(!showPass);
  };

  const handleLogin = async (e) => {
    e.preventDefault(); // impede a atualização da página

    try {
      const response = await fetch("http://localhost:3001/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Erro no login");
        return;
      }

      alert("Login realizado com sucesso!");
      console.log("Usuário logado:", data);

    } catch (error) {
      console.error("Erro ao logar:", error);
      alert("Erro ao conectar ao servidor");
    }
  };

  return (
    <div className='container'>
      <form onSubmit={handleLogin}>
        <h1>Faça seu Login!</h1>

        <input
          type="text"
          name='email'
          placeholder='Digite seu E-mail'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <div className="password-area">
          <input
            type={showPass ? "text" : "password"}
            name="password"
            placeholder="Digite sua senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <i
            className={`bi ${showPass ? "bi-emoji-sunglasses-fill" : "bi-emoji-sunglasses"}`}
            onClick={togglePassword}
          ></i>
        </div>

        <button className='buttonlogin' type='submit'>
          Logar
        </button>
      </form>

      <div className='registration'>
        <div className='pass' type='button'>Esqueci minha senha</div>
        <div className='register' type='button'>
          <Link className='linkregister' to="/Register">Cadastre-se aqui</Link>
        </div>
      </div>

    </div>
  );
}

export default Home;
