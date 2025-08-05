$(function () {
  const regUserName = /^[A-Za-z]+(-[A-Za-z]+)*$/;
  const regEmail =
    /^[A-Za-z0-9]+([._-]?[A-Za-z0-9]+)*@[A-Za-z0-9]+\.[A-Za-z]{2,}$/;
  const regpwd =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$%^&*!?])[A-Za-z\d@#$%^&*!?]{8,}$/;

  $("#userErr").hide();
  $("#emailErr").hide();
  $("#pwdErr").hide();
  $("#cpwdErr").hide();

  let user_no_error = true;
  let email_no_error = true;
  let pwd_no_error = true;
  let cpwd_no_error = true;

  $("#fname").keyup(username_check);

  function username_check() {
    let data = $("#fname").val();
    console.log("User Name:", data);

    if (data.length < 5) {
      $("#userErr").show();
      $("#userErr").html("** Required Field");
      user_no_error = false;
    } else if (!regUserName.test(data)) {
      $("#userErr").show();
      $("#userErr").html("** wrong pattern");
      user_no_error = false;
    } else {
      $("#userErr").hide();
      user_no_error = true;
    }
  }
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

  $("#cpwd").keyup(cpwd_check);

  function cpwd_check() {
    let data = $("#cpwd").val();
    console.log("cpwd:", data);

    if ($("#pwd").val() === "" || $("#cpwd").val() === "") {
      $("#cpwdErr").show();
      $("#cpwdErr").html("** Required Field");
      cpwd_no_error = false;
    } else if ($("#pwd").val() === $("#cpwd").val()) {
      $("#cpwdErr").show();
      $("#cpwdErr").html("** password match");
      cpwd_no_error = true;
    } else {
      $("#cpwdErr").show();
      $("#cpwdErr").html("** password do not match");

      cpwd_no_error = false;
    }
  }

  $(".submitButton").click(function () {
    user_no_error = true;
    email_no_error = true;
    pwd_no_error = true;
    cpwd_no_error = true;

    username_check();
    email_check();
    pwd_check();
    cpwd_check();

    console.log(
      `user: ${user_no_error},pass:${email_no_error},email:${email_no_error},cpass:${cpwd_no_error}`
    );

    if (
      user_no_error == true &&
      email_no_error == true &&
      pwd_no_error == true &&
      cpwd_no_error == true
    ) {
      return true;
    } else {
      return false;
    }
  });
});
