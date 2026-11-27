import React, { useState } from "react";

const EsqueceuSenha = ({ irPara }) => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(""); 
    setLoading(true);

    if (email.trim() === "") {
      setMessage("Por favor, insira um e-mail válido.");
      setLoading(false);
      return;
    }

    try {

      const response = await fetch("http://localhost:8080/api/auth/forgot-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setMessage("Se o e-mail estiver registado, um link de recuperação será enviado para a sua caixa de entrada.");
        setEmail("");
      } else {
        const errorData = await response.json();
        setMessage(errorData.message || "Erro ao solicitar recuperação de senha. Tente novamente mais tarde.");
      }
    } catch (err) {
      console.error("Erro na requisição de recuperação de senha:", err);
      setMessage("Não foi possível conectar ao servidor para recuperar a senha. Verifique a sua ligação.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #420D96 0%, #31165E 50%, #130932 100%)',
      color: '#e0dbf7',
      fontFamily: "'Inter', sans-serif",
      WebkitFontSmoothing: 'antialiased',
      MozOsxFontSmoothing: 'grayscale',
      padding: '1rem',
    }}>
      <form
        onSubmit={handleSubmit}
        style={{
          background: 'rgba(74, 20, 140, 0.7)', 
          backdropFilter: 'blur(8px)',
          padding: '2rem', 
          borderRadius: '0.75rem', 
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)', 
          width: '100%',
          maxWidth: '28rem', 
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem', 
          textAlign: 'center',
          border: '1px solid #8B5CF6', 
        }}
        noValidate
      >
        <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '1rem', color: '#ffffff' }}>Recuperar Senha</h1>
        <p style={{ color: '#B294FF', fontSize: '0.875rem', marginBottom: '1rem' }}>
          Digite o seu e-mail para receber o link de recuperação.
        </p>
        <input
          type="email"
          placeholder="seu@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            padding: '0.75rem 1rem',
            borderRadius: '0.5rem', 
            border: '1px solid #8B5CF6',
            background: '#5B21B6', 
            color: '#ffffff',
            fontSize: '1rem',
            outline: 'none',
            transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
          }}
          onFocus={(e) => { e.currentTarget.style.borderColor = '#A78BFA'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(167, 139, 250, 0.5)'; }}
          onBlur={(e) => { e.currentTarget.style.borderColor = '#8B5CF6'; e.currentTarget.style.boxShadow = 'none'; }}
          required
          autoComplete="email"
        />
        {message && (
          <div style={{
            padding: '0.75rem', 
            borderRadius: '0.5rem',
            fontSize: '0.875rem',
            textAlign: 'center',
            background: message.includes("enviado") ? 'rgba(52, 211, 153, 0.3)' : 'rgba(153, 27, 27, 0.3)',
            color: message.includes("enviado") ? '#A7F3D0' : '#FCA5A5',
            border: message.includes("enviado") ? '1px solid #34D399' : '1px solid #DC2626',
          }}>
            {message}
          </div>
        )}
        <button
          type="submit"
          style={{
            background: 'linear-gradient(to right, #8B5CF6, #7C3AED)', 
            color: '#ffffff',
            fontWeight: 'bold',
            padding: '0.75rem', 
            borderRadius: '0.5rem', 
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            transition: 'background-color 0.3s ease, transform 0.3s ease',
            transform: 'translateY(0)',
            border: 'none',
            cursor: 'pointer',
            userSelect: 'none',
            opacity: loading ? 0.5 : 1,
            pointerEvents: loading ? 'none' : 'auto',
          }}
          onMouseOver={(e) => { if (!loading) { e.currentTarget.style.background = 'linear-gradient(to right, #7C3AED, #6D28D9)'; e.currentTarget.style.transform = 'translateY(-0.125rem)'; }}}
          onMouseOut={(e) => { if (!loading) { e.currentTarget.style.background = 'linear-gradient(to right, #8B5CF6, #7C3AED)'; e.currentTarget.style.transform = 'translateY(0)'; }}}
          disabled={loading}
        >
          {loading ? "A Enviar..." : "Enviar link"}
        </button>

        <button
          type="button"
          onClick={() => irPara("login")}
          style={{
            marginTop: '1rem',
            background: 'none',
            border: 'none',
            color: '#B294FF',
            fontWeight: '600',
            textDecoration: 'underline',
            cursor: 'pointer',
            userSelect: 'none',
            fontSize: '0.875rem',
            transition: 'color 0.2s ease',
          }}
          onMouseOver={(e) => e.currentTarget.style.color = '#D8B4FE'}
          onMouseOut={(e) => e.currentTarget.style.color = '#B294FF'}
        >
          Voltar para o login
        </button>
      </form>
    </div>
  );
};

export default EsqueceuSenha; 