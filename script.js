// Membership data
const memberships = [
  { name: "Basic Plan", duration: "1 Month", price: "$20" },
  { name: "Standard Plan", duration: "3 Months", price: "$50" },
  { name: "Premium Plan", duration: "6 Months", price: "$90" },
  { name: "Ultimate Plan", duration: "12 Months", price: "$150" }
];

// Render memberships
function renderMemberships() {
  const container = document.getElementById("membershipList");
  container.innerHTML = "";
  memberships.forEach(plan => {
    const card = document.createElement("div");
    card.classList.add("membership-card");
    card.innerHTML = `
      <h3>${plan.name}</h3>
      <p>Duration: ${plan.duration}</p>
      <p>Price: ${plan.price}</p>
      <button onclick="goToPayment('${plan.name}')">Apply</button>
    `;
    container.appendChild(card);
  });
}

// Redirect to Payment Tab
function goToPayment(planName) {
  const user = localStorage.getItem("loggedInUser");
  if (!user) {
    alert("Please login to continue.");
    openLoginModal();
    return;
  }
  localStorage.setItem("pendingPlan", planName);
  document.getElementById("selectedPlan").innerText = `Selected Plan: ${planName}`;
  showSection("payment");
}

// Payment Process
function payNow() {
  let name = document.getElementById("cardName").value;
  let number = document.getElementById("cardNumber").value;
  let expiry = document.getElementById("expiryDate").value;
  let cvv = document.getElementById("cvv").value;

  if (!name || !number || !expiry || !cvv) {
    alert("Please fill all payment details!");
    return;
  }

  const user = localStorage.getItem("loggedInUser");
  const plan = localStorage.getItem("pendingPlan");

  if (user && plan) {
    localStorage.setItem(user + "_membership", plan);
    document.getElementById("appliedMembership").innerText = `You have applied for: ${plan}`;
    document.getElementById("appliedSection").style.display = "block";
    localStorage.removeItem("pendingPlan");
    alert("Payment Successful! Membership Applied.");
    showSection("home");
  }
}

// ----------------- AUTH ----------------- //
function openLoginModal(){ document.getElementById("loginModal").style.display="flex"; }
function closeLoginModal(){ document.getElementById("loginModal").style.display="none"; }
function switchToRegister(){
  document.getElementById("modalTitle").innerText="Register";
  document.getElementById("authBtn").setAttribute("onclick","register()");
  document.getElementById("authBtn").innerText="Register";
  document.getElementById("toggleAuth").innerHTML=
    `Already have an account? <a href="#" onclick="switchToLogin()">Login here</a>`;
}
function switchToLogin(){
  document.getElementById("modalTitle").innerText="Login";
  document.getElementById("authBtn").setAttribute("onclick","login()");
  document.getElementById("authBtn").innerText="Login";
  document.getElementById("toggleAuth").innerHTML=
    `Don't have an account? <a href="#" onclick="switchToRegister()">Register here</a>`;
}
function register(){
  let u=document.getElementById("username").value;
  let p=document.getElementById("password").value;
  if(!u||!p){ alert("Fill all fields"); return; }
  if(localStorage.getItem(u)){ alert("User exists!"); return; }
  localStorage.setItem(u,p);
  alert("Registered! Login now."); switchToLogin();
}
function login(){
  let u=document.getElementById("username").value;
  let p=document.getElementById("password").value;
  if(!u||!p){ alert("Fill all fields"); return; }
  if(localStorage.getItem(u)===p){
    localStorage.setItem("loggedInUser",u);
    closeLoginModal();
    updateUI();
  }else{
    document.getElementById("loginError").style.display="block";
  }
}
function logout(){ localStorage.removeItem("loggedInUser"); updateUI(); }

// ----------------- FITNESS PLAN ----------------- //
function generatePlan(){
  const age=document.getElementById("ageInput").value;
  const weight=document.getElementById("weightInput").value;
  const height=document.getElementById("heightInput").value;
  const goal=document.getElementById("goalInputPlan").value;
  const resultBox=document.getElementById("planResult");

  if(!age||!weight||!height||!goal){ alert("Please fill all fields!"); return; }

  let dietPlan="", workoutPlan="";

  if(goal==="weightloss"){
    dietPlan=`Breakfast: Oats + fruits<br>Lunch: Grilled chicken + salad<br>Dinner: Soup + veggies`;
    workoutPlan=`30 min Cardio<br>15 min HIIT<br>20 min Yoga`;
  }
  else if(goal==="musclegain"){
    dietPlan=`Breakfast: Eggs + oats<br>Lunch: Rice + chicken + veggies<br>Dinner: Protein shake + lean meat`;
    workoutPlan=`45 min Weight training<br>Push-ups, squats, deadlifts<br>Stretching on rest days`;
  }
  else if(goal==="endurance"){
    dietPlan=`Breakfast: Banana + peanut butter<br>Lunch: Whole grains + lean protein<br>Dinner: Pasta + veggies`;
    workoutPlan=`Running (5km)<br>Cycling (30 min)<br>Swimming or jump rope`;
  }

  resultBox.innerHTML=`
    <h3>Suggested Diet Plan</h3><p>${dietPlan}</p>
    <h3>Suggested Workout Plan</h3><p>${workoutPlan}</p>
  `;

  const user=localStorage.getItem("loggedInUser");
  if(user){
    localStorage.setItem(user+"_dietPlan",dietPlan);
    localStorage.setItem(user+"_workoutPlan",workoutPlan);
  }
  updateMyPlan();
}

// ----------------- MY PLAN ----------------- //
function updateMyPlan(){
  const user=localStorage.getItem("loggedInUser");
  const savedBox=document.getElementById("savedPlan");
  if(user){
    const diet=localStorage.getItem(user+"_dietPlan");
    const workout=localStorage.getItem(user+"_workoutPlan");
    if(diet||workout){
      savedBox.innerHTML=`
        <h3>Diet Plan</h3><p>${diet||'No diet saved'}</p>
        <h3>Workout Plan</h3><p>${workout||'No workout saved'}</p>
      `;
    } else {
      savedBox.innerHTML="<p>No saved plan yet. Generate one in Fitness Plan tab.</p>";
    }
  } else {
    savedBox.innerHTML="<p>Please login to see your plan.</p>";
  }
}

// ----------------- UI ----------------- //
function showSection(id){
  document.querySelectorAll(".section").forEach(sec=>sec.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}
function updateUI(){
  const user=localStorage.getItem("loggedInUser");
  if(user){
    document.getElementById("loginBtn").style.display="none";
    document.getElementById("logoutBtn").style.display="inline";
    const appliedPlan=localStorage.getItem(user+"_membership");
    if(appliedPlan){
      document.getElementById("appliedSection").style.display="block";
      document.getElementById("appliedMembership").innerText=`You have applied for: ${appliedPlan}`;
    }
    updateMyPlan();
  }else{
    document.getElementById("loginBtn").style.display="inline";
    document.getElementById("logoutBtn").style.display="none";
    document.getElementById("appliedSection").style.display="none";
    document.getElementById("savedPlan").innerHTML="<p>Please login to see your plan.</p>";
  }
}

// Init
renderMemberships();
updateUI();
