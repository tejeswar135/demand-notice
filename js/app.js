(function (global) {
  'use strict';

  const LAYOUT_DESCRIPTIONS = {
    1: '1 per page (1 col × 1 row • 210mm × 297mm)',
    2: '2 per page (1 col × 2 rows • 210mm × 148.5mm)',
    4: '4 per page (2 cols × 2 rows • 105mm × 148.5mm)',
    6: '6 per page (2 cols × 3 rows • 105mm × 99mm)',
    8: '8 per page (2 cols × 4 rows • 105mm × 74.25mm)'
  };

  function init() {
    const { DefaultData, ExcelHandler, NoticeRenderer } = global.DemandApp;

    const sheetsContainer = document.getElementById('sheetsContainer');
    const totalNoticesCountEl = document.getElementById('totalNoticesCount');
    const totalPagesCountEl = document.getElementById('totalPagesCount');
    const layoutDescriptorEl = document.getElementById('layoutDescriptor');
    const dataSourceBadgeEl = document.getElementById('dataSourceBadge');
    const searchInput = document.getElementById('searchInput');
    const excelFileInput = document.getElementById('excelFileInput');
    const downloadSampleBtn = document.getElementById('downloadSampleBtn');
    const resetSampleBtn = document.getElementById('resetSampleBtn');
    const printPdfBtn = document.getElementById('printPdfBtn');
    const statusToast = document.getElementById('statusToast');
    const zoomOutBtn = document.getElementById('zoomOutBtn');
    const zoomInBtn = document.getElementById('zoomInBtn');
    const zoomFitBtn = document.getElementById('zoomFitBtn');
    const zoomLabel = document.getElementById('zoomLabel');

    let allRecords = DefaultData.SAMPLE_RECORDS.map(ExcelHandler.enrichRecord);
    let currentDensity = 4;
    let currentZoom = 100;
    let toastTimer = null;

    function showToast(message, type) {
      statusToast.textContent = message;
      statusToast.className = 'status-toast no-print' + (type ? ` is-${type}` : '');
      statusToast.hidden = false;
      if (toastTimer) {
        global.clearTimeout(toastTimer);
      }
      toastTimer = global.setTimeout(() => {
        statusToast.hidden = true;
      }, 4200);
    }

    function getFilteredRecords() {
      const query = (searchInput.value || '').trim().toLowerCase();
      if (!query) return allRecords;
      return allRecords.filter((rec) => {
        return (
          rec.Owner_Name.toLowerCase().includes(query) ||
          rec.New_Assessment_No.toLowerCase().includes(query) ||
          rec.Old_Assessment_No.toLowerCase().includes(query) ||
          rec.Gram_Panchayat.toLowerCase().includes(query)
        );
      });
    }

    function render() {
      const filtered = getFilteredRecords();
      const totalPages = NoticeRenderer.renderSheets(
        sheetsContainer,
        filtered,
        currentDensity
      );
      totalNoticesCountEl.textContent = String(filtered.length);
      totalPagesCountEl.textContent = String(totalPages);
      layoutDescriptorEl.textContent = LAYOUT_DESCRIPTIONS[currentDensity] || '';
    }

    // Density Switcher (1, 2, 4, 6, 8)
    document.querySelectorAll('.density-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const density = Number(btn.getAttribute('data-density'));
        if (!LAYOUT_DESCRIPTIONS[density]) return;
        currentDensity = density;
        document.querySelectorAll('.density-btn').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        render();
      });
    });

    // Search Filter
    searchInput.addEventListener('input', render);

    // Zoom Controls
    function applyZoom(pct) {
      currentZoom = Math.max(50, Math.min(150, pct));
      document.documentElement.style.setProperty('--preview-zoom', (currentZoom / 100).toFixed(2));
      zoomLabel.textContent = `${currentZoom}%`;
    }

    zoomOutBtn.addEventListener('click', () => applyZoom(currentZoom - 10));
    zoomInBtn.addEventListener('click', () => applyZoom(currentZoom + 10));
    zoomFitBtn.addEventListener('click', () => applyZoom(100));

    // Excel / CSV Upload
    excelFileInput.addEventListener('change', async (evt) => {
      const file = evt.target.files && evt.target.files[0];
      if (!file) return;
      try {
        const result = await ExcelHandler.parseFile(file);
        allRecords = result.records;
        searchInput.value = '';
        dataSourceBadgeEl.textContent = `${file.name} (${allRecords.length} rows)`;
        dataSourceBadgeEl.classList.add('is-uploaded');
        render();
        showToast(
          `Loaded ${allRecords.length} demand notices from "${file.name}".`,
          'success'
        );
      } catch (err) {
        showToast(err.message || 'Failed to parse uploaded file.', 'error');
      } finally {
        excelFileInput.value = '';
      }
    });

    // Sample Excel Download & Reset
    downloadSampleBtn.addEventListener('click', () => {
      ExcelHandler.downloadSampleExcel();
      showToast('Sample Excel downloaded.', 'success');
    });

    resetSampleBtn.addEventListener('click', () => {
      allRecords = DefaultData.SAMPLE_RECORDS.map(ExcelHandler.enrichRecord);
      searchInput.value = '';
      dataSourceBadgeEl.textContent = 'Built-in Sample Data';
      dataSourceBadgeEl.classList.remove('is-uploaded');
      render();
      showToast('Restored built-in sample notices.', 'success');
    });

    // Print / Save PDF
    printPdfBtn.addEventListener('click', () => {
      global.print();
    });

    render();
  }

  document.addEventListener('DOMContentLoaded', init);
})(window);
