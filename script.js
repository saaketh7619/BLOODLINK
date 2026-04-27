import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
getFirestore,
collection,
addDoc,
getDocs,
query,
where
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

/* Firebase Config */
const firebaseConfig = {
apiKey: "AIzaSyBzOhq0N6ph6g28jfC-NlMd74ldyz8AcFI",
authDomain: "bloodlink-d8a8f.firebaseapp.com",
projectId: "bloodlink-d8a8f",
storageBucket: "bloodlink-d8a8f.firebasestorage.app",
messagingSenderId: "15773234921",
appId: "1:15773234921:web:79aa27932cc6271b35e278"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

document.addEventListener("DOMContentLoaded", function () {

/* Popup Controls */
const donorModal = document.getElementById("donorModal");
const searchModal = document.getElementById("searchModal");

const openDonor = document.getElementById("openDonor");
const closeDonor = document.getElementById("closeDonor");

const openSearch = document.getElementById("openSearch");
const closeSearch = document.getElementById("closeSearch");

if(openDonor){
openDonor.onclick = () => donorModal.style.display = "flex";
}

if(closeDonor){
closeDonor.onclick = () => donorModal.style.display = "none";
}

if(openSearch){
openSearch.onclick = () => searchModal.style.display = "flex";
}

if(closeSearch){
closeSearch.onclick = () => searchModal.style.display = "none";
}

/* DONOR REGISTER */
const donorForm = document.getElementById("donorForm");

if(donorForm){
donorForm.addEventListener("submit", async function(e){
e.preventDefault();

const name = donorForm.querySelector('input[type="text"]').value.trim();
const blood = donorForm.querySelectorAll("select")[0].value;
const phone = donorForm.querySelector('input[type="tel"]').value.trim();
const city = donorForm.querySelectorAll("select")[1].value;

if(name === "" || blood === "" || phone === "" || city === ""){
alert("Please fill all details");
return;
}

/* Duplicate Number Check */
const q = query(collection(db,"donors"), where("phone","==",phone));
const snap = await getDocs(q);

if(!snap.empty){
alert("This number is already registered.");
return;
}

/* Save to Firebase */
await addDoc(collection(db,"donors"),{
name:name,
blood:blood,
phone:phone,
city:city
});

document.getElementById("successPopup").style.display = "flex";
donorForm.reset();
donorModal.style.display = "none";

});
}

/* SEARCH */
const searchForm = document.getElementById("searchForm");
const results = document.getElementById("results");

if(searchForm){
searchForm.addEventListener("submit", async function(e){
e.preventDefault();

const blood = searchForm.querySelectorAll("select")[0].value;
const city = searchForm.querySelectorAll("select")[1].value;

const q = query(
collection(db,"donors"),
where("blood","==",blood),
where("city","==",city)
);

const snap = await getDocs(q);

if(snap.empty){
results.innerHTML = `
<div class="card">
<h3>No Donors Found</h3>
<p>Please try another city or blood group.</p>
</div>
`;
return;
}

let html = "";

snap.forEach(doc => {
const d = doc.data();

html += `
<div class="card">
<h3>${d.name}</h3>
<p>${d.blood} | ${d.city}</p>
<p>📞 ${d.phone}</p>
</div>
`;
});

results.innerHTML = html;

});
}

/* Close Outside */
window.onclick = function(e){
if(e.target === donorModal) donorModal.style.display = "none";
if(e.target === searchModal) searchModal.style.display = "none";
};

});

/* Success Popup */
const successPopup = document.getElementById("successPopup");

if(document.getElementById("closeSuccess")){
document.getElementById("closeSuccess").onclick = () =>{
successPopup.style.display = "none";
};
}

if(document.getElementById("okSuccess")){
document.getElementById("okSuccess").onclick = () =>{
successPopup.style.display = "none";
};
}