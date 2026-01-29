// 1 ci tap
document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        console.log("ENTER");
    }
});




// 3 cu tap
let form = document.getElementById("myForm");

form.addEventListener("submit", function (e) {
    e.preventDefault(); 

    let name = document.getElementById("name").value;
    let comment = document.getElementById("comment").value;

    let age = document.getElementById("age").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    console.log("Ad:", name);
    console.log("Şərh:", comment);
    console.log("Yaş:", age);
    console.log("Email:", email);

    if (password.length > 5) {
        console.log("İcazə verildi");
    } else {
        console.log("Giriş qadağandır");
    }
});

