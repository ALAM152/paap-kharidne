const options = document.querySelectorAll(".amount-option");
const custom = document.getElementById("customAmount");
const button = document.getElementById("contributeBtn");
const toast = document.getElementById("toast");
let selectedAmount = 21;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 4200);
}

options.forEach(option => {
  option.addEventListener("click", () => {
    options.forEach(item => item.classList.remove("active"));
    option.classList.add("active");
    selectedAmount = Number(option.dataset.amount);
    custom.value = "";
  });
});

custom.addEventListener("input", () => {
  options.forEach(item => item.classList.remove("active"));
});

async function post(url, data) {
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || "Request fail hui.");
  return json;
}

button.addEventListener("click", async () => {
  const amount = custom.value.trim() ? Number(custom.value) : selectedAmount;
  if (!Number.isInteger(amount) || amount < 1) {
    showToast("Kripya ₹1 ya usse zyada ki valid poori rakam enter karein.");
    return;
  }
  button.disabled = true;
  try {
    if (!window.Razorpay) throw new Error("Razorpay load nahi hua. Page refresh karein.");
    const order = await post("/api/create-order", { amount });
    const checkout = new window.Razorpay({
      key: order.key,
      order_id: order.orderId,
      amount: order.amount,
      currency: "INR",
      name: "PAAP KHARIDNE",
      description: "Voluntary contribution",
      handler: async (response) => {
        try {
          await post("/api/verify-payment", response);
          showToast(`Dhanyavaad! ₹${amount} ka payment verify ho gaya. ID: ${response.razorpay_payment_id}`);
        } catch {
          showToast(`Verify nahi ho paya. Dobara pay na karein, ye ID sambhal kar rakhein: ${response.razorpay_payment_id}`);
        }
      }
    });
    checkout.on("payment.failed", () => showToast("Payment fail hua."));
    checkout.open();
  } catch (error) {
    showToast(error.message);
  } finally {
    button.disabled = false;
  }
});
