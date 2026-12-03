// Format: [question, CORRECT answer, wrong1, wrong2, wrong3]
window.QUIZ = {
  title: "Java Control Flow",
  levels: {
    Easy: [
      ["Which statement runs code only when a condition is true?", "if", "import", "return", "break"],
      ["Which loop is the usual choice when you know the number of iterations?", "for", "if", "switch", "try"],
      ["Which keyword exits a loop immediately?", "break", "continue", "exit", "stop"],
      ["Which keyword skips the rest of the current iteration?", "continue", "break", "skip", "next"],
      ["Which loop always runs its body at least once?", "do-while", "while", "for", "for-each"],
      ["for (int i = 0; i < 3; i++) System.out.print(i + \" \"); prints:", "0 1 2", "1 2 3", "0 1 2 3", "1 2"],
      ["Which keyword marks the fallback case in a switch?", "default", "else", "otherwise", "any"],
      ["Which keyword starts the alternative branch of an if?", "else", "elif", "elseif", "otherwise"],
      ["The condition inside an if statement must be of type:", "boolean", "int", "String", "Any type"],
      ["How many times does this body run? int x = 5; while (x < 3) { x++; }", "0", "1", "2", "Infinitely"],
      ["Which is the short-circuit logical AND operator?", "&&", "&", "and", "AND"],
      ["int sum = 0; for (int i = 1; i <= 5; i++) sum += i; What is sum?", "15", "10", "5", "14"],
      ["In for (int i = 0; i < n; i++), when does i++ run?", "After each iteration", "Before each iteration", "Once, at the start", "Only if the condition is false"],
      ["Which loop is infinite?", "while (true) { }", "for (int i = 0; i < 1; i++) { }", "if (true) { }", "do { } while (false);"],
      ["Which loop reads array elements directly, without an index?", "for-each loop", "do-while loop", "switch", "ternary operator"]
    ],
    Medium: [
      ["int x = 3; switch (x) { case 3: System.out.print(\"A\"); case 4: System.out.print(\"B\"); break; default: System.out.print(\"C\"); } prints:", "AB", "A", "ABC", "B"],
      ["for (int i = 0; i < 5; i++) { if (i == 2) continue; System.out.print(i); } prints:", "0134", "01234", "01", "0123"],
      ["int i = 0; while (i < 3) { i++; } What is i afterwards?", "3", "2", "4", "0"],
      ["for (i < 3) containing a for (j < 2) that does count++. What is count?", "6", "5", "3", "2"],
      ["Which type cannot be used as a switch selector?", "long", "String", "char", "int"],
      ["int i = 5; do { System.out.print(i); i++; } while (i < 0); prints:", "5 once", "Nothing", "5 forever", "Compile error"],
      ["if (a) if (b) X(); else Y(); To which if does the else belong?", "The nearest (inner) if", "The outer if", "Both", "Neither"],
      ["int x = 10; if (x > 5) { A } else if (x > 8) { B } Which block runs?", "Only A", "Both A and B", "Only B", "None"],
      ["A break inside the inner loop of two nested loops exits:", "Only the inner loop", "Both loops", "The whole program", "Only the outer loop"],
      ["for (int i = 10; i > 0; i -= 3) System.out.print(i + \" \"); prints:", "10 7 4 1", "10 7 4", "10 8 6 4 2", "7 4 1"],
      ["Which loop is best when you need the index and want to modify elements?", "Classic for loop", "for-each loop", "do-while only", "switch"],
      ["int n = 0; for (int i = 0; i < 10; i += 2) n++; What is n?", "5", "10", "4", "6"],
      ["How is an else-if chain evaluated?", "Top to bottom, stopping at the first true condition", "All conditions are evaluated", "Bottom to top", "In random order"],
      ["What does break label; do when label marks an outer loop?", "Exits the labeled outer loop", "Exits only the inner loop", "Continues the outer loop", "Fails to compile"],
      ["int x = 3; int c = 0; while (x-- > 0) c++; What is c?", "3", "2", "4", "It loops forever"]
    ],
    Hard: [
      ["int i = 0; i = i++ + ++i; What is i?", "2", "1", "3", "0"],
      ["String s = \"b\"; switch (s) { case \"a\": p(\"A\"); case \"b\": p(\"B\"); case \"c\": p(\"C\"); break; default: p(\"D\"); } prints:", "BC", "B", "BCD", "C"],
      ["int x = 1; switch (x) { case 1 -> print(\"A\"); case 2 -> print(\"B\"); } prints:", "A only", "AB", "Nothing", "Compile error"],
      ["for (i < 3) { for (j < 3) { if (j == 1) break; print(i + \"\" + j + \" \"); } } prints:", "00 10 20", "00 01 02", "00", "00 10 20 11"],
      ["int x = 0; while (x < 5) { if (x == 3) break; x++; } What is x?", "3", "5", "4", "0"],
      ["for (int i = 0; i < 5; i++); { System.out.print(\"X\"); } prints X how many times?", "1", "5", "0", "It does not compile"],
      ["int a = 5; boolean b = (a > 3) || (a++ > 10); What is a?", "5", "6", "4", "10"],
      ["boolean flag = false; if (flag = true) { System.out.print(\"Y\"); } What happens?", "Prints Y", "Prints nothing", "Compile error", "Runtime exception"],
      ["for (char c = 'a'; c <= 'c'; c++) System.out.print(c); prints:", "abc", "979899", "a b c", "It does not compile"],
      ["int n = 0; switch (1) { case 1: n++; case 2: n++; case 3: n++; } What is n?", "3", "1", "2", "0"],
      ["int count = 0; for (i = 1..3) for (int j = i; j <= 3; j++) count++; What is count?", "6", "9", "3", "5"],
      ["int i = 10; do { i--; } while (i > 10); What is i?", "9", "10", "11", "Compile error"],
      ["Which fragment fails to compile?", "while (true) { } System.out.println(\"done\");", "for (;;) { break; } System.out.println(\"done\");", "int i = 0; while (i < 1) { i++; } System.out.println(\"done\");", "do { } while (false); System.out.println(\"done\");"],
      ["int c = 0; for (int i = 0, j = 10; i < j; i += 3, j -= 3) c++; What is c?", "2", "3", "1", "4"],
      ["outer: for (i < 3) { for (j < 3) { if (j == 1) continue outer; n++; } } With n = 0 at the start, what is n?", "3", "6", "9", "0"]
    ]
  }
};
