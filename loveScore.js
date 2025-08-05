prompt('What is your name?');
prompt('What is their name?');

let loveScore = Math.random() * 100;
loveScore = Math.floor(loveScore) + 1;

if (loveScore > 70) {
  alert(
    'Your love score is: ' + loveScore + '%' + ' You love each other like PB&J.'
  );
} else {
  alert(
    'Your love score is: ' +
      loveScore +
      '%' +
      ' Your love is unfortunately not true.'
  );
}
