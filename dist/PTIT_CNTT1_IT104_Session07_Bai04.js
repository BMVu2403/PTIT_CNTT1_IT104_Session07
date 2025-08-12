"use strict";
class Person {
    constructor(name) {
        this.name = name;
    }
}
class Student extends Person {
    constructor(name, id) {
        super(name);
        this.id = id;
    }
    displayInfo() {
        console.log(`Student:${this.name},ID:${this.id}`);
    }
}
class Teacher extends Person {
    constructor(name, subject) {
        super(name);
        this.subject = subject;
    }
    displayInfo() {
        console.log(`Teacher:${this.name},Subject:${this.subject}`);
    }
}
const student = new Student("Nguyễn Văn A", 1);
const teacher = new Teacher("Trần Thị B", "Toán");
student.displayInfo();
teacher.displayInfo();
