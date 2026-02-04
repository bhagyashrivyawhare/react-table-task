import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

const DownloadExcel = ({ filteredData }) => {
  const handleDownload = () => {
    const worksheet = XLSX.utils.json_to_sheet(filteredData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Users");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    const fileData = new Blob([excelBuffer], {
      type: "application/octet-stream",
    });

    saveAs(fileData, "TableData.xlsx");
  };

  return (
    <button onClick={handleDownload} style={btnStyle}>
      Download Excel
    </button>
  );
};

const btnStyle = {
  padding: "10px 15px",
  background: "green",
  color: "white",
  border: "none",
  cursor: "pointer",
  marginBottom: "10px",
};

export default DownloadExcel;
