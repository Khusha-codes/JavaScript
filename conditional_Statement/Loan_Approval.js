// 1. A bank wants to automate its loan approval process. The system should take salary,
// credit score, and number of existing loans as input. If the salary is greater than or equal to 30000,
// then it should check the credit score. If the credit score is greater than or equal to 750,
//  the loan should be approved. Otherwise, it should check the number of existing loans.
// If the existing loans are less than 2, the loan should be conditionally approved; otherwise, it should be rejected.
// If the salary is less than 30000, the loan should be rejected. Display the final loan status.

salary = Number(prompt("Enter your Salary: "))
score = Number(prompt("Enter Credit score: "))
Loans = Number(prompt("Enter Number of Existing Loans: "))
found = false

if(salary>=30000){
    found = true
}
else if (score >= 750){
    found = true
}
else if (Loans < 2){
   found = true 
}
else{
    found = false
}

if(found){
    console.log("Loan Status: Approve")
}
else{
    console.log("Loan Status: Rejected")
}