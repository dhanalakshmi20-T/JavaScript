/*
class person {
    display() {
        console.log('Display in person child');
    }
    greet() {
        console.log("Good Morning from parent");
    }
}
class std extends person {
    greet() {
        super.greet();
        console.log("Good Morning from child");
    }
}
var c1 = new std();
c1.greet();
c1.display();
*/

class person {
    constructor(StudentName) {
        this.StudentName = StudentName;
    }
    displayName() {
        return this.StudentName;
    }
}
class student extends person {
    constructor(StudentName, StudentClass) {
        super(StudentName);
        this.StudentClass = StudentClass;
    }
    displayDetails() {
        return super.displayName() + " is studying " + this.StudentClass
    }
}
var c1 = new student("Ojas", "MCA");
console.log(c1.displayDetails())