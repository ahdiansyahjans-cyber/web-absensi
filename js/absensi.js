let dataSiswa = JSON.parse(
localStorage.getItem("dataSiswa")
) || [];
let riwayatAbsen = JSON.parse(
    localStorage.getItem("riwayatAbsen")
) || [];
// Koordinat Cluster Permata Sukahati
const LAT_SEKOLAH = -6.4931384;
const LNG_SEKOLAH = 106.8085225;

// Radius maksimal absensi
const RADIUS = 100;

let siswaAktif = null;
function onScanSuccess(decodedText){

    const qr = JSON.parse(decodedText);

    siswaAktif = dataSiswa.find(

        item => item.id == qr.id

    );

    if(!siswaAktif){

        alert("Siswa tidak ditemukan");

        return;

    }

    document.getElementById("foto").src =
    siswaAktif.foto;

    document.getElementById("nama").innerHTML =
    siswaAktif.nama;

    document.getElementById("nis").innerHTML =
    siswaAktif.nis;

    document.getElementById("kelas").innerHTML =
    siswaAktif.kelas;

}
const scanner = new Html5Qrcode("reader");

scanner.start(

{
facingMode:"environment"
},

{
fps:10,
qrbox:250
},

onScanSuccess

);
function absenMasuk(){

    if(!siswaAktif){

        alert("Scan QR terlebih dahulu.");

        return;

    }

    if(!navigator.geolocation){

        alert("Browser tidak mendukung GPS.");

        return;

    }

    navigator.geolocation.getCurrentPosition(

        function(pos){

            const lat = pos.coords.latitude;
            const lng = pos.coords.longitude;

            const jarak = hitungJarak(

                lat,
                lng,
                LAT_SEKOLAH,
                LNG_SEKOLAH

            );

            if(jarak > RADIUS){

                alert("❌ Anda berada di luar area sekolah.\nJarak: " + Math.round(jarak) + " meter");

                return;
            }

            // ===========================
            // SIMPAN ABSENSI
            // ===========================

            const sekarang = new Date();

            const tanggal = sekarang.toLocaleDateString("id-ID");

            const jam = sekarang.toLocaleTimeString("id-ID");

            siswaAktif.status = "Hadir";

            siswaAktif.masuk = jam;

            localStorage.setItem(
                "dataSiswa",
                JSON.stringify(dataSiswa)
            );

           const sudahAbsen = riwayatAbsen.find(item =>

    item.id == siswaAktif.id &&
    item.tanggal == tanggal

);

if(sudahAbsen){

    alert("Siswa sudah melakukan absensi hari ini.");
    return;

}

riwayatAbsen.push({

    id: siswaAktif.id,
    nama: siswaAktif.nama,
    nis: siswaAktif.nis,
    kelas: siswaAktif.kelas,
    tanggal: tanggal,
    jam: jam,
    status: "Hadir"

});
            localStorage.setItem(

                "riwayatAbsen",

                JSON.stringify(riwayatAbsen)

            );

            document.getElementById("status").innerHTML = "Hadir";

            document.getElementById("status").className = "badge bg-success";

            alert("✅ Absensi berhasil.\nJarak: " + Math.round(jarak) + " meter");

        },

        function(){

            alert("GPS gagal diakses.");

        }

    );

}
function ubahStatus(status){

    if(!siswaAktif){

        alert("Scan QR terlebih dahulu!");

        return;

    }

    let riwayatAbsen =
    JSON.parse(localStorage.getItem("riwayatAbsen")) || [];

    const tanggal = new Date().toLocaleDateString("id-ID");
    const jam = new Date().toLocaleTimeString("id-ID");

    let data = riwayatAbsen.find(item=>

        item.id===siswaAktif.id &&

        item.tanggal===tanggal

    );

    if(!data){

        data={

            id:siswaAktif.id,

            nama:siswaAktif.nama,

            nis:siswaAktif.nis,

            kelas:siswaAktif.kelas,

            tanggal,

            masuk:"-",

            pulang:"-",

            status

        };

        riwayatAbsen.push(data);

    }else{

        data.status=status;

    }

    localStorage.setItem(

        "riwayatAbsen",

        JSON.stringify(riwayatAbsen)

    );

    alert("Status berhasil diubah menjadi "+status);

}
function hitungJarak(lat1, lon1, lat2, lon2){

    const R = 6371000;

    const dLat = (lat2-lat1) * Math.PI/180;
    const dLon = (lon2-lon1) * Math.PI/180;

    const a =
        Math.sin(dLat/2)*Math.sin(dLat/2)+
        Math.cos(lat1*Math.PI/180)*
        Math.cos(lat2*Math.PI/180)*
        Math.sin(dLon/2)*
        Math.sin(dLon/2);

    const c = 2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a));

    return R*c;

}
function cekLokasi(){

    if(!navigator.geolocation){

        alert("Browser tidak mendukung GPS");

        return;

    }

    navigator.geolocation.getCurrentPosition(function(pos){

        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;

        const jarak = hitungJarak(
            lat,
            lng,
            LAT_SEKOLAH,
            LNG_SEKOLAH
        );

        if(jarak <= RADIUS){

            document.getElementById("lokasiStatus").innerHTML =
            "✅ Di area sekolah ("+Math.round(jarak)+" meter)";

        }else{

            document.getElementById("lokasiStatus").innerHTML =
            "❌ Di luar sekolah ("+Math.round(jarak)+" meter)";

        }

    });

}

    
