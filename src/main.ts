// import Alpine from "alpinejs";

// declare const XLSX: any;

// interface ExcelRow {
//   [key: string]: any;
// }

// window.Alpine = Alpine;

// /* ✅ REGISTER excelApp PROPERLY */
// Alpine.data("excelApp", () => ({
//   tableHeaders: [] as string[],
//   tableData: [] as ExcelRow[],
//   errorMessage: "",

//   handleFileUpload(event: Event) {
//     this.resetState();

//     try {
//       const input = event.target as HTMLInputElement;
//       if (!input.files || input.files.length === 0) {
//         throw new Error("No file selected.");
//       }

//       const file = input.files[0];

//       if (!this.isValidExcelFile(file)) {
//         throw new Error("Only .xls or .xlsx files are allowed.");
//       }

//       const reader = new FileReader();

//       reader.onload = () => {
//         try {
//           const workbook = XLSX.read(reader.result, { type: "binary" });
//           const sheet = workbook.Sheets[workbook.SheetNames[0]];
//           const data: ExcelRow[] = XLSX.utils.sheet_to_json(sheet);

//           if (!data.length) {
//             throw new Error("Excel file is empty.");
//           }

//           this.tableHeaders = Object.keys(data[0]);
//           this.tableData = data;
//         } catch (err: any) {
//           this.errorMessage = err.message;
//         }
//       };

//       reader.readAsBinaryString(file);
//     } catch (err: any) {
//       this.errorMessage = err.message;
//     }
//   },

//   isValidExcelFile(file: File) {
//     return (
//       file.type ===
//         "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ||
//       file.type === "application/vnd.ms-excel"
//     );
//   },

//   resetState() {
//     this.errorMessage = "";
//     this.tableHeaders = [];
//     this.tableData = [];
//   }
// }));

// Alpine.start();
















// import Alpine from "alpinejs";

// declare const XLSX: any;

// interface ExcelRow {
//   [key: string]: any;
// }

// window.Alpine = Alpine;

// /* ✅ REGISTER excelApp PROPERLY */
// Alpine.data("excelApp", () => ({
//   tableHeaders: [] as string[],
//   tableData: [] as ExcelRow[],
//   errorMessage: "",

//   handleFileUpload(event: Event) {
//     this.resetState();

//     try {
//       const input = event.target as HTMLInputElement;
//       if (!input.files || input.files.length === 0) {
//         throw new Error("No file selected.");
//       }

//       const file = input.files[0];

//       if (!this.isValidExcelFile(file)) {
//         throw new Error("Only .xls or .xlsx files are allowed.");
//       }

//       const reader = new FileReader();

//       reader.onload = () => {
//         try {
//           const workbook = XLSX.read(reader.result, { type: "binary" });
//           const sheet = workbook.Sheets[workbook.SheetNames[0]];
//           const data: ExcelRow[] = XLSX.utils.sheet_to_json(sheet);

//           if (!data.length) {
//             throw new Error("Excel file is empty.");
//           }

//           this.tableHeaders = Object.keys(data[0]);
//           this.tableData = data;
//         } catch (err: any) {
//           this.errorMessage = err.message;
//         }
//       };

//       reader.readAsBinaryString(file);
//     } catch (err: any) {
//       this.errorMessage = err.message;
//     }
//   },

//   isValidExcelFile(file: File) {
//     return (
//       file.type ===
//         "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ||
//       file.type === "application/vnd.ms-excel"
//     );
//   },

//   resetState() {
//     this.errorMessage = "";
//     this.tableHeaders = [];
//     this.tableData = [];
//   }
// }));

// Alpine.start();



import Alpine from "alpinejs";
import { excelApp } from "./excelApp"

window.Alpine = Alpine;

Alpine.data("excelApp", excelApp);

Alpine.start();
