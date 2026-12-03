// Format: [question, CORRECT answer, wrong1, wrong2, wrong3]
window.QUIZ = {
  title: "Java Basics and Syntax",
  levels: {
    Easy: [
      ["Which method is the entry point of a Java program?", "public static void main(String[] args)", "public void start()", "static int main()", "void run()"],
      ["Which of these is NOT a primitive type?", "String", "int", "boolean", "char"],
      ["Which keyword declares a constant variable?", "final", "const", "static", "constant"],
      ["Which is a single-line comment in Java?", "// comment", "# comment", "<!-- comment -->", "-- comment"],
      ["Which data type stores true or false?", "boolean", "bool", "bit", "int"],
      ["Which line declares an integer variable?", "int x = 10;", "integer x = 10;", "x = int 10;", "var int x = 10;"],
      ["What is the file extension of a Java source file?", ".java", ".class", ".jar", ".js"],
      ["Which is a valid variable name?", "myVar", "2var", "my-var", "class"],
      ["What does int x = 7 / 2; store in x?", "3", "3.5", "4", "2"],
      ["What is the result of 10 % 3?", "1", "3", "0", "3.33"],
      ["Which method prints text and then moves to a new line?", "System.out.println()", "System.out.print()", "System.out.write()", "System.out.line()"],
      ["Which operator compares two int values for equality?", "==", "=", ":=", "==="],
      ["Which type does Java use by default for a literal like 3.14?", "double", "float", "long", "decimal"],
      ["Are the variables Age and age the same in Java?", "No, Java is case-sensitive", "Yes", "Only for int variables", "It depends on the compiler"],
      ["How do you read an int from the keyboard using Scanner sc?", "sc.nextInt()", "sc.readInt()", "sc.getInt()", "sc.int()"]
    ],
    Medium: [
      ["char c = 'A'; c++; System.out.println(c); prints:", "B", "66", "A", "Compile error"],
      ["int a = 5; int b = a++ + ++a; What is b?", "12", "11", "10", "13"],
      ["byte b = 127; b++; What is b?", "-128", "128", "127", "Compile error"],
      ["double d = 10 / 4; What is d?", "2.0", "2.5", "2", "3.0"],
      ["int i = (int) 3.9; What is i?", "3", "4", "3.9", "Compile error"],
      ["What does System.out.println(\"5\" + 3 + 2); print?", "532", "10", "55", "Compile error"],
      ["What does System.out.println(5 + 3 + \"2\"); print?", "82", "532", "10", "Compile error"],
      ["After sc.nextInt(), what does sc.nextLine() return?", "The rest of the current line (often empty)", "The next full line", "null", "It throws an exception"],
      ["What is the value of (5 > 3 && 2 > 4)?", "false", "true", "null", "Compile error"],
      ["int x = 10; x += 5.5; What is x?", "15", "15.5", "16", "Compile error"],
      ["What does int result = 5 / 0; do at runtime?", "Throws ArithmeticException", "Gives Infinity", "Gives NaN", "Gives 0"],
      ["What does System.out.println(5.0 / 0); print?", "Infinity", "NaN", "0", "It throws ArithmeticException"],
      ["Which statement about var (Java 10+) is true?", "It infers the type from the initializer, for local variables only", "It can be used for class fields", "It makes the variable dynamically typed", "It can be declared without an initializer"],
      ["int x = 5; x = x++; What is x?", "5", "6", "4", "10"],
      ["int r = (4 > 2) ? 10 : 20; What is r?", "10", "20", "4", "Compile error"]
    ],
    Hard: [
      ["long big = 2147483647 + 1; What is big?", "-2147483648", "2147483648", "0", "Compile error"],
      ["What does System.out.println('a' + 'b'); print?", "195", "ab", "97b", "Compile error"],
      ["What does System.out.println(\"a\" + 'b' + 1); print?", "ab1", "195", "a98", "Compile error"],
      ["What does System.out.println(1 + 2 + \"3\" + 4 + 5); print?", "3345", "12345", "339", "Compile error"],
      ["What happens with: float f = 3.14;", "Compile error (double to float)", "It compiles and f is 3.14", "Runtime exception", "f becomes 3"],
      ["int i = 'A' + 1; What is i?", "66", "B", "65", "Compile error"],
      ["short s = 10; s = s + 1; What happens?", "Compile error", "s becomes 11", "Runtime exception", "s stays 10"],
      ["What does System.out.println(0.1 + 0.2 == 0.3); print?", "false", "true", "Compile error", "It throws an exception"],
      ["int x = 10; if (x = 5) { ... } What happens?", "Compile error", "The block runs", "The block is skipped", "Runtime exception"],
      ["What does Math.round(-2.5) return?", "-2", "-3", "-2.5", "2"],
      ["int a = 3, b = 5; a ^= b; b ^= a; a ^= b; What are a and b?", "a = 5, b = 3", "a = 3, b = 5", "a = 0, b = 0", "a = 8, b = 8"],
      ["What is -7 % 3 in Java?", "-1", "1", "2", "-2"],
      ["What does 6 & 3 evaluate to?", "2", "3", "7", "5"],
      ["String s1 = \"hi\"; String s2 = \"hi\"; What is s1 == s2?", "true (string pool)", "false", "Compile error", "It depends on the JVM"],
      ["char c = 'a'; c += 1; What happens?", "It compiles and c is 'b'", "Compile error", "c becomes the int 98", "Runtime exception"]
    ]
  }
};
