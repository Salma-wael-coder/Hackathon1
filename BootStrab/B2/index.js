let namee = document.getElementById("name");
let email = document.getElementById("email");
let phone = document.getElementById("phone");
let btn = document.getElementById("btn");
let nameerror = document.getElementById("nameerror");
let emailerror = document.getElementById("emailerror");
let phoneerror = document.getElementById("phoneerror");

btn.onclick = function(){
 let namevalue = namee.value;
let emailvalue = email.value;
let phonevalue = phone.value;
let valid = true;
if(namevalue==""){
   nameerror.style.display = "block";
  namee.style.border = " 2px solid red";
  valid=false;
}
else {
     nameerror.style.display = "none";
      namee.style.border = "";
}
if(emailvalue==""){
    emailerror.style.display = "block";
  email.style.border = " 2px solid red";
  valid=false;
}
else{
   
     emailerror.style.display = "none";
      email.style.border = "";
}
if(phonevalue==""){
    phoneerror.style.display = "block";
  phone.style.border = " 2px solid red";
  valid=false;
}
else{
   
     phoneerror.style.display = "none";
      phone.style.border = "";
}
if(valid){
  window.location.href = "index2.html";
}
}
/*1️⃣ تمنع الفورم من الإرسال لو في error
2️⃣ تعمل validation للـ radio
3️⃣ تعمل validation للـ select
4️⃣ تخزن البيانات في
localStorage
| اليوم | المشروع         |
| ----- | --------------- |
| 1     | Form validation |
| 2     | To-Do list      |
| 3     | Weather app     |
| 4     | Quote generator |
| 5     | Slider          |
| 6     | Dark mode       |
| 7     | Search filter   |
| 8     | Login UI        |
| 9     | API cards       |
| 10    | مشروع كامل      |
 */


