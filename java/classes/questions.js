// Format: [question, CORRECT answer, wrong1, wrong2, wrong3]
window.QUIZ = {
  title: "Java Classes and Constructors",
  levels: {
    Easy: [
      ["Which keyword creates a new object?", "new", "create", "make", "object"],
      ["What is a class?", "A blueprint for creating objects", "An object", "A method", "A variable"],
      ["What is an object?", "An instance of a class", "A class", "A package", "A primitive value"],
      ["What is a constructor?", "A special method that initializes a new object", "A normal method returning void", "A static block", "A field"],
      ["What must a constructor's name be?", "The same as the class name", "Any name", "constructor", "init"],
      ["What is the return type of a constructor?", "It has none (not even void)", "void", "The class type, written explicitly", "int"],
      ["Which keyword refers to the current object?", "this", "self", "me", "current"],
      ["If you write no constructor, Java provides:", "A default no-argument constructor", "Nothing", "A private constructor", "A compile error"],
      ["Variables declared in a class but outside any method are called:", "Fields (instance variables)", "Local variables", "Parameters", "Constants"],
      ["What is the default value of an int field?", "0", "null", "-1", "Undefined"],
      ["What is the default value of an object reference field?", "null", "0", "\"\" (empty string)", "Undefined"],
      ["How do you access the field name of an object p?", "p.name", "p->name", "p::name", "p@name"],
      ["Can a class have more than one constructor?", "Yes (overloaded constructors)", "No", "Only two", "Only if they are static"],
      ["Which is a valid class declaration?", "class Car { }", "Car class { }", "new class Car", "def Car"],
      ["Which line creates a Car object?", "Car c = new Car();", "Car c = Car();", "Car c = new Car;", "new Car c;"]
    ],
    Medium: [
      ["class P { int x; P(int x) { x = x; } } What is new P(5).x?", "0", "5", "null", "Compile error"],
      ["A class declares only P(int x). Does new P() compile?", "No", "Yes", "Yes, a default constructor is added", "Only with this()"],
      ["Where must a this(...) constructor call appear?", "As the first statement of the constructor", "As the last statement", "Anywhere", "It is not allowed"],
      ["Which statement about instance variables is true?", "Each object has its own copy", "All objects share one copy", "They are static", "They live in the method area"],
      ["Can a constructor be private?", "Yes (for example in a singleton)", "No", "Only in abstract classes", "Only in enums"],
      ["When does a field initializer like int x = 5; run?", "Before the constructor body", "After the constructor body", "Never", "Only for static fields"],
      ["P a = new P(); P b = a; b.x = 9; What is a.x?", "9", "The original value", "0", "Compile error"],
      ["What does the new operator do?", "Allocates memory and calls a constructor", "Only allocates memory", "Only calls a method", "Only declares a variable"],
      ["What does a getter method typically do?", "Returns the value of a field", "Sets a field", "Deletes an object", "Creates an object"],
      ["class A { A() { this(1); } A(int x) { } } What does new A() do?", "Calls A(int) through this(1)", "Loops forever", "Fails to compile", "Skips A(int)"],
      ["What does the declaration Car c; (without new) create?", "A reference variable, but no object yet", "A Car object", "A default Car object", "A Car with null fields"],
      ["What does new Object() == new Object() evaluate to?", "false", "true", "Compile error", "It throws an exception"],
      ["Can a constructor be declared static?", "No", "Yes", "Only in the main class", "Only if it returns void"],
      ["When does an instance initializer block { } run?", "Each time an object is created, before the constructor body", "Once, when the class loads", "After the constructor body", "Only when a method is called"],
      ["What does the default toString() return?", "ClassName@hashCode", "The field values", "An empty string", "null"]
    ],
    Hard: [
      ["class A { A() { print(\"A\"); } } class B extends A { B() { print(\"B\"); } } What does new B() print?", "AB", "BA", "B", "A"],
      ["class A { A(int x) { } } class B extends A { } What happens?", "Compile error (no A() to call)", "It compiles", "Runtime exception", "Only a warning"],
      ["class X { static { print(\"S\"); } { print(\"I\"); } X() { print(\"C\"); } } new X(); new X(); prints:", "SICIC", "SICSIC", "ICIC", "SIC"],
      ["Can you use this inside a static method?", "No, it is a compile error", "Yes", "Yes, it refers to the class", "Yes, but it is null"],
      ["class P { int x = 1; P() { x = 2; } { x = 3; } } What is new P().x?", "2", "1", "3", "0"],
      ["class A { A() { this(); } } What happens?", "Compile error (recursive constructor invocation)", "Infinite loop at runtime", "StackOverflowError", "It compiles and does nothing"],
      ["Are constructors inherited by subclasses?", "No", "Yes", "Only public ones", "Only the default one"],
      ["Where is an object created with new stored?", "On the heap", "On the stack", "In the method area", "In a CPU register"],
      ["Car[] cars = new Car[3]; cars[0].drive(); What happens?", "NullPointerException", "It works", "Compile error", "ArrayIndexOutOfBoundsException"],
      ["class A { int x; A(int x) { this.x = x; } } A a = new A(1); A b = new A(1); What does a.equals(b) return?", "false", "true", "Compile error", "It throws an exception"],
      ["Inside class A, what is void A() { }?", "An ordinary method, not a constructor", "A constructor", "A compile error", "The default constructor"],
      ["class A { final int x; A() { } } What happens?", "Compile error (x is never initialized)", "x is 0", "x is null", "Runtime exception"],
      ["What is a copy constructor, such as A(A other)?", "A constructor that creates an object with the same field values", "A built-in Java feature", "A static method", "A method that clones deeply by default"],
      ["When creating a subclass object, what runs first?", "The superclass constructor", "The subclass field initializers", "The subclass constructor body", "The subclass static methods"],
      ["class A { int[] arr; } What does new A().arr.length do?", "Throws NullPointerException", "Returns 0", "Returns -1", "Compile error"]
    ]
  }
};
