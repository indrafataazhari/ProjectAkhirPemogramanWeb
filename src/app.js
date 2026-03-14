document.addEventListener("alpine:init", () => {
  Alpine.data("product", () => ({
    items: [
      { id: 1, name: "Americano", img: "1.jpg", price: 10000 },
      { id: 2, name: "Coffe Latte", img: "2.jpg", price: 19000 },
      { id: 3, name: "Matcha Latte", img: "3.jpg", price: 15000 },
      { id: 4, name: "Espresso", img: "4.jpg", price: 15000 },
      { id: 5, name: "Cappuccino", img: "5.jpg", price: 25000 },
      { id: 6, name: "Vanilla Latte", img: "6.jpg", price: 25000 },
      { id: 7, name: "Arabic Coffe", img: "7.jpg", price: 22000 },
    ],
  }));
});
