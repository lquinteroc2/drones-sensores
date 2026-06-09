"use client";

import { FormEvent, useState } from "react";
import { MessageCircle, Save } from "lucide-react";
import { formatWhatsAppMessage } from "@/lib/pilot";

type Lead = {
  name: string;
  company: string;
  email: string;
  blocks: number;
};

const emptyLead: Lead = {
  name: "",
  company: "",
  email: "",
  blocks: 12
};

export function ContactForm() {
  const [lead, setLead] = useState<Lead>(emptyLead);
  const [saved, setSaved] = useState(false);

  function updateLead(field: keyof Lead, value: string) {
    setLead((current) => ({
      ...current,
      [field]: field === "blocks" ? Number(value) : value
    }));
    setSaved(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.localStorage.setItem("flora-sentinel-lead", JSON.stringify({ ...lead, createdAt: new Date().toISOString() }));
    setSaved(true);
  }

  const whatsAppText = encodeURIComponent(formatWhatsAppMessage(lead.name, lead.company, lead.blocks));

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        Nombre
        <input required value={lead.name} onChange={(event) => updateLead("name", event.target.value)} />
      </label>
      <label>
        Empresa
        <input required value={lead.company} onChange={(event) => updateLead("company", event.target.value)} />
      </label>
      <label>
        Correo
        <input required type="email" value={lead.email} onChange={(event) => updateLead("email", event.target.value)} />
      </label>
      <label>
        Bloques aproximados
        <input
          type="number"
          min="1"
          max="200"
          value={lead.blocks}
          onChange={(event) => updateLead("blocks", event.target.value)}
        />
      </label>
      <div className="form-actions">
        <button className="button primary" type="submit">
          <Save size={18} aria-hidden="true" />
          Guardar lead
        </button>
        <a className="button secondary" href={`https://wa.me/?text=${whatsAppText}`} target="_blank" rel="noreferrer">
          <MessageCircle size={18} aria-hidden="true" />
          WhatsApp
        </a>
      </div>
      {saved ? <p className="saved-message">Lead guardado localmente en este navegador.</p> : null}
    </form>
  );
}
