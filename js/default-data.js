(function (global) {
  'use strict';

  // Official AP Government Emblem and Panchayati Raj Logo paths
  const AP_LOGO_PATH = 'assets/ap-logo.webp';
  const PR_LOGO_PATH = 'assets/pr-logo.jpg';

  const SAMPLE_RECORDS = [
    {
      District: 'కృష్ణా',
      Mandal: 'గన్నవరం',
      Gram_Panchayat: 'బుద్ధవరం',
      New_Assessment_No: '104500128',
      Old_Assessment_No: '412',
      Owner_Name: 'వేమూరి వెంకటేశ్వర రావు',
      Relation_Name: 'సత్యనారాయణ',
      Financial_Year: '2026-27',
      Arrears_Demand: 450,
      Current_Demand: 1200,
      Rebate_Amount: 60
    },
    {
      District: 'కృష్ణా',
      Mandal: 'గన్నవరం',
      Gram_Panchayat: 'బుద్ధవరం',
      New_Assessment_No: '104500129',
      Old_Assessment_No: '413/A',
      Owner_Name: 'కొండపల్లి లక్ష్మీ నరసమ్మ',
      Relation_Name: 'రామారావు',
      Financial_Year: '2026-27',
      Arrears_Demand: 0,
      Current_Demand: 960,
      Rebate_Amount: 48
    },
    {
      District: 'కృష్ణా',
      Mandal: 'గన్నవరం',
      Gram_Panchayat: 'బుద్ధవరం',
      New_Assessment_No: '104500130',
      Old_Assessment_No: '414',
      Owner_Name: 'షేక్ మస్తాన్ వలీ',
      Relation_Name: 'ఖాదర్ బాషా',
      Financial_Year: '2026-27',
      Arrears_Demand: 820,
      Current_Demand: 1500,
      Rebate_Amount: 75
    },
    {
      District: 'కృష్ణా',
      Mandal: 'గన్నవరం',
      Gram_Panchayat: 'బుద్ధవరం',
      New_Assessment_No: '104500131',
      Old_Assessment_No: '415',
      Owner_Name: 'నల్లమోతు సుబ్బారావు',
      Relation_Name: 'వెంకయ్య',
      Financial_Year: '2026-27',
      Arrears_Demand: 0,
      Current_Demand: 800,
      Rebate_Amount: 40
    },
    {
      District: 'కృష్ణా',
      Mandal: 'గన్నవరం',
      Gram_Panchayat: 'బుద్ధవరం',
      New_Assessment_No: '104500132',
      Old_Assessment_No: '416/B',
      Owner_Name: 'అడుసుమిల్లి పద్మావతి',
      Relation_Name: 'కోటేశ్వర రావు',
      Financial_Year: '2026-27',
      Arrears_Demand: 300,
      Current_Demand: 1100,
      Rebate_Amount: 55
    },
    {
      District: 'కృష్ణా',
      Mandal: 'గన్నవరం',
      Gram_Panchayat: 'బుద్ధవరం',
      New_Assessment_No: '104500133',
      Old_Assessment_No: '417',
      Owner_Name: 'కాట్రగడ్డ శ్రీనివాస రావు',
      Relation_Name: 'రంగారావు',
      Financial_Year: '2026-27',
      Arrears_Demand: 0,
      Current_Demand: 2400,
      Rebate_Amount: 120
    },
    {
      District: 'కృష్ణా',
      Mandal: 'గన్నవరం',
      Gram_Panchayat: 'బుద్ధవరం',
      New_Assessment_No: '104500134',
      Old_Assessment_No: '418',
      Owner_Name: 'బొప్పన నాగేశ్వర రావు',
      Relation_Name: 'బాపయ్య',
      Financial_Year: '2026-27',
      Arrears_Demand: 650,
      Current_Demand: 1400,
      Rebate_Amount: 70
    },
    {
      District: 'కృష్ణా',
      Mandal: 'గన్నవరం',
      Gram_Panchayat: 'బుద్ధవరం',
      New_Assessment_No: '104500135',
      Old_Assessment_No: '419',
      Owner_Name: 'మండవ అంజమ్మ',
      Relation_Name: 'పుల్లయ్య',
      Financial_Year: '2026-27',
      Arrears_Demand: 0,
      Current_Demand: 720,
      Rebate_Amount: 36
    },
    {
      District: 'కృష్ణా',
      Mandal: 'గన్నవరం',
      Gram_Panchayat: 'బుద్ధవరం',
      New_Assessment_No: '104500136',
      Old_Assessment_No: '420',
      Owner_Name: 'చలసాని ప్రసాద్',
      Relation_Name: 'వీరరాఘవయ్య',
      Financial_Year: '2026-27',
      Arrears_Demand: 1150,
      Current_Demand: 1800,
      Rebate_Amount: 90
    },
    {
      District: 'కృష్ణా',
      Mandal: 'గన్నవరం',
      Gram_Panchayat: 'బుద్ధవరం',
      New_Assessment_No: '104500137',
      Old_Assessment_No: '421',
      Owner_Name: 'పెద్దిభొట్ల సీతారామయ్య',
      Relation_Name: 'సూర్యనారాయణ',
      Financial_Year: '2026-27',
      Arrears_Demand: 0,
      Current_Demand: 1000,
      Rebate_Amount: 50
    }
  ];

  global.DemandApp = global.DemandApp || {};
  global.DemandApp.DefaultData = {
    AP_LOGO_PATH: AP_LOGO_PATH,
    PR_LOGO_PATH: PR_LOGO_PATH,
    SAMPLE_RECORDS: SAMPLE_RECORDS
  };
})(window);
