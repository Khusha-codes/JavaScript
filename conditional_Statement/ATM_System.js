// 5. An ATM system processes withdrawal requests. The system should take account balance,
//  withdrawal amount, and PIN status (correct or incorrect) as input. If the balance is
// greater than or equal to the withdrawal amount, then check the withdrawal limit.
// If the withdrawal amount is less than or equal to 10000, then check the PIN.
//  If the PIN is correct, display "Transaction Successful"; otherwise, display "Invalid PIN".
// If the withdrawal amount exceeds 10000, display "Limit Exceeded". If the balance is less than the
//  withdrawal amount, display "Insufficient Balance".

balance = Number(prompt("Enter Balance: "))
        amount = Number(prompt("Enter Withdrawal Amount: "))
        pin = prompt("Enter PIN: ")
        if(balance>=amount){
            if(amount<= 10000){
                if(pin == "correct"){
                    console.log("Transaction Successful")
                }
                else{
                    console.log("Invalid PIN")
                }
            }
            else{
                console.log("Limit Exceeded")
            }
        }
        else{
            console.log("Insufficient Balance")
        }