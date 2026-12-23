import { useState } from 'react';
import useStored from '../useStored';
import AddressFields, { readForm } from './AddressFields';

export default function Account({ setPanel }) {
  const [user, setUser] = useStored('rvUser', null);
  const [addresses, setAddresses] = useStored('rvAddresses', []);
  const [editing, setEditing] = useState(-1); // -1 means adding a new address
  const [formVersion, setFormVersion] = useState(0); // clears the form after saving

  if (!user) {
    return (
      <>
        <h2>Sign in</h2>
        <form onSubmit={(e) => setUser(readForm(e))}>
          <input name="name" placeholder="Your name" aria-label="Your name" required />
          <input name="email" type="email" placeholder="Email address" aria-label="Email address" required />
          <div className="row"><button className="btn solid">Sign in</button></div>
        </form>
        <p className="muted">Demo sign-in: details are saved only in this browser.</p>
      </>
    );
  }

  const resetForm = () => {
    setEditing(-1);
    setFormVersion((v) => v + 1);
  };

  const saveAddress = (e) => {
    const data = readForm(e);
    setAddresses((list) => editing < 0
      ? [...list, { ...data, def: !list.length }]
      : list.map((a, i) => (i === editing ? { ...data, def: a.def } : a)));
    resetForm();
  };

  const removeAddress = (index) => {
    setAddresses((list) => {
      const rest = list.filter((_, i) => i !== index);
      if (list[index].def && rest[0]) rest[0] = { ...rest[0], def: true };
      return rest;
    });
    resetForm();
  };

  const setDefault = (index) => setAddresses((list) => list.map((a, i) => ({ ...a, def: i === index })));

  return (
    <>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
      <div className="row">
        <button className="btn" onClick={() => setPanel({ type: 'bag' })}>My bag</button>
        <button className="btn" onClick={() => setUser(null)}>Log out</button>
      </div>
      {addresses.map((a, i) => (
        <div className="line" key={i}>
          <span>{a.name}{a.def ? ' (default)' : ''}<br /><small>{a.line}, {a.city}, {a.state} {a.pin}, {a.phone}</small></span>
          <span>
            <button className="btn" onClick={() => setEditing(i)}>Edit</button>{' '}
            <button className="btn" onClick={() => removeAddress(i)}>Delete</button>
            {!a.def && <>{' '}<button className="btn" onClick={() => setDefault(i)}>Set default</button></>}
          </span>
        </div>
      ))}
      <h3 style={{ marginTop: 28 }}>{editing < 0 ? 'Add address' : 'Edit address'}</h3>
      <form key={`${editing}-${formVersion}`} onSubmit={saveAddress}>
        <AddressFields values={addresses[editing]} />
        <div className="row"><button className="btn solid">Save address</button></div>
      </form>
    </>
  );
}
