const dayInput = document.querySelector("#dayInput");
const monthInput = document.querySelector("#monthInput");
const yearInput = document.querySelector("#yearInput");
const calculateButton = document.querySelector("#calculateButton");
const yearOutput = document.querySelector("#yearOutput");
const monthOutput = document.querySelector("#monthOutput");
const dayOutput = document.querySelector("#dayOutput");
const dayRequiredError = document.querySelector("#dayRequiredError");
const dayValidError = document.querySelector("#dayValidError");
const totalValidError = document.querySelector("#totalValidError");
const monthRequiredError = document.querySelector("#monthRequiredError");
const monthValidError = document.querySelector("#monthValidError");
const yearRequiredError = document.querySelector("#yearRequiredError");
const yearValidError = document.querySelector("#yearValidError");
const dayInputLabel = document.querySelector("#dayInputLabel");
const monthInputLabel = document.querySelector("#monthInputLabel");
const yearInputLabel = document.querySelector("#yearInputLabel");

const currentdate = new Date();
let dateItems = {
  day: currentdate.getDate(),
  month: currentdate.getMonth() + 1,
  year: currentdate.getFullYear(),
};
let dayErrorToggle = [0, 0];
let monthErrorToggle = [0, 0];
let yearErrorToggle = [0, 0];
let dateErrorToggle = 0;
let monthWithThirtyOne = [1, 3, 5, 7, 8, 10, 12];

dayInput.addEventListener("input", dayErrors);
monthInput.addEventListener("input", monthErrors);
yearInput.addEventListener("input", yearErrors);
calculateButton.addEventListener("click", verifyAndCalculate);


/***************************************************************************************************************

            VALIDATION AND CALCULATION

***************************************************************************************************************/
function verifyAndCalculate() {
  if (dayErrors() && monthErrors() && yearErrors()) {
    if (dateErrors()) {
      calculateAge();
    } else {
      dayOutput.value = "- -";
      monthOutput.value = "- -";
      yearOutput.value = "- -";
    }
  } else {
    dayOutput.value = "- -";
    monthOutput.value = "- -";
    yearOutput.value = "- -";
  }
}

/***************************************************************************************************************

            DAY VALIDATION

***************************************************************************************************************/

function dayErrors() {
  let errorsCheck = 1;
  dateErrorsOff();
  dayErrorOn();
  dayErrorOff();
  if (dayErrorToggle.includes(1)) {
    errorsCheck = 0;
  }
  return errorsCheck;
}

function dayErrorOff() {
  let birthDay = Number(dayInput.value);

  if (dayErrorToggle[0] === 1 && birthDay !== 0) {
    dayRequiredError.classList.toggle("hidden");
    changeDayInput();
    dayErrorToggle[0] = 0;
  }

  if (dayErrorToggle[1] === 1 && birthDay > -1 && birthDay < 32) {
    dayValidError.classList.toggle("hidden");
    changeDayInput();
    dayErrorToggle[1] = 0;
  }
}

function dayErrorOn() {
  let birthDay = Number(dayInput.value);

  if (birthDay === 0 && dayErrorToggle[0] === 0) {
    dayRequiredError.classList.toggle("hidden");
    changeDayInput();
    dayErrorToggle[0] = 1;
  }

  if ((birthDay < 0 || birthDay > 31) && dayErrorToggle[1] === 0) {
    dayValidError.classList.toggle("hidden");
    changeDayInput();
    dayErrorToggle[1] = 1;
  }
}

/***************************************************************************************************************

            MONTH VALIDATION

***************************************************************************************************************/

function monthErrors() {
  let errorsCheck = 1;
  dateErrorsOff();
  monthErrorOn();
  monthErrorOff();
  if (monthErrorToggle.includes(1)) {
    errorsCheck = 0;
  }
  return errorsCheck;
}

function monthErrorOff() {
  let birthMonth = Number(monthInput.value);

  if (monthErrorToggle[0] === 1 && birthMonth !== 0) {
    monthRequiredError.classList.toggle("hidden");
    changeMonthInput();
    monthErrorToggle[0] = 0;
  }

  if (monthErrorToggle[1] === 1 && birthMonth > -1 && birthMonth < 13) {
    monthValidError.classList.toggle("hidden");
    changeMonthInput();
    monthErrorToggle[1] = 0;
  }
}

function monthErrorOn() {
  let birthMonth = Number(monthInput.value);

  if (birthMonth === 0 && monthErrorToggle[0] === 0) {
    monthRequiredError.classList.toggle("hidden");
    changeMonthInput();
    monthErrorToggle[0] = 1;
  }

  if ((birthMonth < 0 || birthMonth > 12) && monthErrorToggle[1] === 0) {
    monthValidError.classList.toggle("hidden");
    changeMonthInput();
    monthErrorToggle[1] = 1;
  }
}


/***************************************************************************************************************

            YEAR VALIDATION

***************************************************************************************************************/

function yearErrors() {
  let errorsCheck = 1;
  dateErrorsOff();
  yearErrorOn();
  yearErrorOff();
  if (yearErrorToggle.includes(1)) {
    errorsCheck = 0;
  }
  return errorsCheck;
}

function yearErrorOff() {
  let birthYear = Number(yearInput.value);

  if (yearErrorToggle[0] === 1 && birthYear !== 0) {
    yearRequiredError.classList.toggle("hidden");
    changeYearInput();
    yearErrorToggle[0] = 0;
  }

  if (yearErrorToggle[1] === 1 && birthYear <= dateItems.year) {
    yearValidError.classList.toggle("hidden");
    changeYearInput();
    yearErrorToggle[1] = 0;
  }
}

function yearErrorOn() {
  let birthYear = Number(yearInput.value);

  if (birthYear === 0 && yearErrorToggle[0] === 0) {
    yearRequiredError.classList.toggle("hidden");
    changeYearInput();
    yearErrorToggle[0] = 1;
  }

  if (birthYear >= dateItems.year && yearErrorToggle[1] === 0) {
    yearValidError.classList.toggle("hidden");
    changeYearInput();
    yearErrorToggle[1] = 1;
  }
}

/***************************************************************************************************************

            TOTAL DATE VALIDATION

***************************************************************************************************************/

function dateErrors() {
  let errorsCheck = 1;
  dateErrorsOn();
  if (dateErrorToggle === 1) {
    errorsCheck = 0;
  }
  return errorsCheck;
}

function dateErrorsOn() {
  let birthDay = Number(dayInput.value);
  let birthMonth = Number(monthInput.value);
  let birthYear = Number(yearInput.value);

  isDateInPast(birthDay, birthMonth, birthYear);
  isDayInMonth(birthDay, birthMonth, birthYear);

}

function isDateInPast(birthDay, birthMonth, birthYear) {
  if (dateErrorToggle === 0) {
    if (birthYear === dateItems.year && birthMonth > dateItems.month) {
      totalValidError.classList.toggle("hidden");
      changeDayInput();
      changeMonthInput();
      changeYearInput();
      dateErrorToggle = 1;
    } else if (
      birthYear === dateItems.year &&
      birthMonth === dateItems.month &&
      birthDay > dateItems.day
    ) {
      totalValidError.classList.toggle("hidden");
      changeDayInput();
      changeMonthInput();
      changeYearInput();
      dateErrorToggle = 1;
    }
  }
}

function isDayInMonth(birthDay, birthMonth, birthYear) {
  if (dateErrorToggle === 0 && !monthWithThirtyOne.includes(birthMonth)) {
    if (birthMonth !== 2 && birthDay > 30) {
      totalValidError.classList.toggle("hidden");
      changeDayInput();
      changeMonthInput();
      changeYearInput();
      dateErrorToggle = 1;
    } else if (
      birthYear !== 0 &&
      birthYear % 4 === 0 &&
      birthDay > 29 &&
      birthMonth === 2
    ) {
      totalValidError.classList.toggle("hidden");
      console.log(birthYear);
      console.log(birthYear % 4);
      changeDayInput();
      changeMonthInput();
      changeYearInput();
      dateErrorToggle = 1;
    } else if (birthDay > 28 && birthMonth === 2 && birthYear % 4 !== 0) {
      totalValidError.classList.toggle("hidden");
      changeDayInput();
      changeMonthInput();
      changeYearInput();
      dateErrorToggle = 1;
    }
  }
}

function dateErrorsOff() {
  let birthDay = Number(dayInput.value);
  let birthMonth = Number(monthInput.value);
  let birthYear = Number(yearInput.value);
  if (dateErrorToggle === 1) {
    if (monthWithThirtyOne.includes(birthMonth) || birthMonth === 0) {
      totalValidError.classList.toggle("hidden");
      changeDayInput();
      changeMonthInput();
      changeYearInput();
      dateErrorToggle = 0;
    } else if (birthMonth !== 2 && birthDay < 31) {
      totalValidError.classList.toggle("hidden");
      changeDayInput();
      changeMonthInput();
      changeYearInput();
      dateErrorToggle = 0;
    } else if (birthYear !== 0 && birthYear % 4 === 0 && birthDay < 30) {
      totalValidError.classList.toggle("hidden");
      changeDayInput();
      changeMonthInput();
      changeYearInput();
      dateErrorToggle = 0;
    } else if (birthDay < 29) {
      totalValidError.classList.toggle("hidden");
      changeDayInput();
      changeMonthInput();
      changeYearInput();
      dateErrorToggle = 0;
    }
  }
}

/***************************************************************************************************************

            CHANGE OF INPUTS

***************************************************************************************************************/

function changeDayInput() {
  dayInput.classList.toggle("inset-ring-accGray2");
  dayInput.classList.toggle("inset-ring-accRed");
  dayInput.classList.toggle("hover:inset-ring-accPurple");
  dayInput.classList.toggle("focus:inset-ring-accPurple");
  dayInput.classList.toggle("caret-accPurple");
  dayInput.classList.toggle("caret-accRed");
  dayInputLabel.classList.toggle("text-accRed");
  dayInputLabel.classList.toggle("text-accGray3");
}

function changeMonthInput() {
  monthInput.classList.toggle("inset-ring-accGray2");
  monthInput.classList.toggle("inset-ring-accRed");
  monthInput.classList.toggle("hover:inset-ring-accPurple");
  monthInput.classList.toggle("focus:inset-ring-accPurple");
  monthInput.classList.toggle("caret-accPurple");
  monthInput.classList.toggle("caret-accRed");
  monthInputLabel.classList.toggle("text-accRed");
  monthInputLabel.classList.toggle("text-accGray3");
}

function changeYearInput() {
  yearInput.classList.toggle("inset-ring-accGray2");
  yearInput.classList.toggle("inset-ring-accRed");
  yearInput.classList.toggle("hover:inset-ring-accPurple");
  yearInput.classList.toggle("focus:inset-ring-accPurple");
  yearInput.classList.toggle("caret-accPurple");
  yearInput.classList.toggle("caret-accRed");
  yearInputLabel.classList.toggle("text-accRed");
  yearInputLabel.classList.toggle("text-accGray3");
}


/***************************************************************************************************************

            CALCULATION OF AGE

***************************************************************************************************************/

function calculateAge() {
  let ageInYears;
  let ageInMonths;
  let ageInDays;

  let birthYear = Number(yearInput.value);
  let birthMonth = Number(monthInput.value);
  let birthDay = Number(dayInput.value);

  if (dateItems.month === birthMonth && dateItems.day === birthDay) {
    ageInYears = dateItems.year - birthYear;
    ageInMonths = 0;
    ageInDays = 0;
  } else if (dateItems.month === birthMonth) {
    if (dateItems.day >= birthDay) {
      ageInYears = dateItems.year - birthYear;
      ageInMonths = 0;
      ageInDays = dateItems.day - birthDay;
    } else {
      ageInYears = dateItems.year - birthYear - 1;
      ageInMonths = 11;
      ageInDays = calculateDay(birthMonth, birthDay, dateItems.day);
    }
  } else if (dateItems.month > birthMonth) {
    ageInYears = dateItems.year - birthYear;
    if (dateItems.day >= birthDay) {
      ageInMonths = dateItems.month - birthMonth;
      ageInDays = dateItems.day - birthDay;
    } else {
      ageInMonths = dateItems.month - birthMonth - 1;
      ageInDays = calculateDay(birthMonth, birthDay, dateItems.day);
    }
  } else {
    ageInYears = dateItems.year - birthYear - 1;
    if (dateItems.day >= birthDay) {
      ageInMonths = 11 - (birthMonth - dateItems.month - 1);
      ageInDays = dateItems.day - birthDay;
    } else {
      ageInMonths = 11 - (birthMonth - dateItems.month);
      ageInDays = calculateDay(birthMonth, birthDay, dateItems.day);
    }
  }

  yearOutput.value = String(ageInYears).padStart(2, "0");
  monthOutput.value = String(ageInMonths).padStart(2, "0");
  dayOutput.value = String(ageInDays).padStart(2, "0");
}

function calculateDay(month, bday, current) {
  let days;
  switch (month) {
    case 1:
    case 2:
    case 4:
    case 6:
    case 8:
    case 9:
    case 11:
      days = 31 - (bday - current);
      break;
    case 5:
    case 7:
    case 10:
    case 12:
      days = 30 - (bday - current);
      break;
    case 3:
      if (dateItems.year % 4 === 0) {
        days = 29 - (bday - current);
      } else {
        days = 28 - (bday - current);
      }
      break;
  }
  return days;
}
