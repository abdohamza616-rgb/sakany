const form = document.getElementById("addForm");
const value = id => document.getElementById(id).value.trim();

form.addEventListener("submit", e => {
  e.preventDefault(); // منع إعادة تحميل الصفحة

  const home = {
    id: Date.now(), // رقم مختلف لكل إعلان
    title: value("title"),
    price: Number(value("price")),
    type: value("type"),
    area: value("area"),
    phone: value("phone"),
    description: value("description")
  };

  // required بيقبل المسافات، فبنتأكد إن مفيش خانة فاضية
  if (!home.title || !home.area || !home.description) {
    alert("املأ كل الخانات");
    return;
  }

  const myHomes = getMyHomes();
  myHomes.push(home);
  localStorage.setItem("myHomes", JSON.stringify(myHomes));

  location.href = "listings.html"; // نروح نشوف الإعلان
});
