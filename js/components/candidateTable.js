import { syncHeaderBodyScroll } from "./helperTableScroll.js";

const COLUMN_MAPPING = [
  {
    field: null,
    class: "col-checkbox display-flex justify-content-center",
    renderer: (data) => `<input type="checkbox" />`,
  },
  {
    field: "Mobile",
    class: "col-phone",
    renderer: (data) => data.Mobile || "--",
  },
  {
    field: "ChannelName",
    class: "col-source",
    renderer: (data) => data.ChannelName || "--",
  },
  {
    field: "CandidateName",
    class: "col-name",
    renderer: (data) => {
      const name = data.CandidateName || "--";
      if (name === "--") return name;

      const initials = getInitials(name);
      const bgColor = getAvatarColor(name);

      return `
        <div class="candidate-name-wrapper display-flex align-items-center gap-8">
          <div class="candidate-avatar" style="background-color: ${bgColor}">
            ${initials}
          </div>
          <span>${name}</span>
        </div>
      `;
    },
  },
  {
    field: "Email",
    class: "col-email",
    renderer: (data) => data.Email || "--",
  },
  {
    field: "RecruitmentCampaignNames",
    class: "col-campaign",
    renderer: (data) => data.RecruitmentCampaignNames || "--",
  },
  {
    field: "JobPositionName",
    class: "col-position",
    renderer: (data) => data.JobPositionName || "--",
  },
  {
    field: "RecruitmentName",
    class: "col-recruitment-news",
    renderer: (data) => data.RecruitmentName || "--",
  },
  {
    field: "RecruitmentRoundName",
    class: "col-recruitment-round",
    renderer: (data) => data.RecruitmentRoundName || "--",
  },
  {
    field: "Score",
    class: "col-rating",
    renderer: (data) => renderStarRating(data.Score),
  },
  {
    field: "ApplyDate",
    class: "col-apply-date",
    renderer: (data) => formatApplyDate(data.ApplyDate) || "--",
  },
  {
    field: "EducationDegreeName",
    class: "col-education-level",
    renderer: (data) => data.EducationDegreeName || "--",
  },
  {
    field: "EducationPlaceName",
    class: "col-training-place",
    renderer: (data) => data.EducationPlaceName || "--",
  },
  {
    field: "EducationMajorName",
    class: "col-major",
    renderer: (data) => data.EducationMajorName || "--",
  },
  {
    field: "WorkPlaceRecent",
    class: "col-last-workplace",
    renderer: (data) => data.WorkPlaceRecent || "--",
  },
  {
    field: "AttractivePersonnel",
    class: "col-exploiter",
    renderer: (data) => data.AttractivePersonnel || "--",
  },
  {
    field: "OrganizationUnitName",
    class: "col-user-unit",
    renderer: (data) => data.OrganizationUnitName || "--",
  },
  {
    field: "Overall",
    class: "col-fit-profile",
    renderer: (data) => renderFitProfileBadge(data.Overall),
  },
  {
    field: "AreaName",
    class: "col-area",
    renderer: (data) => data.AreaName || "--",
  },
  {
    field: "PresenterName",
    class: "col-referrer",
    renderer: (data) => data.PresenterName || "--",
  },
  {
    field: "ProbationInfoStatus",
    class: "col-receive-info",
    renderer: (data) => data.ProbationInfoStatus || "--",
  },
  {
    field: "IsTalentPoolDetail",
    class: "col-talent-pool",
    renderer: (data) =>
      data.IsTalentPoolDetail !== null
        ? data.IsTalentPoolDetail
          ? "Có"
          : "Không"
        : "--",
  },
  {
    field: "Action",
    class: "col-action",
    renderer: (data) =>
      `<button class="icon icon-edit cursor-pointer btn-edit-candidate" data-candidate-id="${data.CandidateID}"></button>`,
  },
];

// hàm tạo avatar từ tên ứng viên
function getInitials(fullName) {
  if (!fullName || fullName === "--") return "";

  const words = fullName.trim().split(/\s+/);

  // Nếu tên chỉ có 1 từ, lấy chữ cái đầu
  if (words.length === 1) {
    return words[0].charAt(0).toUpperCase();
  }

  // Nếu tên có 2 từ trở lên, lấy chữ cái đầu của 2 từ cuối
  const firstInitial = words[words.length - 2].charAt(0).toUpperCase();
  const lastInitial = words[words.length - 1].charAt(0).toUpperCase();

  return firstInitial + lastInitial;
}

// hàm tạo màu nền ngẫu nhiên cho avatar dựa trên tên
function getAvatarColor(name) {
  const colors = [
    "#FF6B3E",
    "#00AEEF",
    "#9C75E3",
    "#6BCB6B",
    "#E53A5A",
    "#FFC700",
    "#E53A99",
    "#4A90E2",
    "#00A3E8",
    "#FF99B3",
    "#3FE0B0",
  ];

  if (!name || name === "--") return colors[0];

  // Tạo hash từ tên để có màu nhất quán
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }

  // trả về màu dựa trên hash
  return colors[Math.abs(hash) % colors.length];
}

// hàm tạo đánh giá dạng sao
function renderStarRating(score) {
  if (score === null || score === undefined) {
    return "--";
  }

  const maxStars = 5;
  const filledStars = Math.round(score); // Làm tròn điểm số
  let starsHTML = '<div class="star-rating display-flex gap-2">';

  for (let i = 1; i <= maxStars; i++) {
    if (i <= filledStars) {
      starsHTML += '<i class="fa-solid fa-star star-filled"></i>';
    } else {
      starsHTML += '<i class="fa-solid fa-star star-empty"></i>';
    }
  }
  starsHTML += "</div>";
  return starsHTML;
}

// hàm tạo badge phù hợp với chân dung
function renderFitProfileBadge(percentage) {
  if (percentage === null || percentage === undefined) {
    return "--";
  }

  let badgeClass = "";

  // Xác định class dựa trên phần trăm
  if (percentage >= 0 && percentage <= 29) {
    badgeClass = "fit-badge fit-badge-low"; // Màu đỏ
  } else if (percentage >= 30 && percentage <= 69) {
    badgeClass = "fit-badge fit-badge-medium"; // Màu vàng
  } else if (percentage >= 70 && percentage <= 100) {
    badgeClass = "fit-badge fit-badge-high"; // Màu xanh
  }

  return `
    <div class="${badgeClass}">
      <span class="fit-badge-dot">●</span>
      <span class="fit-badge-text">${percentage}%</span>
      <i class="fa-solid fa-chevron-right fit-badge-arrow"></i>
    </div>
  `;
}

// hàm format ngày theo định dạng DD/MM/YYYY
function formatApplyDate(isoDateString) {
  if (!isoDateString) return null;
  try {
    const date = new Date(isoDateString);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  } catch (e) {
    return isoDateString;
  }
}

// hàm tạo HTML cho một hàng trong bảng
function createTableRowHTML(candidate) {
  let rowContent = "";

  // Tạo nội dung cho từng ô trong hàng
  for (const col of COLUMN_MAPPING) {
    const cellHTML = col.renderer(candidate);

    let titleAttr = "";

    // Xử lý cho cột tên
    if (col.field === "CandidateName") {
      const candidateName = candidate.CandidateName || "";
      if (candidateName && candidateName !== "--") {
        titleAttr = `title="${candidateName}"`;
      }
    } else {
      // Lấy text thuần để làm title cho các cột khác
      const tempDiv = document.createElement("div");
      tempDiv.innerHTML = cellHTML;
      const textContent = tempDiv.textContent || tempDiv.innerText || "";
      const cleanText = textContent.trim();

      // Chỉ thêm title nếu có nội dung và không phải là "--"
      if (cleanText && cleanText !== "--") {
        titleAttr = `title="${cleanText}"`;
      }
    }

    rowContent += `<div class="table-cell ${col.class} cursor-pointer" ${titleAttr}>${cellHTML}</div>`;
  }

  // Kiểm tra nếu là bản ghi trùng lặp
  const rowClass =
    candidate.IsDuplicate === 1 ? "table-row row-duplicate" : "table-row";

  return `<div class="${rowClass} display-flex" data-id="${candidate.CandidateID}">${rowContent}</div>`;
}

// hàm render bảng ứng viên từ dữ liệu JSON thô
export function renderCandidateTable(rawJsonData) {
  const tableBodyElement = document.getElementById("candidate-data-rows");

  if (!tableBodyElement) {
    console.error("Không tìm thấy container #candidate-data-rows.");
    return;
  }

  const candidateData =
    rawJsonData && rawJsonData.Data && rawJsonData.Data.PageData
      ? rawJsonData.Data.PageData
      : [];
  const totalRecords =
    rawJsonData && rawJsonData.Data && rawJsonData.Data.Total
      ? rawJsonData.Data.Total
      : 0;

  let rowsHTML = "";

  candidateData.forEach((candidate) => {
    rowsHTML += createTableRowHTML(candidate);
  });

  tableBodyElement.innerHTML = rowsHTML;

  // Đồng bộ scroll ngang
  syncHeaderBodyScroll();
}
