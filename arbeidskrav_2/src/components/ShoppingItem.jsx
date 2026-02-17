export default function ShoppingItem({
  item,
  onToggleBought,
  onUpdateQuantity,
}) {
  return (
    <li>
      {item.name}

      <input
        type="number"
        value={item.quantity}
        onChange={(e) => onUpdateQuantity(item.id, Number(e.target.value))} //Konfererte med AI for å få produktnavn foran antall, og fikk "onChange..." fra AI da jeg sto litt fast
      />

      <input
        type="checkbox"
        checked={item.bought}
        onChange={() => onToggleBought(item.id)}
      />
    </li>
  );
}
