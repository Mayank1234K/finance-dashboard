function downloadFile({ data, fileName, fileType }) {
  const blob = new Blob([data], { type: fileType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function exportToJSON(data, fileName = "transactions.json") {
  downloadFile({
    data: JSON.stringify(data, null, 2),
    fileName,
    fileType: "application/json"
  });
}

export function exportToCSV(data, fileName = "transactions.csv") {
  if (!data.length) return;

  const headers = ["id", "date", "description", "amount", "category", "type"];
  const rows = data.map((item) =>
    headers
      .map((header) => `"${String(item[header] ?? "").replace(/"/g, '""')}"`)
      .join(",")
  );

  const csvContent = [headers.join(","), ...rows].join("\n");

  downloadFile({
    data: csvContent,
    fileName,
    fileType: "text/csv"
  });
}