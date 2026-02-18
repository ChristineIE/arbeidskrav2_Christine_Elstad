import { useState } from "react";
import "./App.css";
import ShoppingList from "./components/ShoppingList";
import AddForm from "./components/AddForm";
import ShoppingItem from "./components/ShoppingItem";

function App() {
  const [items, setItems] = useState([
    { id: 1, name: "Melk", quantity: 2, bought: true },
    { id: 2, name: "Egg", quantity: 6, bought: false },
  ]);

  function toggleBought(id) {
    //Konferert med AI her for å få checkbox klikkbar. https://chatgpt.com/share/69944ae6-b494-8006-a297-ce6465db2fc4
    setItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, bought: !item.bought } : item,
      ),
    );
  }

  function updateQuantity(id, newQuantity) {
    if (newQuantity <= 0) return;

    setItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item,
      ),
    );
  }

  function addItem(name, quantity) {
    setItems((items) => [
      {
        id: Date.now(), //Konferert med AI. Finner ikke igjen samtalen, men fikk hjelp til å lage denne funksjonen da jeg sto fast ved Date.now.
        name,
        quantity,
        bought: false,
      },
      ...items,
    ]);
  }

  return (
    <main className="app-container">
      <h1 className="h1-title">Handleliste</h1>
      <AddForm onAddItem={addItem} />
      <ShoppingList
        items={items}
        onToggleBought={toggleBought}
        onUpdateQuantity={updateQuantity}
      />
    </main>
  );
}

export default App;
