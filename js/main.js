//Q1
// var name=window.prompt('What is your name');
// var age=window.prompt('What is your age') ;
// var born=2026-Number(age) ;
// console.log("Hello " +name +"! You are " + age +" years old and you were born around " + born);
//////////////////////////////////////////////////////////////////////////////////////////////////
//Q2
// var amountEgp= Number(window.prompt('enter amount egp'));
// var usd= ( amountEgp/47.22).toFixed(2);
// var eur =(amountEgp/54.35).toFixed(2);
// var gbp =(amountEgp/61.95).toFixed(2);
// console.log(amountEgp + ' Egp= $ ' + usd + 'USD, € '+eur+'EUR, £ '+gbp+' GBP');
//////////////////////////////////////////////////////////////////////////////////////////////////
//Q3
// var number= Number(window.prompt('enter number'))
// if (number%2==0) {
//     console.log(number + ' is an even number');  
// }
// else{
//     console.log(number + ' is an odd number');
// }
//////////////////////////////////////////////////////////////////////////////////////////////////
//Q4
// var hour = 14
// if ( hour>=0 &&hour<=11 ) {
//     console.log('Good morning! ');
// }
// else if(hour>=12 &&hour<=17){
//     console.log(' Good afternoon!');
// }
// else if(hour>=18 &&hour<=23){
//     console.log(' Good evening!');
// }
// else {
//   console.log("Invalid hour");
// }
//////////////////////////////////////////////////////////////////////////////////////////////////
//Q5
// var score1= Number(window.prompt('enter score1'))
// var score2= Number(window.prompt('enter score2'))
// var score3= Number(window.prompt('enter score3'))
// var average = (score1 + score2 + score3) / 3 ;
// if (average>=50) {
//     console.log('Average :' + average + ',Status: Pass');   
// }
// else{
//     console.log('Average : ' + average + ',  Status: Fail');
// }
//////////////////////////////////////////////////////////////////////////////////////////////////
//Q6
// var num1 = Number(window.prompt('enter num1'));
// var num2 = Number(window.prompt('enter num2'));
// var operator = window.prompt('Enter an operator (+, -, *, /)');
// var result;
// switch (operator) {
//     case '+':
//         result = num1 + num2;
//         console.log(num1 + " + " + num2 + " = " + result);
//         break;
//     case '-':
//         result = num1 - num2;
//         console.log(num1 + " - " + num2 + " = " + result);
//         break;
//     case '*':
//         result = num1 * num2;
//         console.log(num1 + " * " + num2 + " = " + result);
//         break;
//     case '/':
//         if (num2 == 0) {
//             console.log("Error Division by zero is not allowed.");
//         } else {
//             result = num1 / num2;
//             console.log(num1 + " / " + num2 + " = " + result);
//         }
//         break;
//     default:
//         console.log("Error Invalid operator.");
//         break;
// }
//////////////////////////////////////////////////////////////////////////////////////////////////
//Q7
// var num = Number( window.prompt('enter num'))
// for (var i = 1; i <= 10; i++) { 
//     result= num * Number(i)
//     console.log(num +'*'+ i + '=' + result);     
// }
//////////////////////////////////////////////////////////////////////////////////////////////////
//Q8
// for (var i = 1; i <= 10; i++) {
//   if (i % 2== 0) {
//     console.log(i);
//   }
// }
//////////////////////////////////////////////////////////////////////////////////////////////////
//Q9
// var num =1
// for (var i =1 ; i <= 5 ; i++){
//     num*=i
// }
// console.log(num);
//////////////////////////////////////////////////////////////////////////////////////////////////
//Q10
// var n = 0;

// while (n * n <= 50) {
//   n++;
// }
// console.log(n);
//////////////////////////////////////////////////////////////////////////////////////////////////
//Q11
// var num1 = Number( window.prompt('enter num1'))
// var num2 = Number( window.prompt('enter num2'))
// num1 = num1+num2
// num2= num1 -num2
// num1=num1-num2
// console.log('After Swapping: num1= ' + num1 + ', num2=' + num2);
//////////////////////////////////////////////////////////////////////////////////////////////////
//Q12
// var age = Number(window.prompt('enter your age'));
// var ticketAns = window.prompt('Do you have a ticket?').toLowerCase();
// var hasTicket = (ticketAns == "yes" || ticketAns == "true");
// if (age >= 18 || hasTicket) {
//     console.log("Access granted: true");
// } else {
//     console.log("Access granted: false");
// }
//////////////////////////////////////////////////////////////////////////////////////////////////
//Q13
// var num1 = Number( window.prompt('enter num1'))
// var num2 = Number( window.prompt('enter num2'))
// var num3 = Number( window.prompt('enter num3'))
// if (num1>num2 && num1>num3) {
//     console.log("Largest number is:" +num1);
// }
// else if(num2>num1 && num2>num3) {
//     console.log("Largest number is:" +num2)
// }
// else{
//     console.log("Largest number is:" +num3)
// }
//////////////////////////////////////////////////////////////////////////////////////////////////
//Q14
// var hoursWorked= Number(window.prompt('enter hours worked'));
// var hourlyRate= Number(window.prompt('enter hourly rate')) ;
// var rate;
// var OvertimeRate;
// var total;
// if (hoursWorked>40) {
//     rate=hourlyRate*40
//     OvertimeRate=(hoursWorked-40)*1.5*hourlyRate
//     total= rate +OvertimeRate
//     console.log('"Regular: $ '+ rate + ',Overtime: $'+ OvertimeRate + ', Total: $' +total ); 
// } else {
//     rate=hoursWorked*hourlyRate
//     total = rate
//     console.log('"Regular: $ '+ rate + ',Overtime: $0, Total: $' + rate);
// }
//////////////////////////////////////////////////////////////////////////////////////////////////
//Q15
// var weight= Number(window.prompt('enter hours weight (kg)'));
// var height= Number(window.prompt('enter hourly height (cm)'));
// var  BMI = (weight/(height**2)).toFixed(2)
// if (BMI < 18.5) {
//     console.log('BMI:'+ BMI + '- Underweight');
// } 
// else if (BMI >= 18.5 && BMI <= 24.9){
//     console.log('BMI:'+ BMI + '- Normal weight');
// }
// else if (BMI >= 25 && BMI <= 29.9){
//     console.log('BMI:'+ BMI + '- Overweight');
// }
// else{
//     console.log('BMI:'+ BMI + '- Obese')
// }
//////////////////////////////////////////////////////////////////////////////////////////////////
//Q16
// var amount = Number(window.prompt('Enter purchase amount'));
// var tax = amount * 0.10;
// var discount , Final ;
// if (amount > 100) {
//     discount = amount * 0.05
//     Final = amount +tax -discount
//     console.log('Subtotal: $' + amount + ', Tax: $' + tax + ', Discount: $' + discount +  ' , Final Price: $' + Final);
// } else {
//     discount = 0
//     Final = amount +tax 
//     console.log('Subtotal: $' + amount + ', Tax: $' + tax + ', Discount: $' + discount +  ' , Final Price: $' + Final);
// }
//////////////////////////////////////////////////////////////////////////////////////////////////
//Q17
// var getOperation =Number(window.prompt('Enter operation (1:Balance, 2:Withdraw, 3:Deposit)'));
// var amount = Number(window.prompt('Enter amount'));
// var currentBalance = Number(500);
// switch (getOperation) {
//     case 1:
//         console.log('Your balance is: $' +currentBalance);
//         break;
//     case 2:
//         if (amount>0 && amount<=currentBalance) {
//            currentBalance-=amount 
//             console.log("Withdrawn: $" + amount + ", New Balance: $" + currentBalance);
//         } else {
//             console.log(' Invalid ');
//         }
//         break;
//     case 3:
//         currentBalance+= amount
//         console.log("Deposited: $" + amount + ", New Balance: $" + currentBalance);
//         break;

//     default:
//        console.log("Invalid operation");
// }
//////////////////////////////////////////////////////////////////////////////////////////////////
//Q18
// var x ;
// for (var i = 1; i <= 100; i++) {
//     if (i %5 ==0  && i%3 ==0) {
//         x = ('FizzBuzz'); 
//     } 
//     else if ( i%5==0){
//         x=('Buzz');
//     } 
//     else if (i%3==0) {
//        x = 'Fizz';
//     }
//     else{
//         x = i ;
//     } 
//     console.log(x);
// } 
//////////////////////////////////////////////////////////////////////////////////////////////////
//Q19 nested for loops
// var row = Number(window.prompt('enter number of row'));
// for (var i = 1; i <= row ; i++) {
//     var star='' ;
//     for (var j = 1; j <= i ; j++) {
//         star+='*'
//     }
//     console.log(star);
    
// }
///////////////or Single-Loop
// var row = Number(window.prompt('enter number of row'))
// var star ='*'
// for (var i= 1; i<=row; i++) {
//     console.log(star);
//     star+='*' 
// }

//////////////////////////////////////////////////////////////////////////////////////////////////
//Q20
// var num =window.prompt( 'enter number' )
// var sum = 0 ;
// for (var i = 0; i < num.length; i++) {
//     sum +=Number(num[i])
// }
// console.log(sum);

//////////////////////////////////////////////////////////////////////////////////////////////////

