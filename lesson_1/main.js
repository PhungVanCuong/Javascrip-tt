// var weight = 50;
// var age = weight;
// console.log(age);
// // 
// /** */

// confirm('thong bao');
// prompt('thong bao');

// setTimeout(function() {
//     alert('thong bao');
// }, 1000);

// setInterval(function() {
//     console.log('cuong dep trai' + Math.random());
// }, 1000)

// var a = 1.22;
// var b = 2.33213;
// if (a< b) {
//     console.log(b);
// } else {
//     console.log(a);
// }

// var a = 5;
// console.log(a++);
// console.log(++a);

// var fullname = 'cuong dep trai';
// var a = 2;
// console.log(fullname + ' ' + a);

// var gioiTinh = true;
// console.log(gioiTinh?'nam':'nu');

// var a = 1;
// var b = 2;
// var ketqua = a < b;
// console.log(ketqua);

/**
 * 0
 * false
 * undefined
 * '' "" _
 * NaN
 * null
 * tất cả điều kiện này đều là sai
 */

/**
 * && and
 * || or
 * ! not vd: !(a<0) a =2 dk dung
 */

/*
Kiểu dữ liệu trong Javascript
-1. Dữ liệu nguyên thủy Primitive Data
    -Number
    -String
    -Boolean
    -Undefined
    -Null
    -Symbol
2. Dữ liệu phức tạp - Complex Data
    Function
    Object =  Array
   
*/

// // Symbol
// var id = Symbol('id'); // unique
// var id2 = Symbol('id'); // unique
// // Function
// var myFunction = function() {
//     alert('Hi. Xin chao cac ban!');
// }
// console.log(myFunction);
//
// // Object types
// var myObject = {
//     name : 'cuong',
//     age : 20,
//     adress : 'k139 tran quang khai',
//     myFunction : function(){      
//     }
// };
// console.log('object' , myObject);
// // Array
// var myArray = [
//     'Javascrip',
//     'CSS',
//     'HTML'
// ];
// console.log(myArray);
/** 
Toán tử so sanh trong javascrip là 
== (chỉ xét value) hoặc === (xét cả number and string) 
*/
// var string1 = new String('cuong dep trai');
// console.log(string1);
// var firstname = 'cuong';
// var lastname = 'phung';
// console.log(`toi ten la: ${firstname} ${lastname}`);

// LÀM VIỆC VỚI CHUỖI
// var myString = '  Hoc JS tai JS JS F8! JS F8!';
// Keyword: Javascript string meth
//1. Length
// console.log(myString.length)
//2. Find index
//console.log(myString.indexOf('JS',6));
//console.log(myString.lastIndexOf('JS'));
// console.log(myString.search('JS'));
//3. Cut string
// console.log(myString.slice(4,6));
//4. Replace
// console.log(myString.replace('JS','Javascrip'));
// console.log(myString.replace(/JS/g,'Javascrip'));
//5. Convert to upper case
// console.log(myString.toUpperCase());
//6. Convert to lower case
// console.log(myString.toLowerCase());
//7. Trim
// console.log(myString.trim());
//8. Split
// var languages = 'Javascrip, PHP, RUPY'; 
// console.log(languages.split(', '));
// console.log(languages.split(''));
//9.Get a character by index
// const myString2 = 'cuong phung';
// console.log(myString2.charAt(0));

// var othernumber = new Number(8);
// console.log(othernumber);

//JavaScript number methods
// var age = 20;
// var PI = 3.14;
// var myString = age.toString();
// console.log(myString);
// console.log(PI.toFixed(1)); // lam tron

/*
Mảng trong Javascript -Array
1. Tạo mảng
    -Cách tạo
    -Sử dụng cách nào? Tại sao?
    -Kiểm tra data type?
2. Truy xuất mảng
    -Độ dài mảng
    -Lấy phần tử theo index
*/

//JavaScript array
// var languages = [
//           'JAVASCRIPT ' ,
//           ' HTML ' , 
//           ' CSS '
// ];
// var languages1 = new Array (
//           'JAVASCRIPT ' ,
//           ' HTML ' , 
//           ' CSS '
// );
// console.log(languages);
// console.log(Array.isArray(languages));
// console.log(languages.length);
// console.log(languages[0]);

/**
1. To string
2. Join
3. Pop
4. Push
5. Shift
6. Unshift
7. Splicing
8. Concat
9. Slicing
*/

// var languages = [
//           'JAVASCRIPT ' ,
//           ' HTML ' , 
//           ' CSS '
// ];
// var languages1 = new Array (
//           'python ' ,
//           'C++ ' , 
//           'Java '
// );
// console.log(languages.join(' '));
// console.log(languages.pop());
// console.log(languages);
// console.log(languages.push('dark'));
// console.log(languages);
// console.log(languages.shift());
// console.log(languages);
// console.log(languages.unshift('dark', 'java'));
// console.log(languages);
// languages.splice(1,2);
// console.log(languages);
// languages.splice(1, 0, 'cuong');
// console.log(languages);
// console.log(languages.concat(languages1));
// console.log(languages.slice(1,4));
//-------------------------------------------------------------------------------
// function showDialog(){
//     alert('hello word');
// }
// showDialog();
//-------------------------------------------------------------------------------
// function writelog(){
//     var myString = '';
//     for(var cuong of arguments){
//         myString += `&{cuong} -`
//     }

//     console.log(myString);
// }
// writelog('cuong','phung', 'van')
//-------------------------------------------------------------------------------
// var config = confirm('message?');
// console.log(config);
//-------------------------------------------------------------------------------
//return
// function cong(a, b){
//     return a + b;
// }
// var result = cong(2,9);
// console.log(result);
//-------------------------------------------------------------------------------
//Một số điều cần biết về function
// function showMessage(message){
//     function showMessage2(message){
//         console.log('message2');
//     }
//     showMessage2();
// }
// showMessage();
//-------------------------------------------------------------------------------
//Khái niệm polyfill trong JavaScrip
// .... clip 30

//-------------------------------------------------------------------------------
//Khái niệm object
//method : phương thức
//property: thuộc tính
// var keyName = 'Name';
// var myInfo = {
//     name: 'cuong phung',
//     age: '20',
//     address: 'K139 tran quang khai',
//     getName: function() {
//         return this.name;
//     },
//     [keyName]: 'phung van cuong'
// }
// myInfo.email = 'cuongphung1810@gmail.com';
// delete myInfo.address
// console.log(myInfo);
// console.log(myInfo.getName());

//-------------------------------------------------------------------------------
// Object constructor trong JavaScript
// function User(firstname,lastname){
//     this.firstname = firstname;
//     this.lastname = lastname;

//     this.getName = function() {
//         return `${this.firstname} ${this.lastname}`;
//     }
// }
// var auther = new User('cuong', 'phung');
// var author = new User('cuong', 'phung');
// auther.title = 'hello mn';
// author.comment = 'xin chao mn'
// console.log(auther);
// console.log(author);
// console.log(auther.getName());
// console.log(author.getName());








