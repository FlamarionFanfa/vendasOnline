import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';

const Home = () => {
  return (
    <Layout>
      <div className="flex flex-col items-center justify-center text-center" style={{ padding: '4rem 0' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', color: '#111827' }}>
          Gerencie suas vendas com <span style={{ color: '#4f46e5' }}>eficiência</span>
        </h1>
        <p style={{ fontSize: '1.25rem', maxWidth: '700px', margin: '0 auto 2.5rem auto' }}>
          O sistema completo para controle de estoque, clientes e vendas. Simples, rápido e seguro.
        </p>
        <div className="flex gap-4 justify-center">
          <Link to="/register" className="btn btn-primary" style={{ fontSize: '1.125rem', padding: '1rem 2rem' }}>
            Começar Agora
          </Link>
          <Link to="/login" className="btn btn-secondary" style={{ fontSize: '1.125rem', padding: '1rem 2rem' }}>
            Acessar Conta
          </Link>
        </div>
        
        <div style={{ marginTop: '5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', width: '100%' }}>
          <div className="card text-center">
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🚀</div>
            <h3>Rápido e Fácil</h3>
            <p>Interface intuitiva para você não perder tempo.</p>
          </div>
          <div className="card text-center">
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🔒</div>
            <h3>Seguro</h3>
            <p>Seus dados protegidos com a melhor tecnologia.</p>
          </div>
          <div className="card text-center">
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📈</div>
            <h3>Relatórios</h3>
            <p>Acompanhe o crescimento do seu negócio.</p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Home;
