const mainInput = document.getElementById("main-input")
const convertButton = document.getElementById("convert-button")
const descriptions = {
    length: document.getElementById("length-description"),
    volume: document.getElementById("volume-description"),
    mass: document.getElementById("mass-description"),
}
const decimalPointsCount = 4

function meterToFeet(meter) {
    return (meter * 3.281).toFixed(decimalPointsCount)
}
function feetToMeter(feet) {
    return (feet / 3.281).toFixed(decimalPointsCount)
}

function literToGallon(liter) {
    return (liter * 0.264).toFixed(decimalPointsCount)
}
function gallonToLiter(gallon) {
    return (gallon / 0.264).toFixed(decimalPointsCount)
}

function kilogramToPound(kilogram) {
    return (kilogram * 2.204).toFixed(decimalPointsCount)
}
function poundToKilogram(pound) {
    return (pound / 2.204).toFixed(decimalPointsCount)
}

mainInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        convertButton.click()
    }
})

convertButton.addEventListener("click", function() {
    if (mainInput.value) {
        const x = Number(mainInput.value)
        descriptions.length.textContent = `${x} meters = ${meterToFeet(x)} feet | ${x} feet = ${feetToMeter(x)} meters`
        descriptions.volume.textContent = `${x} liters = ${literToGallon(x)} gallons | ${x} gallons = ${gallonToLiter(x)} liters`
        descriptions.mass.textContent = `${x} kilos = ${kilogramToPound(x)} pounds | ${x} pounds = ${poundToKilogram(x)} kilos`
        mainInput.value = ""
    }
})