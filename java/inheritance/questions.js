// Format: [question, CORRECT answer, wrong1, wrong2, wrong3]
window.QUIZ = {
  title: "Java Inheritance",
  levels: {
    Easy: [
      ["Which keyword makes a class inherit from another class?", "extends", "implements", "inherits", "super"],
      ["The class that is inherited from is called the:", "Superclass (parent)", "Subclass (child)", "Interface", "Object"],
      ["The class that inherits from another class is called the:", "Subclass (child)", "Superclass (parent)", "Abstract class", "Static class"],
      ["Every class in Java implicitly extends:", "Object", "Class", "Main", "Base"],
      ["Does Java allow a class to extend more than one class?", "No", "Yes", "Only abstract classes", "Only final classes"],
      ["Which keyword refers to the parent class members?", "super", "parent", "base", "this"],
      ["Can a subclass access the private members of its parent directly?", "No", "Yes", "Only in the same package", "Only through this"],
      ["What is method overriding?", "A subclass redefines a parent method with the same signature", "Same name with different parameters", "Making a method static", "Making a method final"],
      ["Which annotation marks an overriding method?", "@Override", "@Overload", "@Super", "@Inherit"],
      ["class Dog extends Animal. What relationship is this?", "IS-A: a Dog is an Animal", "HAS-A: a Dog has an Animal", "An Animal is a Dog", "No relationship"],
      ["B extends A, and C extends B. What is this called?", "Multilevel inheritance", "Multiple inheritance", "Hybrid inheritance", "Circular inheritance"],
      ["Does a subclass inherit the public methods of its parent?", "Yes", "No", "Only static ones", "Only constructors"],
      ["What does super(...) call?", "A parent class constructor", "A child constructor", "A static block", "The main method"],
      ["From how many classes can a class extend directly?", "One", "Two", "Any number", "Zero"],
      ["Can a subclass add its own new methods and fields?", "Yes", "No", "Only static ones", "Only private ones"]
    ],
    Medium: [
      ["class A { void f() { print(\"A\"); } } class B extends A { void f() { print(\"B\"); } } A a = new B(); a.f(); prints:", "B", "A", "AB", "Compile error"],
      ["What is the rule for the access level of an overriding method?", "It cannot be more restrictive", "It must be exactly the same", "It must be private", "It must be static"],
      ["Which return type may an overriding method use?", "The same type or a subtype (covariant)", "Any type", "Only void", "Only primitives"],
      ["What does super.f() inside B.f() do?", "Calls the parent's version of f()", "Calls B.f() again", "Calls a static f()", "Does nothing"],
      ["Can an overriding method throw a broader checked exception?", "No", "Yes", "Only if it is static", "Only if it is final"],
      ["class A { int x = 1; } class B extends A { int x = 2; } A a = new B(); What is a.x?", "1", "2", "Compile error", "It throws an exception"],
      ["B extends A. What is the value of new B() instanceof A?", "true", "false", "Compile error", "It throws an exception"],
      ["Can a subclass in another package call a protected method it inherits?", "Yes", "No", "Only in static methods", "Only through an object of the parent type"],
      ["A has f(long), B extends A declares f(int). What is B.f(int)?", "An overload, not an override", "An override", "A compile error", "A hidden method"],
      ["A a = new B(); B b = (B) a; What happens?", "It works", "ClassCastException", "Compile error", "b is null"],
      ["A a = new A(); B b = (B) a; (B extends A) What happens?", "ClassCastException at runtime", "Compile error", "It works", "b is null"],
      ["A a = new B(); where only B declares onlyInB(). What does a.onlyInB() do?", "Compile error", "It works", "Runtime exception", "Calls A's version"],
      ["If a subclass constructor does not call super(...) explicitly, what happens?", "super() is called implicitly", "Nothing is called", "Compile error", "The parent is skipped"],
      ["Can a child class overload a final method of its parent?", "Yes (different parameters)", "No", "Only if static", "Only if private"],
      ["Which method does every class inherit?", "toString()", "run()", "main()", "compile()"]
    ],
    Hard: [
      ["class A { A() { f(); } void f() { print(\"A\"); } } class B extends A { int x = 5; void f() { print(x); } } What does new B() print?", "0", "5", "A", "Compile error"],
      ["class A { void f(Object o) { print(\"A\"); } } class B extends A { void f(String s) { print(\"B\"); } } A a = new B(); a.f(\"x\"); prints:", "A", "B", "Compile error", "AB"],
      ["class A { private void f() { print(\"A\"); } void g() { f(); } } class B extends A { void f() { print(\"B\"); } } What does new B().g() print?", "A", "B", "AB", "Compile error"],
      ["class A { int x = 1; } class B extends A { int x = 2; int get() { return super.x + this.x; } } What does new B().get() return?", "3", "2", "1", "4"],
      ["A.f() throws IOException; B overrides it as f() throws Exception. What happens?", "Compile error", "It works", "Only a warning", "Runtime exception"],
      ["A has Object get(); B overrides it as String get(). Is this valid?", "Yes (covariant return type)", "No", "Only if static", "Only if both are final"],
      ["What is null instanceof Object?", "false", "true", "NullPointerException", "Compile error"],
      ["Can you call a grandparent's method with super.super.f()?", "No, it is not valid Java", "Yes", "Only in static methods", "Only if f() is final"],
      ["Can one constructor contain both this(...) and super(...)?", "No, only one of them as the first statement", "Yes", "Yes, in any order", "Only in abstract classes"],
      ["class A { { print(\"a\"); } A() { print(\"A\"); } } class B extends A { { print(\"b\"); } B() { print(\"B\"); } } new B() prints:", "aAbB", "AaBb", "abAB", "ABab"],
      ["class A { int x = 1; } class B extends A { int x = 2; } What is ((A) new B()).x?", "1", "2", "Compile error", "It throws an exception"],
      ["A has public void f(). B overrides it as void f() (default access). What happens?", "Compile error (weaker access)", "It works", "Only a warning", "Runtime exception"],
      ["A has void f(). B declares int f() { return 1; }. What happens?", "Compile error (incompatible return type)", "It works as an overload", "Only a warning", "B hides A.f()"],
      ["A has protected void f(). How may an overriding method in B declare it?", "protected or public", "private", "default (package-private)", "Only protected"],
      ["Do fields take part in overriding?", "No, they are hidden, not overridden", "Yes", "Only static fields", "Only final fields"]
    ]
  }
};
