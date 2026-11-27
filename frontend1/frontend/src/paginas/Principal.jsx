import { useEffect, useState } from "react";
import { listProjects, createProject } from "../api/projects";

export default function Principal() {
  const [items, setItems] = useState({ content: [] });
  const [form, setForm] = useState({ titulo:"", descricao:"", area:"", requisitos:"", orcamento:0 });

  useEffect(() => {
    listProjects().then(setItems).catch(console.error);
  }, []);

  async function handleCreate(e){
    e.preventDefault();
    const payload = { ...form };
    try {
      await createProject(payload);
      const updated = await listProjects();
      setItems(updated);
      setForm({ titulo:"", descricao:"", area:"", requisitos:"", orcamento:0 });
    } catch (err) {
      alert("Falha ao criar projeto");
    }
  }

  return (
    <div className="principal">
      <h1>Projetos</h1>
      <form onSubmit={handleCreate} style={{display:'grid', gap:8, maxWidth:480}}>
        <input placeholder="Título" value={form.titulo} onChange={e=>setForm({...form, titulo:e.target.value})}/>
        <input placeholder="Descrição" value={form.descricao} onChange={e=>setForm({...form, descricao:e.target.value})}/>
        <input placeholder="Área" value={form.area} onChange={e=>setForm({...form, area:e.target.value})}/>
        <input placeholder="Requisitos" value={form.requisitos} onChange={e=>setForm({...form, requisitos:e.target.value})}/>
        <input type="number" placeholder="Orçamento" value={form.orcamento} onChange={e=>setForm({...form, orcamento:+e.target.value})}/>
        <button type="submit">Criar projeto</button>
      </form>

      <ul>
        {items.content?.map((p, i) => (
          <li key={p.id || p.projetoId || i}>
            <strong>{p.titulo}</strong> — {p.descricao}
          </li>
        ))}
      </ul>
    </div>
  );
}
