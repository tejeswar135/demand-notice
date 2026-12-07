(function (global) {
  'use strict';

  const ONES = [
    '',
    'One',
    'Two',
    'Three',
    'Four',
    'Five',
    'Six',
    'Seven',
    'Eight',
    'Nine',
    'Ten',
    'Eleven',
    'Twelve',
    'Thirteen',
    'Fourteen',
    'Fifteen',
    'Sixteen',
    'Seventeen',
    'Eighteen',
    'Nineteen'
  ];

  const TENS = [
    '',
    '',
    'Twenty',
    'Thirty',
    'Forty',
    'Fifty',
    'Sixty',
    'Seventy',
    'Eighty',
    'Ninety'
  ];

  function twoDigitsToWords(n) {
    if (n === 0) return '';
    if (n < 20) return ONES[n];
    const ten = Math.floor(n / 10);
    const one = n % 10;
    return one ? `${TENS[ten]} ${ONES[one]}` : TENS[ten];
  }

  function threeDigitsToWords(n) {
    if (n === 0) return '';
    const hundred = Math.floor(n / 100);
    const rem = n % 100;
    const parts = [];
    if (hundred > 0) {
      parts.push(`${ONES[hundred]} Hundred`);
    }
    if (rem > 0) {
      parts.push(twoDigitsToWords(rem));
    }
    return parts.join(' ');
  }

  function integerToIndianWords(num) {
    if (num === 0) return 'Zero';

    const parts = [];
    const crore = Math.floor(num / 10000000);
    let rem = num % 10000000;

    const lakh = Math.floor(rem / 100000);
    rem = rem % 100000;

    const thousand = Math.floor(rem / 1000);
    rem = rem % 1000;

    if (crore > 0) {
      parts.push(`${integerToIndianWords(crore)} Crore`);
    }
    if (lakh > 0) {
      parts.push(`${twoDigitsToWords(lakh)} Lakh`);
    }
    if (thousand > 0) {
      parts.push(`${twoDigitsToWords(thousand)} Thousand`);
    }
    if (rem > 0) {
      parts.push(threeDigitsToWords(rem));
    }

    return parts.join(' ').trim();
  }

  /**
   * Convert a numeric amount to English words using the Indian numbering system.
   * @param {number|string} value
   * @returns {string}
   */
  function toIndianCurrencyWords(value) {
    const parsed = Number(value);
    if (!Number.isFinite(parsed) || parsed <= 0) {
      return 'Zero';
    }

    const rounded = Math.round(parsed * 100) / 100;
    const whole = Math.floor(rounded);
    const paise = Math.round((rounded - whole) * 100);

    const wholeWords = integerToIndianWords(whole);
    if (paise > 0) {
      return `${wholeWords} and ${twoDigitsToWords(paise)} Paise`;
    }
    return wholeWords;
  }

  global.DemandApp = global.DemandApp || {};
  global.DemandApp.NumberToWords = {
    toIndianCurrencyWords: toIndianCurrencyWords
  };
})(window);
