const FIELDS = [
  ['name', 'Full name'], ['phone', '10-digit phone number', '[0-9]{10}'], ['line', 'House, street and area'],
  ['city', 'City'], ['state', 'State'], ['pin', '6-digit PIN code', '[0-9]{6}'],
];

export default function AddressFields({ values = {} }) {
  return FIELDS.map(([name, label, pattern]) => (
    <input key={name} name={name} placeholder={label} aria-label={label} defaultValue={values[name] || ''} pattern={pattern} required />
  ));
}

export const readForm = (e) => {
  e.preventDefault();
  return Object.fromEntries(new FormData(e.target));
};
