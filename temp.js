/* eslint-disable no-return-assign */
/* eslint-disable no-console */
function handleDOMContentLoaded() {
  const temperatureForm = document.getElementById("temperature-form");
  const toast = document.getElementById("toast");

  temperatureForm.addEventListener("submit", handleSubmitTemperature);

  function handleSubmitTemperature(event) {
    event.preventDefault();

    const roomNumber = document.getElementById("room-number").value;
    const temperature = parseFloat(
      document.getElementById("temperature").value
    );

    document.getElementById("submit-temperature").disabled = true;

    fetch("http://95.163.242.125/temp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        class: roomNumber,
        temp: temperature,
      }),
    })
      .then(handleResponse)
      .then((data) => {
        showToast(toast, data.message);
        temperatureForm.reset();
      })
      .catch(handleError)
      .finally(() => {
        document.getElementById("submit-temperature").disabled = false;
      });
  }

  function handleResponse(response) {
    if (!response.ok) {
      throw new Error("Не удалось отправить данные");
    }
    return response.json();
  }

  function handleError(error) {
    console.error(error);
    showToast(toast, "Не удалось отправить данные");
  }

  function showToast(element, message) {
    element.textContent = message;
    element.style.display = "block";
    setTimeout(() => (element.style.display = "none"), 3000);
  }
}

document.addEventListener("DOMContentLoaded", handleDOMContentLoaded);
