# Section 2 — Short Response

Write your responses directly in this file. Follow markdown formatting guidelines. Check the rubric.md file to see how your short responses will be graded. 

As a quick guide, check the following before submitting:
- [] Answered all parts of every question
- [] No typos or grammar mistakes (use grammarly!)
- [] Accurately uses relevant technical terminology
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Responses are concise and easy to comprehend

---

## Question 1

In your own words, explain what does _encapsulation_ refer to? Why is this concept beneficial when programming? 

Provide a code snippet to illustrate _encapsulation_.

## Response 2

`Encapsulation` refers to access.

## Question 2

Explain what the `this` keyword is. Why is the `this` keyword useful?

In the code snippet below, what does `this` refer to?

```js
class Counter {
	constructor() {
		this.count = 0;
	}
  increment() {
    this.count++;
  }
}

const counterA = new Counter();
const counterB = new Counter();

counterA.increment();
counterA.increment();
counterA.increment();

counterB.increment();

console.log(counterA.count);
console.log(counterB.count);
```

## Response 2

The `this` keyword refers to the `object` being created. In the code snippet, this refers to the object that is an `instance of` the Counter `class`.


## Question 3

In your own words, explain what **polymorphism** means in OOP. Provide an example in code that demonstrates polymorphism.

## Response 3

Polymorphism in OOP is when a `method` can have different `functionality` across classes or objects.  An example is provided below:

```js
class Glasses {
  constructor (color, frameType) {
    this.color = color
    this.frameType = frameType
  }
  purpose {
    These `${this.color} glasses help me read 📖!`
  }
}
class Sunglasses extends Glasses {
  constructor (color, frameType) {
    super((color, frameType)) 
  }
  purpose {
    These `${this.color} glasses protect me from the sun 🌞!`
  }
}
```
This example shows polymorphism through the purpose `method`. The `Sunglasses` class `inherits` the method from the `Glasses` class but implements the method differently.

## Question 4

You're building a game where players can raise different digital pets: Cats, Dogs, and Birds. All pets have have a `name`, `energy` level, and `happiness` level and can all `sleep`. Cats have the ability to `hunt`, dogs have the ability to `chase`, and birds have the ability to `fly`.

**Part A:** Describe in words how you would use inheritance to organize these classes.

**Part B:** Explain one advantage of using inheritance here instead of creating three completely separate classes.

## Response 4

**Part A:**

To organize these classes using inheritance, I’d start by making a `superclass` called Pet and `extend` the Pet superclass to subclasses named Cat, Dog, and Bird which allows these subclasses to use the `properties` and `methods` of the Pet superclass. The superclass consists of a `constructor` that has three `arguments`:  name, energyLevel, and happinessLevel.  The superclass Pet also has a `method` that describes each pet’s ability (canSleep).  Each subclass will also use this method to describe each pet's specific ability. Below is a visual of how this may look:

```js
class Pet {
  constructor(name, energyLevel, happinessLevel) {
    this.name = name
    this.energyLevel = energyLevel
    this. happinessLevel = happinessLevel
  }
  describeAbility () {
    return `${this.name} has the ability to sleep 🛏️.`
  }
}
  class Dog extends Pet {
    constructor(name, energyLevel, happinessLevel) {
      super(name, energyLevel, happinessLevel)
  }
  describeAbility () {
    return `${this.name} has the ability to hunt 🎯.`
  }
}
  class Cat extends Pet {
   constructor(name, energyLevel, happinessLevel) {
    super(name, energyLevel, happinessLevel)
  }
  describeAbility () {
    return `${this.name} has the ability to chase 🐁.`
  }
}
  class Bird extends Pet {
   constructor(name, energyLevel, happinessLevel) {
    super(name, energyLevel, happinessLevel)
  }
  describeAbility () {
    return `${this.name} has the ability to fly 🦅.`
  }
}
```
**Part B:**

Using inheritance here instead of creating three completely seperate classes is more concise and easier to comprehend.