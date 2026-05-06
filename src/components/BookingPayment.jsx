import { useState } from 'react';
import { bookingOptions } from '../data/mockData.js';

function BookingPayment({ activePlan, onBooking }) {
  const [selectedId, setSelectedId] = useState(bookingOptions[0].id);
  const [cardName, setCardName] = useState('Maddie MacKenzie');
  const [cardNumber, setCardNumber] = useState('4242 4242 4242 4242');
  const [message, setMessage] = useState('');

  const selected = bookingOptions.find((option) => option.id === selectedId);

  function handlePayment(event) {
    event.preventDefault();
    if (!activePlan) {
      setMessage('Create or select a travel plan before booking.');
      return;
    }
    if (cardName.trim().length < 3 || cardNumber.replaceAll(' ', '').length < 12) {
      setMessage('Payment details are invalid. Please check cardholder name and card number.');
      return;
    }
    onBooking(selected);
    setMessage(`Confirmed: ${selected.title} was booked and payment was processed successfully.`);
  }

  return (
    <section className="card">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-600">Booking & payment</p>
      <h2 className="mt-2 text-2xl font-black text-slate-900">Book travel services</h2>
      <p className="mt-2 text-sm text-slate-500">Demo flow for flights, hotels, transport, booking confirmation, and payment validation.</p>

      <form className="mt-6 space-y-5" onSubmit={handlePayment}>
        <div className="grid gap-3 sm:grid-cols-3">
          {bookingOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setSelectedId(option.id)}
              className={`rounded-2xl border p-4 text-left transition ${
                selectedId === option.id ? 'border-sky-500 bg-sky-50' : 'border-slate-200 bg-white hover:bg-slate-50'
              }`}
            >
              <p className="text-xs font-bold uppercase text-slate-500">{option.type}</p>
              <h3 className="mt-1 font-black text-slate-900">{option.title}</h3>
              <p className="mt-1 text-sm text-slate-500">{option.note}</p>
              <p className="mt-3 text-xl font-black text-sky-700">€{option.price}</p>
            </button>
          ))}
        </div>

        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-sm font-bold text-slate-500">Booking details before confirmation</p>
          <p className="mt-1 font-black text-slate-900">{selected.title} • €{selected.price}</p>
          <p className="text-sm text-slate-500">Plan: {activePlan?.destination ?? 'No active plan selected'}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="cardName">Cardholder name</label>
            <input className="input" id="cardName" value={cardName} onChange={(event) => setCardName(event.target.value)} />
          </div>
          <div>
            <label className="label" htmlFor="cardNumber">Card number</label>
            <input className="input" id="cardNumber" value={cardNumber} onChange={(event) => setCardNumber(event.target.value)} />
          </div>
        </div>

        {message && <p className="rounded-2xl bg-emerald-50 p-3 text-sm font-semibold text-emerald-700">{message}</p>}
        <button className="btn-primary w-full" type="submit">Confirm booking and payment</button>
      </form>
    </section>
  );
}

export default BookingPayment;
