import { useState } from 'react'

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    console.log(form)
    setSent(true)
  }

  return (
    <section className="section">
      <h2>Contact Me</h2>
      {sent ? (
        <p className="success">✅ Message sent! I'll get back to you soon.</p>
      ) : (
        <div className="contact-form">
          <input name="name" placeholder="Your Name" onChange={handleChange} />
          <input name="email" placeholder="Your Email" onChange={handleChange} />
          <textarea name="message" placeholder="Your Message" rows="5" onChange={handleChange} />
          <button className="btn" onClick={handleSubmit}>Send Message</button>
        </div>
      )}
    </section>
  )
}

export default Contact
