"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var transactions = [5000, -2000, 3000, -15000, -200, -300, 4000, -3000];
var totalCredits = 0;
var totalDebits = 0;
var totalCreditAmount = 0;
var totalDebitAmount = 0;
var suspiciousTransactions = 0;
for (var _i = 0, transactions_1 = transactions; _i < transactions_1.length; _i++) {
    var amount = transactions_1[_i];
    if (amount > 0) {
        totalCredits++;
        totalCreditAmount += amount;
        if (amount > 10000) {
            console.log("suspicious credit transaction with amount:".concat(amount));
            suspiciousTransactions++;
        }
    }
    else {
        totalDebits++;
        totalDebitAmount -= amount;
        if (amount < -10000) {
            console.log("Suspicious debit transaction with Amount:".concat(amount));
            suspiciousTransactions++;
        }
    }
}
var finalBalance = totalCreditAmount - totalDebitAmount;
console.log("----- Transaction Summary -----");
console.log("Total number of credit transactions:", totalCredits);
console.log("Total number of debit transactions:", totalDebits);
console.log("Total amount credited:", totalCreditAmount);
console.log("Total amount debited:", totalDebitAmount);
console.log("Final remaining amount in the account:", finalBalance);
console.log("Total number of suspicious transactions:", suspiciousTransactions);
