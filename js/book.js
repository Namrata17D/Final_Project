$(function () {
  const regUserName = /^[A-Za-z]+(-[A-Za-z]+)*$/;

  $("#userErr").hide();

   let user_no_error = true;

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

   $(".book-now").click(function () {
    user_no_error = true;

     username_check();

      if (
      user_no_error == true
       ) {
      return true;
    } else {
      return false;
    }
  });
  });