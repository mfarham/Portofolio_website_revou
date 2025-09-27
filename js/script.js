
// Form Handling & Greeting
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let message = document.getElementById("message").value.trim();
  let output = document.getElementById("formOutput");

  // Validasi sederhana
  if (!name || !email || !phone || !message) {
    alert("⚠️ Semua field wajib diisi!");
    return;
  }

  // Greeting di Home section
  document.getElementById("greeting").innerText = `Hi, ${name}`;

  // Tampilkan hasil form
  output.innerHTML = `
    ✅ Pesan berhasil dikirim! <br>
    <b>Nama:</b> ${name} <br>
    <b>Email:</b> ${email} <br>
    <b>Phone:</b> ${phone} <br>
    <b>Message:</b> ${message}
  `;

  // Reset form
  document.getElementById("contactForm").reset();
});
