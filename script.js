
const API_URL = "https://script.google.com/macros/s/AKfycbyPi2tPpSC1oFoAy70fWXHSzwtQHZmnj9vzpPtgTCJeGekb8C5EZRYQ4J4XtlM7KZQ/exec";

const resultForm = document.getElementById("resultForm");
const searchBtn = document.getElementById("searchBtn");

resultForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const regNo = document.getElementById("regNo").value.trim();
    const message = document.getElementById("message");

    message.textContent = "";

    if (!regNo) {
        message.textContent = "Please enter your Registration Number.";
        return;
    }

    searchBtn.disabled = true;
    searchBtn.textContent = "Searching...";

    try {

        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "text/plain;charset=utf-8"
            },
            body: JSON.stringify({
                regNo: regNo
            })
        });

        if (!response.ok) {
            throw new Error("Connection failed");
        }

        const data = await response.json();

        if (!data.success) {
            message.textContent = "No examination result found. Please check your Registration Number.";
            return;
        }

        displayResult(data.result);

    } catch (error) {

        console.error(error);

        message.textContent =
            "Unable to connect. Please try again later.";

    } finally {

        searchBtn.disabled = false;
        searchBtn.textContent = "View My Results";

    }

});


function displayResult(student) {

    document.getElementById("resultRegNo").textContent = student.regNo;
    document.getElementById("resultName").textContent = student.name;

    document.getElementById("maths").textContent = student.maths;
    document.getElementById("science").textContent = student.science;
    document.getElementById("english").textContent = student.english;
    document.getElementById("islam").textContent = student.islam;

    document.getElementById("totalMarks").textContent = student.totalMarks;
    document.getElementById("attendance").textContent = student.attendance;
    document.getElementById("certificate").textContent =
        student.certificate || "Not Available";

    document.getElementById("searchSection").hidden = true;
    document.getElementById("resultSection").hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });

}


function resetSearch() {

    document.getElementById("resultSection").hidden = true;
    document.getElementById("searchSection").hidden = false;

    resultForm.reset();

    document.getElementById("message").textContent = "";

    window.scrollTo({ top: 0, behavior: "smooth" });

}
