function clearErrors() {
  let errors = document.getElementsByClassName("fError");
  for (let item of errors) {
    item.innerHTML = "";
  }
}

function formError(id, error) {
  element = document.getElementById(id);
  element.getElementsByClassName("fError")[0].innerHTML = error;
}

function validateForm() {
  let returnVal = true;

  clearErrors();

  let userName = document.forms["myForm"]["fname"].value;

  if (userName.length < 5) {
    formError("userName", "*Length of name is too short");
    returnVal = false;
  }

  let userEmail = document.forms["myForm"]["femail"].value;

  if (userEmail.length > 25) {
    formError("userEmail", "*Length of email is too long");
    returnVal = false;
  }

  let userPhone = document.forms["myForm"]["fphone"].value;

  if (userPhone.length != 11) {
    formError("userPhone", "*Phone Number should be 11 digits long");
    returnVal = false;
  }
  let userPassword = document.forms["myForm"]["fpassword"].value;
  if (userPassword.length < 8) {
    formError("userPassword", "*Password should be 8 digits");
    returnVal = false;
  }
  return returnVal;
}
