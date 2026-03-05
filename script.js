// //chap array 
// //adding or removing element from array
// //1: adding element from array
// var city= [];
// city[0]="karachi";
// city[1]="lahore";
// city[2]="islamabad";
// city[3]="quetta"; //["karachi","lahore","islamabad","quetta"]
// console.log(city);
// //array start with 0 index
// //2: removing element from array
// var cities = ["karachi","islamabad","quetta"]
// //pop() method removes the last element from an array and returns that element. 
// // This method changes the length of the array.
// cities.pop()
// cities.push("india")
// console.log(cities)
// //shift aur unshift
// var remove = ["karachi","islamabad","quetta"]
// //shift() method removes the first element from an array and returns that removed element.
// remove.shift()
// remove.unshift("lahore") //unshift() method adds one or more elements to the beginning of an array and returns the new length of the array.
// console.log(remove)

// //splice method
// var plice = ["karachi","islamabad","quetta"]
// plice.splice( 1 , 2 ,"noor","sakina")
// console.log(plice)
// function link(){
//     var lim = document.getElementById("link");

//     alert("you click on link");
// }

//shift ,unshift:
//pop method removes the last element from an array and returns that element.
//push method adds one or more elements to the end of an array and returns the new length of the array.
// var arr=["karachi","islamabad","quetta"];
// arr.shift();//["islamabad","quetta"]
// console.log(arr);
// //unshift
// var arrs =["karachi","islamabad","quetta" ,"multan"];
// arrs.unshift("india");
// console.log(arrs);
//splice
//splice method adds and/or removes elements from an array.
// var arr=["karachi","islamabad","quetta"];
// arr.splice( 1, 2,"noor","sakina");//(start, 2,"noor" , "sakina")
// console.log(arr);//karachi,noor,sakina

//slice method
//slice method returns a shallow copy of a portion of an array into a new array object selected from start to end (end not included). The original array will not be modified.
// var arr=["karachi","islamabad","quetta","multan","lahore"];
// var new_arr= arr.slice(0,3)//karachi islamabad quetta
// console.log(new_arr);

//function
// function data() {
//     var arr = ["karachi", "islamabad", "quetta"];
//     console.log(arr);
// }
// data("noor", "sakina");

// ()paranthesis


// //switch statement
// var day = "monday";
// switch (day) {
//     case "monday":
//         alert("today is monday");
//         break;
//     case tuesday:
//         alert("today is tuesday");
//         break;
// }
//while loop:

// var i = 0;
// while (i <= 100) {
//     console.log(i);
//     i++;
// }


// var num = 9;
// do{
//     console.log(num);
//     num++;
// }while(num<=120);

//click more event:
function msg(){
    var peragraphs = " the paragraph by its id, line 3 replaces the original content, the innerHTML, with the text stored in the variable.Almost anything, including HTML tags, can be inserted into the web page this way. Forexample, you could make this list appear on the page within, say, a div with the id "
    document.getElementById("full-pera").innerHTML = peragraphs;
    console.log(peragraphs);
}















































data();