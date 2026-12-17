// 2. An e-commerce website provides discounts based on the cart value and user type.
// The system should take cart value and user type (premium or regular) as input.
//  If the cart value is greater than or equal to 5000, then check the user type. If the user is premium,
//  apply a 20% discount; otherwise, apply a 10% discount. If the cart value is less than 5000,
// then check if it is greater than or equal to 2000. If yes, apply a 5% discount; otherwise,
// no discount is applied. Display the final payable amount.

cart = Number(prompt("Enter Cart Value: "))
        user = Number(prompt("Enter User Type: "))
        if(cart >= 5000){
            if(user == "premium"){
                value = cart - (cart*2)/10
            }
            else{
                value = cart - cart/10
            }
        }
        else if (cart >= 2000){
            value = cart - (cart)/20
        }
        else{
            value = cart
        }

        console.log("Final Amount: ",value)