$(function () {
    const regEmail =
    /^[A-Za-z0-9]+([._-]?[A-Za-z0-9]+)*@[A-Za-z0-9]+\.[A-Za-z]{2,}$/;
  const regpwd =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$%^&*!?])[A-Za-z\d@#$%^&*!?]{8,}$/;

$("#emailErr").hide();
$("#pwdErr").hide();

let email_no_error = true;
let pwd_no_error = true;
$("#email").keyup(email_check);

  function email_check() {
    let data = $("#email").val();
    console.log("Email:", data);

    if (data.length < 1) {
      $("#emailErr").show();
      $("#emailErr").html("** Required Field");
      email_no_error = false;
    } else if (!regEmail.test(data)) {
      $("#emailErr").show();
      $("#emailErr").html("** wrong pattern");
      email_no_error = false;
    } else {
      $("#emailErr").hide();
      email_no_error = true;
    }
  }

  $("#pwd").keyup(pwd_check);

  function pwd_check() {
    let data = $("#pwd").val();
    console.log("pwd:", data);

    if (data.length < 1) {
      $("#pwdErr").show();
      $("#pwdErr").html("** Required Field");
      pwd_no_error = false;
    } else if (!regpwd.test(data)) {
      $("#pwdErr").show();
      $("#pwdErr").html("** wrong pattern");
      pwd_no_error = false;
    } else {
      $("#pwdErr").hide();
      pwd_no_error = true;
    }
  }
   $(".submitButton").click(function() {
    email_no_error = true;
    pwd_no_error = true;

    email_check();
    pwd_check();

    console.log(`pass:${email_no_error},email:${email_no_error},cpass:${cpwd_no_error}`)
 if (
    email_no_error == true &&
      pwd_no_error == true ){
      return true;
    } else {
      return false;
    }
  });
});