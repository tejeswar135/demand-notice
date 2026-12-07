(function (global) {
  'use strict';

  const FIELD_ALIASES = {
    District: ['district', 'dist', 'jilla', 'జిల్లా'],
    Mandal: ['mandal', 'mandalam', 'mandal_name', 'మండలము', 'మండలం'],
    Gram_Panchayat: [
      'gram_panchayat',
      'grampanchayat',
      'gp',
      'gp_name',
      'panchayat',
      'panchayat_name',
      'village',
      'గ్రామపంచాయితీ',
      'గ్రామ_పంచాయితీ'
    ],
    New_Assessment_No: [
      'new_assessment_no',
      'new_assessment',
      'new_assmt_no',
      'assessment_no',
      'assmt_no',
      'new_asst_no',
      'house_tax_no',
      'కొత్త_అసెస్మెంటు_నెం'
    ],
    Old_Assessment_No: [
      'old_assessment_no',
      'old_assessment',
      'old_assmt_no',
      'old_asst_no',
      'old_door_no',
      'పాత_అసెస్మెంటు_నెం'
    ],
    Owner_Name: [
      'owner_name',
      'assessee_name',
      'tax_payer_name',
      'taxpayer_name',
      'name',
      'person_name',
      'పేరు'
    ],
    Relation_Name: [
      'relation_name',
      'father_name',
      'husband_name',
      'guardian_name',
      'care_of',
      'so_wo_do',
      'father_husband_name',
      'తండ్రి_భర్త_పేరు'
    ],
    Financial_Year: [
      'financial_year',
      'fin_year',
      'fy',
      'assessment_year',
      'demand_year',
      'ఆర్ధిక_సంవత్సరం'
    ],
    Arrears_Demand: [
      'arrears_demand',
      'arrears',
      'arrear_demand',
      'arrear_amount',
      'arrears_amount',
      'bakayi',
      'బకాయి'
    ],
    Current_Demand: [
      'current_demand',
      'current',
      'current_tax',
      'current_amount',
      'house_tax',
      'present_demand',
      'ప్రస్తుతము'
    ],
    Rebate_Amount: [
      'rebate_amount',
      'rebate',
      'discount',
      'discount_amount',
      'rebate_5_percent',
      'రాయితీ'
    ]
  };

  function normalizeHeaderKey(header) {
    return String(header || '')
      .trim()
      .toLowerCase()
      .replace(/[\s\-./()]+/g, '_')
      .replace(/^_+|_+$/g, '');
  }

  function buildHeaderMap(rawHeaders) {
    const map = {};
    const normalizedEntries = rawHeaders.map((h) => ({
      raw: h,
      norm: normalizeHeaderKey(h)
    }));

    Object.keys(FIELD_ALIASES).forEach((canonicalKey) => {
      const aliases = FIELD_ALIASES[canonicalKey];
      // Exact alias match first
      let match = normalizedEntries.find(
        (entry) =>
          entry.norm === canonicalKey.toLowerCase() || aliases.includes(entry.norm)
      );
      // Fallback partial match
      if (!match) {
        match = normalizedEntries.find((entry) =>
          aliases.some((alias) => entry.norm.includes(alias) || alias.includes(entry.norm))
        );
      }
      if (match) {
        map[canonicalKey] = match.raw;
      }
    });

    return map;
  }

  function parseNumeric(val) {
    if (typeof val === 'number') {
      return Number.isFinite(val) ? val : 0;
    }
    if (val === null || val === undefined) return 0;
    const cleaned = String(val).replace(/[₹,\s]/g, '').trim();
    if (!cleaned) return 0;
    const num = Number(cleaned);
    return Number.isFinite(num) ? Math.max(0, num) : 0;
  }

  function cleanString(val, fallback) {
    if (val === null || val === undefined) return fallback;
    const str = String(val).trim();
    return str === '' ? fallback : str;
  }

  function enrichRecord(raw) {
    const arrears = parseNumeric(raw.Arrears_Demand);
    const current = parseNumeric(raw.Current_Demand);
    const rebate = Math.min(current, parseNumeric(raw.Rebate_Amount));
    const totalDemand = Math.round((arrears + current) * 100) / 100;

    return {
      District: cleanString(raw.District, '-'),
      Mandal: cleanString(raw.Mandal, '-'),
      Gram_Panchayat: cleanString(raw.Gram_Panchayat, '-'),
      New_Assessment_No: cleanString(raw.New_Assessment_No, '-'),
      Old_Assessment_No: cleanString(raw.Old_Assessment_No, '-'),
      Owner_Name: cleanString(raw.Owner_Name, '-'),
      Relation_Name: cleanString(raw.Relation_Name, '-'),
      Financial_Year: cleanString(raw.Financial_Year, '2026-27'),
      Arrears_Demand: arrears,
      Current_Demand: current,
      Rebate_Amount: rebate,
      Total_Demand: totalDemand,
      Amount_In_Words: global.DemandApp.NumberToWords.toIndianCurrencyWords(totalDemand),
      Notice_Date: '2026-04-25'
    };
  }

  function parseRowsWithSheetJS(file) {
    return new Promise((resolve, reject) => {
      if (!global.XLSX) {
        reject(new Error('SheetJS library failed to load.'));
        return;
      }

      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Could not read the selected file.'));
      reader.onload = (evt) => {
        try {
          const data = new Uint8Array(evt.target.result);
          const workbook = global.XLSX.read(data, { type: 'array' });
          const firstSheetName = workbook.SheetNames[0];
          if (!firstSheetName) {
            reject(new Error('The uploaded workbook contains no sheets.'));
            return;
          }
          const worksheet = workbook.Sheets[firstSheetName];
          const rawRows = global.XLSX.utils.sheet_to_json(worksheet, {
            defval: '',
            raw: true
          });

          if (!rawRows || rawRows.length === 0) {
            reject(new Error('No data rows found in the first sheet.'));
            return;
          }

          const rawHeaders = Object.keys(rawRows[0]);
          const headerMap = buildHeaderMap(rawHeaders);

          const normalizedRecords = rawRows
            .map((row) => {
              const mapped = {};
              Object.keys(FIELD_ALIASES).forEach((key) => {
                const sourceCol = headerMap[key];
                mapped[key] = sourceCol !== undefined ? row[sourceCol] : '';
              });
              return mapped;
            })
            .filter(
              (r) =>
                String(r.Owner_Name || '').trim() !== '' ||
                String(r.New_Assessment_No || '').trim() !== '' ||
                parseNumeric(r.Current_Demand) > 0 ||
                parseNumeric(r.Arrears_Demand) > 0
            )
            .map(enrichRecord);

          if (normalizedRecords.length === 0) {
            reject(
              new Error(
                'No valid demand notice rows matched expected columns (Owner_Name, New_Assessment_No, Current_Demand, etc.).'
              )
            );
            return;
          }

          resolve({
            records: normalizedRecords,
            matchedColumns: Object.keys(headerMap)
          });
        } catch (err) {
          reject(err);
        }
      };
      reader.readAsArrayBuffer(file);
    });
  }

  function downloadSampleExcel() {
    if (!global.XLSX) return;
    const sampleRows = global.DemandApp.DefaultData.SAMPLE_RECORDS.map((r) => ({
      District: r.District,
      Mandal: r.Mandal,
      Gram_Panchayat: r.Gram_Panchayat,
      New_Assessment_No: r.New_Assessment_No,
      Old_Assessment_No: r.Old_Assessment_No,
      Owner_Name: r.Owner_Name,
      Relation_Name: r.Relation_Name,
      Financial_Year: r.Financial_Year,
      Arrears_Demand: r.Arrears_Demand,
      Current_Demand: r.Current_Demand,
      Rebate_Amount: r.Rebate_Amount
    }));

    const ws = global.XLSX.utils.json_to_sheet(sampleRows);
    ws['!cols'] = [
      { wch: 14 },
      { wch: 14 },
      { wch: 18 },
      { wch: 18 },
      { wch: 16 },
      { wch: 26 },
      { wch: 22 },
      { wch: 14 },
      { wch: 15 },
      { wch: 15 },
      { wch: 15 }
    ];
    const wb = global.XLSX.utils.book_new();
    global.XLSX.utils.book_append_sheet(wb, ws, 'HouseTaxDemand');
    global.XLSX.writeFile(wb, 'Gram_Panchayat_House_Tax_Sample.xlsx');
  }

  global.DemandApp = global.DemandApp || {};
  global.DemandApp.ExcelHandler = {
    enrichRecord: enrichRecord,
    parseFile: parseRowsWithSheetJS,
    downloadSampleExcel: downloadSampleExcel
  };
})(window);
