let overdue = +prompt("Enter overdue date here")
let fine = 100
if(overdue > "7"){
    let user = prompt("Enter your membership status")
    if (user.toLowerCase() == "premium") {
       let premiumFine = fine*0.5;          
       console.log("Premium Member! 50% discount your fine is " + premiumFine);
    } else{
        console.log("Your fine is " + fine);
    } 
}else{
    console.log("No Fine");
}