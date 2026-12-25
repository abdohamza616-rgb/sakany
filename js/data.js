// السكنات التجريبية (بيانات ثابتة)
const defaultHomes = [
  { id: 1, title: "سرير في شقة طلبة", price: 800, type: "سرير", area: "أرض سلطان، المنيا", phone: "01000000001", description: "قريب من المواصلات، وفيه واي فاي." },
  { id: 2, title: "أوضة مفروشة", price: 1500, type: "أوضة", area: "شارع طه حسين، المنيا", phone: "01000000002", description: "أوضة لطالبين، مفروشة بالكامل." },
  { id: 3, title: "شقة 3 أوض", price: 4000, type: "شقة", area: "المنيا الجديدة", phone: "01000000003", description: "تنفع لـ 6 طلاب." },
  { id: 4, title: "سرير في أوضة مزدوجة", price: 950, type: "سرير", area: "حي جنوب، المنيا", phone: "01000000004", description: "هادي ومناسب للمذاكرة." }
];

// الإعلانات اللي ضافها صاحب السكن من المتصفح
function getMyHomes() {
  return JSON.parse(localStorage.getItem("myHomes") || "[]");
}

// كل السكنات = التجريبية + المضافة
function getHomes() {
  return defaultHomes.concat(getMyHomes());
}

// عشان لو حد كتب كود HTML في الفورم يظهر كنص عادي
function safe(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}
