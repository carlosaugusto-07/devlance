import React from "react";

const TermosDeUso = ({ irPara }) => {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #420D96 0%, #31165E 50%, #130932 100%)',
      color: '#e5e5f7',
      fontFamily: "'Inter', sans-serif",
      WebkitFontSmoothing: 'antialiased',
      MozOsxFontSmoothing: 'grayscale',
      padding: '2rem', 
    }}
      role="main"
      aria-label="Termos de Uso"
    >
      <div style={{
        maxWidth: '64rem',
        margin: '0 auto',
        background: 'rgba(74, 20, 140, 0.7)',
        backdropFilter: 'blur(8px)',
        border: '1px solid #8B5CF6',
        borderRadius: '0.75rem', 
        padding: '2rem',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)', 
        color: '#e5e5f7',
      }}>
        <h1 style={{ fontSize: '2.25rem', color: '#ffffff', fontWeight: 'bold', marginBottom: '1.5rem', textAlign: 'center' }}>
          Termos de Uso
        </h1>

        <p style={{ marginBottom: '1rem', lineHeight: '1.625' }}>
          Bem-vindo à <strong style={{ color: '#B294FF' }}>DevLens</strong>. Ao utilizar os nossos serviços, você
          concorda com os termos abaixo. Leia com atenção.
        </p>

        <h2 style={{ fontSize: '1.5rem', color: '#B294FF', fontWeight: '600', marginTop: '2rem', marginBottom: '0.75rem' }}>
          1. Uso da Plataforma
        </h2>
        <p style={{ marginBottom: '1rem', lineHeight: '1.625' }}>Você compromete-se a utilizar a plataforma de forma ética, legal e sem prejudicar outros utilizadores ou sistemas.</p>

        <h2 style={{ fontSize: '1.5rem', color: '#B294FF', fontWeight: '600', marginTop: '2rem', marginBottom: '0.75rem' }}>
          2. Registo
        </h2>
        <p style={{ marginBottom: '1rem', lineHeight: '1.625' }}>Ao criar uma conta, deve fornecer dados verdadeiros e manter essas informações atualizadas. Você é responsável por proteger as suas credenciais.</p>

        <h2 style={{ fontSize: '1.5rem', color: '#B294FF', fontWeight: '600', marginTop: '2rem', marginBottom: '0.75rem' }}>
          3. Direitos de Autor
        </h2>
        <p style={{ marginBottom: '1rem', lineHeight: '1.625' }}>Todo o conteúdo da plataforma é propriedade da DevLens. Não é permitido copiar, distribuir ou modificar sem autorização prévia.</p>

        <h2 style={{ fontSize: '1.5rem', color: '#B294FF', fontWeight: '600', marginTop: '2rem', marginBottom: '0.75rem' }}>
          4. Privacidade
        </h2>
        <p style={{ marginBottom: '1rem', lineHeight: '1.625' }}>
          Levamos a sua privacidade a sério. Consulte a nossa{" "}
          <a
            href="#"
            style={{ color: '#B294FF', textDecoration: 'underline', transition: 'color 0.2s ease' }}
            onMouseOver={(e) => e.currentTarget.style.color = '#D8B4FE'}
            onMouseOut={(e) => e.currentTarget.style.color = '#B294FF'}
            onClick={(e) => e.preventDefault()}
          >
            Política de Privacidade
          </a>{" "}
          para saber como tratamos os seus dados.
        </p>

        <h2 style={{ fontSize: '1.5rem', color: '#B294FF', fontWeight: '600', marginTop: '2rem', marginBottom: '0.75rem' }}>
          5. Encerramento de Conta
        </h2>
        <p style={{ marginBottom: '1rem', lineHeight: '1.625' }}>Reservamos o direito de suspender ou encerrar contas que violem estes termos, com ou sem aviso prévio.</p>

        <h2 style={{ fontSize: '1.5rem', color: '#B294FF', fontWeight: '600', marginTop: '2rem', marginBottom: '0.75rem' }}>
          6. Alterações
        </h2>
        <p style={{ marginBottom: '1rem', lineHeight: '1.625' }}>Estes termos podem ser modificados a qualquer momento. Mudanças relevantes serão comunicadas dentro da própria plataforma.</p>

        <h2 style={{ fontSize: '1.5rem', color: '#B294FF', fontWeight: '600', marginTop: '2rem', marginBottom: '0.75rem' }}>
          7. Contacto
        </h2>
        <p style={{ marginBottom: '1rem', lineHeight: '1.625' }}>
          Para dúvidas, fale connosco:{" "}
          <a
            href="mailto:suporte@devlens.com"
            style={{ color: '#B294FF', textDecoration: 'underline', transition: 'color 0.2s ease' }}
            onMouseOver={(e) => e.currentTarget.style.color = '#D8B4FE'}
            onMouseOut={(e) => e.currentTarget.style.color = '#B294FF'}
          >
            suporte@devlens.com
          </a>
        </p>

        <footer style={{ marginTop: '3rem', textAlign: 'center', fontSize: '0.8rem', opacity: 0.6 }}>
          Última atualização: 6 de julho de 2025
        </footer>

        <button
          onClick={() => irPara("login")}
          style={{
            marginTop: '2rem',
            width: '100%',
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
          }}
          onMouseOver={(e) => { e.currentTarget.style.background = 'linear-gradient(to right, #7C3AED, #6D28D9)'; e.currentTarget.style.transform = 'translateY(-0.125rem)'; }}
          onMouseOut={(e) => { e.currentTarget.style.background = 'linear-gradient(to right, #8B5CF6, #7C3AED)'; e.currentTarget.style.transform = 'translateY(0)'; }}
        >
          Voltar para o Login
        </button>
      </div>
    </div>
  );
};

export default TermosDeUso;
