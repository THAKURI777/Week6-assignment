export default function Contact() {
  return <main className="page-shell content-page contact-page">
    <p className="eyebrow">WE’RE ALL EARS</p><h1>Drop us a line.</h1>
    <p className="page-lead">Questions, ideas, or a favorite cloud formation? Send a note.</p>
    <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
      <div className="form-row">
        <div className="form-field"><label htmlFor="contact-name">Name</label><input id="contact-name" name="name" autoComplete="name" required placeholder="Your name" /></div>
        <div className="form-field"><label htmlFor="contact-email">Email</label><input id="contact-email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></div>
      </div>
      <div className="form-field"><label htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" rows="5" required placeholder="What’s on your mind?" /></div>
      <button className="submit-button" type="submit">Send message <span aria-hidden="true">↗</span></button>
    </form>
  </main>
}
