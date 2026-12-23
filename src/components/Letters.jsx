import { useState } from 'react';

export default function Letters() {
  const [message, setMessage] = useState('');

  const subscribe = (e) => {
    e.preventDefault();
    const input = e.target.elements.email;
    setMessage(input.value && input.checkValidity()
      ? 'Demo only: your email has not been saved yet.'
      : 'Please enter a valid email address.');
  };

  return (
    <section id="letters" className="split beige">
      <div>
        <h2>Letters from RV NutriFoods</h2>
        <p className="lead">Notes from our team on labels, routines and ingredients. The first letters are being written.</p>
      </div>
      <form onSubmit={subscribe} noValidate>
        <input name="email" type="email" placeholder="Your email address" aria-label="Email address" />
        <div className="row"><button className="btn solid">Subscribe</button></div>
        <p role="status">{message}</p>
      </form>
    </section>
  );
}
