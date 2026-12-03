// Format: [question, CORRECT answer, wrong1, wrong2, wrong3]
window.QUIZ = {
  title: "Java Data Types and Operators",
  levels: {
    Easy: [
      ["How many bits does an int use in Java?", "32", "16", "64", "8"],
      ["Which is the largest of these integer types?", "long", "int", "short", "byte"],
      ["What is the range of a byte?", "-128 to 127", "0 to 255", "-127 to 128", "-256 to 255"],
      ["Which type holds a single character?", "char", "String", "byte", "text"],
      ["What is the default value of a boolean field?", "false", "true", "null", "0"],
      ["Which suffix marks a long literal?", "L", "S", "B", "I"],
      ["Which suffix marks a float literal?", "f", "d", "l", "i"],
      ["What is the wrapper class of int?", "Integer", "Int", "Intg", "Integer32"],
      ["int x = 5; double y = x; Why does this compile?", "Implicit widening conversion", "It needs a cast", "Java ignores types here", "It loses data silently"],
      ["Which operator gives the remainder of a division?", "%", "/", "mod", "//"],
      ["Which operator increases a variable by 1?", "++", "+++", "+1", "inc"],
      ["int a = 10; a -= 3; What is a?", "7", "13", "10", "3"],
      ["What is 2 + 3 * 4?", "14", "20", "24", "9"],
      ["Which is the logical NOT operator?", "!", "~", "not", "^"],
      ["Which of these is a reference type?", "String", "int", "char", "double"]
    ],
    Medium: [
      ["int x = 5; double d = x / 2.0; What is d?", "2.5", "2.0", "2", "Compile error"],
      ["long l = 100; int i = l; What happens?", "Compile error (narrowing)", "It works", "Only a warning", "i becomes 100"],
      ["What does (int) -3.99 evaluate to?", "-3", "-4", "3", "-3.99"],
      ["byte b = 10 * 2; Does it compile?", "Yes (constant expression fits in byte)", "No", "Only with a cast", "It throws at runtime"],
      ["int x = 5; x <<= 1; What is x?", "10", "2", "6", "25"],
      ["What does 7 / 2.0 evaluate to?", "3.5", "3", "4", "3.0"],
      ["Integer a = 127, b = 127; What is a == b?", "true", "false", "Compile error", "It depends on the JVM"],
      ["int x = 10; int y = x++ * 2; What are y and x?", "y = 20, x = 11", "y = 22, x = 11", "y = 20, x = 10", "y = 22, x = 10"],
      ["What is true ^ true?", "false", "true", "Compile error", "null"],
      ["int x = 8; x >>= 2; What is x?", "2", "4", "32", "0"],
      ["What does System.out.println((char) 66); print?", "B", "66", "b", "Compile error"],
      ["What is the return type of Math.sqrt(16)?", "double", "int", "float", "long"],
      ["int a = 5, b = 2; What is a / b * 1.0?", "2.0", "2.5", "2", "3.0"],
      ["What is the value of 10 == 10.0?", "true", "false", "Compile error", "It depends on the JVM"],
      ["short s = 1; s += 1; What happens?", "It compiles (compound assignment casts implicitly)", "Compile error", "Runtime exception", "s becomes an int"]
    ],
    Hard: [
      ["Integer a = 128, b = 128; What is a == b?", "false", "true", "Compile error", "It depends on the JVM"],
      ["Long l = 5L; What does l.equals(5) return?", "false", "true", "Compile error", "It throws an exception"],
      ["double d = 0.0 / 0.0; What is d == d?", "false (NaN is never equal)", "true", "Compile error", "It throws ArithmeticException"],
      ["What does 1.0 / 0 == Double.POSITIVE_INFINITY evaluate to?", "true", "false", "It throws ArithmeticException", "Compile error"],
      ["int x = 5; x = x++ + x++; What is x?", "11", "10", "12", "5"],
      ["int i = 1; i += i++ + ++i; What is i?", "5", "4", "6", "3"],
      ["What does System.out.println((byte) 200); print?", "-56", "200", "127", "0"],
      ["What does System.out.println((int) 3.9e10); print?", "2147483647", "0", "-1", "It throws an exception"],
      ["char c = 'A'; char d = c + 1; What happens?", "Compile error", "d is 'B'", "d is 66", "Runtime exception"],
      ["What does System.out.println(5 / 2 * 2.0 + 5 % 2); print?", "5.0", "6.0", "5", "6.5"],
      ["What is -5 >> 1?", "-3", "-2", "2", "-2.5"],
      ["What is -5 >>> 28?", "15", "-1", "0", "4"],
      ["long x = 1 << 31; What is x?", "-2147483648", "2147483648", "0", "Compile error"],
      ["int x = 0; if (x != 0 && 10 / x > 1) { } What happens?", "No exception; the condition is false", "ArithmeticException", "The condition is true", "Compile error"],
      ["What does System.out.println(010 + 10); print?", "18", "20", "1010", "Compile error"]
    ]
  }
};
