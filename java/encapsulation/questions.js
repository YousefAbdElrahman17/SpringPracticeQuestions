// Format: [question, CORRECT answer, wrong1, wrong2, wrong3]
window.QUIZ = {
  title: "Java Encapsulation and Packages",
  levels: {
    Easy: [
      ["What is encapsulation?", "Hiding data inside a class and exposing it through methods", "Inheriting from another class", "Having many forms of one method", "Overloading methods"],
      ["Which modifier restricts access to the class itself only?", "private", "public", "protected", "static"],
      ["Which modifier allows access from anywhere?", "public", "private", "protected", "final"],
      ["What are getters and setters used for?", "Controlled access to private fields", "Making code run faster", "Creating objects", "Inheritance"],
      ["What is the conventional getter name for a field called age?", "getAge()", "age()", "fetchAge()", "readAge()"],
      ["What is the conventional setter name for a field called age?", "setAge(int age)", "putAge(int age)", "updateAge(int age)", "age(int age)"],
      ["Which keyword declares a package?", "package", "namespace", "module", "folder"],
      ["Which keyword brings a class from another package into scope?", "import", "include", "using", "require"],
      ["Where must the package statement appear in a file?", "First, before the imports", "Last", "After the class", "Anywhere"],
      ["Which package is imported automatically?", "java.lang", "java.util", "java.io", "java.net"],
      ["What is the convention for package names?", "All lowercase", "ALL UPPERCASE", "CamelCase", "Snake_Case"],
      ["What does import java.util.*; do?", "Imports all classes of java.util, but not its sub-packages", "Imports all sub-packages too", "Imports only List", "Nothing"],
      ["What does no access modifier (default access) mean?", "Visible within the same package", "Visible everywhere", "Visible in the same class only", "Visible to all subclasses everywhere"],
      ["Who can access a private field directly?", "Only code inside its own class", "Any class", "Classes in the same package", "All subclasses"],
      ["Private fields with public methods to access them is an example of:", "Encapsulation", "Polymorphism", "Recursion", "Overloading"]
    ],
    Medium: [
      ["Which order goes from most restrictive to least restrictive?", "private, default, protected, public", "public, protected, default, private", "default, private, protected, public", "private, protected, default, public"],
      ["Who can see a protected member?", "The same package and subclasses", "Only subclasses", "Only the same class", "Everyone"],
      ["Which modifiers can a top-level class have?", "public or default (package-private)", "private", "protected", "static"],
      ["Can one .java file contain two public top-level classes?", "No, at most one public class", "Yes", "Yes, if both are static", "Yes, if they are nested"],
      ["How do you make a field read-only from outside?", "Provide a getter but no setter", "Make it public", "Make it static", "Add final to the getter"],
      ["Why validate input inside a setter?", "To protect the object from invalid state", "To make it faster", "To save memory", "Java requires it"],
      ["class A { private int x; } class B { void f(A a) { a.x = 1; } } What happens?", "Compile error", "It works", "Only a warning", "Runtime exception"],
      ["Can one object access another object's private field of the same class?", "Yes", "No", "Only if static", "Only through a getter"],
      ["Which is a fully qualified class name?", "java.util.List", "List.util.java", "util/List", "java:util:List"],
      ["You need java.util.Date and java.sql.Date in one file. What works?", "Import one, use the full name for the other", "Import both normally", "Java picks automatically", "Import both with an alias"],
      ["What does import static java.lang.Math.*; allow?", "Using sqrt() without the Math. prefix", "Importing every package", "Accessing private members", "Nothing"],
      ["What is the risk of a getter that returns an internal array?", "The caller can modify the object's internal state", "It is slower", "It does not compile", "Nothing, it is always safe"],
      ["A file declares package com.shop.model; In which folder should it be?", "com/shop/model", "com.shop.model", "model/shop/com", "Any folder"],
      ["How do you give a final field its value?", "In a constructor or at declaration", "In a setter at any time", "Never", "Through a getter"],
      ["Which makes a class immutable?", "Private final fields and no setters", "Public fields", "Static methods only", "Synchronized methods"]
    ],
    Hard: [
      ["Can a class from another package use a package-private class?", "No, it is a compile error", "Yes", "Yes, after importing it", "Yes, if its methods are public"],
      ["Can a non-subclass in a different package access a protected member?", "No", "Yes", "Yes, after importing", "Yes, if static"],
      ["class B extends A (different package, protected int x in A). Inside B: void f(A a) { a.x = 1; } What happens?", "Compile error", "It works", "Only a warning", "Runtime exception"],
      ["A getter returns the internal ArrayList and the caller adds an element. What happens?", "The object's internal list changes", "Nothing changes", "An exception is thrown", "Compile error"],
      ["What does returning new ArrayList<>(list) from a getter achieve?", "A defensive copy; changes to it do not affect the internal list", "A faster getter", "A read-only list", "A deep copy of every element"],
      ["Can a private method be overridden in a subclass?", "No", "Yes", "Only if it is final", "Only in the same package"],
      ["You import java.util.* and java.awt.*, then use List. What happens?", "Compile error (ambiguous reference)", "java.util.List is chosen", "java.awt.List is chosen", "It works fine"],
      ["Which is a valid single-type import?", "import java.util.ArrayList;", "import java.util.ArrayList.*;", "import java.util;", "import java.*.ArrayList;"],
      ["Do you need an import for a class in the same package?", "No", "Yes", "Only if it is static", "Only if it is public"],
      ["A file has no public class. What can the file be named?", "Anything ending in .java", "It must match the first class", "It must match the last class", "It is not allowed"],
      ["A class with a private constructor and a static getInstance() method usually implements:", "The Singleton pattern", "The Factory pattern", "The Builder pattern", "The Observer pattern"],
      ["Must every private field have both a getter and a setter?", "No, expose only what is needed", "Yes", "Yes, for int fields only", "Yes, for public classes only"],
      ["What happens with: void f() { private int x = 1; }", "Compile error (local variables cannot have access modifiers)", "It works", "Only a warning", "x is private to f"],
      ["Can an outer class access private members of its nested class?", "Yes", "No", "Only static ones", "Only through getters"],
      ["How do you stop a subclass from overriding a getter?", "Declare the getter final", "Declare it abstract", "Declare it volatile", "Declare it native"]
    ]
  }
};
