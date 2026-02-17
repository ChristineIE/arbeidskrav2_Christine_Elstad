import { useState } from "react";

export default function AddForm({ onAddItem }) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    //Har diskutert funksjonen med AI da jeg sto fast. Se dialog i vedlagt dokument.
    e.preventDefault();

    const qty = Number(quantity);

    if (!name.trim() || qty <= 0) {
      setError("Legg til gyldig vare og antall.");
      return;
    }

    onAddItem(name.trim(), qty);
    setName("");
    setQuantity("");
    setError("");
  }

  return (
    <form onSubmit={handleSubmit} className="shopping-form">
      <label class="form-label">
        Vare:
        <input
          className="add-product-input"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      <label class="form-label">
        Antall:
        <input
          className="add-product-input"
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
      </label>

      <button type="submit" className="submit-button">
        Legg til
      </button>

      {error && <p>{error}</p>}
    </form>
  );
}
