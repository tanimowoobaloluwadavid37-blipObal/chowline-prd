function getMonthName(number) {
  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December'
  ];

  if (number === 1) {
    return months[0];
  } else if (number === 2) {
    return months[1];
  } else if (number === 3) {
    return months[2];
  } else if (number === 4) {
    return months[3];
  } else if (number === 5) {
    return months[4];
  } else if (number === 6) {
    return months[5];
  } else if (number === 7) {
    return months[6];
  } else if (number === 8) {
    return months[7];
  } else if (number === 9) {
    return months[8];
  } else if (number === 10) {
    return months[9];
  } else if (number === 11) {
    return months[10];
  } else if (number === 12) {
    return months[11];
  } else {
    return 'Invalid month';
  }
}

module.exports = getMonthName;
