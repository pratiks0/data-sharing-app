const firebaseConfig = {
    apiKey: "YOUR_KEY",
    authDomain: "YOUR_DOMAIN",
    databaseURL: "YOUR_DB_URL",
    projectId: "YOUR_ID"
};

firebase.initializeApp(firebaseConfig);

const db = firebase.database().ref("clipboard");

const input = document.getElementById("textInput");
const status = document.getElementById("status");


// SEND DATA
function sendData() {
    db.set({
        text: input.value,
        time: Date.now()
    });

    status.innerText = "✅ Sent!";
}


// REALTIME SYNC
db.on("value", snapshot => {
    const data = snapshot.val();
    if (data) {
        input.value = data.text;
        status.innerText = "🔄 Synced";
    }
});


// COPY
function copyData() {
    input.select();
    document.execCommand("copy");
    status.innerText = "📋 Copied!";
}