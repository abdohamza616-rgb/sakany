const list = document.getElementById("list");
const maxPrice = document.getElementById("maxPrice");
const type = document.getElementById("type");

function showHomes() {
  // نفلتر بالسعر والنوع (الخانة الفاضية معناها من غير فلتر)
  const result = getHomes().filter(h =>
    (maxPrice.value === "" || h.price <= Number(maxPrice.value)) &&
    (type.value === "" || h.type === type.value)
  );

  // نعمل كارت لكل سكن
  list.innerHTML = result.map(h => `
    <div class="card">
      ${h.images ? photo(h.images[0] || "") : ""}
      <h2>${safe(h.title)}</h2>
      <p class="price">${h.price} جنيه في الشهر</p>
      <p>النوع: ${safe(h.type)}</p>
      <p>${safe(h.area)}</p>
      <a class="btn" href="details.html?id=${h.id}">التفاصيل</a>
    </div>
  `).join("");

  if (result.length === 0) {
    list.innerHTML = "<p>مفيش سكن بالمواصفات دي. جرّب تزود السعر أو تغير النوع.</p>";
  }
}

// كل ما الفلتر يتغير نعرض من جديد
maxPrice.addEventListener("input", showHomes);
type.addEventListener("change", showHomes);
showHomes();
