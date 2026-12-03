// Format: [question, CORRECT answer, wrong1, wrong2, wrong3]
// The correct answer is always written first; the page shuffles the options.
window.QUIZ = {
  title: "Java Arrays",
  levels: {
    Easy: [
      ["Which statement correctly declares an int array of 5 elements?", "int[] a = new int[5];", "int a = new int(5);", "array<int> a = 5;", "int a[5];"],
      ["What is the index of the first element of an array?", "0", "1", "-1", "It depends on the type"],
      ["int[] a = new int[3]; What is a[0]?", "0", "null", "1", "Undefined"],
      ["How do you get the length of an array a?", "a.length", "a.length()", "a.size()", "a.count"],
      ["Valid indexes of an array with n elements are:", "0 to n-1", "1 to n", "0 to n", "1 to n-1"],
      ["int[] a = {4, 8, 15}; What is a[1]?", "8", "4", "15", "Compile error"],
      ["Accessing a[5] when a has 5 elements throws:", "ArrayIndexOutOfBoundsException", "NullPointerException", "ArithmeticException", "Nothing, it returns 0"],
      ["What is the default value of each element in new String[2]?", "null", "\"\" (empty string)", "0", "\"null\""],
      ["Which is a valid enhanced for loop over int[] a?", "for (int x : a)", "for (x in a)", "foreach (int x in a)", "for each x of a"],
      ["Can the size of an array change after it is created?", "No, it is fixed", "Yes, automatically", "Yes, with a.resize()", "Only for int arrays"],
      ["Which import is needed to use Arrays.toString()?", "java.util.Arrays", "java.lang.Arrays", "java.io.Arrays", "None, it is built in"],
      ["For int[] a, System.out.println(a) prints:", "A type and hash such as [I@1b6d3586", "The elements", "Nothing", "A compile error"],
      ["In Java, an array is:", "An object", "A primitive type", "A keyword", "A class you must extend"],
      ["Which line declares a 2D array with 3 rows and 4 columns?", "int[][] m = new int[3][4];", "int m[3,4];", "int[2] m;", "int m = new int[3][4];"],
      ["int[] a = {1, 2, 3}; What is a[0] + a[2]?", "4", "3", "5", "6"]
    ],
    Medium: [
      ["int[] a = {1,2,3}; int[] b = a; b[0] = 9; What is a[0]?", "9", "1", "0", "Compile error"],
      ["Two separately created arrays hold the same values. What does a == b give?", "false (compares references)", "true", "Compile error", "It depends on the length"],
      ["Which call compares the contents of two int arrays?", "Arrays.equals(a, b)", "a.equals(b)", "a === b", "a.compare(b)"],
      ["After Arrays.sort(a) on int[] a = {5, 2, 9}, a is:", "[2, 5, 9]", "[9, 5, 2]", "[5, 2, 9]", "Unchanged; a new array is returned"],
      ["int[] b = Arrays.copyOf(a, 5) where a.length is 3. What are b[3] and b[4]?", "0 and 0", "null and null", "An exception is thrown", "Garbage values"],
      ["int[][] m = new int[2][3]; What is m[0].length?", "3", "2", "6", "Compile error"],
      ["Arrays.binarySearch(a, key) requires the array to be:", "Sorted", "Free of duplicates", "A String array", "A copy"],
      ["int[] a = {1,2,3,4}; int s = 0; for (int i = 1; i < a.length; i += 2) s += a[i]; What is s?", "6", "4", "10", "3"],
      ["Which declaration creates a jagged 2D array with 3 rows?", "int[][] j = new int[3][];", "int[][] j = new int[][3];", "int[][] j = new int[][];", "int j[][] = new int[];"],
      ["What does Arrays.fill(a, 7) do?", "Sets every element to 7", "Appends 7 to the array", "Sets only a[7]", "Creates an array of size 7"],
      ["int[] a = {3, 1, 2}; What is a[a[1]]?", "1", "3", "2", "ArrayIndexOutOfBoundsException"],
      ["A method changes an element of an array parameter. Does the caller see the change?", "Yes, the reference points to the same array", "No, a copy was passed", "Only if the array is final", "Compile error"],
      ["What is the time complexity of reading a[i]?", "O(1)", "O(n)", "O(log n)", "O(n²)"],
      ["Which statement does NOT compile?", "int[] a = new int[3]{1, 2, 3};", "int[] a = new int[]{1, 2, 3};", "int[] a = {1, 2, 3};", "int[] a; a = new int[]{1, 2, 3};"],
      ["What does Arrays.toString(new int[]{1, 2}) return?", "\"[1, 2]\"", "\"{1, 2}\"", "\"1 2\"", "\"[1,2]\" as an int[]"]
    ],
    Hard: [
      ["int[] a = {1,2,3}; int[] b = a.clone(); b[0] = 9; What is a[0]?", "1", "9", "0", "Exception"],
      ["int[][] m = new int[2][2]; int[][] c = m.clone(); c[0][0] = 5; What is m[0][0]?", "5 (clone is shallow)", "0", "Compile error", "Exception"],
      ["int[] a = {1,2,3}; for (int x : a) x *= 2; What does Arrays.toString(a) print?", "[1, 2, 3]", "[2, 4, 6]", "[1, 4, 9]", "Compile error"],
      ["What does new int[-1] do?", "Throws NegativeArraySizeException", "Throws ArrayIndexOutOfBoundsException", "Creates an empty array", "Fails to compile"],
      ["Arrays.sort(a, Collections.reverseOrder()) with int[] a:", "Does not compile (needs Integer[])", "Sorts in descending order", "Throws at runtime", "Sorts in ascending order"],
      ["int[] a = {5,6,7}; int i = 0; a[i++] = a[i] + 10; What is a[0]?", "16", "15", "11", "17"],
      ["String[] s = new String[2]; What does s[0].length() do?", "Throws NullPointerException", "Returns 0", "Fails to compile", "Throws ArrayIndexOutOfBoundsException"],
      ["Object[] o = new String[1]; o[0] = 1; What happens?", "Throws ArrayStoreException at runtime", "Fails to compile", "Works fine", "Throws ClassCastException"],
      ["Which method compares nested arrays (int[][]) by contents?", "Arrays.deepEquals", "Arrays.equals", "==", "a.equals(b)"],
      ["char[] c = {'a', 'b'}; System.out.println(c); prints:", "ab", "[C@ followed by a hash", "[a, b]", "A compile error"],
      ["int[] a = {1,2,3,4,5}; System.arraycopy(a, 0, a, 1, 4); a is now:", "[1, 1, 2, 3, 4]", "[1, 1, 1, 1, 1]", "[2, 3, 4, 5, 5]", "An exception is thrown"],
      ["Which type does Java use for array indexes and lengths?", "int", "long", "short", "Any numeric type"],
      ["int[] a = {1,2,3}; int[] b = {1,2,3}; What does a.equals(b) return?", "false", "true", "Compile error", "It depends on the JVM"],
      ["Inserting a value at index 0 of an array of n elements by shifting costs:", "O(n)", "O(1)", "O(log n)", "O(n²)"],
      ["int[][] j = {{1}, {2,3}, {4,5,6}}; What is j[2][1] + j[1].length?", "7", "6", "8", "ArrayIndexOutOfBoundsException"]
    ]
  }
};
