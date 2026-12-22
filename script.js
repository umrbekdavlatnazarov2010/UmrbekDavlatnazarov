const buyButton = document.getElementById("buyButton");
const wishButton = document.getElementById("wishButton");
const notice = document.getElementById("notice");

buyButton.addEventListener("click", () => {
  notice.textContent = "Lenovo IdeaPad 5 savatga qo‘shildi!";
});

wishButton.addEventListener("click", () => {
  const active = wishButton.dataset.active === "true";
  wishButton.dataset.active = String(!active);
  wishButton.textContent = active ? "♡ Sevimlilar" : "♥ Sevimlilarga qo‘shildi";
  notice.textContent = active
    ? "Mahsulot sevimlilardan olib tashlandi."
    : "Mahsulot sevimlilarga qo‘shildi!";
});