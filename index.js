let pasta = document.querySelector(".pasta");
let showpasta = function(){
    let pastainfo = [
  { name: "Chicken Alfredo Pasta", img: "restaurants/pasta1.jpg", price: "75 EG", old: "120" },
  { name: "Creamy Mushroom Pasta", img: "restaurants/pasta2.jpg", price: "80 EG", old: "130" },
  { name: "Spicy Red Sauce Pasta", img: "restaurants/pasta3.jpg", price: "65 EG", old: "110" },
  { name: "Cheesy Pasta Mix", img: "restaurants/pasta4.png", price: "90 EG", old: "140" },
];

    document.body.innerHTML = `
   <nav class="navbar navbar-expand-lg  sticky-top px-4">
    <div class="container-fluid">
        <a class="navbar-brand fw-bold ">Smart Food</a>

        <div class="collapse navbar-collapse">
            <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                <li class="nav-item"><a class="nav-link home fw-bold">Home</a></li>
                <li class="nav-item"><a class="nav-link">Impact</a></li>
                <li class="nav-item"><a class="nav-link">Contacts</a></li>
                <li class="nav-item"><a class="nav-link">About Us</a></li>
                 
            </ul>

            <button class="btn btn-dark rounded-pill me-3 back">Back To</button>

              <div onclick="showCart()" 
     class="cart-icon">

  <i class="fa-solid fa-cart-shopping"></i>

  <span id="cartCount">0</span>
</div>
           
        </div>
    </div>
</nav>
<br>

    <!-- HERO عريض -->
    <div class="container p-3">
     
        <div class="hero-box text-white d-flex flex-column justify-content-end p-4"
             style="height:570px; background-size:cover; background-position:center;
             border-radius:15px"
             id="heroBox">

            <h1 style="font-size:60px; font-weight:800; line-height:1.2;">
    Pasta Cup
</h1>

<div class="mb-3" style="font-size:22px;">
    ⭐⭐⭐⭐☆
    <span style="font-size:18px;">(4.0)</span>
</div>

<div class="bg-dark bg-opacity-75 p-3 rounded" style="font-size:20px; width:fit-content;">
    ⏳ Offer ends in <span id="timer">02:00:00</span>
</div>

        </div>
    </div>

    <!-- الكروت -->
    <section class="container my-5">
        <div class="row g-4" id="row"></div>
    </section>
    

</hr>
<section class="container my-5">
    <h2 class="fw-bold mb-4 text-center">Other Parteners</h2>

    <div class="row g-4">

        <div class="col-md-4">
    <div class="card h-100">

        <img src="partener/kofta.jpg" 
         class="card-img-top">
         

        <div class="card-body">

           
             <div class="text-center">
               <h3 class="card-title">Freka</h3>
               
            <p class="card-text text-muted">Delicious Shawrma </p>
             </div>
              <br>
            
             <div class="d-flex justify-content-center align-items-center">
              
               <p class="btn btn-success  Freka  w-50">
                Save Food
            </p>
             </div>
           
        </div>
    </div>
</div>
<div class="col-md-4">
    <div class="card h-100">

        <img src="partener/pizza.jpg"
             class="card-img-top">

       <div class="card-body">

           
             <div class="text-center">
               <h3 class="card-title">pizza hut</h3>
               
            <p class="card-text text-muted">Delicious pizza </p>
             </div>
              <br>
            
             <div class="d-flex justify-content-center align-items-center">
              
               <p class="btn btn-success pizza w-50">
                Save Food
            </p>
             </div>
           
        </div>
    </div>
</div>
</div>
</section>
<section class="cta text-center text-white p-5">
    <h2 class="fw-bold mb-3">Join Zero Waste</h2>
    <p class="mb-4">Every meal matters</p>

    <button class="btn btn-light rounded-pill px-4 me-2">Start</button>
    <button class="btn btn-outline-light rounded-pill px-4">Donate</button>
</section>
<!-- Footer -->
<footer class="text-center p-4 bg-light">
    <p>© Smart Food 2026</p>
</footer>
    `;
    let Freka = document.querySelector(".Freka");
    Freka.onclick = function(){
        showfreka();
    }
    let pizza = document.querySelector(".pizza");
    pizza.onclick = function(){
        showpizza();
    }

    // صورة الهيرو
    let heroBox = document.getElementById("heroBox");
    heroBox.style.backgroundImage = "url('restaurants/pasta2poster.jpg')";
   let back = document.querySelector(".back");
   back.onclick = function(){
    window.location.href = "index.html";
   }
    let row = document.getElementById("row");

    for (let i = 0; i < pastainfo.length; i++) {
        row.innerHTML += `
        <div class="col-md-4">
            <div class="card h-100">

                <img src="${pastainfo[i].img}" class="card-img-top">

                <div class="card-body">
                    <span class="badge bg-danger mb-2">Only 4 left</span>

                    <h5 class="card-title">${pastainfo[i].name}</h5>
                    <p class="card-text text-muted">Delicious Pasta</p>

                    <p>
                        <span class="text-muted text-decoration-line-through">${pastainfo[i].old} EG</span>
                        <span class="fw-bold text-dark">${pastainfo[i].price}</span>
                    </p>
                       <div class="d-flex gap-2">
                <button class="btn btn-primary w-100" onclick="addToCart('Pizza', 120)">Add To Cart</button>
                <button class="btn Donate btn-success">Donate</button>
            </div>
                   
                </div>
            </div>
        </div> 
        `;
        let Donate = document.querySelectorAll(".Donate");
for(let i =0; i<Donate.length;i++){
Donate[i].onclick = function(){
    document.body.innerHTML = "";
}
}
    }

    // countdown
    let time = 7200;

    setInterval(() => {
        let hours = Math.floor(time / 3600);
        let minutes = Math.floor((time % 3600) / 60);
        let seconds = time % 60;

        document.getElementById("timer").innerHTML =
            `${hours}:${minutes}:${seconds}`;

        if (time > 0) time--;
    }, 1000);
}
pasta.onclick = function(){
    showpasta();
}



//freka
  let Freka = document.querySelector(".Freka");
let showfreka = function(){
    let Frekainfo = [
  { name: "Chicken Shawarma Wrap", img: "restaurants/shawrma.jpg", price: "50 EG", old: "80" },
  { name: "Beef Shawarma Sandwich", img: "restaurants/sandwich.jpg", price: "60 EG", old: "95" },
  { name: "Spicy Shawarma Roll", img: "restaurants/sharwma2.jpg", price: "70 EG", old: "110" },
];

    document.body.innerHTML = `
   <nav class="navbar navbar-expand-lg  sticky-top px-4">
    <div class="container-fluid">
        <a class="navbar-brand fw-bold ">Smart Food</a>

        <div class="collapse navbar-collapse">
            <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                <li class="nav-item"><a class="nav-link home fw-bold">Home</a></li>
                <li class="nav-item"><a class="nav-link">Impact</a></li>
                <li class="nav-item"><a class="nav-link">Contacts</a></li>
                <li class="nav-item"><a class="nav-link">About Us</a></li>
            </ul>

            <button class="btn btn-dark rounded-pill me-3 back">Back To </button>
<div onclick="showCart()" 
     class="cart-icon">

  <i class="fa-solid fa-cart-shopping"></i>

  <span id="cartCount">0</span>
</div>
           
        </div>
    </div>
</nav>
<br>

    <!-- HERO عريض -->
    <div class="container p-3">
     
        <div class="hero-box text-white d-flex flex-column justify-content-end p-4"
             style="height:570px; background-size:cover; background-position:center;
             border-radius:15px"
             id="heroBox">

            <h1 style="font-size:60px; font-weight:800; line-height:1.2;">
    Pasta Cup
</h1>

<div class="mb-3" style="font-size:22px;">
    ⭐⭐⭐⭐☆
    <span style="font-size:18px;">(4.0)</span>
</div>

<div class="bg-dark bg-opacity-75 p-3 rounded" style="font-size:20px; width:fit-content;">
    ⏳ Offer ends in <span id="timer">02:00:00</span>
</div>

        </div>
    </div>

    <!-- الكروت -->
    <section class="container my-5">
        <div class="row g-4" id="row"></div>
    </section>
    
<section class="container my-5">
    <h2 class="fw-bold mb-4 text-center">Other Parteners</h2>

    <div class="row g-4">

        <div class="col-md-4">
    <div class="card h-100">

        <img src="partener/pasta.jpg"
             class="card-img-top">

        <div class="card-body">

           
             <div class="text-center">
               <h3 class="card-title">pasta cup</h3>
               
            <p class="card-text text-muted">Delicious pasta </p>
             </div>
              <br>
            
             <div class="d-flex justify-content-center align-items-center">
              
               <p class="btn btn-success pasta w-50">
                Save Food
            </p>
             </div>
           
        </div>
    </div>
</div>
<div class="col-md-4">
    <div class="card h-100">

        <img src="partener/pizza.jpg"
             class="card-img-top">

       <div class="card-body">

           
             <div class="text-center">
               <h3 class="card-title">pizza hut</h3>
               
            <p class="card-text text-muted">Delicious pizza </p>
             </div>
              <br>
            
             <div class="d-flex justify-content-center align-items-center">
              
               <p class="btn btn-success pizza w-50">
                Save Food
            </p>
             </div>
           
        </div>
    </div>
</div>
</div>
</section>
<section class="cta text-center text-white p-5">
    <h2 class="fw-bold mb-3">Join Zero Waste</h2>
    <p class="mb-4">Every meal matters</p>

    <button class="btn btn-light rounded-pill px-4 me-2">Start</button>
    <button class="btn btn-outline-light rounded-pill px-4">Donate</button>
</section>
<!-- Footer -->
<footer class="text-center p-4 bg-light">
    <p>© Smart Food 2026</p>
</footer>
    `;
    let pasta = document.querySelector(".pasta");
 pasta.onclick = function(){
    showpasta();
}

let pizza = document.querySelector(".pizza");
pizza.onclick = function(){
    showpizza();
}
    // صورة الهيرو
    let heroBox = document.getElementById("heroBox");
    heroBox.style.backgroundImage = "url('restaurants/sandwichposter.jpg')";
    let back = document.querySelector(".back");
   back.onclick = function(){
    window.location.href = "index.html";
   }
    let row = document.getElementById("row");

    for (let i = 0; i < Frekainfo.length; i++) {
        row.innerHTML += `
        <div class="col-md-4">
            <div class="card h-100">

                <img src="${Frekainfo[i].img}" class="card-img-top">

                <div class="card-body">
                    <span class="badge bg-danger mb-2">Only 4 left</span>

                    <h5 class="card-title">${Frekainfo[i].name}</h5>
                    <p class="card-text text-muted">Delicious Pasta</p>

                    <p>
                        <span class="text-muted text-decoration-line-through">${Frekainfo[i].old} EG</span>
                        <span class="fw-bold text-dark">${Frekainfo[i].price}</span>
                    </p>
                       <div class="d-flex gap-2">
                <button class="btn btn-primary w-100" onclick="addToCart('Pizza', 120)">Add To Cart</button>
                <button class="btn Donate btn-success">Donate</button>
            </div>
                   
                </div>
            </div>
        </div>`;
        let Donate = document.querySelectorAll(".Donate");
for(let i =0; i<Donate.length;i++){
Donate[i].onclick = function(){
    document.body.innerHTML = "";
}
}
    }

    // countdown
    let time = 7200;

    setInterval(() => {
        let hours = Math.floor(time / 3600);
        let minutes = Math.floor((time % 3600) / 60);
        let seconds = time % 60;

        document.getElementById("timer").innerHTML =
            `${hours}:${minutes}:${seconds}`;

        if (time > 0) time--;
    }, 1000);
   
}

Freka.onclick = function(){
    showfreka();

   
}



//pizza
let pizza = document.querySelector(".pizza");

let showpizza = function(){
   let pizzainfo = [
  { name: "Margherita Pizza", img: "restaurants/pizza1.jpg", price: "85 EG", old: "130" },
  { name: "Chicken Ranch Pizza", img: "restaurants/pizza2.jpg", price: "95 EG", old: "150" },
  { name: "Pepperoni Pizza", img: "restaurants/pizza3.jpg", price: "110 EG", old: "170" },
  { name: "Veggie Supreme Pizza", img: "restaurants/pizza4.jpg", price: "80 EG", old: "125" },
];
    document.body.innerHTML = `
   <nav class="navbar navbar-expand-lg  sticky-top px-4">
    <div class="container-fluid">
        <a class="navbar-brand fw-bold ">Smart Food</a>

        <div class="collapse navbar-collapse">
            <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                <li class="nav-item"><a class="nav-link home  fw-bold">Home</a></li>
                <li class="nav-item"><a class="nav-link">Impact</a></li>
                <li class="nav-item"><a class="nav-link">Contacts</a></li>
                <li class="nav-item"><a class="nav-link">About Us</a></li>
            </ul>

            <button class="btn btn-primary rounded-pill me-3 back">Back To</button>
           <div onclick="showCart()" 
     class="cart-icon">

  <i class="fa-solid fa-cart-shopping"></i>

  <span id="cartCount">0</span>
</div>
           
        </div>
    </div>
</nav>
<br>

    <!-- HERO عريض -->
    <div class="container p-3">
     
        <div class="hero-box text-white d-flex flex-column justify-content-end p-4"
             style="height:570px; background-size:cover; background-position:center;
             border-radius:15px"
             id="heroBox">

            <h1 style="font-size:60px; font-weight:800; line-height:1.2;">
   Pizza Hut
</h1>

<div class="mb-3" style="font-size:22px;">
    ⭐⭐⭐⭐☆
    <span style="font-size:18px;">(4.0)</span>
</div>

<div class="bg-dark bg-opacity-75 p-3 rounded" style="font-size:20px; width:fit-content;">
    ⏳ Offer ends in <span id="timer">02:00:00</span>
</div>

        </div>
    </div>

    <!-- الكروت -->
    <section class="container my-5">
        <div class="row g-4" id="row"></div>
   
</hr>
<section class="container my-5">
    <h2 class="fw-bold mb-4 text-center">Other Parteners</h2>

    <div class="row g-4">

        <div class="col-md-4">
    <div class="card h-100">

        <img src="partener/kofta.jpg" 
         class="card-img-top">
         

        <div class="card-body">

           
             <div class="text-center">
               <h3 class="card-title">Freka</h3>
               
            <p class="card-text text-muted">Delicious Shawrma </p>
             </div>
              <br>
            
             <div class="d-flex justify-content-center align-items-center">
              
               <p class="btn btn-success  Freka  w-50">
                Save Food
            </p>
             </div>
           
        </div>
    </div>
</div>
<div class="col-md-4">
    <div class="card h-100">

        <img src="partener/pasta.jpg"
             class="card-img-top">

        <div class="card-body">

           
             <div class="text-center">
               <h3 class="card-title">pasta cup</h3>
               
            <p class="card-text text-muted">Delicious pasta </p>
             </div>
              <br>
            
             <div class="d-flex justify-content-center align-items-center">
              
               <p class="btn btn-success pasta w-50">
                Save Food
            </p>
             </div>
           
        </div>
    </div>
</div>
</div>
</section>
</hr>
<section class="cta text-center text-white p-5">
    <h2 class="fw-bold mb-3">Join Zero Waste</h2>
    <p class="mb-4">Every meal matters</p>

    <button class="btn btn-light rounded-pill px-4 me-2">Start</button>
    <button class="btn btn-outline-light rounded-pill px-4">Donate</button>
</section>
<!-- Footer -->
<footer class="text-center p-4 bg-light">
    <p>© Smart Food 2026</p>
</footer>
    `;
    let pasta = document.querySelector(".pasta");
    pasta.onclick = function(){
    showpasta();
}
 let Freka = document.querySelector(".Freka");
    Freka.onclick = function(){
    showfreka();
}


    // صورة الهيرو
    let heroBox = document.getElementById("heroBox");
    heroBox.style.backgroundImage = "url('restaurants/pizzaposter.jpg')";
   let back = document.querySelector(".back");
   back.onclick = function(){
    window.location.href = "index.html";
   }
    let row = document.getElementById("row");

    for (let i = 0; i < pizzainfo.length; i++) {
        row.innerHTML += `
        <div class="col-md-4">
            <div class="card h-100">

                <img src="${pizzainfo[i].img}" class="card-img-top">

                <div class="card-body">
                    <span class="badge bg-danger mb-2">Only 4 left</span>

                    <h5 class="card-title">${pizzainfo[i].name}</h5>
                    <p class="card-text text-muted">Delicious Pasta</p>

                    <p>
                        <span class="text-muted text-decoration-line-through">${pizzainfo[i].old} EG</span>
                        <span class="fw-bold text-dark">${pizzainfo[i].price}</span>
                    </p>
                       <div class="d-flex gap-2">
                <button class="btn btn-primary w-100" onclick="addToCart('Pizza', 120)">Add To Cart</button>
                <button class="btn Donate btn-success">Donate</button>
            </div>
                   
                </div>
            </div>
        </div>
        
        `;
        let Donate = document.querySelectorAll(".Donate");
for(let i =0; i<Donate.length;i++){
Donate[i].onclick = function(){
    document.body.innerHTML = "";
}
}
    }

    // countdown
    let time = 7200;

    setInterval(() => {
        let hours = Math.floor(time / 3600);
        let minutes = Math.floor((time % 3600) / 60);
        let seconds = time % 60;

        document.getElementById("timer").innerHTML =
            `${hours}:${minutes}:${seconds}`;

        if (time > 0) time--;
    }, 1000);
}
pizza.onclick = function(){
    showpizza();
}

document.addEventListener("click", function(e){

  if (e.target.classList.contains("home")) {
    location.reload();
  }

});






document.addEventListener("click", function (e) {

  if (e.target.classList.contains("Donate")) {

    document.body.innerHTML = `

    <nav class="navbar navbar-expand-lg sticky-top px-4 shadow-sm ">
      <div class="container-fluid">
        <a class="navbar-brand fw-bold">Smart Food</a>

        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item"><a class="nav-link fw-bold">Marketplace</a></li>
          <li class="nav-item"><a class="nav-link">Impact</a></li>
          <li class="nav-item"><a class="nav-link">Recipes</a></li>
          <li class="nav-item"><a class="nav-link">Community</a></li>
        </ul>

        <button id="backBtn" class="btn btn-outline-dark rounded-pill px-3">
          ⬅ Go Back
        </button>
      </div>
    </nav>

    <div class="container my-4 text-center">
      <h2 class="fw-bold">💚 Choose Your Charity</h2>
      <p class="text-muted">Make your donation count</p>
    </div>

    <div class="container">
      <div class="row g-4">

        <div class="col-md-4">
          <div class="card charity-card p-4 text-center" data-name="Food Bank">
            <h4>🍞 Food Bank</h4>
            <p class="text-muted">Providing meals for families</p>
          </div>
        </div>

        <div class="col-md-4">
          <div class="card charity-card p-4 text-center" data-name="Hope Foundation">
            <h4>🌱 Hope Foundation</h4>
            <p class="text-muted">Helping children & communities</p>
          </div>
        </div>

        <div class="col-md-4">
          <div class="card charity-card p-4 text-center" data-name="Zero Hunger">
            <h4>🌍 Zero Hunger</h4>
            <p class="text-muted">Fighting food waste</p>
          </div>
        </div>

      </div>

      <div class="text-center mt-4">
        <button id="confirmBtn" class="btn btn-success rounded-pill px-5 shadow-sm">
          Confirm Donation
        </button>
      </div>

      <div id="tracking" class="mt-5 text-center"></div>
    </div>
    `;

    // back button
    document.getElementById("backBtn").onclick = () => location.reload();

    let selected = null;

    document.addEventListener("click", function (e) {

      if (e.target.classList.contains("charity-card")) {
        document.querySelectorAll(".charity-card")
          .forEach(c => c.classList.remove("active-charity"));

        e.target.classList.add("active-charity");
        selected = e.target.dataset.name;
      }
    });

    document.getElementById("confirmBtn").onclick = function () {

      if (!selected) {
        alert("اختار جمعية ❤️");
        return;
      }

      document.getElementById("tracking").innerHTML = `

        <div class="card p-4 shadow-sm tracking-box">

          <h4 class="fw-bold">Donation Sent 🚀</h4>
          <p class="text-muted">To: ${selected}</p>

          <div class="progress my-3" style="height:10px;">
            <div id="bar" class="progress-bar bg-success" style="width:10%"></div>
          </div>

          <p id="status" class="fw-bold">Preparing...</p>

        </div>
      `;

      let steps = ["Preparing", "Picked up", "On the way", "Delivered ✔"];
      let i = 0;
      let progress = 10;

      let interval = setInterval(() => {
        progress += 30;

        document.getElementById("bar").style.width = progress + "%";
        document.getElementById("status").innerText = steps[i];

        i++;

        if (i === steps.length) {
          clearInterval(interval);
          document.getElementById("status").innerText = "Delivered 🎉";
        }
      }, 1500);
    };
  }
});


 // خليه يشتغل بعد ما الصفحة تحمل
document.addEventListener("DOMContentLoaded", function () {

  document.addEventListener("click", function (e) {

    // 🔥 مهم: نمنع الـ refresh بتاع <a>
    if (e.target.id === "goLogin" || e.target.id === "goRegister" || e.target.id === "backLogin") {
      e.preventDefault();
    }

    // 🔐 Login
    if (e.target.id === "goLogin") {
      showLogin();
    }

    // 🧾 Register
    if (e.target.id === "goRegister") {
      showRegister();
    }

    // 🔙 رجوع للوجين
    if (e.target.id === "backLogin") {
      showLogin();
    }

  });

});


// 🔐 صفحة Login
function showLogin() {
  document.body.innerHTML = `
  <div style="height:100vh;display:flex;justify-content:center;align-items:center;background:#28688bda;">
    <div style="width:350px;background:white;padding:30px;border-radius:15px;text-align:center;">
      <h2>Login</h2>

      <input id="email" placeholder="Email" style="width:100%;margin:10px 0;padding:10px;">
      <input id="pass" type="password" placeholder="Password" style="width:100%;margin:10px 0;padding:10px;">

      <button id="loginBtn" style="width:100%;padding:10px;  background-color: #28688bda;color:white;">Login</button>

      <p>Don't have account?
        <span id="goRegister" style="color:#28688bda;cursor:pointer; ">Register</span>
      </p>
    </div>
  </div>
  `;
  let loginBtn = document.getElementById("loginBtn");
  loginBtn.onclick = function(){
    window.alert("Login Success");
    window.location.href = "index.html";
  }
}


// 🧾 صفحة Register
function showRegister() {
  document.body.innerHTML = `
  <div style="height:100vh;display:flex;justify-content:center;align-items:center;background:#28688bda;">
    <div style="width:350px;background:white;padding:30px;border-radius:15px;text-align:center;">
      <h2>Register</h2>

      <input placeholder="Name" style="width:100%;margin:10px 0;padding:10px;">
      <input placeholder="Email" style="width:100%;margin:10px 0;padding:10px;">
      <input type="password" placeholder="Password" style="width:100%;margin:10px 0;padding:10px;">

      <button id="Register" style="width:100%;padding:10px; background-color: #28688bda;color:white;">Register</button>

      <p>Already have account?
        <span id="backLogin" style="color:#28688bda;cursor:pointer;font-size:20px;">Login</span>
      </p>
    </div>
  </div>
  `;
  let Register = document.getElementById("Register");
  Register.onclick = function(){
    window.alert("Register Success");
    window.location.href = "index.html";
  }
}

let cart = [];

// add product
function addToCart(name, price) {
  cart.push({ name, price: Number(price) });
  updateCartCount();
  alert("Added to cart ✅");
}

// update counter
function updateCartCount() {
  let el = document.getElementById("cartCount");
  if (el) el.innerText = cart.length;
}

// show cart page
function showCart() {

  let total = 0;
  let html = "";

  if (cart.length === 0) {
    html = "<h2>Cart is empty 🛒</h2>";
  } else {
    for (let i = 0; i < cart.length; i++) {
      total += cart[i].price;

      html += `
        <div style="border:1px solid #ccc;margin:10px;padding:10px;">
          <h3>${cart[i].name}</h3>
          <p>${cart[i].price} EGP</p>
          <button onclick="removeItem(${i})">Remove</button>
        </div>
      `;
    }
  }

  document.body.innerHTML = `
    <nav style="background:#28688bda;color:white;padding:15px;">
      <button onclick="location.reload()">⬅ Back</button>
      <span style="margin-left:20px;">🛒 Cart</span>
    </nav>

    <div style="text-align:center;padding:20px;">
      ${html}
      <h2>Total: ${total} EGP</h2>
    </div>
  `;

  updateCartCount();
}

// remove item
function removeItem(index) {
  cart.splice(index, 1);
  showCart();
}