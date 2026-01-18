import React, { useEffect, useState } from 'react';
import { useAuth } from '../AuthContext.jsx';

const API_BASE = 'http://localhost:3000/api';

export default function BookingPage() {
  const { token } = useAuth();
  const [services, setServices] = useState([]);
  const [serviceId, setServiceId] = useState('');
  const [stylistId, setStylistId] = useState('');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const loadServices = async () => {
      try {
        const res = await fetch(`${API_BASE}/services`);
        const data = await res.json();
        if (!res.ok) {
          setMessage('Nem sikerült betölteni a szolgáltatásokat');
          return;
        }
        setServices(data);
        if (data.length > 0) {
          setServiceId(String(data[0].service_id));
        }
      } catch (err) {
        setMessage('Hálózati hiba (szolgáltatások)');
      }
    };
    loadServices();
  }, []);

  const handleBook = async (e) => {
    e.preventDefault();
    setMessage('');

    if (!serviceId || !stylistId || !date || !startTime || !endTime) {
      setMessage('Minden mező kitöltése kötelező');
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/appointments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          service_id: serviceId,
          stylist_id: stylistId,
          appointment_date: date,
          start_time: startTime,
          end_time: endTime
        })
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage(data.message || 'Hiba foglaláskor');
        return;
      }
      setMessage('Foglalás sikeres');
    } catch (err) {
      setMessage('Hálózati hiba (foglalás)');
    }
  };

  return (
    <div>
      <h2>Időpontfoglalás</h2>
      <form onSubmit={handleBook}>
        <div>
          <label>Szolgáltatás:<br />
            <select
              value={serviceId}
              onChange={(e) => setServiceId(e.target.value)}
            >
              {services.map((s) => (
                <option key={s.service_id} value={s.service_id}>
                  {s.name} ({s.duration_minutes} perc, {s.price} Ft)
                </option>
              ))}
            </select>
          </label>
        </div>
        <div>
          <label>Fodrász ID (egyszerű):<br />
            <input
              type="number"
              value={stylistId}
              onChange={(e) => setStylistId(e.target.value)}
              placeholder="pl. 1"
            />
          </label>
        </div>
        <div>
          <label>Dátum:<br />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </label>
        </div>
        <div>
          <label>Kezdés:<br />
            <input
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
            />
          </label>
        </div>
        <div>
          <label>Befejezés:<br />
            <input
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
            />
          </label>
        </div>
        <button type="submit">Foglalás</button>
      </form>
      {message && <div className="message">{message}</div>}
    </div>
  );
}
