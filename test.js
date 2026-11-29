const assert = require("assert");

function sanitizeInput(str) {
  return String(str || "").replace(/[<>&"'`]/g, "").trim();
}

function validateInputs(city) {
  if (!city || city.length < 2) {
    return { valid: false, error: "Invalid city" };
  }
  return { valid: true };
}

assert.strictEqual(sanitizeInput("<script>alert('x')</script>Delhi"), "scriptalert(x)/scriptDelhi");
assert.strictEqual(validateInputs("").valid, false);
assert.strictEqual(validateInputs("Gurgaon").valid, true);

console.log("All AeroGuard AI unit tests passed successfully!");
