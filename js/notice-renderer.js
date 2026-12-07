(function (global) {
  'use strict';

  function escapeHtml(value) {
    return String(value === null || value === undefined ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatAmount(num) {
    const val = Number(num) || 0;
    const isWhole = Math.abs(val - Math.round(val)) < 1e-9;
    return val.toLocaleString('en-IN', {
      minimumFractionDigits: isWhole ? 0 : 2,
      maximumFractionDigits: 2
    });
  }

  function buildNoticeCardHtml(record, apLogoSrc, prLogoSrc) {
    const arrears = Number(record.Arrears_Demand) || 0;
    const current = Number(record.Current_Demand) || 0;
    const rebate = Number(record.Rebate_Amount) || 0;
    const currentBeforeDue = Math.max(0, Math.round((current - rebate) * 100) / 100);
    const totalDemand = Math.round((arrears + current) * 100) / 100;
    const totalBeforeDue = Math.round((arrears + currentBeforeDue) * 100) / 100;
    const totalAfterDue = totalDemand;

    const rows = [];
    if (arrears > 0) {
      rows.push({
        sl: 1,
        year: 'బకాయి',
        head: 'బకాయి',
        demand: arrears,
        rebate: 0,
        beforeDue: arrears,
        afterDue: arrears
      });
      rows.push({
        sl: 2,
        year: record.Financial_Year,
        head: 'ప్రస్తుతము',
        demand: current,
        rebate: rebate,
        beforeDue: currentBeforeDue,
        afterDue: current
      });
    } else {
      rows.push({
        sl: 1,
        year: record.Financial_Year,
        head: 'ప్రస్తుతము',
        demand: current,
        rebate: rebate,
        beforeDue: currentBeforeDue,
        afterDue: current
      });
    }

    const tbodyHtml = rows
      .map(
        (r) => `
          <tr>
            <td>${r.sl}</td>
            <td>${escapeHtml(r.year)}</td>
            <td>${escapeHtml(r.head)}</td>
            <td class="num-col">${formatAmount(r.demand)}</td>
            <td class="num-col">${formatAmount(r.rebate)}</td>
            <td class="num-col">${formatAmount(r.beforeDue)}</td>
            <td class="num-col">${formatAmount(r.afterDue)}</td>
          </tr>
        `
      )
      .join('');

    return `
      <article class="notice-card">
        <div class="notice-watermark" aria-hidden="true"><span>DEMAND NOTICE</span></div>
        <div class="notice-body">
          <header class="notice-header">
            <div class="logo-slot ap-logo">
              <img src="${escapeHtml(apLogoSrc)}" alt="AP Government Emblem" />
            </div>
            <h2 class="notice-title">ఇంటి పన్ను డిమాండ్ నోటిసు</h2>
            <div class="logo-slot pr-logo">
              <img src="${escapeHtml(prLogoSrc)}" alt="Panchayati Raj Logo" />
            </div>
          </header>

          <div class="location-strip">
            <span class="loc-item">
              <span class="loc-dot" aria-hidden="true"></span>
              <span class="loc-label">గ్రామ పంచాయితీ:</span>
              <span class="loc-value">${escapeHtml(record.Gram_Panchayat)}</span>
            </span>
            <span class="loc-item">
              <span class="loc-dot" aria-hidden="true"></span>
              <span class="loc-label">మండలము:</span>
              <span class="loc-value">${escapeHtml(record.Mandal)}</span>
            </span>
            <span class="loc-item">
              <span class="loc-dot" aria-hidden="true"></span>
              <span class="loc-label">జిల్లా:</span>
              <span class="loc-value">${escapeHtml(record.District)}</span>
            </span>
          </div>

          <div class="assessment-row">
            <span>కొత్త అసెస్మెంటు నెం: <strong>${escapeHtml(record.New_Assessment_No)}</strong></span>
            <span>పాత అసెస్మెంటు నెం: <strong>${escapeHtml(record.Old_Assessment_No)}</strong></span>
          </div>

          <div class="amount-banner">
            ఈ క్రింద తెలుపబడియుండు వివరముల ప్రకారము 2027 సంవత్సరపు మార్చి 31వ తేదీతో అంత్యమగు
            <span class="banner-highlight">${escapeHtml(record.Financial_Year)}</span>
            ఆర్ధిక సంవత్సరమునకు మీ ఇంటికి సంభందించి మీ వద్ద నుండి వసూలు కావలసిన పన్నులు మొత్తము రూ.
            <span class="banner-highlight">${formatAmount(totalDemand)}</span> /-లు. అక్షరాల
            <span class="banner-highlight">${escapeHtml(record.Amount_In_Words)}</span> రూపాయలు.
          </div>

          <div class="addressee-box">
            <div class="addressee-top">
              <span class="addressee-label">నోటీసు జారీ అయిన వ్యక్తి:</span>
              <span class="addressee-name">శ్రీ ${escapeHtml(record.Owner_Name)}</span>
            </div>
            <div class="addressee-relation">S/o/W/o/D/o: ${escapeHtml(record.Relation_Name)}</div>
          </div>

          <ul class="instructions-list">
            <li>ఈ నోటీసు అందజేసిన తారీఖు నుండి 15 రోజులలోగా మొత్తమును చెల్లించవలెను.</li>
            <li>అయితే ఈ ఆర్థిక సంవత్సరం రాష్ట్ర ప్రభుత్వం కల్పించిన ప్రత్యేక రిబెట్ (రాయితీ ) సౌకర్యము 30.05.2026 నాటికి ఇంటి పన్ను చెల్లించినవారికి మాత్రమే వర్తిస్తుంది.</li>
            <li>30.05.2026 నాటికి చెల్లించని వారిపై నిబంధనల ప్రకారం తదుపరి చర్యలు చేపట్టబడును.</li>
          </ul>

          <div class="fixed-meta-bar">
            <span>డిమాండ్ నోటీసు అందజేసిన / చేరవేసిన తేదీ: <strong>2026-04-25</strong></span>
            <span>డిమాండ్ నోటీసు అందజేసిన / చేరవేసిన విధానము: <strong>డిజిటల్ పద్ధతి ద్వారా ఆన్‌లైన్ లో</strong></span>
          </div>

          <table class="demand-table">
            <thead>
              <tr class="header-titles">
                <th class="col-sl">క్రమ సంఖ్య</th>
                <th class="col-year">డిమాండ్ సంవత్సరం</th>
                <th class="col-head">డిమాండ్ విభాగం</th>
                <th class="col-demand">డిమాండ్ మొత్తం (₹)(ఇంటి పన్ను మరియు ఇతర సెస్‌లు, పన్నులు కలిపి)</th>
                <th class="col-rebate">ఇంటి పన్ను డిమాండ్ పై 5% రాయితీ మొత్తం (₹) (01.05.2026 నుండి 30.05.2026 వరకు)</th>
                <th class="col-before">రాయితీ పోగా 30.05.2026 లోపు చెల్లించవలసిన మొత్తం (₹)</th>
                <th class="col-after">30.05.2026 తర్వాత చెల్లించవలసిన మొత్తం (₹) (రాయితీ వర్తించదు)</th>
              </tr>
              <tr class="header-numbers">
                <th>1</th>
                <th>2</th>
                <th>3</th>
                <th>4</th>
                <th>5</th>
                <th>6 (4-5)</th>
                <th>7</th>
              </tr>
            </thead>
            <tbody>
              ${tbodyHtml}
            </tbody>
            <tfoot>
              <tr class="total-row">
                <td colspan="3" class="total-label">మొత్తం:</td>
                <td class="num-col">${formatAmount(totalDemand)}</td>
                <td class="num-col">${formatAmount(rebate)}</td>
                <td class="num-col">${formatAmount(totalBeforeDue)}</td>
                <td class="num-col">${formatAmount(totalAfterDue)}</td>
              </tr>
            </tfoot>
          </table>

          <div class="signature-line">పంచాయితీ కార్యదర్శి</div>

          <div class="statutory-notes">
            <div class="note-line note-gamani">
              <span><strong>* గమనిక:</strong> 5% రాయితీ మొత్తం కేవలం ప్రస్తుత ఆర్థిక సంవత్సరం ఇంటి పన్ను మొత్తంపై మాత్రమే వర్తిస్తుంది. అయితే ఇంటి పన్నుపై అదనంగా విధించబడిన యూజర్ చార్జీలు మరియు ఇతర సెస్‌లకు ఈ రాయితీ వర్తించదు.</span>
            </div>
            <div class="note-line">
              <span class="note-diamond" aria-hidden="true">◆</span>
              <span>పై పేర్కొన్న రాయితీ ( 01.05.2026 నుండి 30.05.2026 వరకు) గడువులో చెల్లింపు చేయబడనిచో రాయితీ వర్తించదు. గడువు తర్వాత పూర్తి డిమాండ్ మొత్తం చెల్లించవలెను.</span>
            </div>
            <div class="note-line">
              <span class="note-diamond" aria-hidden="true">◆</span>
              <span>ఈ నోటీసు ఆంధ్రప్రదేశ్ పంచాయతీ రాజ్ చట్టం, 1994 నిబంధనలకు లోబడి అమలులో ఉన్న నియమ నిబంధనల ప్రకారం జారీ చేయబడినది.</span>
            </div>
            <div class="note-line">
              <span class="note-diamond" aria-hidden="true">◆</span>
              <span>ఈ నోటీసు ఆన్లైన్ ద్వారా డిజిటల్ రూపములో జెనరేట్ చేయబడింది. ఇందులో చూపించిన వివరాలలో మీకు ఏదైనా సందేహము ఉంటే ఈ నోటీసు అందిన వారం రోజులలోగా మీ గ్రామ పంచాయతీ కార్యాలయములో మీ గ్రామ పంచాయతీ కార్యదర్శి / పంచాయతీ అభివృద్ధి అధికారి ద్వారా నివృత్తి చేసుకోవచ్చు లేదా సంబంధిత డాకుమెంట్స్ ని అందజేసి సరిచేసుకోవచ్చు.</span>
            </div>
            <div class="note-line">
              <span class="note-diamond" aria-hidden="true">◆</span>
              <span>ఈ ఇంటి పన్ను నోటీసు సదరు ఆస్థిపై ఎటువంటి యాజమాన్యపు హక్కు కలుగ చేయలేదు. ఇది కేవలం గ్రామ పంచాయతీ పరిధిలోని స్థలములలో నిర్మించుకున్న ఇళ్లు, భవనాలు వంటి తదితర నిర్మాణాలకు వినియోగించుకున్నందుకు మాత్రమె విధించబడిన ఇంటి పన్నుకు సంబంధించి నోటీసు.</span>
            </div>
          </div>

          <div class="system-footer">* This is a system-generated Demand Notice; no signature required.</div>
        </div>
      </article>
    `;
  }

  function renderSheets(container, records, perPage) {
    container.setAttribute('data-layout', String(perPage));

    if (!records || records.length === 0) {
      container.innerHTML =
        '<div class="empty-state"><strong>No notices match your filter.</strong><p>Clear the search box or upload an Excel/CSV file.</p></div>';
      return 0;
    }

    const { AP_LOGO_PATH, PR_LOGO_PATH } = global.DemandApp.DefaultData;
    const totalPages = Math.ceil(records.length / perPage);
    const fragment = document.createDocumentFragment();

    for (let pageIdx = 0; pageIdx < totalPages; pageIdx += 1) {
      const sheet = document.createElement('section');
      sheet.className = 'a4-sheet';
      sheet.setAttribute('aria-label', `A4 Sheet ${pageIdx + 1} of ${totalPages}`);

      const start = pageIdx * perPage;
      const slice = records.slice(start, start + perPage);

      let cellsHtml = '';
      for (let slotIdx = 0; slotIdx < perPage; slotIdx += 1) {
        const record = slice[slotIdx];
        if (record) {
          cellsHtml += `<div class="notice-cell">${buildNoticeCardHtml(record, AP_LOGO_PATH, PR_LOGO_PATH)}</div>`;
        } else {
          cellsHtml += '<div class="notice-cell is-empty" aria-hidden="true"></div>';
        }
      }

      sheet.innerHTML = cellsHtml;
      fragment.appendChild(sheet);
    }

    container.innerHTML = '';
    container.appendChild(fragment);
    return totalPages;
  }

  global.DemandApp = global.DemandApp || {};
  global.DemandApp.NoticeRenderer = {
    renderSheets: renderSheets
  };
})(window);
