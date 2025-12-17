import { addCandidate } from "../utils/localStorageManager.js";
import { validateForm } from "../utils/validate.js";

document.addEventListener("DOMContentLoaded", function () {
  const modal = document.getElementById("add-candidate-modal");
  const btnOpen = document.querySelector(".btn-add-candidate");
  const btnClose = document.getElementById("btn-close-modal");
  const btnCancel = document.getElementById("btn-cancel-modal");
  const form = document.getElementById("add-candidate-form");

  // Hàm mở Modal
  function openModal() {
    if (modal) {
      modal.classList.remove("hidden");
      if (form) form.reset();

      // Set ngày ứng tuyển mặc định là ngày hiện tại
      const applyDateInput = form.querySelector('input[name="ApplyDate"]');
      if (applyDateInput) {
        const today = new Date().toISOString().split("T")[0]; // Format: YYYY-MM-DD
        applyDateInput.value = today;
      }

      const firstInput = modal.querySelector("input");
      if (firstInput) firstInput.focus();
    }
  }

  // Hàm đóng Modal
  function closeModal() {
    if (modal) {
      modal.classList.add("hidden");
      if (form) form.reset();
    }
  }

  // Thu thập dữ liệu từ form
  function collectFormData() {
    const formData = new FormData(form);
    const formCollectedData = {};

    formData.forEach((value, key) => {
      // Xử lý các trường checkbox (chỉ lấy giá trị nếu được check)
      if (form.elements[key] && form.elements[key].type === "checkbox") {
        formCollectedData[key] = form.elements[key].checked;
      } else {
        formCollectedData[key] = value;
      }
    });

    return formCollectedData;
  }

  // Map dữ liệu form sang cấu trúc candidate đầy đủ
  function mapToCandidateData(formCollectedData) {
    // Chuyển đổi ngày từ format YYYY-MM-DD sang ISO string
    const formatDateToISO = (dateString) => {
      if (!dateString) return null;
      try {
        const date = new Date(dateString);
        return date.toISOString();
      } catch (error) {
        console.error("Lỗi format ngày:", error);
        return null;
      }
    };

    return {
      // Các trường từ form
      CandidateName: formCollectedData.CandidateName || "",
      Mobile: formCollectedData.Mobile || "",
      Email: formCollectedData.Email || "",
      ChannelName: formCollectedData.ChannelName || "",
      ApplyDate:
        formatDateToISO(formCollectedData.ApplyDate) ||
        new Date().toISOString(),
      EducationDegreeName: formCollectedData.EducationDegreeName || null,
      EducationPlaceName: formCollectedData.EducationPlaceName || null,
      EducationMajorName: formCollectedData.EducationMajorName || null,
      WorkPlaceRecent: formCollectedData.WorkPlaceRecent || null,
      AttractivePersonnel: formCollectedData.AttractivePersonnel || null,

      // Các trường mặc định cho table
      CountTask: null,
      RecruitmentCampaignNames: null,
      JobPositionName: null,
      RecruitmentName: null,
      RecruitmentRoundName: "Ứng tuyển",
      Score: 0.0,
      Overall: null,
      AreaName: formCollectedData.area || null,
      PresenterName: null,
      ProbationInfoStatus: null,
      IsTalentPoolDetail: null,
      RecruitmentChannelID: null,
      CandidateID: Date.now(), // Tạo ID tạm thời
      RecruitmentID: null,
      Avatar: null,
      AvatarColor: null,
      Active: 1,
      CandidateStatusName: null,
      IsNew: 1,
      IsSelfUpdate: 0,
      IsNewProbationInfo: 0,
      IsSentProbationInfo: 0,
      RecruitmentStatusReal: 1,
      RecruitmentStatus: 1,
      IsOutOfCapcity: null,
      BirthdayFormat: 3,
      MonthOfBirthday: null,
      YearOfBirthday: null,
      IsMultiNews: 0,
      IsEmployee: null,
      CustomInforFields: "{}",
      PresenterOUID: null,
      PresenterOUName: null,
      CandidateType: 0,
      UnreadEmailQuantity: 0,
      EmployeeBlackListIDs: null,
      RecruitmentCampaignIDs: null,
      CandidateConvertID: null,
      SentPropose: null,
      UnreadCommentQuantity: 0,
      StatusTrain: null,
      IsSendTrain: null,
      ProposeOfferStatus: null,
      IsHaveCV: 0,
      FileCVID: null,
      IsDuplicate: 0,
      OrganizationUnitName: null,

      // Các trường bổ sung từ form
      DateOfBirth: formatDateToISO(formCollectedData.DateOfBirth) || null,
      gender: formCollectedData.gender || null,
      Address: formCollectedData.Address || null,
      exploiter: formCollectedData.exploiter || null,
      fastAddReferrer: formCollectedData.fastAddReferrer || false,
      startDate: formCollectedData.startDate || null,
      endDate: formCollectedData.endDate || null,
      ExperiencedCompany: formCollectedData.ExperiencedCompany || null,
      ExperiencedPosition: formCollectedData.ExperiencedPosition || null,
      ExperiencedDescription: formCollectedData.ExperiencedDescription || null,
    };
  }

  // Xử lý trước khi lưu
  function beforeSave(candidateData) {
    // Thực hiện validate dữ liệu
    const isValid = validateForm(candidateData);
    if (!isValid) {
      return false;
    }
    return true;
  }

  // Thực hiện lưu dữ liệu
  function doSave(candidateData) {
    return addCandidate(candidateData);
  }

  // Xử lý sau khi lưu
  function afterSave(success) {
    if (success) {
      console.log(
        "✅ Ứng viên mới đã được thêm thành công vào danh sách Local Storage!"
      );
      alert("Thêm ứng viên thành công!");

      // Đóng modal
      closeModal();

      // Reload trang để hiển thị dữ liệu mới
      window.location.reload();
    } else {
      console.error(
        "❌ Thêm ứng viên thất bại! Vui lòng kiểm tra cấu trúc dữ liệu."
      );
      alert("Có lỗi xảy ra khi thêm ứng viên. Vui lòng thử lại!");
    }
  }

  // Hàm xử lý khi submit form (orchestrator)
  function handleSaveForm(event) {
    event.preventDefault();

    // 1. Thu thập dữ liệu từ form
    const formCollectedData = collectFormData();

    // 2. Map sang cấu trúc candidate đầy đủ
    const candidateData = mapToCandidateData(formCollectedData);

    // 3. Xử lý trước khi lưu
    const isValid = beforeSave(candidateData);
    if (!isValid) {
      return; // Dừng lại nếu validation không pass
    }

    // 4. Thực hiện lưu
    const success = doSave(candidateData);

    // 5. Xử lý sau khi lưu
    afterSave(success);
  }

  // Gán sự kiện
  if (btnOpen) btnOpen.addEventListener("click", openModal);
  if (btnClose) btnClose.addEventListener("click", closeModal);
  if (btnCancel) btnCancel.addEventListener("click", closeModal);

  // Gán sự kiện submit cho form
  if (form) form.addEventListener("submit", handleSaveForm);
});
