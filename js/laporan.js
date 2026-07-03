let riwayatAbsen =
JSON.parse(localStorage.getItem("riwayatAbsen")) || [];

function tampilkanLaporan(){

    const tabel = document.getElementById("tabelLaporan");
    tabel.innerHTML = "";

    riwayatAbsen.forEach((item,index)=>{

        tabel.innerHTML += `
        <tr>

            <td>${index+1}</td>
            <td>${item.nama}</td>
            <td>${item.nis}</td>
            <td>${item.kelas}</td>
            <td>${item.tanggal}</td>
            <td>${item.jam}</td>

            <td>
                <span class="badge bg-success">
                    ${item.status}
                </span>
            </td>

            <td>
                <button
                class="btn btn-danger btn-sm"
                onclick="hapusData(${index})">
                🗑 Hapus
                </button>
            </td>

        </tr>
        `;
    });

}
function cariLaporan(){

    const keyword = document
    .getElementById("cari")
    .value
    .toLowerCase();

    const hasil = riwayatAbsen.filter(item=>

        item.nama.toLowerCase().includes(keyword)

        ||

        item.nis.toLowerCase().includes(keyword)

    );

    tampilkanFilter(hasil);

}

function tampilkanFilter(data){

    const tabel=document.getElementById("tabelLaporan");

    tabel.innerHTML="";

    data.forEach((item,index)=>{

        tabel.innerHTML += `
        <tr>

        <td>${index+1}</td>

        <td>${item.nama}</td>

        <td>${item.nis}</td>

        <td>${item.kelas}</td>

        <td>${item.tanggal}</td>

        <td>${item.jam}</td>

        <td>

        <span class="badge bg-success">

        ${item.status}

        </span>

        </td>

        </tr>
        `;

    });

}
function cariLaporan(){

    const keyword = document
    .getElementById("cari")
    .value
    .toLowerCase();

    const hasil = riwayatAbsen.filter(item=>

        item.nama.toLowerCase().includes(keyword)

        ||

        item.nis.toLowerCase().includes(keyword)

    );

    tampilkanFilter(hasil);

}

function tampilkanFilter(data){

    const tabel=document.getElementById("tabelLaporan");

    tabel.innerHTML="";

    data.forEach((item,index)=>{

        tabel.innerHTML += `
        <tr>

        <td>${index+1}</td>

        <td>${item.nama}</td>

        <td>${item.nis}</td>

        <td>${item.kelas}</td>

        <td>${item.tanggal}</td>

        <td>${item.jam}</td>

       <td>

<span class="badge bg-success">

${item.status}

</span>

</td>

<td>

<button
class="btn btn-danger btn-sm"
onclick="hapusData(${index})">

🗑 Hapus

</button>

</td>
<td>
<span class="badge bg-success">
    ${item.status}
</span>
</td>

<td>
<button
class="btn btn-danger btn-sm"
onclick="hapusData(${index})">

🗑 Hapus

</button>
</td>
        </tr>
      
        `;

    });

}
function exportExcel(){

    const data = JSON.parse(
        localStorage.getItem("riwayatAbsen")
    ) || [];

    if(data.length === 0){

        alert("Belum ada data absensi.");

        return;

    }

    const worksheet = XLSX.utils.json_to_sheet(data);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
        workbook,
        worksheet,
        "Absensi"
    );

    XLSX.writeFile(
        workbook,
        "Absensi_SMKN_Cibinong.xlsx"
    );

}
function exportPDF(){

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF();

    doc.setFontSize(18);

    doc.text("Laporan Absensi SMKN Cibinong",14,15);

    const data = JSON.parse(
        localStorage.getItem("riwayatAbsen")
    ) || [];

    const rows = [];

    data.forEach((item,index)=>{

        rows.push([

            index+1,

            item.nama,

            item.nis,

            item.kelas,

            item.tanggal,

            item.jam,

            item.status

        ]);

    });

    doc.autoTable({

        head:[[
            "No",
            "Nama",
            "NIS",
            "Kelas",
            "Tanggal",
            "Jam",
            "Status"
        ]],

        body:rows,

        startY:25

    });

    doc.save("Laporan_Absensi.pdf");

}
function hapusSemua(){

    if(confirm("Yakin ingin menghapus seluruh riwayat absensi?")){

        localStorage.removeItem("riwayatAbsen");

        location.reload();

    }

}
function hapusData(index){

    if(confirm("Yakin ingin menghapus data ini?")){

        riwayatAbsen.splice(index,1);

        localStorage.setItem(

            "riwayatAbsen",

            JSON.stringify(riwayatAbsen)

        );

        tampilkanLaporan();

    }

}
function tampilBelumAbsen(){

    const dataSiswa =
    JSON.parse(localStorage.getItem("dataSiswa")) || [];

    const riwayat =
    JSON.parse(localStorage.getItem("riwayatAbsen")) || [];

    const hariIni = new Date().toLocaleDateString("id-ID");

    const belumAbsen = dataSiswa.filter(siswa =>{

        return !riwayat.some(absen =>

            absen.id == siswa.id &&
            absen.tanggal == hariIni

        );

    });

    return belumAbsen;

}

tampilkanLaporan();