function submitForm() {
    let name = document.getElementById("name").value;
    let ttl = document.getElementById("tgl").value;
    let gender = document.querySelector("input[name='gender']:checked")?.value || "";
    let pesan = document.getElementById("pesan").value;

    document.getElementById("outName").innerText = name;
    document.getElementById("outTTL").innerText = ttl;
    document.getElementById("outGender").innerText = gender;
    document.getElementById("outPesan").innerText = pesan;

    return false;
}
