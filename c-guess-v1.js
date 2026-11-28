//ג
// שלב 1: משחק אחד

// המחשב בוחר מספר אקראי בין 1 ל-20
const secret = Math.floor(Math.random() * 20) + 1;

let guess = 0;      // הניחוש הנוכחי
let attempts = 0;   // מספר הניחושים

// הלולאה ממשיכה כל עוד הניחוש לא נכון
while (guess !== secret) {
  guess = Number(prompt("נחשי מספר בין 1 ל-20:"));

  // אם לא הוקלד מספר - מבקשים שוב בלי לספור ניסיון
  if (isNaN(guess)) {
    alert("יש להקליד מספר בלבד");
    continue;
  }

  attempts++;

  if (guess > secret) {
    alert("גבוה מדי");
  } else if (guess < secret) {
    alert("נמוך מדי");
  }
}

// בחירת הטקסט לפי מספר הניחושים
let text;
if (attempts <= 3) {
  text = "מדהים!";
} else if (attempts <= 6) {
  text = "יפה מאוד";
} else {
  text = "אפשר לשפר";
}

const message = `${text} ניחשת אחרי ${attempts} ניסיונות`;
alert(message);
console.log(message);
