import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';

const Dashboard = () => {
  const { auth } = useAuth();
  
  return (
    <Layout>
      <div className="flex justify-between items-center" style={{ marginBottom: '2rem' }}>
        <div>
          <h1 style={{ marginBottom: '0.5rem' }}>Dashboard</h1>
          <p>Visão geral do seu negócio</p>
        </div>
        <div className="btn btn-primary">Nova Venda</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="card">
          <h4 style={{ color: 'var(--text-muted)', fontSize: '0.875rem', textTransform: 'uppercase' }}>Vendas Hoje</h4>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary-color)', marginTop: '0.5rem' }}>R$ 1.250,00</div>
          <div style={{ color: 'var(--success-color)', fontSize: '0.875rem', marginTop: '0.5rem' }}>+12% vs ontem</div>
        </div>
        
        <div className="card">
          <h4 style={{ color: 'var(--text-muted)', fontSize: '0.875rem', textTransform: 'uppercase' }}>Pedidos</h4>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary-color)', marginTop: '0.5rem' }}>24</div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: '0.5rem' }}>4 pendentes</div>
        </div>
        
        <div className="card">
          <h4 style={{ color: 'var(--text-muted)', fontSize: '0.875rem', textTransform: 'uppercase' }}>Clientes Novos</h4>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary-color)', marginTop: '0.5rem' }}>8</div>
          <div style={{ color: 'var(--success-color)', fontSize: '0.875rem', marginTop: '0.5rem' }}>+2 vs ontem</div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '1.5rem' }}>Últimas Vendas</h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--background-color)' }}>
                <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>ID</th>
                <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Cliente</th>
                <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Data</th>
                <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Valor</th>
                <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid var(--background-color)' }}>
                <td style={{ padding: '1rem' }}>#1023</td>
                <td style={{ padding: '1rem' }}>Maria Silva</td>
                <td style={{ padding: '1rem' }}>Hoje, 10:30</td>
                <td style={{ padding: '1rem' }}>R$ 450,00</td>
                <td style={{ padding: '1rem' }}><span style={{ backgroundColor: '#d1fae5', color: '#065f46', padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.875rem' }}>Concluído</span></td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--background-color)' }}>
                <td style={{ padding: '1rem' }}>#1022</td>
                <td style={{ padding: '1rem' }}>João Souza</td>
                <td style={{ padding: '1rem' }}>Hoje, 09:15</td>
                <td style={{ padding: '1rem' }}>R$ 120,00</td>
                <td style={{ padding: '1rem' }}><span style={{ backgroundColor: '#fee2e2', color: '#991b1b', padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.875rem' }}>Pendente</span></td>
              </tr>
              <tr>
                <td style={{ padding: '1rem' }}>#1021</td>
                <td style={{ padding: '1rem' }}>Ana Costa</td>
                <td style={{ padding: '1rem' }}>Ontem, 18:40</td>
                <td style={{ padding: '1rem' }}>R$ 890,00</td>
                <td style={{ padding: '1rem' }}><span style={{ backgroundColor: '#d1fae5', color: '#065f46', padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.875rem' }}>Concluído</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
