import { useState } from "react";

function EventDemo() {
  const [pesan, setPesan] = useState("");
  const [hasil, setHasil] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedMessage = pesan.trim();

    if (!trimmedMessage) {
      setHasil("Isi pesan terlebih dahulu.");
      return;
    }

    setHasil(`Pesan diterima: “${trimmedMessage}”`);
    setPesan("");
  }

  return (
    <div className="event-demo">
      <form className="event-form" onSubmit={handleSubmit}>
        <label className="field-label" htmlFor="event-message">
          Coba event onChange dan onSubmit
        </label>
        <div className="inline-form">
          <input
            className="text-field"
            id="event-message"
            value={pesan}
            onChange={(event) => setPesan(event.target.value)}
            placeholder="Tulis pesan singkat..."
          />
          <button className="small-action submit-action" type="submit">
            Kirim
          </button>
        </div>
      </form>
      <p className={`event-result${hasil ? " has-result" : ""}`} aria-live="polite">
        {hasil || "Perubahan input dan submit ditangani sebagai fungsi."}
      </p>
    </div>
  );
}

export default EventDemo;
