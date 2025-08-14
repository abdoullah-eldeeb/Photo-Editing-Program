// ===== Elements =====
const saturate   = document.getElementById("saturate");
const contrast   = document.getElementById("contrast");
const brightness = document.getElementById("brightness");
const sepia      = document.getElementById("sepia");
const grayscale  = document.getElementById("grayscale");
const blur       = document.getElementById("blur");
const hueRotate  = document.getElementById("hue-rotate");

const upload     = document.getElementById("upload");
const download   = document.getElementById("download");
const img        = document.getElementById("img");

const resetBtn   = document.querySelector('span');
const imgBox     = document.querySelector('.img-box');

const canvas     = document.getElementById("canvas");
const ctx        = canvas.getContext('2d');

// ===== Reset Filters =====
function resetValue() {
  img.style.filter = 'none';
  saturate.value   = '100';
  contrast.value   = '100';
  brightness.value = '100';
  sepia.value      = '0';
  grayscale.value  = '0';
  blur.value       = '0';
  hueRotate.value  = '0';
  applyFilters(); // لإعادة الرسم بعد الريسيت
}

// ===== On Page Load =====
window.onload = () => {
  download.style.display = 'none';
  resetBtn.style.display = 'none';
  imgBox.style.display   = 'none';
};

// ===== Upload Image =====
upload.onchange = () => {
  resetValue();

  download.style.display = 'block';
  resetBtn.style.display = 'block';
  imgBox.style.display   = 'block';

  const file = new FileReader();
  file.readAsDataURL(upload.files[0]);

  file.onload = () => {
    img.src = file.result;
  };

  img.onload = () => {
    canvas.width  = img.width;
    canvas.height = img.height;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    img.style.display = "none"; // نرسم فقط على الكانفاس
  };
};

// ===== Apply Filters =====
function applyFilters() {
  ctx.filter = `
    saturate(${saturate.value}%)
    contrast(${contrast.value}%)
    brightness(${brightness.value}%)
    sepia(${sepia.value}%)
    grayscale(${grayscale.value})
    blur(${blur.value}px)
    hue-rotate(${hueRotate.value}deg)
  `;
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
}

// ===== Listen to Sliders =====
document.querySelectorAll("ul li input").forEach(filterInput => {
  filterInput.addEventListener('input', applyFilters);
});

// ===== Download Image =====
download.onclick = () => {
  download.href = canvas.toDataURL();
};

// ===== Reset Button Click =====
resetBtn.onclick = resetValue;
