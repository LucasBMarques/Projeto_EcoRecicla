import { useEffect, useState } from "react";
import Footer from "../components/Footer";
import { getStats, getRecyclingStats } from "../services/api";
import "../styles/home.css";
import imgCapa from "../assets/public/img/imagem-home.png";
import imgOds12 from "../assets/public/img/ODS-12.jpg";

const formatNumber = (value) => Number(value || 0).toLocaleString("pt-BR");

export default function Home({ setPage }) {
  const [stats, setStats] = useState({ users: 0, points: 0, recycled: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getStats();
        const user = JSON.parse(localStorage.getItem("user"));

        if (user) {
          const recyclingData = await getRecyclingStats(user.id);
          data.recycled = recyclingData.total_kg || 0;
        }

        setStats(data);
      } catch (err) {
        console.error("erro ao buscar stats:", err);
      }
    };

    fetchStats();
  }, []);

  return (
    <>
      <div className="hero-wrapper">
        <section className="hero">
          <div className="hero-content">
            <p className="eyebrow eyebrow-green">Sustentabilidade com impacto real</p>
            <h1>
              Transforme o <span className="destaque">cotidiano</span> em ação sustentável
            </h1>
            <p className="hero-subtitle">
              O EcoRecicla conecta pessoas, materiais recicláveis e pontos de coleta para transformar pequenas ações em impacto ambiental mensurável.
            </p>

            <div className="hero-btns">
              <button className="home-btn-primary" onClick={() => setPage("mapa")}>
                📍 Ver mapa de pontos
              </button>
              <button
                className="home-btn-secondary"
                onClick={() => {
                  const token = localStorage.getItem("token");
                  if (token) {
                    setPage("recycling-dashboard");
                    return;
                  }
                  localStorage.setItem("lastPage", "recycling-dashboard");
                  setPage("login");
                }}
              >
                ♻️ {localStorage.getItem("token") ? "Registrar reciclagem" : "Entrar para registrar"}
              </button>
            </div>
          </div>

          <div className="hero-image">
            <img src={imgCapa} alt="Pessoas separando materiais para reciclagem" />
          </div>
        </section>
      </div>

      <section className="stats-container" aria-label="Estatísticas do EcoRecicla">
        <div className="card-stat">
          <span className="stat-val">{formatNumber(stats.users)}</span>
          <span className="stat-lab">Usuários ativos</span>
        </div>
        <div className="card-stat">
          <span className="stat-val">{formatNumber(stats.points)}</span>
          <span className="stat-lab">Pontos de coleta</span>
        </div>
        <div className="card-stat">
          <span className="stat-val">{formatNumber(stats.recycled)} kg</span>
          <span className="stat-lab">Materiais reciclados</span>
        </div>
      </section>

      <div className="features-wrapper">
        <section className="how-it-works" aria-labelledby="como-funciona-title">
          <p className="eyebrow eyebrow-green">Como funciona</p>
          <h2 id="como-funciona-title">Um processo simples para mudar hábitos</h2>
          <p className="subtitle">
            Reciclar nunca foi tão simples. Em poucos passos, você encontra o ponto ideal, separa corretamente e acompanha o impacto que está gerando.
          </p>

          <div className="features-grid">
            <article className="feature-item1">
              <h3>1. Encontre</h3>
              <p>Use o mapa para localizar pontos de coleta mais próximos da sua rotina.</p>
            </article>

            <article className="feature-item1">
              <h3>2. Separe</h3>
              <p>Organize materiais por tipo e mantenha-os limpos para facilitar o descarte correto.</p>
            </article>

            <article className="feature-item1">
              <h3>3. Registre</h3>
              <p>Faça o registro de cada ação e acompanhe sua evolução em pontos, peso e impacto.</p>
            </article>
          </div>
        </section>
      </div>

      <section className="impact-wrapper" aria-labelledby="ods-12-title">
        <div className="impact-content">
          <div className="impact-left">
            <div className="impact-tag">
              <span aria-hidden="true">🌿</span>
              <h2 id="ods-12-title">ODS 12</h2>
            </div>

            <p className="impact-subtitle">Consumo e Produção Responsável</p>
            <h3>Alinhado aos objetivos globais</h3>
            <p className="impact-description">
              O EcoRecicla apoia diretamente o ODS 12 ao incentivar o descarte correto, reduzir resíduos e transformar a reciclagem em um hábito cotidiano.
            </p>

            <ul className="impact-list">
              <li>Reduz a geração de resíduos e o desperdício de materiais.</li>
              <li>Incentiva uma comunidade mais consciente e engajada.</li>
              <li>Eleva a taxa de materiais que são encaminhados corretamente para reciclagem.</li>
            </ul>
          </div>

          <div className="impact-right">
            <img src={imgOds12} alt="Ilustração relacionada ao ODS 12 e à reciclagem" />
          </div>
        </div>
      </section>

      <section className="value-section" aria-labelledby="proposta-title">
        <div className="value-panel">
          <p className="eyebrow eyebrow-green">Proposta de valor</p>
          <h2 id="proposta-title">Uma plataforma que transforma consciência em ação</h2>
          <div className="value-grid">
            <div>
              <strong>Para cidadãos</strong>
              <p>Descobrir pontos de coleta, acompanhar hábitos e ganhar reconhecimento por ações positivas.</p>
            </div>
            <div>
              <strong>Para a comunidade</strong>
              <p>Promover uma cultura de responsabilidade, organização e cuidado com o meio ambiente.</p>
            </div>
            <div>
              <strong>Para o futuro</strong>
              <p>Gerar dados e engajamento para apoiar decisões e campanhas mais sustentáveis.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer setPage={setPage} />
    </>
  );
}