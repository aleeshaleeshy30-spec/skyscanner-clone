let currentUser = null;

function showSection(section) {
    document.querySelectorAll('.section').forEach(s => s.classList.add('hidden'));
    document.getElementById(section + '-section').classList.remove('hidden');
}

function showLoginModal() {
    document.getElementById('login-modal').classList.remove('hidden');
    document.getElementById('login-modal').classList.add('flex');
}

function closeLoginModal() {
    const modal = document.getElementById('login-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function login() {
    currentUser = "TravelerPK";
    document.getElementById('login-btn').innerHTML = `👋 ${currentUser}`;
    closeLoginModal();
    alert("✅ Logged in successfully!");
}

function searchFlights() {
    const from = document.getElementById('from').value || "Karachi";
    const to = document.getElementById('to').value || "London";
    alert(`✈️ Searching flights from ${from} to ${to} (Demo)`);
}

function searchHotels() {
    const city = document.getElementById('hotel-city').value || "Dubai";
    alert(`🏨 Searching hotels in ${city} (Demo)`);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    showSection('home');
});