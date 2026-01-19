import React, { useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

export default function App() {
  const [form, setForm] = useState({ name: "", contact: "", goal: "", note: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { data, error } = await supabase.from("registrations").insert([form]);

    if (error) {
      setMessage("提交失败，请重试！");
      return;
    }

    await fetch("https://formspree.io/f/your-form-id", {
      method: "POST",
      headers: { "Accept": "application/json" },
      body: new FormData(e.target)
    });

    setMessage("提交成功！");
  };

  return (
    <div className="w-full h-screen bg-cover bg-center relative" style={{ backgroundImage: "url('/bg.jpg')" }}>
      <div className="backdrop-brightness-50 w-full h-full flex flex-col items-center justify-center text-white">
        <img src="/logo.png" alt="Logo" className="w-32 mb-8" />
        <h1 className="text-4xl font-bold mb-4">加入 DK-FIT</h1>
        <p className="mb-6">训练更强、更健康、更自信</p>
        <form onSubmit={handleSubmit} className="bg-black bg-opacity-60 p-6 rounded-lg space-y-4 max-w-md w-full">
          <input name="name" onChange={handleChange} placeholder="姓名" className="w-full p-2 rounded" required />
          <input name="contact" onChange={handleChange} placeholder="电话或微信" className="w-full p-2 rounded" required />
          <input name="goal" onChange={handleChange} placeholder="报名目标（比如减脂、增肌）" className="w-full p-2 rounded" required />
          <textarea name="note" onChange={handleChange} placeholder="个人说明（可选）" className="w-full p-2 rounded" />
          <button type="submit" className="bg-yellow-400 text-black p-2 w-full font-bold rounded">提交</button>
        </form>
        {message && <p className="mt-4">{message}</p>}
      </div>
    </div>
  );
}