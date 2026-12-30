
// ======================================
// TASK 1: FUNCTION DECLARATION
// Calculate fee after discount
// ======================================

function calcNetFee(months, monthlyFee, discountPercent) {

    let totalFee = months * monthlyFee;

    let discount = totalFee * discountPercent / 100;

    let netFee = totalFee - discount;

    return netFee;
}

// Testing Task 1

console.log(calcNetFee(6, 1800, 10)); 
console.log(calcNetFee(3, 2200, 0));


// ======================================
// TASK 2: FUNCTION EXPRESSION
// Calculate late fee
// ======================================

const lateFee = function (days) {

    let fee;

    if (days <= 5) {
        fee = days * 50;
    } 
    else {
        fee = (5 * 50) + ((days - 5) * 100);
    }

    return fee;
};

// Testing Task 2

console.log(lateFee(3)); 
console.log(lateFee(5)); 
console.log(lateFee(8)); 


// ======================================
// TASK 3: ARROW FUNCTION
// Format amount in Indian rupees
// ======================================

const formatRupees = amount => {

    return "₹" + amount.toLocaleString("en-IN");

};

// Testing Task 3

console.log(formatRupees(950));
console.log(formatRupees(9720));
console.log(formatRupees(125000));


// ======================================
// TASK 4: BUILD RECEIPT FUNCTION
// ======================================

function buildReceipt(name, months, monthlyFee, discountPercent, lateDays) {

    let netFee = calcNetFee(months, monthlyFee, discountPercent);

    let late = lateFee(lateDays);

    let total = netFee + late;

    return `${name} | Fee ${formatRupees(netFee)} | Late ${formatRupees(late)} | Total ${formatRupees(total)}`;

}


// Testing three students

console.log(buildReceipt("Aarav", 6, 1800, 10, 3));

console.log(buildReceipt("Rahul", 3, 2200, 0, 0));

console.log(buildReceipt("Priya", 6, 2500, 10, 8));
