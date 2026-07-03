// ===============================
// DATA
// ===============================
if(localStorage.getItem("login") != "true"){

    window.location.href = "login.html";

}

if(localStorage.getItem("role") != "guru"){

    alert("Hanya guru yang dapat mengelola data siswa.");

    window.location.href = "dashboard.html";

}
let dataSiswa = JSON.parse(localStorage.getItem("dataSiswa")) || [];
let dataFilter = [...dataSiswa];
let indexEdit = -1;

// ===============================
// ELEMENT
// ===============================

const nis = document.getElementById("nis");
const nama = document.getElementById("nama");
const kelas = document.getElementById("kelas");
const foto = document.getElementById("foto");
const preview = document.getElementById("preview");
const tabel = document.getElementById("tabelSiswa");
const btnSimpan = document.getElementById("btnSimpan");

// ===============================
// PREVIEW FOTO
// ===============================

foto.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (e) {

        preview.src = e.target.result;

    }

    reader.readAsDataURL(file);

});

// ===============================
// TAMPILKAN DATA
// ===============================

function tampilkanData() {

    tabel.innerHTML = "";

    dataFilter.forEach((siswa, index) => {

        tabel.innerHTML += `

        <tr>

            <td>${index + 1}</td>

            <td>

                <img
                    src="${siswa.foto}"
                    width="60"
                    height="60"
                    style="border-radius:50%;object-fit:cover;">

            </td>

            <td>${siswa.nis}</td>

            <td>${siswa.nama}</td>

            <td>${siswa.kelas}</td>
            
           

<td>

<button
class="btn btn-primary btn-sm"
onclick="lihatQR(${index})">

📱 Lihat QR

</button>

</td>

<td>

<button class="btn btn-warning btn-sm"
onclick="editSiswa(${index})">

✏ Edit

</button>

<button class="btn btn-danger btn-sm"
onclick="hapusSiswa(${index})">

🗑 Hapus

</button>

</td>



        </tr>

        `;

    });

}

// ===============================
// TAMBAH DATA
// ===============================

function tambahSiswa() {

    if (
        nis.value.trim() == "" ||
        nama.value.trim() == "" ||
        kelas.value.trim() == ""
    ) {

        alert("Semua data wajib diisi!");

        return;

    }

    const file = foto.files[0];

    // Edit tanpa ganti foto
    if (indexEdit != -1 && !file) {

        simpanData(dataSiswa[indexEdit].foto);

        return;

    }

    if (!file) {

        alert("Silakan pilih foto.");

        return;

    }

    const reader = new FileReader();

    reader.onload = function (e) {

        simpanData(e.target.result);

    }

    reader.readAsDataURL(file);

}
// ===============================
// SIMPAN DATA
// ===============================

function simpanData(fotoBase64){

    const siswa = {

    id: indexEdit == -1 ? Date.now() : dataSiswa[indexEdit].id,

    nis: nis.value.trim(),

    nama: nama.value.trim(),

    kelas: kelas.value.trim(),

    foto: fotoBase64,

    status: indexEdit == -1
        ? "Belum Hadir"
        : dataSiswa[indexEdit].status

};

    if(indexEdit == -1){

        dataSiswa.push(siswa);

    }else{

        dataSiswa[indexEdit] = siswa;

        indexEdit = -1;

        btnSimpan.innerText = "Tambah";

    }

    localStorage.setItem(

        "dataSiswa",

        JSON.stringify(dataSiswa)

    );

    dataFilter = [...dataSiswa];

    tampilkanData();

    resetForm();

}

// ===============================
// EDIT DATA
// ===============================

function editSiswa(index){

    nis.value = dataSiswa[index].nis;

    nama.value = dataSiswa[index].nama;

    kelas.value = dataSiswa[index].kelas;

    preview.src = dataSiswa[index].foto;

    indexEdit = index;

    btnSimpan.innerText = "Update Data";

}

// ===============================
// HAPUS DATA
// ===============================

function hapusSiswa(index){

    if(confirm("Yakin ingin menghapus siswa ini?")){

        dataSiswa.splice(index,1);

        localStorage.setItem(

            "dataSiswa",

            JSON.stringify(dataSiswa)

        );

        dataFilter = [...dataSiswa];

        tampilkanData();

    }

}
// ===============================
// CARI SISWA
// ===============================

function cariSiswa(){

    const keyword = document
        .getElementById("cari")
        .value
        .toLowerCase();

    dataFilter = dataSiswa.filter(item =>

        item.nama.toLowerCase().includes(keyword)

        ||

        item.nis.toLowerCase().includes(keyword)

    );

    tampilkanData();

}

// ===============================
// RESET FORM
// ===============================

function resetForm(){

    nis.value = "";
    nama.value = "";
    kelas.value = "";
    foto.value = "";

    preview.src = "assets/img/user.png";

    btnSimpan.innerText = "Tambah";

    indexEdit = -1;

}

// ===============================
// VALIDASI NIS
// ===============================

function nisSudahAda(nisBaru){

    return dataSiswa.some((item,index)=>{

        if(indexEdit != -1 && index == indexEdit){
            return false;
        }

        return item.nis === nisBaru;

    });

}
function lihatQR(index){

    const siswa = dataSiswa[index];

    document.getElementById("namaQR").innerHTML = `
        <b>${siswa.nama}</b><br>
        NIS : ${siswa.nis}
    `;

    document.getElementById("qrcode").innerHTML = "";

    new QRCode(document.getElementById("qrcode"),{

        text: siswa.id.toString(),

        width:220,

        height:220

    });

    const modal = new bootstrap.Modal(
        document.getElementById("modalQR")
    );

    modal.show();

}
let qrTerakhir = null;

function lihatQR(index){

    const siswa = dataSiswa[index];

    qrTerakhir = siswa;

    document.getElementById("fotoQR").src = siswa.foto;

    document.getElementById("namaQR").innerHTML =
        siswa.nama;

    document.getElementById("kelasQR").innerHTML =
        siswa.kelas;

    document.getElementById("qrcode").innerHTML = "";

    new QRCode(
        document.getElementById("qrcode"),
        {
            text: JSON.stringify({

                id:siswa.id,

                nis:siswa.nis,

                nama:siswa.nama,

                kelas:siswa.kelas

            }),

            width:220,

            height:220
        }
    );

    new bootstrap.Modal(
        document.getElementById("modalQR")
    ).show();

}
function downloadQR(){

    const img = document.querySelector("#qrcode img");

    if(!img){

        alert("QR belum dibuat");

        return;

    }

    const link = document.createElement("a");

    link.href = img.src;

    link.download = qrTerakhir.nama + ".png";

    link.click();

}

// ===============================
// LOAD DATA
// ===============================

tampilkanData();  
