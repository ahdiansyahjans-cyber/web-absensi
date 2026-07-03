const dataSiswa =
JSON.parse(localStorage.getItem("dataSiswa")) || [];

const riwayat =
JSON.parse(localStorage.getItem("riwayatAbsen")) || [];

const hariIni =
new Date().toLocaleDateString("id-ID");
// Harus login
if(localStorage.getItem("login") !== "true"){

    alert("Silakan login terlebih dahulu.");

    window.location.href = "index.html"; // atau login.html

}

// Hanya guru yang boleh membuka
if(localStorage.getItem("role") !== "guru"){

    alert("Akses ditolak! Halaman ini hanya dapat diakses oleh guru.");

    window.location.href = "dashboard.html";

}
const belumAbsen = dataSiswa.filter(siswa=>{

    return !riwayat.some(absen=>

        absen.id==siswa.id &&
        absen.tanggal==hariIni

    );

});

const tabel =
document.getElementById("tabelBelum");

belumAbsen.forEach((item,index)=>{

    tabel.innerHTML +=`

<tr>

<td>${index+1}</td>

<td>

<img
src="${item.foto}"
width="60"
height="60"
style="border-radius:50%;object-fit:cover;">

</td>

<td>${item.nis}</td>

<td>${item.nama}</td>

<td>${item.kelas}</td>

<td>

<span class="badge bg-danger">

Belum Absen

</span>

</td>

</tr>

`;

});