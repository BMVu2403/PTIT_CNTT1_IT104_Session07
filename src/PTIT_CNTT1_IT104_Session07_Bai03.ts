abstract class Animal {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    printName(): void {
        console.log(`Tên: ${this.name}`);
    }

    abstract makeNoise(): void;
}

class Cat extends Animal {
    makeNoise(): void {
        console.log("meo meo");
    }
}

class Dog extends Animal {
    makeNoise(): void {
        console.log("gâu gâu");
    }
}

const cat = new Cat("Miu");
const dog = new Dog("Chó");

cat.printName(); 
cat.makeNoise(); 

dog.printName(); 
dog.makeNoise(); 
