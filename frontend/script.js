const API_URL = "http://18.60.156.153:3000";

async function createAccount() {
    const name = document.getElementById("name").value;
    const balance = parseInt(document.getElementById("initialBalance").value);

    const response = await fetch(`${API_URL}/create-account`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: name,
            balance: balance
        })
    });

    const data = await response.json();

    document.getElementById("createResult").innerText =
        `Account Created. ID: ${data.accountId}`;
}

async function checkBalance() {
    const id = document.getElementById("balanceId").value;

    const response = await fetch(`${API_URL}/balance/${id}`);

    const data = await response.json();

    if (data.balance !== undefined) {
        document.getElementById("balanceResult").innerText =
            `Balance: ₹${data.balance}`;
    } else {
        document.getElementById("balanceResult").innerText =
            data.error;
    }
}

async function depositMoney() {
    const id = parseInt(document.getElementById("depositId").value);
    const amount = parseInt(document.getElementById("depositAmount").value);

    const response = await fetch(`${API_URL}/deposit`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            id: id,
            amount: amount
        })
    });

    const data = await response.json();

    document.getElementById("depositResult").innerText =
        data.message || data.error;
}

async function withdrawMoney() {
    const id = parseInt(document.getElementById("withdrawId").value);
    const amount = parseInt(document.getElementById("withdrawAmount").value);

    const response = await fetch(`${API_URL}/withdraw`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            id: id,
            amount: amount
        })
    });

    const data = await response.json();

    document.getElementById("withdrawResult").innerText =
        data.message || data.error;
}
