async function getTelemetry() {
    const response =
        await
            fetch("http://127.0.0.1:8000/telemetry");
    const data =
        await response.json();
    console.log(data);

    document.getElementById("speed").innerText = data.speed;
    document.getElementById("rpm").innerText = data.rpm;
    document.getElementById("fuel").innerText = data.fuel;
    document.getElementById("battery").innerText = data.battery;
    document.getElementById("temperature").innerText = data.temperature;
    document.getElementById("speed-bar").style.width = (data.speed / 120 * 100) + "%";
    document.getElementById("rpm-bar").style.width = (data.rpm / 8000 * 100) + "%";
    document.getElementById("fuel-bar").style.width = data.fuel + "%";
    document.getElementById("temp-bar").style.width = (data.temperature / 120 * 100) + "%";
    document.getElementById("battery-bar").style.width = data.battery + "%";
    if (data.temperature >= 100) {
        document.getElementById("temperature").style.color = "red";
    } else {
        document.getElementById("temperature").style.color = "white";
    }

    if (data.fuel < 15) {
        document.getElementById("fuel").style.color = "orange";
    } else {
        document.getElementById("fuel").style.color = "white";
    }
}

getTelemetry()
setInterval(getTelemetry, 3000)
console.log("Interval Started")