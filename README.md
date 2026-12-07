# Gram Panchayat House Tax Demand Notice Generator (`ఇంటి పన్ను డిమాండ్ నోటిసు`)

Standalone, offline-first web application for bulk-generating **Swarna Panchayat** House Tax Demand Notices from Excel/CSV files with switchable A4 portrait density layouts (`1`, `2`, `4`, `6`, or `8` notices per sheet) and exact print/PDF export.

## Features
- **5 Switchable A4 Density Modes:** `1`, `2`, `4`, `6`, and `8` notices per `210mm × 297mm` sheet with live page count and dashed cut-lines.
- **Bulk Excel/CSV Import:** Client-side parsing via vendored SheetJS (`vendor/xlsx.full.min.js`) with flexible header matching and sample Excel download.
- **Auto-Calculations:** Automatic `Total_Demand` (`Arrears_Demand + Current_Demand`), Indian currency `Amount_In_Words`, conditional Arrears (`బకాయి`) / Current (`ప్రస్తుతము`) table rows, and `మొత్తం:` totals.
- **Print / Save PDF Fidelity:** Exact `@page { size: A4 portrait; margin: 0; }` and `print-color-adjust: exact`.
