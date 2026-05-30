
window.onload=function(){
    setTimeout(()=>{
        document.getElementById("loader").style.display="none";
    },1500);
}

// Mengatur transisi halaman dan indikator tombol
function showPage(pageId) {
    // 1. Sembunyikan semua section
    const sections = document.querySelectorAll('.section');
    sections.forEach(sec => sec.classList.remove('active'));

    // 2. Tampilkan section yang dituju
    const targetSection = document.getElementById(pageId);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // 3. Update indikator kelas "active" pada navigasi
    const buttons = document.querySelectorAll('nav button');
    buttons.forEach(btn => {
        btn.classList.remove('active');
        // Mencocokkan atribut onclick dengan parameter pageId
        if (btn.getAttribute('onclick').includes(pageId)) {
            btn.classList.add('active');
        }
    });
}

// Logika fungsi untuk fitur Mini User Testing
function rate(value) {
    const resultElement = document.getElementById('result');
    
    if (value === 1) {
        resultElement.textContent = "Terima kasih atas masukannya. Kami akan memperbaiki UI/UX platform ini.";
        resultElement.style.color = "#E11D48"; // Merah
    } else if (value === 2) {
        resultElement.textContent = "Terima kasih! Kami akan terus meningkatkan kemudahan platform ini.";
        resultElement.style.color = "#D97706"; // Oranye
    } else if (value === 3) {
        resultElement.textContent = "Luar biasa! Senang mengetahui Anda merasa platform ini intuitif.";
        resultElement.style.color = "#10B981"; // Hijau
    }
}