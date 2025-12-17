// hàm hiển thị thông báo lỗi
export function displayError(fieldName, message, formContext = null) {
  // Nếu có formContext, tìm trong form đó, nếu không thì tìm trong toàn bộ document
  const searchContext = formContext || document;

  const inputElement = searchContext.querySelector(`[name="${fieldName}"]`);
  const errorElement = searchContext.querySelector(
    `.error-message[data-field="${fieldName}"]`
  );

  if (inputElement) {
    // Thêm class lỗi
    inputElement.classList.add("input-error");
  }
  if (errorElement) {
    // Hiển thị thông báo
    errorElement.textContent = message;
  }
}

// hàm xóa tất cả thông báo lỗi
function clearErrorBeforeCheck(formContext = null) {
  const searchContext = formContext || document;

  searchContext
    .querySelectorAll(".error-message")
    .forEach((el) => (el.textContent = ""));
  searchContext
    .querySelectorAll(".form-input")
    .forEach((el) => el.classList.remove("input-error"));
}

function checkName(data, formContext) {
  let isValid = true;

  if (!data.CandidateName) {
    displayError(
      "CandidateName",
      "Họ và tên không được để trống.",
      formContext
    );
    isValid = false;
  }

  return isValid;
}

function checkDob(data, formContext) {
  let isValid = true;

  if (data.DateOfBirth) {
    const dob = new Date(data.DateOfBirth);
    if (dob > new Date()) {
      displayError(
        "DateOfBirth",
        "Ngày sinh không thể là ngày trong tương lai.",
        formContext
      );
      isValid = false;
    }
  }

  return isValid;
}

function checkPhone(data, formContext) {
  let isValid = true;

  const phoneRegex = /^[\d\s\-\+\(\)]+$/; // Cho phép số, khoảng trắng, +, -, ()
  if (data.Mobile && !phoneRegex.test(data.Mobile)) {
    displayError(
      "Mobile",
      "Số điện thoại chỉ bao gồm số và các ký tự cơ bản.",
      formContext
    );
    isValid = false;
  }

  return isValid;
}

function checkEmail(data, formContext) {
  let isValid = true;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (data.Email && !emailRegex.test(data.Email)) {
    displayError("Email", "Email không đúng định dạng.", formContext);
    isValid = false;
  }

  return isValid;
}

function checkApplyDate(data, formContext) {
  let isValid = true;

  if (!data.ApplyDate) {
    displayError("ApplyDate", "Ngày ứng tuyển là bắt buộc.", formContext);
    isValid = false;
  } else {
    // Kiểm tra ApplyDate không trong tương lai
    const applyDate = new Date(data.ApplyDate);
    const currentDate = new Date();
    if (applyDate > currentDate) {
      displayError(
        "ApplyDate",
        "Ngày ứng tuyển không được lớn hơn ngày hiện tại.",
        formContext
      );
      isValid = false;
    }
  }
  return isValid;
}

function checkDateRange(data, formContext) {
  let isValid = true;
  const startDateValue = new Date(data.startDate);
  const endDateValue = new Date(data.endDate);

  if (startDateValue && endDateValue) {
    console.log(
      "Checking date range: startDate: ",
      startDateValue,
      " endDate: ",
      endDateValue
    );
    if (startDateValue > endDateValue) {
      displayError(
        "startDate",
        "Ngày bắt đầu phải trước hoặc bằng ngày kết thúc.",
        formContext
      );
      isValid = false;
    }
  }

  return isValid;
}

export function validateForm(data, formContext = null) {
  let isValid = true;
  clearErrorBeforeCheck(formContext);

  if (!checkName(data, formContext)) {
    isValid = false;
  }
  if (!checkDob(data, formContext)) {
    isValid = false;
  }
  if (!checkPhone(data, formContext)) {
    isValid = false;
  }
  if (!checkEmail(data, formContext)) {
    isValid = false;
  }
  if (!checkApplyDate(data, formContext)) {
    isValid = false;
  }
  if (!checkDateRange(data, formContext)) {
    isValid = false;
  }
  return isValid;
}
