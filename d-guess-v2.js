//ד
// משחק הניחושים - גרסה 2 (על הדף)

// המחשב בוחר מספר אקראי בין 1 ל-20
const secret = Math.floor(Math.random() * 20) + 1;
console.log("המספר הסודי:", secret); // לבדיקה בלבד - למחוק בסוף

let html = "";

for (let i = 1; i <= 20; i++) {
  // קובעים מה הכפתור יעשה כבר עכשיו, בזמן הבנייה
  let action;

  if (i < secret) {
    action = `alert('${i} קטן מהמספר הסודי. נסי מספר גדול יותר')`;
  } else if (i > secret) {
    action = `alert('${i} גדול מהמספר הסודי. נסי מספר קטן יותר')`;
  } else {
    // קודם משנים את צבע הטקסט, ואז מחליפים את כל תוכן הדף בכותרת
    action = `document.body.style.color = 'purple'; document.body.innerHTML = '<h1>כל הכבוד! ניחשת נכון, המספר הסודי הוא ${secret}</h1>'`;
  }

  // onclick במרכאות כפולות, הטקסט שבתוכו בגרשיים בודדים
  html += `<button onclick="${action}">${i}</button>`;
}

// מציבים את כל הכפתורים בדף פעם אחת, אחרי הלולאה
document.body.innerHTML = html;
