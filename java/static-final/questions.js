// Format: [question, CORRECT answer, wrong1, wrong2, wrong3]
window.QUIZ = {
  title: "Java Static and Final",
  levels: {
    Easy: [
      ["Which keyword makes a member belong to the class instead of to each object?", "static", "final", "this", "public"],
      ["How do you call a static method hello() of a class Util?", "Util.hello()", "Util->hello()", "hello.Util()", "new hello(Util)"],
      ["Which keyword prevents a variable from being reassigned?", "final", "static", "const", "fixed"],
      ["Can a final variable be changed after it is initialized?", "No", "Yes", "Only inside methods", "Only if it is static"],
      ["A static variable is shared by:", "All instances of the class", "One object only", "Each method separately", "Subclasses only"],
      ["Can a final class be extended?", "No", "Yes", "Only in the same package", "Only if it is abstract"],
      ["Can a final method be overridden?", "No", "Yes", "Only in the same package", "Only if it is public"],
      ["What is the naming convention for constants?", "UPPER_SNAKE_CASE", "camelCase", "PascalCase", "lowercase"],
      ["Why is main declared static?", "The JVM calls it without creating an object", "It is also final", "It must be private", "Every method must be static"],
      ["Which line declares a constant PI correctly?", "public static final double PI = 3.14;", "public const double PI = 3.14;", "static double PI = 3.14;", "final static PI = 3.14;"],
      ["Can a static method access instance variables directly?", "No", "Yes", "Only if they are final", "Only if they are public"],
      ["Can you declare a local variable inside a method as static?", "No", "Yes", "Only in main", "Only if it is final"],
      ["Can an instance method access static variables?", "Yes", "No", "Only through this", "Only if they are final"],
      ["How many copies of a static variable exist?", "One per class", "One per object", "One per method", "None"],
      ["What is the best way to access a static variable?", "Through the class name", "Through an object only", "Through this", "Through super"]
    ],
    Medium: [
      ["class C { static int count = 0; C() { count++; } } After new C(); new C(); what is C.count?", "2", "1", "0", "Compile error"],
      ["final int[] a = {1, 2}; a[0] = 9; Does it compile?", "Yes (only the reference is final)", "No", "Only with a cast", "It throws at runtime"],
      ["final int[] a = {1}; a = new int[2]; What happens?", "Compile error", "It works", "Only a warning", "Runtime exception"],
      ["When does a static block run?", "When the class is loaded", "Every time an object is created", "At the end of main", "Never"],
      ["Can a static method be overridden?", "No, it is hidden instead", "Yes", "Only if final", "Only in abstract classes"],
      ["void f(final int x) { x++; } What happens?", "Compile error", "It works", "Only a warning", "Runtime exception"],
      ["When must a blank final field be initialized?", "By the end of every constructor (or in an initializer)", "In any method", "Never", "Only in main"],
      ["What does a static nested class not need?", "An instance of the outer class", "The outer class", "A package", "A name"],
      ["final int x; x = 5; Is this legal for a local variable?", "Yes (assigned exactly once)", "No", "Only if static", "Only in main"],
      ["main calls an instance method greet() directly, with no object. What happens?", "Compile error (non-static from static context)", "It works", "Runtime exception", "Only a warning"],
      ["final Person p = new Person(); What can you NOT do?", "Make p point to another object", "Change p's fields", "Call p's methods", "Pass p to a method"],
      ["Fields declared in an interface are implicitly:", "public static final", "private", "protected final", "non-static"],
      ["Why can't you write new Math()?", "Its constructor is private", "Math is final", "Math is an interface", "Math is abstract"],
      ["Which keyword in exception handling runs cleanup code?", "finally", "final", "finalize", "static"],
      ["What is the default value of an uninitialized static int field?", "0", "null", "-1", "Undefined"]
    ],
    Hard: [
      ["X x = null; x.staticMethod(); What happens?", "It works (resolved by the type, no NullPointerException)", "NullPointerException", "Compile error", "Runtime exception"],
      ["class A { static int x = 1; } class B extends A { static int x = 2; } A ab = new B(); What is ab.x?", "1", "2", "Compile error", "It throws an exception"],
      ["static int a = f(); static int b = 5; static int f() { return b; } What is a?", "0", "5", "Compile error", "It throws an exception"],
      ["class T { static { System.out.print(\"A\"); } public static void main(String[] a) { System.out.print(\"B\"); } } prints:", "AB", "BA", "B", "A"],
      ["class A has final void f(). Class B extends A declares void f(). What happens?", "Compile error", "It works", "Only a warning", "B hides f()"],
      ["Can a constructor be declared final?", "No, it is a compile error", "Yes", "Only in abstract classes", "Only if private"],
      ["A has static void show() printing A, B extends A has static void show() printing B. A a = new B(); a.show(); prints:", "A", "B", "Compile error", "It throws an exception"],
      ["What is the difference between final int x = 5; and static final int x = 5; in a class?", "The first is per object, the second is shared by the class", "No difference", "The first is a compile error", "The second can change"],
      ["Which is a compile-time constant?", "final int a = 10;", "final int a = new Random().nextInt();", "final int a = Integer.parseInt(\"5\");", "int a = 10;"],
      ["final int i = 5; byte c = i; Does it compile?", "Yes (constant value fits in a byte)", "No", "Only with a warning", "Only with a cast"],
      ["Can a class be both final and abstract?", "No, it is a compile error", "Yes", "Only if nested", "Only if it has no methods"],
      ["Can an abstract method be static?", "No", "Yes", "Only if private", "Only in interfaces"],
      ["How do you create an instance of a static nested class Nested of Outer?", "new Outer.Nested()", "new Outer().new Nested()", "Outer.new Nested()", "Nested.new()"],
      ["A local variable used inside a lambda must be:", "final or effectively final", "static", "volatile", "public"],
      ["static final String s = \"a\" + \"b\"; What is s == \"ab\"?", "true (constant folding)", "false", "Compile error", "It depends on the JVM"]
    ]
  }
};
