
// ==================================
// TASK 1: FOR LOOP - MONTHLY FEES
// ==================================

let fees = [1800, 2200, 1500, 2500, 1800, 3000, 1200, 2000];

let total = 0;

console.log("===== MONTHLY FEE REGISTER =====");

for (let i = 0; i < fees.length; i++) {
    console.log(`Student ${i + 1}: ₹${fees[i]}`);

    total += fees[i];
}

console.log("Total Fees: ₹" + total);


// ==================================
// TASK 2: WHILE LOOP - INSTALMENTS
// ==================================

console.log("===== YEARLY FEE INSTALMENTS =====");

let due = 16000;

while (due > 0) {
    due = Math.max(due - 3000, 0);

    console.log("Remaining Due: ₹" + due);
}


// ==================================
// TASK 3: DO...WHILE - PAYMENT RETRIES
// ==================================

console.log("===== PAYMENT RETRIES =====");

let attempt = 1;

do {
    if (attempt === 3) {
        console.log(`Attempt ${attempt}: paid`);
        break;
    } else {
        console.log(`Attempt ${attempt}: failed`);
    }

    attempt++;

} while (attempt <= 5);


// Test again: Payment succeeds at attempt 7

console.log("===== PAYMENT RETRIES TEST 2 =====");

attempt = 1;

do {
    if (attempt === 7) {
        console.log(`Attempt ${attempt}: paid`);
        break;
    } else {
        console.log(`Attempt ${attempt}: failed`);
    }

    attempt++;

} while (attempt <= 5);


// ==================================
// TASK 4: FOR...OF LOOP
// ==================================

console.log("===== FOR...OF LOOP =====");

for (let fee of fees) {

    if (fee < 1500) {
        continue;
    }

    console.log("Fee: ₹" + fee);
}


// ==================================
// TASK 4: FOREACH LOOP
// ==================================

console.log("===== FOREACH LOOP =====");

fees.forEach(function(fee) {

    if (fee < 1500) {
        return;
    }

    console.log("Fee: ₹" + fee);

});
