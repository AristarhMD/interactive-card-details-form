const cardFormEl = document.querySelector(".card-form");
const allInputs = document.querySelectorAll("input");

cardFormEl?.reset();

cardFormEl.addEventListener("submit", function (e) {
  const inputData = new FormData(this);
  const data = Object.fromEntries(inputData);

  for (const key in data) {
    let inputEl = document.querySelector(`#${key}`);
    let placeholder = inputEl.hasAttribute("placeholder");

    if (placeholder && placeholder.length > 0) {
      e.preventDefault();
      let errorPara = document.querySelector(`#${key}~p`);
      errorPara.textContent = `Can't be blank!`;
      errorPara.classList.remove("hidden");
      inputEl.classList.add("error-input");
    }
  }
});

allInputs.forEach((input) => {
  let regex = defRegex(input.name);
  let secondError = secondMessage(input.name);
  let errorPara = document.querySelector(`.${input.dataset.error}`);
  let onCard = document.querySelector(`.${input.dataset.onCard}`);
  let initialContent = onCard.textContent;

  input.addEventListener("input", function () {
    if (input.name === "card-number") {
      let value = this.value.replace(/\s/g, "");
      if (regex.test(value)) {
        errorPara.textContent = `Wrong format, numbers only`;
      }
      let formattedValue = value.match(/.{1,4}/g)?.join(" ") || "";
      this.value = formattedValue.substring(0, 19);
      let checkFormat =
        formattedValue.substring(0, 19).length > 0
          ? formattedValue.substring(0, 19)
          : initialContent;
      onCard.textContent = checkFormat;
    } else {
      onCard.textContent =
        this.value.length > 0 ? this.value.toUpperCase() : initialContent;
    }
  });

  input.addEventListener("blur", function () {
    let test = regex.test(this.value);

    if (!test && this.value.trim().length === 0) {
      errorPara.textContent = `Can't be blank!`;
      this.classList.add("error-input");
      errorPara.classList.remove("hidden");
    } else if (!test) {
      errorPara.textContent = `${secondError}`;
      errorPara.classList.remove("hidden");
      this.classList.add("error-input");
    } else {
      errorPara.classList.add("hidden");
      this.classList.remove("error-input");
    }
  });
});

function defRegex(name) {
  let regex;
  switch (name) {
    case "name":
      regex = /^[a-zA-Z]+\s+[a-zA-Z]+$/;
      break;
    case "card-number":
      regex = /^[0-9 ]{1,19}$/;
      break;
    case "expiration-month":
      regex = /^\d{2}$/;
      break;
    case "expiration-year":
      regex = /^\d{2}$/;
      break;
    case "cvc":
      regex = /^\d{3}$/;
      break;
  }
  return regex;
}

function secondMessage(name) {
  let error;
  switch (name) {
    case "name":
      error = `Both, Name and Surname needed`;
      break;
    case "card-number":
      error = `Wrong format, numbers only`;
      break;
    case "expiration-month":
      error = `Wrong format, numbers only`;
      break;
    case "expiration-year":
      error = `Wrong format, numbers only`;
      break;
    case "cvc":
      error = `Wrong format, numbers only`;
      break;
  }
  return error;
}
