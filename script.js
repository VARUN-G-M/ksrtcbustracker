// Define the App Logic
const app = {
    // Variables
    map: null,
    marker: null,
    simulation: null,
    route: [
        [12.9716, 77.5946], [12.9500, 77.5700], 
        [12.9200, 77.5400], [12.8900, 77.5100], 
        [12.8500, 77.4800], [12.8000, 77.4200]
    ],
    
    // 1. Navigation Functions
    showScreen: function(id) {
        // Hide all screens
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        // Show target screen
        document.getElementById(id + '-screen').classList.add('active');
    },

    login: function() {
        const btn = document.querySelector('.btn');
        btn.innerText = "Verifying...";
        setTimeout(() => {
            this.showScreen('dashboard');
            btn.innerText = "Login"; // Reset text
        }, 1000);
    },

    goBack: function() {
        this.showScreen('dashboard');
        this.stopSimulation();
    },

    showFeedback: function() {
        alert("Feedback feature coming soon!");
    },

    // 2. Tracking Functions
    trackBus: function(busId) {
        if(busId === '340') {
            alert("Tracking not available for this route yet.");
            return;
        }

        this.showScreen('tracking');
        
        // Setup Map if it doesn't exist yet
        if (!this.map) {
            this.map = L.map('map').setView(this.route[0], 12);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(this.map);
            
            // Custom Icon
            const busIcon = L.icon({
                iconUrl: 'https://cdn-icons-png.flaticon.com/512/3448/3448339.png',
                iconSize: [40, 40],
                iconAnchor: [20, 20]
            });
            this.marker = L.marker(this.route[0], {icon: busIcon}).addTo(this.map);
        }
        
        this.startSimulation();
    },

    // 3. Simulation Logic (Moving the bus)
    startSimulation: function() {
        let index = 0;
        this.stopSimulation(); // Clear any existing timer
        
        this.simulation = setInterval(() => {
            if (index < this.route.length) {
                // Move Marker
                this.marker.setLatLng(this.route[index]);
                this.map.panTo(this.route[index]);
                index++;
            } else {
                index = 0; // Loop back to start
            }
        }, 2000); // Updates every 2 seconds
    },

    stopSimulation: function() {
        if(this.simulation) clearInterval(this.simulation);
    }
};
// Register the Service Worker for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(reg => console.log('App Registered!', reg))
            .catch(err => console.log('Registration Failed', err));
    });
}