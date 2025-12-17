import {
  getCandidateData,
  saveCandidateData,
} from "../utils/localStorageManager.js";
import { validateForm } from "../utils/validate.js";

document.addEventListener("DOMContentLoaded", function () {
  const modal = document.getElementById("edit-candidate-modal");
  const btnClose = document.getElementById("btn-close-edit-modal");
  const btnCancel = document.getElementById("btn-cancel-edit-modal");
  const form = document.getElementById("edit-candidate-form");

  let currentCandidateId = null;

  // Hàm mở Modal và load dữ liệu
  function openEditModal(candidateId) {
    if (!modal || !candidateId) return;

    currentCandidateId = candidateId;

    // Lấy dữ liệu ứng viên từ localStorage
    const data = getCandidateData();
    if (!data || !data.Data || !data.Data.PageData) {
      alert("Không tìm thấy dữ liệu ứng viên!");
      return;
    }

    // Tìm ứng viên theo ID
    const candidate = data.Data.PageData.find(
      (c) => c.CandidateID === parseInt(candidateId)
    );

    if (!candidate) {
      alert("Không tìm thấy ứng viên!");
      return;
    }

    // Fill dữ liệu vào form
    fillFormData(candidate);

    // Hiển thị modal
    modal.classList.remove("hidden");

    const firstInput = modal.querySelector("input:not([type='hidden'])");
    if (firstInput) firstInput.focus();
  }

  // Hàm fill dữ liệu vào form
  function fillFormData(candidate) {
    if (!form) return;

    // Fill các trường text/email/number
    const textFields = [
      "CandidateID",
      "CandidateName",
      "Mobile",
      "Email",
      "Address",
      "EducationDegreeName",
      "EducationPlaceName",
      "EducationMajorName",
      "WorkPlaceRecent",
      "ExperiencedCompany",
      "ExperiencedPosition",
      "ExperiencedDescription",
    ];

    textFields.forEach((field) => {
      const input = form.querySelector(`[name="${field}"]`);
      if (input) {
        input.value = candidate[field] || "";
      }
    });

    // Fill ngày sinh
    if (candidate.DateOfBirth) {
      const dobInput = form.querySelector('[name="DateOfBirth"]');
      if (dobInput) {
        try {
          const date = new Date(candidate.DateOfBirth);
          dobInput.value = date.toISOString().split("T")[0];
        } catch (e) {
          console.error("Lỗi format ngày sinh:", e);
        }
      }
    }

    // Fill ngày ứng tuyển
    if (candidate.ApplyDate) {
      const applyDateInput = form.querySelector('[name="ApplyDate"]');
      if (applyDateInput) {
        try {
          const date = new Date(candidate.ApplyDate);
          applyDateInput.value = date.toISOString().split("T")[0];
        } catch (e) {
          console.error("Lỗi format ngày ứng tuyển:", e);
        }
      }
    }

    // Fill select fields
    const selectFields = [
      "gender",
      "area",
      "ChannelName",
      "exploiter",
      "AttractivePersonnel",
    ];
    selectFields.forEach((field) => {
      const select = form.querySelector(`[name="${field}"]`);
      if (select && candidate[field]) {
        select.value = candidate[field];
      }
    });

    // Fill checkbox
    const fastAddCheckbox = form.querySelector('[name="fastAddReferrer"]');
    if (fastAddCheckbox) {
      fastAddCheckbox.checked = candidate.fastAddReferrer || false;
    }

    // Fill experience fields
    if (candidate.startDate) {
      const startDateInput = form.querySelector('[name="startDate"]');
      if (startDateInput) startDateInput.value = candidate.startDate;
    }
    if (candidate.endDate) {
      const endDateInput = form.querySelector('[name="endDate"]');
      if (endDateInput) endDateInput.value = candidate.endDate;
    }
  }
  // Hàm đóng Modal
  function closeEditModal() {
    if (modal) {
      modal.classList.add("hidden");
      if (form) form.reset();
      currentCandidateId = null;
    }
  }

  // Thu thập dữ liệu từ form
  function collectFormData() {
    const formData = new FormData(form);
    const formCollectedData = {};

    formData.forEach((value, key) => {
      if (form.elements[key] && form.elements[key].type === "checkbox") {
        formCollectedData[key] = form.elements[key].checked;
      } else {
        formCollectedData[key] = value;
      }
    });

    return formCollectedData;
  }

  // Map dữ liệu form sang cấu trúc candidate
  function mapToCandidateData(formCollectedData) {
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

    // Lấy dữ liệu cũ để giữ lại các trường không có trong form
    const data = getCandidateData();
    const oldCandidate = data.Data.PageData.find(
      (c) => c.CandidateID === parseInt(currentCandidateId)
    );

    return {
      ...oldCandidate, // Giữ lại tất cả dữ liệu cũ
      // Ghi đè các trường được edit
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
      AreaName: formCollectedData.area || null,
      DateOfBirth: formatDateToISO(formCollectedData.DateOfBirth) || null,
      gender: formCollectedData.gender || null,
      Address: formCollectedData.Address || null,
      exploiter: formCollectedData.exploiter || null,
      fastAddReferrer: formCollectedData.fastAddReferrer || false,
      ExperiencedCompany: formCollectedData.ExperiencedCompany || null,
      ExperiencedPosition: formCollectedData.ExperiencedPosition || null,
      ExperiencedDescription: formCollectedData.ExperiencedDescription || null,
      startDate: formCollectedData.startDate || null,
      endDate: formCollectedData.endDate || null,
    };
  }

  // Xử lý trước khi lưu (validation)
  function beforeSave(candidateData) {
    console.log("--- Dữ liệu ứng viên chuẩn bị cập nhật ---");
    console.log(JSON.stringify(candidateData, null, 2));
    console.log("-------------------------------------------");

    // Truyền form context để validate đúng form Edit
    const isValid = validateForm(candidateData, form);
    if (!isValid) {
      console.log("❌ Validation failed");
      return false;
    }
    return true;
  }

  // Thực hiện cập nhật
  function doUpdate(candidateData) {
    const data = getCandidateData();
    if (!data || !data.Data || !data.Data.PageData) return false;

    // Tìm index của ứng viên cần update
    const index = data.Data.PageData.findIndex(
      (c) => c.CandidateID === candidateData.CandidateID
    );

    if (index === -1) {
      console.error("Không tìm thấy ứng viên để cập nhật!");
      return false;
    }

    // Cập nhật dữ liệu
    data.Data.PageData[index] = candidateData;

    // Lưu vào localStorage
    return saveCandidateData(data);
  }

  // Xử lý sau khi lưu
  function afterSave(success, candidateData) {
    if (success) {
      console.log("✅ Cập nhật ứng viên thành công!");
      alert("Cập nhật ứng viên thành công!");
      closeEditModal();
      // Reload để cập nhật bảng
      window.location.reload();
    } else {
      console.error("❌ Cập nhật ứng viên thất bại!");
      alert("Có lỗi xảy ra khi cập nhật ứng viên!");
    }
  }

  // Hàm xử lý khi submit form (orchestrator)
  function handleUpdateForm(event) {
    event.preventDefault();

    // 1. Thu thập dữ liệu
    const formCollectedData = collectFormData();

    // 2. Map sang cấu trúc candidate
    const candidateData = mapToCandidateData(formCollectedData);

    // 3. Xử lý trước khi lưu
    const isValid = beforeSave(candidateData);
    if (!isValid) {
      return;
    }

    // 4. Thực hiện update
    const success = doUpdate(candidateData);

    // 5. Xử lý sau khi lưu
    afterSave(success, candidateData);
  }

  // Gán sự kiện đóng modal
  if (btnClose) {
    btnClose.addEventListener("click", closeEditModal);
  }

  if (btnCancel) {
    btnCancel.addEventListener("click", closeEditModal);
  }

  // Gán sự kiện submit cho form
  if (form) {
    form.addEventListener("submit", handleUpdateForm);
  }

  // Lắng nghe sự kiện click vào nút Edit từ table
  document.addEventListener("click", function (e) {
    if (e.target.classList.contains("btn-edit-candidate")) {
      const candidateId = e.target.getAttribute("data-candidate-id");
      if (candidateId) {
        openEditModal(candidateId);
      }
    }
  });
});
