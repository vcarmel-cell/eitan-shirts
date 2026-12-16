# קבוצת איתן – הזמנת חולצות וקפוצ'ונים

דף בודד (סטטי) להזמנת פריטים בעיצוב בוגרי שנת המצווה, ללא תשלום.

- `index.html` – הדף הציבורי: סיפור, פריטים, טופס הזמנה. עריכת מוצרים/צבעים/מידות במערכים `PRODUCTS`, `COLORS`, `SIZES` בתוך ה-script.
- `admin.html` – ניהול: סיכום לספק (דגם × צבע × מידה), כל ההזמנות, סטטוס (חדשה/שולמה/נמסרה), מחיקה, ייצוא CSV. כניסה עם קוד ניהול שנבדק בחוקי Firestore (לא בקוד הדף).
- `images/` – צילומי מוצרים.

## Firebase
פרויקט משותף `matan-barmitzvah`, אוסף `eitan-orders` (+ `eitan-admins` להרשאת ניהול).
`firestore.rules` מכיל את **כל** החוקים של הפרויקט (rsvps, shirt-orders, eitan-*) ואת קוד הניהול, ולכן הוא ב-`.gitignore` ולא נכנס לריפו.
פריסה: `firebase deploy --only firestore:rules --project matan-barmitzvah` מתוך התיקייה הזו.
