// نقرا رقم السكن من اللينك: details.html?id=2
const id = Number(new URLSearchParams(location.search).get("id"));
const home = getHomes().find(h => h.id === id);
const box = document.getElementById("details");

if (!home) {
  box.innerHTML = "<p>السكن ده مش موجود. ارجع لصفحة السكنات واختار تاني.</p>";
} else {
  // الخريطة من جوجل باسم المنطقة
  const map = "https://www.google.com/maps?output=embed&q=" + encodeURIComponent(home.area);
  box.innerHTML = `
    ${(home.images || []).map(photo).join("")}
    <h1>${safe(home.title)}</h1>
    <p class="price">${home.price} جنيه في الشهر</p>
    <p>النوع: ${safe(home.type)}</p>
    <p>المنطقة: ${safe(home.area)}</p>
    <p>${safe(home.description)}</p>
    <p>للتواصل: <a href="tel:${safe(home.phone)}">${safe(home.phone)}</a></p>
    <iframe src="${map}" title="خريطة المنطقة"></iframe>
  `;
}
