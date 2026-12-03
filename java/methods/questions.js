// Format: [question, CORRECT answer, wrong1, wrong2, wrong3]
window.QUIZ = {
  title: "Java Methods",
  levels: {
    Easy: [
      ["Which keyword marks a method that returns no value?", "void", "null", "none", "empty"],
      ["Which line correctly declares a method that takes two ints and returns an int?", "int add(int a, int b)", "add(int a, int b) int", "int add(a, b)", "function add(int a, int b)"],
      ["Which keyword sends a value back from a method?", "return", "send", "yield", "back"],
      ["The values you pass when calling a method are called:", "Arguments", "Return values", "Modifiers", "Signatures"],
      ["The variables listed in a method declaration are called:", "Parameters", "Arguments", "Fields", "Constants"],
      ["How do you call a static method greet() from main in the same class?", "greet();", "this.greet();", "new greet();", "call greet();"],
      ["Methods with the same name but different parameters are an example of:", "Overloading", "Overriding", "Hiding", "Shadowing"],
      ["Which keyword lets you call a method without creating an object?", "static", "final", "public", "void"],
      ["Can a void method contain a return statement?", "Yes, as: return;", "No", "Only with a value", "Only inside main"],
      ["In: public static double avg(int a, int b), what is the return type?", "double", "int", "static", "public"],
      ["Can you declare a method inside another method in Java?", "No", "Yes", "Only if it is static", "Only if it is void"],
      ["int sq(int x) { return x * x; } What does sq(4) return?", "16", "8", "4", "2"],
      ["The method name together with its parameter types is called the:", "Signature", "Return type", "Body", "Modifier"],
      ["How many values can a method return directly?", "One", "Two", "Any number", "Zero"],
      ["What is the return type of the standard main method?", "void", "int", "String", "boolean"]
    ],
    Medium: [
      ["void change(int x) { x = 10; } int a = 5; change(a); What is a?", "5", "10", "0", "Compile error"],
      ["void change(int[] arr) { arr[0] = 10; } int[] a = {5}; change(a); What is a[0]?", "10", "5", "0", "Compile error"],
      ["Can two overloaded methods differ only by return type?", "No, it is a compile error", "Yes", "Only if they are static", "Only if one is void"],
      ["Given void show(double d), which call compiles?", "show(5)", "show(\"5\")", "show(true)", "show(null)"],
      ["With overloads print(int) and print(double), which runs for print(5)?", "print(int)", "print(double)", "It is ambiguous", "It is chosen at random"],
      ["Inside void sum(int... n), how is n treated?", "As an int array", "As a List", "As a single int", "As an Object"],
      ["Where is a variable declared inside a method visible?", "Only inside that method", "In the whole class", "In all classes", "Only after the return statement"],
      ["static int f(int n) { if (n == 0) return 0; return n + f(n - 1); } What is f(3)?", "6", "3", "0", "9"],
      ["A non-void method has a path with no return statement. What happens?", "Compile error", "A warning only", "It returns 0", "It returns null"],
      ["What does Math.max(3, Math.min(5, 8)) return?", "5", "8", "3", "13"],
      ["Can a method contain more than one return statement?", "Yes", "No", "Only if it is void", "Only if it is static"],
      ["static void m(String s) { s = \"x\"; } String t = \"a\"; m(t); What is t?", "a", "x", "null", "Compile error"],
      ["How are arguments passed in Java?", "Always by value (object references are copied)", "Objects by reference", "Everything by reference", "By name"],
      ["Which access modifier makes a method visible only inside its own class?", "private", "protected", "public", "static"],
      ["What can a static method NOT access directly?", "Instance (non-static) members", "Static members", "Its local variables", "Other static methods"]
    ],
    Hard: [
      ["void f(Integer x) { x++; } Integer a = 5; f(a); What is a?", "5", "6", "null", "Compile error"],
      ["void swap(int a, int b) { int t = a; a = b; b = t; } After swap(x, y), the values of x and y are:", "Unchanged", "Swapped", "Both equal", "Compile error"],
      ["Overloads f(Object o) prints O and f(String s) prints S. What does f(null) print?", "S", "O", "Compile error (ambiguous)", "NullPointerException"],
      ["Overloads f(long x) prints L and f(Integer x) prints I. What does f(5) print?", "L", "I", "Compile error", "LI"],
      ["Overloads f(int... x) prints V and f(int x) prints S. What does f(5) print?", "S", "V", "Compile error (ambiguous)", "SV"],
      ["static int f() { try { return 1; } finally { return 2; } } What does f() return?", "2", "1", "3", "Compile error"],
      ["A recursive method has no base case. What happens at runtime?", "StackOverflowError", "OutOfMemoryError", "It stops silently", "It does not compile"],
      ["static int fib(int n) { if (n < 2) return n; return fib(n - 1) + fib(n - 2); } What is fib(6)?", "8", "13", "5", "6"],
      ["static void m(int[] a) { a = new int[]{9}; } int[] x = {1}; m(x); What is x[0]?", "1", "9", "0", "It throws an exception"],
      ["static int f(int x) { return x > 0 ? x + f(x - 1) : 0; } What is f(4)?", "10", "4", "6", "24"],
      ["Can two methods be overloaded by changing only the parameter names?", "No", "Yes", "Only if static", "Only if private"],
      ["Overloads f(int a, double b) and f(double a, int b). What does f(1, 2) do?", "Compile error (ambiguous call)", "Calls the first", "Calls the second", "Runtime exception"],
      ["void a(StringBuilder s) { s.append(\"x\"); s = new StringBuilder(\"y\"); } With sb = \"a\", after a(sb), sb is:", "ax", "y", "a", "yx"],
      ["void f(final int x) { x = 5; } What happens?", "Compile error", "It works", "Runtime exception", "The assignment is ignored"],
      ["static int g(int n) { return n <= 1 ? 1 : n * g(n - 1); } What is g(5)?", "120", "24", "60", "720"]
    ]
  }
};
