// Format: [question, CORRECT answer, wrong1, wrong2, wrong3]
window.QUIZ = {
  title: "Java Strings",
  levels: {
    Easy: [
      ["Which class represents text in Java?", "String", "Text", "Str", "Char"],
      ["How do you get the length of a String s?", "s.length()", "s.length", "s.size()", "s.count()"],
      ["What is the index of the first character of a String?", "0", "1", "-1", "It depends on the length"],
      ["What does \"Java\".charAt(1) return?", "'a'", "'J'", "'v'", "It throws an exception"],
      ["Which operator concatenates two Strings?", "+", "&", ".", "<<"],
      ["Which call compares the contents of two Strings?", "s1.equals(s2)", "s1 == s2", "s1.compare(s2)", "s1 = s2"],
      ["What does \"Hello\".toUpperCase() return?", "\"HELLO\"", "\"hello\"", "\"Hello\"", "\"hELLO\""],
      ["What does it mean that String is immutable?", "Its content cannot change after creation", "It cannot be printed", "It cannot be compared", "It must be declared final"],
      ["What does \"Java\".substring(1, 3) return?", "\"av\"", "\"Jav\"", "\"ava\"", "\"va\""],
      ["Which method checks whether a String contains \"ab\"?", "s.contains(\"ab\")", "s.has(\"ab\")", "s.includes(\"ab\")", "s.find(\"ab\")"],
      ["What does \"  hi  \".trim() return?", "\"hi\"", "\"  hi\"", "\"hi  \"", "\"  hi  \""],
      ["For which value does isEmpty() return true?", "\"\"", "\" \"", "\"null\"", "\"0\""],
      ["What is \"a,b,c\".split(\",\").length?", "3", "1", "2", "5"],
      ["What does indexOf(\"z\") return when \"z\" is not found?", "-1", "0", "null", "It throws an exception"],
      ["Which of these is a String literal?", "\"A\"", "'A'", "A", "`A`"]
    ],
    Medium: [
      ["String a = \"hi\"; String b = new String(\"hi\"); What is a == b?", "false", "true", "Compile error", "It depends on the JVM"],
      ["What does \"Java\".replace('a', 'o') return?", "\"Jovo\"", "\"Java\"", "\"Jova\"", "\"Jovo\" only if replaceAll is used"],
      ["String s = \"abc\"; s.toUpperCase(); System.out.println(s); prints:", "abc", "ABC", "null", "Compile error"],
      ["What does \"a\".compareTo(\"c\") return?", "-2", "2", "0", "-1"],
      ["What does String.valueOf(12) + 3 give?", "\"123\"", "15", "\"15\"", "Compile error"],
      ["What does \"hello\".indexOf('l') return?", "2", "3", "1", "-1"],
      ["What does \"hello\".lastIndexOf('l') return?", "3", "2", "4", "1"],
      ["Which is the best choice for many appends inside a loop?", "StringBuilder", "String with +=", "String.valueOf", "A char array only"],
      ["What does \"Hello\".equalsIgnoreCase(\"hELLO\") return?", "true", "false", "Compile error", "It throws an exception"],
      ["What does \"apple\".charAt(5) do?", "Throws StringIndexOutOfBoundsException", "Returns null", "Returns '\\0'", "Returns -1"],
      ["String s = null; s.length(); What happens?", "NullPointerException", "Returns 0", "Returns -1", "Compile error"],
      ["What does \"a-b-c\".split(\"-\", 2) return?", "[a, b-c]", "[a, b, c]", "[a-b, c]", "[a]"],
      ["What does \"Java\".startsWith(\"Ja\") return?", "true", "false", "Compile error", "It throws an exception"],
      ["What does String.join(\"-\", \"a\", \"b\", \"c\") return?", "\"a-b-c\"", "\"abc\"", "\"a,b,c\"", "\"-a-b-c\""],
      ["What does \"ab\".repeat(3) return (Java 11+)?", "\"ababab\"", "\"ab3\"", "\"aaabbb\"", "Compile error"]
    ],
    Hard: [
      ["String s1 = \"hi\"; String s2 = \"h\" + \"i\"; What is s1 == s2?", "true (compile-time constant)", "false", "Compile error", "It depends on the JVM"],
      ["String a = \"h\"; String b = a + \"i\"; String c = \"hi\"; What is b == c?", "false", "true", "Compile error", "It depends on the JVM"],
      ["String b = new String(\"hi\"); What is b.intern() == \"hi\"?", "true", "false", "Compile error", "It throws an exception"],
      ["String s = \"Java\"; s.concat(\"!\"); What is s.length()?", "4", "5", "0", "Compile error"],
      ["StringBuilder sb = new StringBuilder(\"abc\"); sb.reverse(); What is sb?", "cba", "abc", "acb", "Compile error"],
      ["new StringBuilder(\"hello\").insert(0, \"X\").deleteCharAt(1) gives:", "Xello", "Xhello", "ello", "hello"],
      ["What does System.out.println(\"a\" + null + 1); print?", "anull1", "a1", "NullPointerException", "Compile error"],
      ["What does \"Hello\".substring(5) return?", "\"\" (empty string)", "\"o\"", "null", "It throws an exception"],
      ["What does \"Hello\".substring(6) do?", "Throws StringIndexOutOfBoundsException", "Returns \"\"", "Returns null", "Returns \"o\""],
      ["char c = 'a'; String s = c + 1 + \"\"; What is s?", "\"98\"", "\"a1\"", "\"b\"", "Compile error"],
      ["What does \"abc\".equals(new StringBuilder(\"abc\")) return?", "false", "true", "Compile error", "It throws an exception"],
      ["Which class is thread-safe?", "StringBuffer", "StringBuilder", "Both", "Neither"],
      ["What does \"x\".compareTo(\"xyz\") return?", "-2", "2", "0", "-1"],
      ["What is \"a,b,,\".split(\",\").length?", "2", "4", "3", "5"],
      ["String s = \"abc\"; s += 'd' + 1; What is s?", "\"abc101\"", "\"abcd1\"", "\"abce\"", "Compile error"]
    ]
  }
};
