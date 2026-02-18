export default function ShoppingItem({
  item,
  onToggleBought,
  onUpdateQuantity,
}) {
  return (
    <li className="li-shopping-item">
      <label>
        <input
          className="checkbox-input"
          type="checkbox"
          checked={item.bought}
          onChange={() => onToggleBought(item.id)} //Gjort oppdateringer her også etter denne samtalen: https://chatgpt.com/share/69944ae6-b494-8006-a297-ce6465db2fc4
        />

        {item.name}
      </label>

      <input
        className="quantity-input"
        type="number"
        value={item.quantity}
        onChange={(e) => onUpdateQuantity(item.id, Number(e.target.value))} //Konfererte med AI for å få produktnavn foran antall: https://chatgpt.com/share/69945548-fffc-8006-bde7-41916d78147d
      />
    </li>
  );
}
