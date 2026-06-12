import React from 'react';
import Header from '../components/Header';
import FamilyCard from '../components/FamilyCard';
import { families } from '../data/families';
import './Home.css';

export default function Home() {
  return (
    <div className="app-container">
      <Header />
      <main className="home-main">
        <section className="welcome-section fade-in">
          <h2 className="welcome-title">Afirmando identidades</h2>
          <p className="welcome-text">
            Cremos na palavra que o Senhor já liberou sobre a vida de cada um de vocês.
          </p>
        </section>

        <section className="families-grid slide-up">
          {families.map(family => {
            // Se a família não tiver imagem, usamos um fundo genérico via CSS ou placeholder (mas para esse design, vamos pular ou tratar sem img)
            const imgSrc = family.image || 'https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=800&auto=format&fit=crop';
            return (
              <FamilyCard 
                key={family.id}
                id={family.id}
                names={family.title}
                imageSrc={imgSrc}
              />
            )
          })}
        </section>
      </main>
    </div>
  );
}
