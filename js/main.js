import { renderCandidateTable } from "./components/candidateTable.js";
import { syncHeaderBodyScroll } from "./components/helperTableScroll.js";
import {
  getCandidateData,
  saveCandidateData,
} from "./utils/localStorageManager.js";

const DATA_URL = "./js/data/data.json";

// Hàm tải dữ liệu từ file JSON
async function loadDataFromFile() {
  try {
    const response = await fetch(DATA_URL);

    if (!response.ok) {
      throw new Error(
        `Lỗi tải dữ liệu: ${response.status} ${response.statusText}`
      );
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Lỗi khi tải dữ liệu từ file:", error);
    return null;
  }
}

// Hàm khởi tạo dữ liệu bảng
async function initializeTableData() {
  try {
    // Kiểm tra xem đã có dữ liệu trong localStorage chưa
    let data = getCandidateData();

    if (!data) {
      // Nếu chưa có, tải từ file JSON và lưu vào localStorage
      console.log(
        "Không tìm thấy dữ liệu trong localStorage. Đang tải từ file..."
      );
      data = await loadDataFromFile();

      if (data) {
        saveCandidateData(data);
        console.log("Dữ liệu mặc định đã được tải và lưu vào localStorage.");
      } else {
        throw new Error("Không thể tải dữ liệu từ file.");
      }
    } else {
      console.log("Đã tải dữ liệu từ localStorage.");
    }

    // Hiển thị dữ liệu
    if (data) {
      renderCandidateTable(data);
      console.log("Dữ liệu bảng ứng viên đã được hiển thị thành công!");
    }
  } catch (error) {
    console.error("Xảy ra lỗi trong quá trình khởi tạo dữ liệu:", error);
  }
}

document.addEventListener("DOMContentLoaded", initializeTableData);
syncHeaderBodyScroll();

//log : tên hàm + số bước + tên giá trị + giá trị
function saveSomething(ob) {
  console.log(`saveSomething - 1 - ob: `, ob);
  if (ob.name) {
    console.log(`saveSomething - 1.1 - name`, ob.name);
  } else {
    console.log(`saveSomething - 1.2`);
  }
}

saveSomething({ name: "Nguyen Van A" });
