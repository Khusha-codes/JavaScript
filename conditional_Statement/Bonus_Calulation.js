// 7. A company calculates employee bonuses based on experience,
//  performance rating, and salary. The system should take experience (in years), rating, and salary as input.
// If the experience is greater than or equal to 5, then check the rating. If the rating is greater than or equal to 4, then check the salary.
//  If the salary is less than 50000, assign a 20% bonus; otherwise, assign a 10% bonus. If the rating is less than 4, assign a 5% bonus.
//  If the experience is less than 5, no bonus is given. Display the bonus amount.

experience = Number(prompt("Experience: "))
        rating = Number(prompt("Rating: "))
        salary = Number(prompt("Salary: "))
        
        if(experience>=5){
            if(rating>=4){
                if(salary <50000){
                    bonus = salary/5
                }
                else{
                    bonus = salary/10
                }
            }
            else{
                bonus = salary/20
            }
        }
        else{
            bonus = 0
        }
        console.log("Bonus: ",bonus)