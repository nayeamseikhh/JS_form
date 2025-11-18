// // object
// let info = {
//   name: "Nayeam Seikh",
//   address: "Bangladesh",
//   passion: "MERN stack developer",
//   role: "Juniour developer",
//   teammember: 10,
// };
// let updateInfo = {
//   ...info,
//   study: "Diploma",
//   Job: "SEO and Digital Marketing",
// };

// info.fullName = info.name;
// delete info.name;

// console.log("This is orginal Object:", info);
// console.log("This is an updated Object:", updateInfo);

// document.getElementById("demo").innerHTML = Date();
function validform() {
  let fullName = document.forms["form"]["fullName"].value;
  let password = document.forms["form"]["password"].value;
  let email = document.forms["form"]["email"].value;

  if (fullName === "" || password === "" || email === "") {
    alert("please fill the input");
    return false;
  }
  document.getElementById("fullname").innerHTML = fullName;
  document.getElementById("password").innerHTML = password;
  document.getElementById("email").innerHTML = email;
  console.log(fullName, password, email);
  return false;
}
