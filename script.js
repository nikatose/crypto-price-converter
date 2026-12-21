function convert() {
    const price = Number(document.getElementById("coin").value);
    const amountInput = document.getElementById("amount");
    const result = document.getElementById("result");
    const rawAmount = amountInput.value.trim();

    if (rawAmount === "") {
        result.textContent = "Enter a valid amount";
        return;
    }

    const amount = Number(rawAmount);

    if (!Number.isFinite(amount) || amount < 0 || !Number.isFinite(price)) {
        result.textContent = "Enter a valid amount";
        return;
    }

    const total = price * amount;

    if (!Number.isFinite(total)) {
        result.textContent = "Amount is too large";
        return;
    }

    result.textContent = "$" + total.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function resetConverter() {
    document.getElementById("coin").value = "95200";
    document.getElementById("amount").value = "1";
    convert();
}

document.getElementById("coin").addEventListener("change", convert);
document.getElementById("amount").addEventListener("input", convert);

convert();
