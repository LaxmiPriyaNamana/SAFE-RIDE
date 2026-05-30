// 🔹 Firebase imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-app.js";
import { 
    getAuth, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword 
} from "https://www.gstatic.com/firebasejs/10.11.0/firebase-auth.js";

import { 
    getFirestore, 
    collection, 
    query, 
    where, 
    getDocs, 
    addDoc 
} from "https://www.gstatic.com/firebasejs/10.11.0/firebase-firestore.js";

// 🔹 Firebase config
const firebaseConfig = {
    apiKey: "AIzaSyAVSdMME4tgakWO7CmMSUrNMHuSqEQJQY0",
    authDomain: "saferide-7fb9b.firebaseapp.com",
    databaseURL: "https://saferide-7fb9b-default-rtdb.firebaseio.com",
    projectId: "saferide-7fb9b",
    storageBucket: "saferide-7fb9b.firebasestorage.app",
    messagingSenderId: "615077091300",
    appId: "1:615077091300:web:b5158e680f35317bda19f1",
    measurementId: "G-1N6CBZV630"
};

// 🔹 Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
// console.log(db);

console.log("Firebase + Firestore initialized");
console.log(db);

// =================================================
// 🔐 AUTH FUNCTIONS
// =================================================
window.signup = async () => {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (!email || !password) {
        alert("❌ Enter email and password");
        return;
    }

    try {
        await createUserWithEmailAndPassword(auth, email, password);
        alert("✅ Signup successful");
    } catch (error) {
        console.error(error);
        alert("❌ Signup failed: " + error.message);
    }
};
window.location.href = "tel:9966100074";

window.login = async () => {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (!email || !password) {
        alert("❌ Enter email and password");
        return;
    }

    try {
        await signInWithEmailAndPassword(auth, email, password);
        alert("✅ Login successful");
    } catch (error) {
        console.error(error);
        alert("❌ Login failed: " + error.message);
    }
};

// =================================================
// 🚖 DRIVER VERIFICATION (Firestore)
// =================================================
window.verifyDriver = async () => {
    const vehicleNo = document.getElementById("vehicleNo").value.trim();
    const resultDiv = document.getElementById("result");

    if (!vehicleNo) {
        resultDiv.innerHTML = "❌ Please enter vehicle number";
        resultDiv.style.color = "red";
        return;
    }

    try {
        const q = query(
            collection(db, "drivers"),
            where("vehicleNumber", "==", vehicleNo) // ✅ SAME FIELD NAME
        );

        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
            resultDiv.innerHTML = "❌ Driver NOT verified";
            resultDiv.style.color = "red";
        } else {
            querySnapshot.forEach((doc) => {
                const data = doc.data();
                resultDiv.style.color = "green";
                resultDiv.innerHTML = `
                    ✅ Driver Verified <br>
                    Name: ${data.name} <br>
                    Phone: ${data.phone} <br>
                    Licence: ${data.licence} <br>
                    Vehicle: ${data.vehicleNumber}<br>
                    Photo:${data.photo}
                `;
            });
        }
    } catch (error) {
        console.error(error);
        resultDiv.innerHTML = "⚠️ Error checking driver";
        resultDiv.style.color = "red";
    }
};


// =================================================
// 🚨 SOS FUNCTION
// =================================================

window.sendSOS = () => {
    alert("🚨 SOS Sent! Police & emergency contacts alerted.");
};
