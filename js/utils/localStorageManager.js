const LOCALSTORAGE_KEY = "candidateData";

// lấy dữ liệu ứng viên từ localStorage
export function getCandidateData() {
  try {
    const storedData = localStorage.getItem(LOCALSTORAGE_KEY);
    if (storedData) {
      return JSON.parse(storedData);
    }
    return null;
  } catch (error) {
    console.error("Lỗi khi đọc dữ liệu từ localStorage:", error);
    return null;
  }
}

// lưu dữ liệu ứng viên vào localStorage
export function saveCandidateData(data) {
  try {
    localStorage.setItem(LOCALSTORAGE_KEY, JSON.stringify(data));
    console.log("Dữ liệu đã được lưu vào localStorage.");
    return true;
  } catch (error) {
    console.error("Lỗi khi lưu dữ liệu vào localStorage:", error);
    return false;
  }
}

// thêm một ứng viên mới vào localStorage
export function addCandidate(newCandidate) {
  try {
    const data = getCandidateData();
    if (data && data.Data && data.Data.PageData) {
      data.Data.PageData.unshift(newCandidate); // Thêm vào đầu danh sách
      data.Data.Total = (data.Data.Total || 0) + 1;
      return saveCandidateData(data);
    }
    return false;
  } catch (error) {
    console.error("Lỗi khi thêm ứng viên:", error);
    return false;
  }
}
