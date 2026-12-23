import { useEffect, useRef } from 'react';
import useStored from '../useStored';
import AddressFields from './AddressFields';
import Bag, { orderText } from './Bag';
import Account from './Account';

function Checkout({ setPanel }) {
  const [addresses] = useStored('rvAddresses', []);
  return (
    <>
      <h2>Delivery details</h2>
      <form onSubmit={(e) => { e.preventDefault(); setPanel({ type: 'done' }); }}>
        <AddressFields values={addresses.find((a) => a.def)} />
        <div className="row"><button className="btn solid">Review order (preview)</button></div>
      </form>
    </>
  );
}

export default function Panel({ panel, setPanel, cart, changeCart, onWhatsApp }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (panel && !dialog.open) dialog.showModal();
    if (!panel && dialog.open) dialog.close();
  }, [panel]);

  const content = {
    bag: () => <Bag cart={cart} changeCart={changeCart} setPanel={setPanel} onWhatsApp={onWhatsApp} />,
    checkout: () => <Checkout setPanel={setPanel} />,
    done: () => (
      <>
        <h2>Preview complete</h2>
        <p className="lead">No payment was taken and no order was placed. Use WhatsApp to send your order.</p>
        <div className="row"><button className="btn" onClick={() => onWhatsApp(orderText(cart))}>Order on WhatsApp</button></div>
      </>
    ),
    account: () => <Account setPanel={setPanel} />,
    policy: () => (<><h2>{panel.title}</h2><p className="lead">Text to be provided by RV NutriFoods.</p></>),
    whatsapp: () => (<><h2>WhatsApp preview</h2><p className="lead">{panel.message}</p></>),
  };

  return (
    <dialog id="dlg" ref={ref} aria-label="Panel" onClose={() => setPanel(null)}>
      <button className="btn" onClick={() => setPanel(null)}>Close</button>
      <div style={{ marginTop: 20 }}>{panel && content[panel.type]()}</div>
    </dialog>
  );
}
