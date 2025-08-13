const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

document.getElementById('entryForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const data = {
    name: e.target.name.value,
    email: e.target.email.value,
    room: e.target.room.value,
    year: e.target.year.value,
    pref: document.querySelector('input[name="pref"]:checked').value,
    timestamp: firebase.firestore.FieldValue.serverTimestamp()
  };

  try {
    await db.collection('entries').add(data);
     document.getElementById('status').textContent = 'Submitted Successfully!';
    e.target.reset();
  } catch (err) {
    document.getElementById('status').textContent = 'Error: ' + err.message;
  }
});
