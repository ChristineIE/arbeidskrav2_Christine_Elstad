import { useState } from "react";

export default function AddForm({ onAddItem }) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    //Konferert med AI om denne funksjonen. Slet med å få ulike feilmeldinger basert på om vare eller produkt eller begge manglet: https://chatgpt.com/share/699566ab-ae84-8006-a3db-bc25810af715
    e.preventDefault();

    const qty = Number(quantity); //Diskutert koden under med ChatGPT da jeg så meg blind på koden: https://chatgpt.com/share/69944d1b-dc54-8006-863a-b21789fe5708

    if (!name.trim() && qty <= 0) {
      setError("Legg til vare og antall.");
      return;
    }

    if (!name.trim()) {
      setError("Legg til vare.");
      return;
    }

    if (!quantity || qty <= 0) {
      setError("Legg til antall.");
      return;
    }

    onAddItem(name.trim(), qty);
    setName("");
    setQuantity("");
    setError("");
  }

  return (
    <form onSubmit={handleSubmit} className="shopping-form">
      <label className="form-label">
        Vare:
        <input
          className="add-product-input"
          type="text"
          placeholder="Egg"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      <label className="form-label">
        Antall:
        <input
          className="add-product-input"
          type="number"
          placeholder="2"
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
