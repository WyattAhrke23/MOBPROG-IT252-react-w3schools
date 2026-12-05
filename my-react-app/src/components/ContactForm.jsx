import { useState, useRef } from "react";

export default function ContactForm() {
  const nameRef = useRef(null);
  const [form, setForm] = useState({
    name: "", email: "", topic: "hello", message: "", subscribe: false, contact: "email",
  });

  const change = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const submit = (e) => {
    e.preventDefault();
    alert(JSON.stringify(form, null, 2));
    setForm({ ...form, name: "", email: "", message: "" });
    nameRef.current.focus();
  };

  return (
    <form onSubmit={submit}>
      <input ref={nameRef} name="name" placeholder="Name" value={form.name} onChange={change} required />
      <input name="email" type="email" placeholder="Email" value={form.email} onChange={change} required />
      <select name="topic" value={form.topic} onChange={change}>
        <option value="hello">Say hello</option>
        <option value="work">Work</option>
      </select>
      <textarea name="message" placeholder="Message" value={form.message} onChange={change} />
      <label><input type="checkbox" name="subscribe" checked={form.subscribe} onChange={change} /> Subscribe</label>
      <label><input type="radio" name="contact" value="email" checked={form.contact === "email"} onChange={change} /> Email</label>
      <label><input type="radio" name="contact" value="phone" checked={form.contact === "phone"} onChange={change} /> Phone</label>
      <button type="submit">Send</button>
    </form>
  );
}