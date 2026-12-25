const form = document.getElementById("addForm");
const value = id => document.getElementById(id).value.trim();

form.addEventListener("submit", async e => {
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

  const files = Array.from(document.getElementById("images").files);
  if (files.length > 3) {
    alert("اختار 3 صور بس");
    return;
  }

  try {
    home.images = await Promise.all(files.map(shrink)); // نصغر كل الصور
    const myHomes = getMyHomes();
    myHomes.push(home);
    localStorage.setItem("myHomes", JSON.stringify(myHomes));
    location.href = "listings.html"; // نروح نشوف الإعلان
  } catch (error) {
    alert("الصورة مش مقروءة أو مساحة التخزين اتملت");
  }
});

// نصغر الصورة عشان مساحة localStorage صغيرة
function shrink(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 700 / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL("image/jpeg", 0.7)); // الصورة كنص
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
}
