import React from "react";
import "../css/inicial.css";
const Inicial = ({ irPara }) => {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #420D96 0%, #31165E 50%, #130932 100%)',
      color: '#e0dbf7',
      fontFamily: "'Inter', sans-serif",
      WebkitFontSmoothing: 'antialiased',
      MozOsxFontSmoothing: 'grayscale',
      scrollBehavior: 'smooth',
      margin: 0,
      padding: 0,
      boxSizing: 'border-box',
    }}>
      

      <header style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        width: '100vw',
        background: 'rgba(74, 20, 140, 0.85)',
        backdropFilter: 'blur(5px)',
        borderBottom: '1px solid #8B5CF6',
        zIndex: 50,
        boxShadow: '0 4px 10px rgba(0, 0, 0, 0.3)',
        padding: '1rem 0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <div style={{
          width: '100%',
          maxWidth: '1280px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingLeft: '1rem',
          paddingRight: '1rem',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }} className="animate-slideInLeft delay-100">
            <span style={{ color: '#fff', fontWeight: '800', fontSize: '1.5rem', letterSpacing: '0.05em', userSelect: 'none' }}>DevLance</span>
          </div>
          <nav style={{ display: 'flex', gap: '2rem', color: '#B294FF', fontWeight: '600' }} className="animate-fadeInDown delay-300">
            <a href="#devs">Desenvolvedores</a>
            <a href="#empresas">Empresas</a>
            <a href="#recursos">Recursos</a>
            <a href="#depoimentos">Depoimentos</a>
            <a href="#contato">Contato</a>
          </nav>
          <button
            onClick={() => irPara("login")}
            style={{
              background: '#8B5CF6',
              color: '#fff',
              fontWeight: '600',
              padding: '0.5rem 1.5rem',
              borderRadius: '0.5rem',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              transition: 'background-color 0.3s ease, transform 0.3s ease',
              border: 'none',
              cursor: 'pointer',
              userSelect: 'none',
            }}
            onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#7C3AED'; e.currentTarget.style.transform = 'scale(1.05)'; }}
            onMouseOut={(e) => { e.currentTarget.style.backgroundColor = '#8B5CF6'; e.currentTarget.style.transform = 'scale(1)'; }}
            className="animate-slideInRight delay-200"
          >
            Entrar
          </button>
        </div>
      </header>

      <main style={{
        paddingTop: '5rem',
        maxWidth: '1280px',
        margin: '0 auto',
        paddingLeft: '1rem',
        paddingRight: '1rem',
      }}>

        <section style={{ textAlign: 'center', padding: '4rem 0' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '1.5rem', lineHeight: '1.2' }} className="animate-fadeInDown">
            Conectando <span style={{ color: '#C4B5FD' }}>Desenvolvedores</span> e <span style={{ color: '#C4B5FD' }}>Empresas</span>
          </h1>
          <p style={{ maxWidth: '48rem', margin: '0 auto', color: '#D8B4FE', fontSize: '1.125rem' }} className="animate-fadeInDown">
            Encontre o projeto ideal, equipe sua ideia e transforme o futuro da tecnologia com a gente.
          </p>
          <button
            onClick={() => irPara("login")}
            style={{
              marginTop: '2.5rem',
              display: 'inline-block',
              background: 'linear-gradient(to right, #8B5CF6, #7C3AED)',
              color: '#fff',
              fontWeight: 'bold',
              padding: '1rem 2.5rem',
              borderRadius: '9999px',
              boxShadow: '0 10px 15px rgba(0, 0, 0, 0.3)',
              transition: 'background-color 0.3s ease, transform 0.3s ease',
              border: 'none',
              cursor: 'pointer',
              userSelect: 'none',
            }}
            onMouseOver={(e) => { e.currentTarget.style.background = 'linear-gradient(to right, #7C3AED, #6D28D9)'; e.currentTarget.style.transform = 'translateY(-0.25rem)'; }}
            onMouseOut={(e) => { e.currentTarget.style.background = 'linear-gradient(to right, #8B5CF6, #7C3AED)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            className="animate-fadeInUp delay-400"
          >
            Comece Agora
          </button>
        </section>

        <section id="devs" style={{ marginTop: '5rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center' }}>
          <div className="animate-slideInLeft" style={{ background: 'rgba(66,13,150,0.2)', borderRadius: '1rem', padding: '2rem', height: '15rem', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <p style={{ color: '#C4B4FE', fontSize: '1.25rem', fontWeight: '500', textAlign: 'center' }}>Explore oportunidades personalizadas para seu perfil.</p>
          </div>
          <div>
            <h2 style={{ fontSize: '2rem', fontWeight: '700', color: '#B294FF', marginBottom: '1rem' }}>Para Desenvolvedores</h2>
            <p style={{ color: '#C4B4FE', marginBottom: '1.5rem' }}>
              Cadastre seu perfil, encontre projetos alinhados com seu talento e conecte-se com empresas que valorizam suas habilidades.
            </p>
            <ul style={{ color: '#C4B4FE', listStyleType: 'disc', paddingLeft: '1.5rem', marginBottom: 0 }}>
              <li>Acesso a oportunidades exclusivas</li>
              <li>Gerenciamento simples de projetos</li>
              <li>Comunicação direta com empresas</li>
            </ul>
          </div>
        </section>

        <section id="empresas" style={{ marginTop: '8rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '2rem', fontWeight: '700', color: '#B294FF', marginBottom: '1rem' }}>Para Empresas</h2>
            <p style={{ color: '#C4B4FE', marginBottom: '1.5rem' }}>
              Publique seus projetos, encontre os melhores desenvolvedores e acelere suas entregas com eficiência e qualidade.
            </p>
            <ul style={{ color: '#C4B4FE', listStyleType: 'disc', paddingLeft: '1.5rem', marginBottom: 0 }}>
              <li>Acesso a talentos qualificados</li>
              <li>Plataforma segura e intuitiva</li>
              <li>Gerenciamento de equipes e prazos</li>
            </ul>
          </div>
          <div className="animate-slideInRight" style={{ background: 'rgba(66,13,150,0.2)', borderRadius: '1rem', padding: '2rem', height: '15rem', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <p style={{ color: '#C4B4FE', fontSize: '1.25rem', fontWeight: '500', textAlign: 'center' }}>Encontre os melhores talentos com facilidade.</p>
          </div>
        </section>

        <section id="recursos" style={{ marginTop: '8rem', textAlign: 'center', padding: '0 1rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: '700', color: '#B294FF', marginBottom: '1rem' }}>Recursos</h2>
          <p style={{ color: '#C4B4FE', maxWidth: '600px', margin: '0 auto 1.5rem auto' }}>
            Nossa plataforma oferece ferramentas que facilitam a conexão entre desenvolvedores e empresas, incluindo filtros avançados, chat integrado e dashboard personalizado.
          </p>
          <ul style={{ color: '#C4B4FE', listStyleType: 'disc', paddingLeft: '1.5rem', maxWidth: '400px', margin: '0 auto', textAlign: 'left' }}>
            <li>Filtros avançados para encontrar o perfil ideal</li>
            <li>Chat direto para comunicação rápida</li>
            <li>Dashboard com status de projetos e candidaturas</li>
          </ul>
        </section>

        <section id="depoimentos" style={{ marginTop: '8rem', textAlign: 'center', padding: '0 1rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: '700', color: '#B294FF', marginBottom: '2rem' }}>Depoimentos</h2>
          <blockquote style={{ maxWidth: '600px', margin: '0 auto', fontStyle: 'italic', color: '#D8B4FE' }}>
            "A plataforma DevLens me conectou com a empresa dos meus sonhos. A comunicação foi direta e o processo muito simples." — <strong>João Silva</strong>
          </blockquote>
          <blockquote style={{ maxWidth: '600px', margin: '2rem auto 0 auto', fontStyle: 'italic', color: '#D8B4FE' }}>
            "Encontrei talentos incríveis para meu projeto em tempo recorde. Recomendo demais!" — <strong>Maria Oliveira</strong>
          </blockquote>
        </section>

        <footer style={{
          textAlign: 'center',
          color: '#A78BFA',
          fontSize: '0.875rem',
          padding: '2rem 0',
          userSelect: 'none',
          borderTop: '1px solid #5B21B6',
          marginTop: '4rem',
        }}>
          &copy; 2025 DevLens. Todos os direitos reservados.
        </footer>
      </main>
    </div>
  );
};

export default Inicial;
