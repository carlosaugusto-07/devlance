import { useState } from "react";
import api from "../api/client";

export default function Login() {
  const [nome, setNome] = useState("");
  const [senha, setSenha] = useState("");
  const [err, setErr] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const { data } = await api.post("/login", { nome, senha });
      localStorage.setItem("token", data.jwtValue);
      window.location.href = "/"; // or /principal
    } catch (e) {
      setErr("Credenciais inválidas");
    }
  }

  return (
    <div className="login-container">
      <h2>Entrar</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Usuário" value={nome} onChange={e=>setNome(e.target.value)} />
        <input type="password" placeholder="Senha" value={senha} onChange={e=>setSenha(e.target.value)} />
        <button type="submit">Entrar</button>
      </form>
      {err && <p style={{color:'red'}}>{err}</p>}
    </div>
  );
}
