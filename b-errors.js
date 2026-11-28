// ב
const userName = "רחל";
//userName = "שרה";
//אי אפשר לשנות ערך של משתנה שכבר הוגדר בתור משתנה קבוע מסוג CONST
let score = 10;
score = score + 5;//"5" כתוב בתוך מרכאות, ולכן הוא מחרוזת. כשמחברים מספר עם מחרוזת, JavaScript לא מחשבת חיבור אלא מצמידה את שתיהן. במקום 15 מקבלים את המחרוזת "105"
console.log("הציון הוא: " + score);
if (score == 100)//חסר שווה אחד
 {
  console.log("מושלם!");
}
//חסר סוגר סופי
for (let i = 0; i < 3; i++) {
  console.log(i);
}
console.log(userName);//שגיאת כתיב