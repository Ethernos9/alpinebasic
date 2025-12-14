import * as XLSX from "xlsx";

interface ExcelRow {
  [key: string]: any;
}

export function excelApp() {
  return {
    tableHeaders: [] as string[],
    tableData: [] as ExcelRow[],
    errorMessage: "",

    async handleFileUpload(event: Event) {
      this.resetState();

      try {
        const input = event.target as HTMLInputElement;

        if (!input.files || input.files.length === 0) {
          throw new Error("No file selected.");
        }

        const file = input.files[0];

        this.validateExcelFile(file);

        const data = await file.arrayBuffer();

        const workbook = XLSX.read(data, { type: "array" });

        if (!workbook.SheetNames.length) {
          throw new Error("Excel file contains no sheets.");
        }

        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];

        const jsonData: ExcelRow[] =
          XLSX.utils.sheet_to_json(worksheet, { defval: "" });

        if (!jsonData.length) {
          throw new Error("Excel sheet is empty.");
        }

        this.tableHeaders = Object.keys(jsonData[0]);
        this.tableData = jsonData;

      } catch (error: any) {
        this.errorMessage = error.message || "Failed to process Excel file.";
      }
    },

    validateExcelFile(file: File) {
      const allowedMimeTypes = [
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "application/vnd.ms-excel"
      ];

      const extension = file.name.split(".").pop()?.toLowerCase();

      if (
        !allowedMimeTypes.includes(file.type) ||
        !["xls", "xlsx"].includes(extension || "")
      ) {
        throw new Error("Invalid file type. Please upload an Excel file.");
      }
    },

    resetState() {
      this.errorMessage = "";
      this.tableHeaders = [];
      this.tableData = [];
    }
  };
}
