function login() {

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const pesan = document.getElementById("pesan");

    pesan.style.display = "none";
    pesan.textContent = "";

    if(username === "" || password === ""){

        pesan.textContent = "Username dan Password tidak boleh kosong!";
        pesan.style.color = "#dc3545";
        pesan.style.display = "block";

        return;

    }

    // ===========================
    // LOGIN GURU
    // ===========================

    if(username === "guru" && password === "12345"){

        localStorage.setItem("login","true");
        localStorage.setItem("role","guru");

        pesan.textContent = "Login Guru berhasil!";
        pesan.style.color = "#28a745";
        pesan.style.display = "block";

        setTimeout(()=>{

            window.location.href="dashboard.html";

        },1000);

    }

    // ===========================
    // LOGIN SISWA
    // ===========================

    else if(username === "siswa" && password === "12345"){

        localStorage.setItem("login","true");
        localStorage.setItem("role","siswa");

        pesan.textContent = "Login Siswa berhasil!";
        pesan.style.color = "#28a745";
        pesan.style.display = "block";

        setTimeout(()=>{

            window.location.href="dashboard.html";

        },1000);

    }

    else{

        pesan.textContent = "Username atau Password salah!";
        pesan.style.color = "#dc3545";
        pesan.style.display = "block";

    }

}