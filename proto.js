/**Chapter 7: Classes */

/**Object Oriented Programming:  */

/**Classes and Objects: Objects are a collection of properties and methods.
Syntax of class in javascript:
class className{
    constructor (prop1, prop2){
        this.prop1 = prop1;
        this.prop2 = prop2;
     }
}
let obj = new className("arg1", "arg2");
*/

class dog{
    constructor(name, color,weight, breed){
        this.name = name;
        this.color = color;
        this.weight = weight;
        this.breed = breed;
    }
}
let obj = new dog("mydog","black",2.4,"small_dog");
console.log(obj.name, "is a", obj.weight, "and is ", obj.breed);

class Person{
    constructor (name, color, height, age){
        this.name = name;
        this.color = color;
        this.height = height;
        this.age = age;
    }
}
let person = new Person("Izuchukwu","fair in complexion",2.10, 28);/**instance of the object Person */
console.log(person.name, "is", person.color, "and is", person.height,"4kg", "in height", "with the age of", person.age);

/**Classes: classes are
essentially blueprints for object creation. This means that we need to do
much less typing if we need to create 20 dogs when we have a dog class. */

class Uche{
    constructor (firsname, lastname = "Onyeke"){
        this.firsname = firsname;
        this.lastname = lastname;
    }
}
let uc = new Uche("Izuchukwu");
console.log("Hi", uc.firsname, uc.lastname);

/**Methods: Functions on a class are called methods. When defining a function in a class, function
keyword is not used but the name of the function* 
*/
class Church{
    constructor (priest,bishop){
        this.priest = priest;
        this.bishop = bishop;
    }
    greet(){
        console.log("Hi my priest of God", this.priest);
    }
    complement(name, object){
        console.log("That is a wondeful" + " " + name + " " + object);
    }
    welcome(firstname, lastname, middlename){
        console.log("You are welcome" + " " + firstname + " " + lastname + " " + middlename);
    }
}
let myChurch = new Church("Vitalis", "Izuchukwu");
myChurch.greet();
myChurch.complement("Onyeke", "Javascript");
myChurch.welcome("Izuchukwu", "Onyeke", "Vitalis");

/**Properties
 * This is how to add properties that aren't accessible from outside. This called validation. We prefix
them with a # symbol:
class Person{
   #firstname;
   #lastname;
   constructor(firstname, lastname){
       this.#firstname = firstname;
       this.#lastname = lastname
   }
}
*/

class Pig{
    constructor(fname, lname){
        if (fname.startsWith("M")){
            this.fname = fname;
        }else{
            this.fname = "M" + fname;
        }
        this.lname = lname;
    }
}
let pig = new Pig("uch","good")
console.log(pig.fname, "is", pig.lname);

/*Getters and Setters: Getters and setters are special properties that we can use to get data from a
class and to set data fields on the class. They are called accessors. These accessors start with the 
get and set keywords.*/

class John{
    #firstname;
    #lastname;
    constructor (firstname, lastname){
        this.#firstname = firstname;
        this.#lastname = lastname;
    }
    get firstname(){
        return this.#firstname;
    }
    set firstname(firstname){
        this.#firstname = firstname;
    }
    get lastname (){
        return this.#lastname;
    }
    set lastname (lastname){
        this.#lastname = lastname;
    }

}
/*The getter is used to get the property. Therefore, it doesn't take any
parameters, but simply returns the property. The setter is the other way
around: it takes a parameter, assigns this new value to the property, and
returns nothing. The setter can contain more logic, for example, some
validation, as we'll see below. The getter can be used outside the object as if
it were a property. The properties are no longer directly accessible from
outside the class, but can be accessed via the getter to get the value and via
the setter to update the value. Here is how to use it outside the class
instance: */
let p = new John("mercy","mark");
console.log(p.firstname);
/*We can also set the value to something
else, because there is a setter. Here is how to update the first name, so the
name is no longer Maria , but Adnane . */
p.firstname = "Izuchukwu";
console.log(p.firstname);

/*Inheritance: This is one of the vital key in OOP in Javascript. */
class Vehicle{/*Parent class */
    constructor (color, currentSpeed, maxSpeed){
        this.color = color;
        this.currentSpeed = currentSpeed;
        this.maxSpeed = maxSpeed;
    }
    move(){
        console.log("Moving at ", this.currentSpeed);
    }
    accelerate(amount){
        this.currentSpeed += amount;
    }
}/*To inherit from the parent class, use the keyword 'extends' */
class Motocycle extends Vehicle{
    constructor (color, currentSpeed, maxSpeed,fuel){
        super(color,currentSpeed,maxSpeed);
        this.fuel = fuel;
    }
    doWheelie(){
        console.log("Driving on a wheel");
    }
}
let motor = new Motocycle("black",0, 100, "gasoline");
console.log(motor.color);
motor.accelerate(20);/*Do not use console.log() while executing a method. Just variable.methodname() */
motor.move();
motor.doWheelie();
console.log(motor.currentSpeed);
console.log(motor.maxSpeed);
console.log(motor.fuel);

class family{
    constructor (son1,daugther1,daugther2){
        this.son1 = son1;
        this.daugther1 = daugther1;
        this.daugther2 = daugther2;
    }
    myDaughter (){
        console.log("Her name is ", this.daugther1, "and she is beautiful");
    }
}
class myFamily extends family{
    constructor(son1, daugther1, daugther2, daugther3){
        super(son1, daugther1, daugther2);
        this.daugther3 = daugther3;
    }
    myBeautiful(){
        console.log(this.daugther3, "is beautiful");
    }
}
let daugther = new myFamily("Edu","Amaka","Ugo","Nenye");
daugther.myBeautiful();
daugther.myDaughter();

/*Prototypes: This is a mechanism in Javascript that makes it possible to have objects.
When nothing is specified when creating a class, the objects inherit
from the Object.prototype prototype. */
class Myperson{
    constructor(firstname, lastname){
        this.firsname = firstname;
        this.lastname = lastname;
    }
    greetme(){
        console.log("You are welcome")
    }
}
/*Adding a function to a class using prototype */
Myperson.prototype.introduce = function(){
    console.log("Hi, i am ", this.firsname);
}
/*Adding a property to a class using prototype */
Myperson.prototype.favour = "green";

/*Calling the class */
let pol = new Myperson("Izuchukwu","Onyeke");
console.log(pol.favour);
pol.introduce();
