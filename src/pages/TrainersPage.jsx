import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { api } from '../services/api';

function TrainersPage() {
  const [trainers, setTrainers] = useState([]);

  useEffect(() => {
    api.getTrainers().then(res => setTrainers(res.data));
  }, []);

  const trainerImages = {
    'Kishore Kumar': '/images/trainers/Sir Kishore (1)-B0HzGPv5.jpg',
    'Muhammad Juman': '/images/trainers/Sir Juman-FNsr4pbP.jpg'
  };

  return (
    <div>
      <Navbar />
      <div className="page-header">
        <h1>Our Expert Trainers</h1>
        <p>Experienced, passionate, and professional educators</p>
      </div>

      <section className="trainers-page">
        <div className="trainers-grid">
          {trainers.map(trainer => (
            <div key={trainer.id} className="trainer-card">
              <img 
                src={trainerImages[trainer.name] || '/images/trainers/sir1-nLZ1Io6A.jpg'} 
                alt={trainer.name} 
              />
              <h3>{trainer.name}</h3>
              <p>{trainer.qualification}</p>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default TrainersPage;