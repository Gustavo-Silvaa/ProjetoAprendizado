import './styleregister.css'
import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Register() {

  const navigate = useNavigate();

  const [showPass, setShowPass] = useState(false)
  const [errors, setErrors] = useState({})

  const togglePassword = () => {
    setShowPass(!showPass)
  }

  const [form, setForm] = useState({
    nome: "",
    idade: "",
    sexo: "",
    email: "",
    password: "",
    cep: "",
    logradouro: "",
    numero: "",
    bairro: ""
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: "" }) // limpa erro
  }

  const validarForm = () => {
    const newErrors = {}

    Object.keys(form).forEach(campo => {
      if (!form[campo]) {
        newErrors[campo] = true
      }
    })

    return newErrors
  }

  const buscarCEP = async () => {
    if (form.cep.length < 8) return

    const res = await fetch(`https://viacep.com.br/ws/${form.cep}/json/`)
    const data = await res.json()

    if (!data.erro) {
      setForm(prev => ({
        ...prev,
        logradouro: data.logradouro,
        bairro: data.bairro
      }))
    }
  }

 const enviarForm = async (e) => {
  e.preventDefault();

  const errosEncontrados = validarForm();

  if (Object.keys(errosEncontrados).length > 0) {
    setErrors(errosEncontrados);
    return;
  }

  try {
    const res = await fetch("http://localhost:3001/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    const data = await res.json();

    if (res.ok) {
      alert(data.message);
      navigate("/");
    } else {
      alert("Erro: " + data.message);
    }

  } catch (error) {
    alert("Erro ao conectar com o servidor.");
  }
};

  return (
    <div className="container">
      <form onSubmit={enviarForm}>
        <h1>Cadastro de Usuário</h1>

        <input 
          name="nome" 
          placeholder="Nome Completo" 
          onChange={handleChange}
          className={errors.nome ? "erro-input" : ""}
        />

        <input 
          name="idade" 
          type="number" 
          placeholder="Idade" 
          onChange={handleChange}
          className={errors.idade ? "erro-input" : ""}
        />

        <select 
          className={`sexo ${errors.sexo ? "erro-input" : ""}`} 
          name="sexo" 
          onChange={handleChange}
        >
          <option value="">Sexo</option>
          <option value="Masculino">Masculino</option>
          <option value="Feminino">Feminino</option>
          <option value="Outro">Outro</option>
        </select>

        <input 
          name="email" 
          placeholder="E-mail" 
          onChange={handleChange}
          className={errors.email ? "erro-input" : ""}
        />

        <div className="password-area">
          <input
            type={showPass ? "text" : "password"}
            name="password"
            placeholder="Senha"
            onChange={handleChange}
            className={errors.password ? "erro-input" : ""}
          />

          <i
            className={`bi ${showPass ? "bi-emoji-sunglasses-fill" : "bi-emoji-sunglasses"}`}
            onClick={togglePassword}
          ></i>
        </div>

        <input
          name="cep"
          placeholder="CEP"
          onChange={handleChange}
          onBlur={buscarCEP}
          className={errors.cep ? "erro-input" : ""}
        />

        <input 
          name="logradouro" 
          placeholder="Logradouro" 
          value={form.logradouro} 
          onChange={handleChange}
          className={errors.logradouro ? "erro-input" : ""}
        />

        <input 
          name="numero" 
          placeholder="Número" 
          onChange={handleChange}
          className={errors.numero ? "erro-input" : ""}
        />

        <input 
          name="bairro" 
          placeholder="Bairro" 
          value={form.bairro} 
          onChange={handleChange}
          className={errors.bairro ? "erro-input" : ""}
        />

        <button type="submit" className="buttonlogin">Cadastrar</button>
      </form>

           <button 
          type="button" 
          className="btn-voltar" 
          onClick={() => navigate(-1)}
        >
          Voltar
        </button>
      
    </div>
  )
}

export default Register
