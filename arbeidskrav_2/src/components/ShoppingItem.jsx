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
          onChange={() => onToggleBought(item.id)}
        />

        {item.name}
      </label>

      <input
        className="quantity-input"
        type="number"
        value={item.quantity}
        onChange={(e) => onUpdateQuantity(item.id, Number(e.target.value))} //Konfererte med AI for å få produktnavn foran antall, og fikk "onChange..." fra AI da jeg sto litt fast
      />
    </li>
  );
}
