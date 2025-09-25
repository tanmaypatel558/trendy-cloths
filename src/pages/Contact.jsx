import React from 'react'

export default function Contact() {
  const [name, setName] = React.useState('')
  const [email, setEmail] = React.useState('')
  const [message, setMessage] = React.useState('')
  const [sent, setSent] = React.useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Contact Us</h1>
        <p className="muted">We usually respond within 24 hours.</p>
      </header>
      {!sent ? (
        <form onSubmit={handleSubmit} className="form card">
          <label>Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} required />
          <label>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <label>Message</label>
          <textarea rows="5" value={message} onChange={(e) => setMessage(e.target.value)} required />
          <button className="btn btn-primary" type="submit">Send</button>
        </form>
      ) : (
        <div className="card">
          <h3>Thanks, we received your message!</h3>
          <p className="muted">We will get back to you shortly.</p>
        </div>
      )}
    </div>
  )
}


