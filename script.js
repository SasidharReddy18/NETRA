//===============
// clock
//===============

function updateClock()
{
    const clock = document.getElementById("clock");
    if(clock)
        {
            clock.textContent=new Date ().toLocaleTimeString();
        } 
}
updateClock();
setInterval(updateClock,1000);

//===============
// Rover Data
//===============

const rovers = [
    {id:"R-01", zone:"Library", status:"Online", battery:92, temperature:45, distance:1},
    {id:"R-02", zone:"Admin Block", status:"Online", battery:97, temperature:18, distance:1.5},
    {id:"R-03", zone:"R&D Block", status:"Online", battery:85, temperature:7,  distance:2},
    {id:"R-04", zone:"Hostel Gate", status:"Online", battery:81, temperature:17, distance:1.8},
    {id:"R-05", zone:"Food Court", status:"Online", battery:45, temperature:21, distance:1.6},
    {id:"R-06", zone:"Sports Arena", status:"Online", battery:94, temperature:1, distance:2.1}
];function updateDashboard()
{
//=====================
// Change Online Count
//=====================
const online = rovers.filter(rover => rover.status == "Online").length;
const onlinecount = document.getElementById("online-count");
onlinecount.textContent = online + "/" + rovers.length;

//===========================
// Calculate Average Battery
//============================
const totalBattery = rovers.reduce((sum, rover) => sum + rover.battery,0);
const average = totalBattery / rovers.length;
document.getElementById("average-battery").textContent = Math.round(average) + "%";

//===========================
// Calculate Alert Count
//============================
const alertCount = rovers.reduce((count,rover) => {
    return count + (rover.battery <20 ? 1:0) + (rover.temperature > 35 ? 1:0);
},0);
const alertElement = document.getElementById("alert-count");
alertElement.textContent = alertCount;

//===========================
// Calculate Distance
//============================
const distance = rovers.reduce((sum, rover) => sum + rover.distance, 0);
const distanceElement = document.getElementById("distance");
distanceElement.textContent = distance.toFixed(1) + "Km";
}
updateDashboard();
//===========================
// Calculate Selected Rover
//============================
let selectRover = rovers[0];
//===========================
// Render Fleet Data
//============================

function renderFleet(rovers){
    const fleetBody=document.getElementById("fleet-body");
    fleetBody.innerHTML = "";
for (let rover of rovers)
{
const row = document.createElement("tr");
row.innerHTML = `
<td>${rover.id}</td>
<td>${rover.zone}</td>
<td>${rover.status}</td>
<td>${rover.battery}%</td>
<td>${rover.temperature}°C</td>
`;
fleetBody.appendChild(row);
row.addEventListener("click" , function(){
    selectRover = rover;
    //updateSelectedRover();
    renderFleet(rovers);
});
if(rover.id === selectRover.id)
{
    row.classList.add("selected-row");
}
}
}
renderFleet(rovers);
//============================
// Rover Fleet Data by Search
//============================
document.getElementById("rover-search").addEventListener(
"input" , function() {
    const searchText = this.value.toLowerCase()
    const filteredRovers = rovers.filter(function(rover){
        return rover.id.toLocaleLowerCase().includes(searchText);
    });
    renderFleet(filteredRovers);
}
);
//============================
// Simulated Rover Telemetry
//============================    
function simulateRoverData(){
    rovers.forEach(rover => {
        if(rover.status !== "Online") return;
        rover.battery = Math.max(0, rover.battery - Math.random() * 0.1);
        if(rover.battery == 0)
            rover.status = "Offline";
        rover.temperature += (Math.random() - 0.5) * 0.8;
        rover.temperature = Math.max(25, Math.min(55, rover.temperature));
    });
     updateDashboard();
        renderFleet(rovers);
}
setInterval(simulateRoverData, 2000);