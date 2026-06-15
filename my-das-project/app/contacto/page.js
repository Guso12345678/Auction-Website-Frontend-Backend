"use client"

import { useState } from 'react';
import './../../styles/ContactPage.css'; // Asegúrate de tener el CSS correspondiente

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    motivo: '',
    message: ''
  });

  const [modalVisible, setModalVisible] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const allFieldsValid = Object.values(formData).every((field) => field.trim() !== '');
    
    if (allFieldsValid) {
      setModalVisible(true);
    } else {
      alert('Por favor, completa todos los campos obligatorios.');
    }
  };

  const closeModal = () => {
    setModalVisible(false);
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      motivo: '',
      message: ''
    });
  };

  return (
    <main className="contenedor_mainmenu">
      <section className="content_menu">
        <article className="form-container">
          <h1 className="form-header">Cuéntanos tu problema</h1>

          <form onSubmit={handleSubmit}>
            <label htmlFor="first-name">First name *</label>
            <input
              type="text"
              id="first-name"
              name="firstName"
              placeholder="Enter your first name"
              value={formData.firstName}
              onChange={handleChange}
              required
            />

            <label htmlFor="last-name">Last name *</label>
            <input
              type="text"
              id="last-name"
              name="lastName"
              placeholder="Enter your last name"
              value={formData.lastName}
              onChange={handleChange}
              required
            />

            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label htmlFor="motivo">Motivo *</label>
            <select
              id="motivo"
              name="motivo"
              value={formData.motivo}
              onChange={handleChange}
              required
            >
              <option value="" disabled>
                Choose a reason
              </option>
              <option value="Problema Tecnico">Problema Técnico</option>
              <option value="Devolucion">Devolución</option>
              <option value="Otros">Otros</option>
            </select>

            <label htmlFor="message">Message *</label>
            <textarea
              id="message"
              name="message"
              placeholder="Enter your message"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>

            <button type="submit">Submit</button>
          </form>
        </article>
      </section>

      {modalVisible && (
        <section id="success-modal" className="modal">
          <article className="modal-content">
            <span id="close-modal" className="close" onClick={closeModal}>
              &times;
            </span>
            <p>Mensaje enviado exitosamente.</p>
          </article>
        </section>
      )}

    </main>
  );
}
