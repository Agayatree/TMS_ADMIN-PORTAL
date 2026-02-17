import { useState, useEffect } from "react";
import API from "../services/api";

function Inventory() {
  const [devices, setDevices] = useState([]);
  const [form, setForm] = useState({
    tid: "",
    model: "",
    manufacture: "",
    mqtt_name: "",
    bank_code: ""
  });

  const fetchDevices = async () => {
    const res = await API.get("/device/fetch");
    setDevices(res.data);
  };

  useEffect(() => {
    fetchDevices();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/device/add", form);
    fetchDevices();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Inventory</h2>

      <form onSubmit={handleSubmit}>
        <input placeholder="TID" onChange={e => setForm({...form, tid: e.target.value})} />
        <input placeholder="Model" onChange={e => setForm({...form, model: e.target.value})} />
        <input placeholder="Manufacture" onChange={e => setForm({...form, manufacture: e.target.value})} />
        <input placeholder="MQTT" onChange={e => setForm({...form, mqtt_name: e.target.value})} />
        <input placeholder="Bank Code" onChange={e => setForm({...form, bank_code: e.target.value})} />
        <button>Add</button>
      </form>

      <h3>Device List</h3>
      <ul>
        {devices.map((d) => (
          <li key={d.id}>
            {d.tid} - {d.model}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Inventory;
