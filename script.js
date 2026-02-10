document.getElementById('uploadForm').onsubmit = async function(event) {
    event.preventDefault();

    const fileInput = document.getElementById('fileInput');
    const loading = document.getElementById('loading');
    const resultBox = document.getElementById('resultBox');
    const resultText = document.getElementById('result');

    if (!fileInput.files.length) return;

    loading.style.display = 'block';
    resultBox.style.display = 'none';
    resultText.textContent = '';

    const formData = new FormData();
    formData.append("file", fileInput.files[0]);

    try {
        const response = await fetch("/predict", {
            method: "POST",
            body: formData
        });

        const data = await response.json();
        loading.style.display = 'none';

        if (data.result) {
            resultBox.style.display = 'block';
            resultText.textContent = data.result;
            resultText.style.color = data.result === "FAKE" ? "red" : "green";
        } else {
            resultText.textContent = data.error || "Error occurred.";
            resultText.style.color = "orange";
        }

    } catch (error) {
        loading.style.display = 'none';
        resultText.textContent = "Request failed.";
        resultText.style.color = "orange";
    }
};
