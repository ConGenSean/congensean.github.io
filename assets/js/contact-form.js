document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("contact-form");

  if (!form) return;

  const checkboxes = form.querySelectorAll(
    'input[name="enquiry_type"]'
  );

  function validateCheckboxes() {

    const checked = Array.from(checkboxes).some(
      checkbox => checkbox.checked
    );

    checkboxes[0].setCustomValidity(
      checked ? "" : "Please select at least one enquiry type."
    );

    return checked;
  }

  checkboxes.forEach(function (checkbox) {

    checkbox.addEventListener("change", validateCheckboxes);

  });

  form.addEventListener("submit", function (event) {

    if (!validateCheckboxes()) {

      event.preventDefault();

      checkboxes[0].reportValidity();

    }

  });

});
