// ==============================
// LOGIN
// ==============================

if(localStorage.getItem("login") !== "true"){

    alert("Silakan login terlebih dahulu.");

    window.location.href = "index.html";

}

// ==============================
// DATA
// ==============================

const dataSiswa =
JSON.parse(localStorage.getItem("dataSiswa")) || [];

const riwayat =
JSON.parse(localStorage.getItem("riwayatAbsen")) || [];

const hariIni =
new Date().toLocaleDateString("id-ID");

// ==============================
// TOTAL SISWA
// ==============================

document.getElementById("totalSiswa").innerText =
dataSiswa.length;

// ==============================
// ABSENSI HARI INI
// ==============================

const riwayatHariIni = riwayat.filter(item =>

    item.tanggal === hariIni

);

const hadir =
riwayatHariIni.filter(item => item.status === "Hadir").length;

const izin =
riwayatHariIni.filter(item => item.status === "Izin").length;

const sakit =
riwayatHariIni.filter(item => item.status === "Sakit").length;

// ==============================
// BELUM ABSEN
// ==============================

const belumAbsen = dataSiswa.filter(siswa =>

    !riwayatHariIni.some(absen =>

        absen.id == siswa.id

    )

);

document.getElementById("hadir").innerText = hadir;
document.getElementById("izin").innerText = izin;
document.getElementById("sakit").innerText = sakit;
document.getElementById("belumAbsen").innerText = belumAbsen.length;

// ==============================
// PROGRESS BAR
// ==============================

const persen = dataSiswa.length == 0
? 0
: Math.round((hadir / dataSiswa.length) * 100);

const progress = document.getElementById("progressHadir");

if(progress){

    progress.style.width = persen + "%";
    progress.innerHTML = persen + "%";

}

// ==============================
// AKTIVITAS TERBARU
// ==============================

const aktivitas = document.getElementById("aktivitas");

if(aktivitas){

    aktivitas.innerHTML = "";

    riwayatHariIni
    .slice()
    .reverse()
    .forEach(item=>{

        aktivitas.innerHTML += `

<li class="list-group-item">

<b>${item.nama}</b>

(${item.jam})

-

${item.status}

</li>

`;

    });

}

// ==============================
// HAK AKSES SISWA
// ==============================

if(localStorage.getItem("role") === "siswa"){

    const menuSiswa =
    document.getElementById("menuSiswa");

    if(menuSiswa){

        menuSiswa.style.display = "none";

    }

    const menuBelum =
    document.getElementById("menuBelumAbsen");

    if(menuBelum){

        menuBelum.style.display = "none";

    }

}
