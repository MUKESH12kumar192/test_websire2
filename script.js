// --------------------------------------------- DYNAMIC DATA (CS & ENGINEERING)
const SUBJECTS_DATA = [
  {
  "id": "java",
  "name": "☕ Java Programming",
  "units": [
    {
      "name": "📘 Unit 1: Basic Syntactical Constructs in Java",
      "questions": [
        { "text": "Which of the following is NOT a Java feature?", "options": ["Platform independent", "Pointer arithmetic", "Multithreaded", "Robust & Secure"], "correct": 1 },
        { "text": "Java is both compiled and interpreted. The output of Java compiler is:", "options": ["Machine code", "Assembly code", "Bytecode", "Source code"], "correct": 2 },
        { "text": "Which component of Java Environment is responsible for executing bytecode?", "options": ["Javac", "JDK", "JVM", "JRE only"], "correct": 2 },
        { "text": "Which of the following is NOT a primitive data type in Java?", "options": ["int", "float", "String", "char"], "correct": 2 },
        { "text": "What is the correct output of: System.out.println(10 + 20 + \"Java\");", "options": ["1020Java", "30Java", "Java30", "Compilation error"], "correct": 1 },
        { "text": "Which operator is used for conditional ternary in Java?", "options": ["?:", "??", "::", "&&"], "correct": 0 },
        { "text": "Which loop guarantees at least one execution of the body?", "options": ["for", "while", "do-while", "for-each"], "correct": 2 },
        { "text": "The 'break' statement in a switch causes:", "options": ["Continuation to next case", "Exit from switch", "Program termination", "Skip one iteration"], "correct": 1 },
        { "text": "Which keyword is used to define a constant in Java?", "options": ["const", "final", "static", "#define"], "correct": 1 },
        { "text": "Which package is automatically imported by default in every Java program?", "options": ["java.util", "java.io", "java.lang", "java.awt"], "correct": 2 },
        { "text": "Which of these is a valid identifier in Java?", "options": ["2var", "_myValue", "my-value", "class"], "correct": 1 },
        { "text": "What is the size of 'double' in Java (in bytes)?", "options": ["4", "8", "16", "Depends on JVM"], "correct": 1 },
        { "text": "Which operator is used to compare object references (not values)?", "options": ["=", "==", "equals()", "==="], "correct": 1 },
        { "text": "What does JVM stand for?", "options": ["Java Virtual Machine", "Java Variable Method", "Just Virtual Machine", "Java Verified Module"], "correct": 0 },
        { "text": "Which of the following is a valid comment in Java?", "options": ["// comment", "/* comment */", "/** comment */", "All of these"], "correct": 3 },
        { "text": "The 'for-each' loop is applicable for:", "options": ["Arrays and Iterables", "Only arrays", "Only collections", "Primitive types only"], "correct": 0 },
        { "text": "Which of these is a relational operator?", "options": ["=", "!=", "&&", "++"], "correct": 1 },
        { "text": "Which statement is used to terminate the current loop iteration and proceed to next iteration?", "options": ["break", "continue", "return", "exit"], "correct": 1 },
        { "text": "What is the default value of a local variable in Java?", "options": ["0", "null", "Not initialized – compile error", "Depends on type"], "correct": 2 },
        { "text": "Which command compiles a Java program named 'Hello.java'?", "options": ["java Hello", "javac Hello", "javac Hello.java", "java Hello.java"], "correct": 2 },
        { "text": "What is the entry point of a standalone Java application?", "options": ["public void main(String[] args)", "public static void main(String[] args)", "static public void main()", "public int main()"], "correct": 1 },
        { "text": "Which of the following is NOT a Java keyword?", "options": ["sizeof", "goto", "strictfp", "volatile"], "correct": 0 },
        { "text": "In Java, char uses how many bits?", "options": ["8", "16", "32", "64"], "correct": 1 },
        { "text": "Which operator has highest precedence?", "options": ["+", "=", "()", "&&"], "correct": 2 }
      ]
    },
    {
      "name": "📗 Unit 2: Derived Syntactical Constructs in Java",
      "questions": [
        { "text": "Which constructor is called automatically when no constructor is defined?", "options": ["Parameterized constructor", "Copy constructor", "Default constructor", "Private constructor"], "correct": 2 },
        { "text": "What does 'this' keyword refer to?", "options": ["Current class object", "Parent class object", "Current method", "Static context"], "correct": 0 },
        { "text": "Which visibility modifier allows access only within the same class?", "options": ["public", "private", "protected", "default"], "correct": 1 },
        { "text": "In Java, varargs (variable-length arguments) are declared using:", "options": ["...", "[]", "*", "&"], "correct": 0 },
        { "text": "What is the correct way to declare and initialize an array of 5 integers?", "options": ["int[] arr = new int[5];", "int arr[5];", "int[5] arr;", "Array<int> arr = new Array(5);"], "correct": 0 },
        { "text": "Which class is used to create mutable strings in Java?", "options": ["String", "StringBuffer", "StringBuilder", "Character"], "correct": 1 },
        { "text": "What is the default access modifier in Java?", "options": ["private", "protected", "public", "package-private (default)"], "correct": 3 },
        { "text": "Which of the following is true about command-line arguments in Java?", "options": ["They are passed as a single string", "They are stored in String[] args", "They can be integers by default", "They are optional only in main method"], "correct": 1 },
        { "text": "What will be the output? int[] x = new int[3]; System.out.println(x[0]);", "options": ["0", "null", "Compilation error", "Garbage value"], "correct": 0 },
        { "text": "Which of the following is NOT a valid array declaration?", "options": ["int[] a;", "int a[];", "int []a;", "int a[5];"], "correct": 3 },
        { "text": "String objects are immutable. What does immutable mean?", "options": ["Cannot be changed after creation", "Cannot be shared", "Thread-safe by default", "Only readable"], "correct": 0 },
        { "text": "What is the purpose of 'this()' constructor call?", "options": ["Call parent constructor", "Call another constructor of same class", "Call static method", "Create anonymous object"], "correct": 1 },
        { "text": "Which keyword is used to call the constructor of the superclass?", "options": ["super", "this", "parent", "new"], "correct": 0 },
        { "text": "What is the length of the array 'arr' declared as: int[][] arr = new int[3][4];", "options": ["3", "4", "12", "7"], "correct": 0 },
        { "text": "Which method is called automatically when an object is created?", "options": ["main()", "finalize()", "Constructor", "toString()"], "correct": 2 },
        { "text": "Which of the following is a valid varargs method signature?", "options": ["void method(int... nums)", "void method(int[]... nums)", "void method(int... nums, String s)", "void method(int... nums, String... s)"], "correct": 0 },
        { "text": "If a class has a parameterized constructor, can the default constructor be used?", "options": ["Yes, always", "No, unless explicitly defined", "Only if it's private", "Only in inheritance"], "correct": 1 },
        { "text": "What is the output? String s1 = \"Java\"; String s2 = s1.concat(\" Programming\"); System.out.println(s1);", "options": ["Java Programming", "Java", "Programming", "null"], "correct": 1 },
        { "text": "Which package contains the StringBuffer class?", "options": ["java.util", "java.lang", "java.io", "java.string"], "correct": 1 },
        { "text": "What is the default value of a boolean array element in Java?", "options": ["true", "false", "null", "0"], "correct": 1 },
        { "text": "Which of the following can be used to access array elements?", "options": ["()", "[]", "{}", "<>"], "correct": 1 },
        { "text": "What is the purpose of the 'protected' modifier?", "options": ["Access within class only", "Access within package + subclasses", "Access anywhere", "Access only within package"], "correct": 1 }
      ]
    },
    {
      "name": "📙 Unit 3: Inheritance, Interface and Package",
      "questions": [
        { "text": "Which type of inheritance is NOT directly supported by Java classes?", "options": ["Single", "Multilevel", "Multiple", "Hierarchical"], "correct": 2 },
        { "text": "What is the purpose of an interface in Java?", "options": ["To achieve multiple inheritance of type", "To define concrete methods", "To create objects", "To allocate memory"], "correct": 0 },
        { "text": "Which keyword is used to implement an interface?", "options": ["extends", "implements", "imports", "uses"], "correct": 1 },
        { "text": "Method overriding requires:", "options": ["Same name, same parameters, same return type (covariant allowed)", "Same name, different parameters", "Different return type only", "Same name, same parameters, different return type"], "correct": 0 },
        { "text": "Which of these can be used to define a package?", "options": ["package keyword as first statement", "import keyword", "classpath variable", "package keyword anywhere"], "correct": 0 },
        { "text": "What is the default superclass of every Java class?", "options": ["Object", "Class", "System", "Main"], "correct": 0 },
        { "text": "Which keyword prevents a method from being overridden?", "options": ["static", "final", "private", "abstract"], "correct": 1 },
        { "text": "Can an interface extend another interface?", "options": ["Yes", "No", "Only if both are abstract", "Only with default methods"], "correct": 0 },
        { "text": "What is method overloading?", "options": ["Same name, different parameters within same class", "Same name, same parameters in different classes", "Different name, same parameters", "Same name, same parameters, different return type"], "correct": 0 },
        { "text": "Which package is used to import all classes of a package?", "options": ["import package.*;", "import package;", "include package;", "using package;"], "correct": 0 },
        { "text": "In inheritance, which constructor is called first?", "options": ["Subclass constructor", "Superclass constructor", "Depends on parameters", "Static constructor"], "correct": 1 },
        { "text": "What is the output of: class Parent { void show() { System.out.print(\"Parent\"); } } class Child extends Parent { void show() { System.out.print(\"Child\"); } } public class Test { public static void main(String[] args) { Parent p = new Child(); p.show(); } }", "options": ["Parent", "Child", "Compilation error", "Runtime error"], "correct": 1 },
        { "text": "Which of the following is true about Java packages?", "options": ["They help avoid name conflicts", "They provide access protection", "Both A and B", "They increase execution speed"], "correct": 2 },
        { "text": "Can an abstract class have a constructor?", "options": ["Yes", "No", "Only default constructor", "Only private constructor"], "correct": 0 },
        { "text": "Which of the following is NOT a valid type of inheritance in Java (through classes)?", "options": ["Single", "Multiple", "Multilevel", "Hierarchical"], "correct": 1 },
        { "text": "What is the purpose of the 'super' keyword?", "options": ["Access parent class members", "Access current class members", "Call static methods", "Create super object"], "correct": 0 },
        { "text": "An interface method by default is:", "options": ["public and abstract", "private", "protected", "static"], "correct": 0 },
        { "text": "Which of the following is a correct way to create a package named 'mypack'?", "options": ["package mypack;", "package mypack {};", "package = mypack;", "mypack package;"], "correct": 0 },
        { "text": "What is runtime polymorphism in Java?", "options": ["Method overloading", "Method overriding", "Constructor overloading", "Operator overloading"], "correct": 1 },
        { "text": "Which access modifier allows the widest accessibility?", "options": ["public", "protected", "default", "private"], "correct": 0 },
        { "text": "A class implementing an interface must:", "options": ["Provide implementation of all abstract methods", "Be declared final", "Extend Thread", "Override equals()"], "correct": 0 },
        { "text": "Which statement is used to import a specific class from a package?", "options": ["import java.util.ArrayList;", "import java.util.*;", "include java.util.ArrayList;", "using java.util.ArrayList;"], "correct": 0 },
        { "text": "What is the output if 'super' is not used in subclass constructor?", "options": ["Compiler inserts super() automatically", "Compilation error", "NullPointerException", "Subclass constructor not called"], "correct": 0 }
      ]
    },
    {
      "name": "📕 Unit 4: Errors & Exception Handling, Multithreading",
      "questions": [
        { "text": "Which of these is a checked exception?", "options": ["ArithmeticException", "NullPointerException", "IOException", "ArrayIndexOutOfBoundsException"], "correct": 2 },
        { "text": "What is the purpose of finally block?", "options": ["To execute code regardless of exception", "To handle exception", "To throw exception", "To define custom exception"], "correct": 0 },
        { "text": "Which method is used to explicitly throw an exception?", "options": ["throws", "throw", "exception", "catch"], "correct": 1 },
        { "text": "What is the initial state of a thread when created using new Thread()?", "options": ["Running", "Runnable", "New", "Blocked"], "correct": 2 },
        { "text": "Which method puts thread to sleep for specified milliseconds?", "options": ["wait()", "sleep()", "yield()", "join()"], "correct": 1 },
        { "text": "Which keyword is used to declare that a method may throw an exception?", "options": ["throw", "throws", "exception", "catch"], "correct": 1 },
        { "text": "What are the two ways to create a thread in Java?", "options": ["Extending Thread class & Implementing Runnable", "Extending Runnable & Implementing Thread", "Using main() only", "Using synchronized"], "correct": 0 },
        { "text": "Which of these is a runtime (unchecked) exception?", "options": ["SQLException", "ClassNotFoundException", "NumberFormatException", "IOException"], "correct": 2 },
        { "text": "What is the purpose of 'wait()' method?", "options": ["To pause current thread and release lock", "To pause without releasing lock", "To terminate thread", "To create new thread"], "correct": 0 },
        { "text": "Which method is used to resume a suspended thread (deprecated but asked)?", "options": ["resume()", "start()", "notify()", "continue()"], "correct": 0 },
        { "text": "What is the state of a thread after calling start()? (assuming no issues)", "options": ["Running", "Runnable", "Blocked", "Dead"], "correct": 1 },
        { "text": "Which block must follow a try block?", "options": ["catch or finally", "only catch", "only finally", "throw"], "correct": 0 },
        { "text": "Which of the following is NOT a valid thread state?", "options": ["New", "Running", "Paused", "Blocked"], "correct": 2 },
        { "text": "What is the output if exception is caught? try { int a = 5/0; } catch(ArithmeticException e) { System.out.println(\"Error\"); } finally { System.out.println(\"Finally\"); }", "options": ["Error Finally", "Error", "Finally", "Compilation error"], "correct": 0 },
        { "text": "Which method is called when a thread is stopped using stop()?", "options": ["destroy()", "finalize()", "ThreadDeath error", "No method"], "correct": 2 },
        { "text": "What is deadlock in multithreading?", "options": ["Two threads waiting for each other's lock", "Thread terminated unexpectedly", "Memory leak", "High CPU usage"], "correct": 0 },
        { "text": "Which keyword is used to make a method thread-safe?", "options": ["volatile", "synchronized", "transient", "native"], "correct": 1 },
        { "text": "Which exception is thrown when dividing by zero?", "options": ["NullPointerException", "NumberFormatException", "ArithmeticException", "IllegalArgumentException"], "correct": 2 },
        { "text": "What does the 'notify()' method do?", "options": ["Wakes up one waiting thread", "Wakes up all waiting threads", "Suspends current thread", "Terminates thread"], "correct": 0 },
        { "text": "Which of the following is a compile-time error?", "options": ["Using uninitialized local variable", "Dividing by zero", "Null pointer", "Array index out of bound"], "correct": 0 },
        { "text": "In nested try-catch, if inner catch does not handle exception, what happens?", "options": ["Exception is propagated to outer catch", "Program terminates", "Exception is ignored", "Compilation fails"], "correct": 0 },
        { "text": "What is the purpose of the 'volatile' keyword?", "options": ["Prevent thread caching of variable", "Make variable constant", "Synchronize method", "Create thread"], "correct": 0 },
        { "text": "Which method is used to check if a thread is alive?", "options": ["isAlive()", "isRunning()", "active()", "status()"], "correct": 0 }
      ]
    },
    {
      "name": "📒 Unit 5: Managing Input/Output/Files in Java",
      "questions": [
        { "text": "Which abstract class is the superclass of all byte input streams?", "options": ["InputStream", "Reader", "FileInputStream", "ObjectInputStream"], "correct": 0 },
        { "text": "Which class is used for reading character files?", "options": ["FileReader", "FileInputStream", "BufferedReader", "DataInputStream"], "correct": 0 },
        { "text": "What does System.out represent?", "options": ["PrintStream (byte stream)", "PrintWriter", "OutputStream", "Standard output"], "correct": 0 },
        { "text": "Which method writes a single byte to an OutputStream?", "options": ["write(int b)", "print(int b)", "writeByte(int b)", "put(int b)"], "correct": 0 },
        { "text": "Which of the following is a character stream class?", "options": ["FileInputStream", "FileOutputStream", "FileReader", "BufferedInputStream"], "correct": 2 },
        { "text": "Which class is used to create a directory in Java?", "options": ["File", "Directory", "Folder", "Path"], "correct": 0 },
        { "text": "What does the 'close()' method do?", "options": ["Releases system resources", "Deletes file", "Ends program", "Flushes buffer only"], "correct": 0 },
        { "text": "Which of these is a byte stream class for reading primitive data types?", "options": ["DataInputStream", "BufferedReader", "FileReader", "PrintWriter"], "correct": 0 },
        { "text": "What is the purpose of Serialization?", "options": ["Convert object into byte stream", "Convert byte stream to object", "Compress file", "Encrypt data"], "correct": 0 },
        { "text": "Which exception is commonly thrown during file I/O?", "options": ["IOException", "FileException", "DataException", "InputMismatchException"], "correct": 0 },
        { "text": "Which method checks if a file exists using File class?", "options": ["exists()", "isFile()", "canRead()", "check()"], "correct": 0 },
        { "text": "Which class is used for buffered reading of characters for efficiency?", "options": ["BufferedReader", "FileReader", "BufferedInputStream", "CharBuffer"], "correct": 0 },
        { "text": "What is the difference between Reader/Writer and InputStream/OutputStream?", "options": ["Character vs byte", "Speed", "Synchronization", "Memory usage"], "correct": 0 },
        { "text": "Which method is used to read a line of text from a BufferedReader?", "options": ["readLine()", "read()", "getLine()", "nextLine()"], "correct": 0 },
        { "text": "Which class allows writing Java primitive types to a file?", "options": ["DataOutputStream", "PrintWriter", "FileWriter", "ObjectOutputStream"], "correct": 0 },
        { "text": "What is a stream in Java I/O?", "options": ["Sequence of data", "File pointer", "Buffer", "Pipe"], "correct": 0 },
        { "text": "Which package contains most I/O classes?", "options": ["java.io", "java.util", "java.lang", "java.nio"], "correct": 0 },
        { "text": "Which method is used to create a new empty file using File class?", "options": ["createNewFile()", "newFile()", "createFile()", "mkdir()"], "correct": 0 },
        { "text": "What is the default buffer size of BufferedReader?", "options": ["512 bytes", "1024 bytes", "2048 bytes", "8192 characters (8KB)"], "correct": 3 },
        { "text": "Which of the following is NOT a valid stream class?", "options": ["PushbackInputStream", "SequenceInputStream", "StringBufferInputStream (deprecated)", "All are valid"], "correct": 3 },
        { "text": "What does the 'flush()' method do?", "options": ["Writes buffered data to destination", "Closes stream", "Clears buffer only", "Checks for errors"], "correct": 0 },
        { "text": "Which class can be used to read ZIP file entries?", "options": ["ZipInputStream", "JarInputStream", "GZIPInputStream", "All of these"], "correct": 0 },
        { "text": "What is the purpose of the 'transient' keyword in I/O context?", "options": ["Prevent field from being serialized", "Make field non-volatile", "Make field static", "Ignore field during reading"], "correct": 0 }
      ]
    }
  ]
},



{
  "id": "toc",
  "name": "📚 Theory of Computation",
  "units": [
    {
      "name": "📘 Unit 1: Introduction to Theory of Computation",
      "questions": [
        { "text": "What is an alphabet in the context of formal language theory?", "options": ["A finite set of symbols", "An infinite set of characters", "A set of strings", "A set of production rules"], "correct": 0 },
        { "text": "Which of the following is NOT a component of a formal grammar?", "options": ["Set of terminals", "Set of non-terminals", "Set of production rules", "Set of alphabet symbols only"], "correct": 3 },
        { "text": "In Chomsky hierarchy, which type represents regular languages?", "options": ["Type-0", "Type-1", "Type-2", "Type-3"], "correct": 3 },
        { "text": "Which level of Chomsky hierarchy is also known as unrestricted languages?", "options": ["Type-0", "Type-1", "Type-2", "Type-3"], "correct": 0 },
        { "text": "A derivation in grammar refers to:", "options": ["The process of generating strings from start symbol", "The set of all production rules", "The alphabet of the language", "The finite automaton"], "correct": 0 },
        { "text": "Context-free languages belong to which type in Chomsky hierarchy?", "options": ["Type-0", "Type-1", "Type-2", "Type-3"], "correct": 2 },
        { "text": "Which of the following is true about Type-1 (context-sensitive) languages?", "options": ["They are generated by context-sensitive grammars", "They can be recognized by finite automata", "They are a subset of regular languages", "They are not recursive"], "correct": 0 },
        { "text": "A language is a set of:", "options": ["Symbols", "Characters", "Strings over an alphabet", "Production rules"], "correct": 2 },
        { "text": "Which grammar type allows productions of the form α → β where |α| ≤ |β|?", "options": ["Regular", "Context-free", "Context-sensitive", "Unrestricted"], "correct": 2 },
        { "text": "The Chomsky hierarchy is named after:", "options": ["Noam Chomsky", "Alan Turing", "Stephen Kleene", "Alonzo Church"], "correct": 0 },
        { "text": "Which language type is the most powerful (generates all recursively enumerable languages)?", "options": ["Type-0", "Type-1", "Type-2", "Type-3"], "correct": 0 },
        { "text": "A production rule in a grammar is of the form:", "options": ["Non-terminal → string of terminals and non-terminals", "Terminal → non-terminal", "String → terminal", "Alphabet → symbol"], "correct": 0 },
        { "text": "Which of the following is a valid alphabet?", "options": ["{0,1}", "{a,b,c}", "{A,B,...,Z}", "All of these"], "correct": 3 },
        { "text": "The empty string is denoted by:", "options": ["ε", "λ", "Both A and B", "∅"], "correct": 2 },
        { "text": "Which type of grammar is also known as right-linear grammar?", "options": ["Type-0", "Type-1", "Type-2", "Type-3"], "correct": 3 },
        { "text": "What is the start symbol in a grammar?", "options": ["A special non-terminal from which derivation begins", "The first terminal symbol", "The alphabet symbol", "The production rule"], "correct": 0 },
        { "text": "Which language class is a proper subset of context-free languages?", "options": ["Regular languages", "Context-sensitive languages", "Recursively enumerable", "All of these"], "correct": 0 },
        { "text": "The set of all strings over an alphabet Σ is denoted as:", "options": ["Σ*", "Σ+", "Σ^∞", "L(Σ)"], "correct": 0 },
        { "text": "Which of the following is not a formal language?", "options": ["Set of all palindromes over {a,b}", "Set of all prime numbers represented in binary", "Set of all Java programs", "All of these are formal languages"], "correct": 3 },
        { "text": "In Chomsky hierarchy, the containment relationship is:", "options": ["Type-3 ⊂ Type-2 ⊂ Type-1 ⊂ Type-0", "Type-0 ⊂ Type-1 ⊂ Type-2 ⊂ Type-3", "All types are equal", "None of these"], "correct": 0 },
        { "text": "Which of the following is an example of a context-free language?", "options": ["{a^n b^n | n≥0}", "{a^n b^n c^n | n≥0}", "{ww | w∈{a,b}*}", "{a^n | n is prime}"], "correct": 0 },
        { "text": "The language {a^n b^n c^n | n≥0} belongs to which type?", "options": ["Regular", "Context-free", "Context-sensitive", "Recursively enumerable but not context-sensitive"], "correct": 2 },
        { "text": "A grammar G is a quadruple (V, T, P, S) where S is:", "options": ["Start symbol", "Set of terminals", "Set of productions", "Set of non-terminals"], "correct": 0 }
      ]
    },
    {
      "name": "📗 Unit 2: Regular Languages and Finite Automata",
      "questions": [
        { "text": "Which of the following is accepted by a DFA?", "options": ["Regular languages", "Context-free languages", "Context-sensitive languages", "Recursively enumerable languages"], "correct": 0 },
        { "text": "The pumping lemma for regular languages is used to:", "options": ["Prove a language is regular", "Prove a language is not regular", "Minimize a DFA", "Convert NFA to DFA"], "correct": 1 },
        { "text": "Every NFA can be converted to an equivalent DFA. This conversion may cause:", "options": ["Exponential increase in states", "Linear increase in states", "No increase in states", "Reduction in states"], "correct": 0 },
        { "text": "Which of the following is true about regular expressions?", "options": ["They generate regular languages", "They are more powerful than DFA", "They cannot describe all regular languages", "They require stack memory"], "correct": 0 },
        { "text": "What is the minimal DFA for the language L = {all strings over {0,1} ending with 01}?", "options": ["2 states", "3 states", "4 states", "5 states"], "correct": 1 },
        { "text": "Moore machine outputs depend on:", "options": ["Current state only", "Current state and input", "Input only", "Previous output"], "correct": 0 },
        { "text": "Mealy machine outputs depend on:", "options": ["Current state and input", "Current state only", "Input only", "Next state"], "correct": 0 },
        { "text": "Which of the following languages is regular?", "options": ["{a^n b^n | n≥0}", "{ww^R | w∈{a,b}*}", "Set of all palindromes", "Set of all strings with equal number of 0s and 1s"], "correct": 2 },
        { "text": "The language {a^n b^m | n,m ≥ 0} is:", "options": ["Regular", "Context-free but not regular", "Context-sensitive", "Recursively enumerable"], "correct": 0 },
        { "text": "DFA and NFA have ________ power.", "options": ["Different", "Same", "NFA is more powerful", "DFA is more powerful"], "correct": 1 },
        { "text": "Which of the following is a valid regular expression for strings of a's and b's with at least one 'a'?", "options": ["(a+b)* a (a+b)*", "a* b*", "(ab)*", "a+b+"], "correct": 0 },
        { "text": "The pumping lemma states that for a regular language L, there exists a constant p such that any string s in L with |s| ≥ p can be split into s = xyz satisfying:", "options": ["|xy| ≤ p, |y| ≥ 1, and xy^iz ∈ L for all i≥0", "|xy| ≥ p, |y| = 0", "|xyz| = p", "None of these"], "correct": 0 },
        { "text": "Minimization of DFA reduces:", "options": ["Number of states", "Number of transitions", "Number of inputs", "Alphabet size"], "correct": 0 },
        { "text": "Which algorithm is used for DFA minimization?", "options": ["Hopcroft's algorithm", "Moore's algorithm", "Both A and B", "KMP algorithm"], "correct": 2 },
        { "text": "In a Mealy machine, the number of edges from a state for a given input symbol is:", "options": ["Exactly one", "At most one", "At least one", "Zero or more"], "correct": 0 },
        { "text": "Which of the following is not a property of regular languages?", "options": ["Closure under union", "Closure under intersection", "Closure under complement", "Closure under recursion"], "correct": 3 },
        { "text": "The regular expression (0+1)* represents:", "options": ["All strings over {0,1}", "Empty string only", "Strings of odd length", "Strings ending with 0"], "correct": 0 },
        { "text": "Which of the following is accepted by a finite automaton?", "options": ["a^n b^n", "Set of all even length strings", "a^n b^n c^n", "ww^R"], "correct": 1 },
        { "text": "The language L = {0^n 1^n | n≥0} is:", "options": ["Regular", "Not regular (by pumping lemma)", "Context-sensitive only", "Recursively enumerable"], "correct": 1 },
        { "text": "What is the output of a Moore machine on a given input string?", "options": ["A sequence of outputs (one per state visited)", "A single output at the end", "A sequence of outputs (one per transition)", "No output"], "correct": 0 },
        { "text": "Which of the following conversions is always possible?", "options": ["NFA to DFA", "DFA to NFA", "Regular expression to DFA", "All of these"], "correct": 3 },
        { "text": "The language {ε, 0, 00, 000, ...} can be represented by the regular expression:", "options": ["0*", "0+", "0*1*", "(0+1)*"], "correct": 0 },
        { "text": "Which of the following is true about NFA?", "options": ["It can have multiple transitions for same input", "It can have ε-transitions", "It can have zero transitions for some input", "All of these"], "correct": 3 }
      ]
    },
    {
      "name": "📙 Unit 3: Context-Free Languages and Pushdown Automata",
      "questions": [
        { "text": "Which of the following languages is context-free but not regular?", "options": ["{a^n b^n | n≥0}", "{a^n | n≥0}", "Set of all strings over {0,1}", "{a^n b^m | n,m≥0}"], "correct": 0 },
        { "text": "A pushdown automaton (PDA) has an additional component compared to a finite automaton:", "options": ["Stack", "Queue", "Two-way tape", "Multiple heads"], "correct": 0 },
        { "text": "Which normal form requires all productions to be of the form A → BC or A → a (where A,B,C are non-terminals and a is terminal)?", "options": ["Chomsky normal form (CNF)", "Greibach normal form (GNF)", "Kuroda normal form", "Penttonen normal form"], "correct": 0 },
        { "text": "In Greibach normal form, productions are of the form:", "options": ["A → aα", "A → BC", "A → a", "Both A and C"], "correct": 0 },
        { "text": "A parse tree shows:", "options": ["Derivation of a string in a CFG", "Execution of a PDA", "State transitions of DFA", "Minimization steps"], "correct": 0 },
        { "text": "Ambiguity in a CFG means:", "options": ["A string has more than one parse tree", "The grammar has multiple productions", "The language is empty", "The PDA has multiple states"], "correct": 0 },
        { "text": "Which of the following is true about deterministic PDA (DPDA) and non-deterministic PDA (NPDA)?", "options": ["DPDA and NPDA have equal power", "NPDA is more powerful than DPDA", "DPDA is more powerful than NPDA", "Neither can recognize CFLs"], "correct": 1 },
        { "text": "The pumping lemma for CFLs is used to:", "options": ["Prove a language is context-free", "Prove a language is not context-free", "Convert CFG to PDA", "Minimize PDA"], "correct": 1 },
        { "text": "Which of the following is a context-free language?", "options": ["{a^n b^n c^n | n≥0}", "{ww | w∈{a,b}*}", "{a^i b^j c^k | i=j or j=k}", "{a^n b^n c^n d^n}"], "correct": 2 },
        { "text": "The language {a^n b^n c^n | n≥0} is:", "options": ["Context-free", "Context-sensitive but not context-free", "Regular", "Recursively enumerable only"], "correct": 1 },
        { "text": "Which of the following closure properties hold for CFLs?", "options": ["Closed under union", "Closed under intersection", "Closed under complement", "Closed under Kleene star"], "correct": 0 },
        { "text": "A PDA can accept a language by:", "options": ["Final state", "Empty stack", "Both final state and empty stack", "Reaching a halting state"], "correct": 2 },
        { "text": "Every CFG can be converted to an equivalent PDA. This is:", "options": ["True", "False", "Only for deterministic CFG", "Only for unambiguous CFG"], "correct": 0 },
        { "text": "Which of the following is not accepted by a PDA?", "options": ["{a^n b^n | n≥0}", "{ww^R | w∈{a,b}*}", "{a^n b^n c^n | n≥0}", "{a^n b^m | n,m≥0}"], "correct": 2 },
        { "text": "In Chomsky normal form, the number of symbols on the right-hand side of a production (non-terminal to terminals) is at most:", "options": ["1", "2", "3", "Unlimited"], "correct": 1 },
        { "text": "Which of the following statements about ambiguity is true?", "options": ["Some CFGs are inherently ambiguous", "All CFGs can be disambiguated", "Regular languages are always ambiguous", "DPDA always accept unambiguous languages"], "correct": 0 },
        { "text": "The language {a^i b^j c^k | i=j or j=k} is:", "options": ["Regular", "Context-free", "Context-sensitive", "Recursively enumerable"], "correct": 1 },
        { "text": "A PDA has a stack. The stack alphabet:", "options": ["Can be different from input alphabet", "Must be same as input alphabet", "Must be a subset of input alphabet", "Has no relation"], "correct": 0 },
        { "text": "Which of the following is a deterministic CFL?", "options": ["{ww^R}", "{a^n b^n | n≥0}", "{a^n b^n c^m | n,m≥0}", "Set of palindromes over {a,b}"], "correct": 1 },
        { "text": "In a parse tree, the leaves (from left to right) represent:", "options": ["The derived string", "The non-terminals", "The production rules", "The stack symbols"], "correct": 0 },
        { "text": "Which of the following is true about CFG and regular grammar?", "options": ["Every regular grammar is a CFG", "Every CFG is a regular grammar", "They are incomparable", "Both generate same class"], "correct": 0 },
        { "text": "The pumping lemma for CFL states that there exists a constant p such that any string s with |s|≥p can be written as s = uvxyz satisfying:", "options": ["|vxy| ≤ p, |vy| ≥ 1, uv^ixy^iz ∈ L for all i≥0", "|uv| ≤ p", "|xyz| ≤ p", "None of these"], "correct": 0 },
        { "text": "Closure properties of CFLs include all except:", "options": ["Union", "Concatenation", "Kleene star", "Intersection"], "correct": 3 }
      ]
    },
    {
      "name": "📕 Unit 4: Context-Sensitive Languages and Turing Machines",
      "questions": [
        { "text": "Which automaton is equivalent in power to context-sensitive grammars?", "options": ["Linear Bounded Automaton (LBA)", "Pushdown Automaton (PDA)", "Finite Automaton (FA)", "Turing Machine (TM)"], "correct": 0 },
        { "text": "A Turing machine has:", "options": ["An infinite tape", "Finite control", "Read/write head", "All of these"], "correct": 3 },
        { "text": "Turing-recognizable languages are also called:", "options": ["Recursively enumerable", "Recursive", "Context-sensitive", "Regular"], "correct": 0 },
        { "text": "Turing-decidable languages are also called:", "options": ["Recursive", "Recursively enumerable", "Context-free", "Regular"], "correct": 0 },
        { "text": "A language is decidable if:", "options": ["There exists a TM that halts and accepts all strings in L and halts and rejects all strings not in L", "There exists a TM that accepts all strings in L but may loop on others", "There exists a TM that never halts", "None of these"], "correct": 0 },
        { "text": "Which of the following is true about nondeterministic TM?", "options": ["It is more powerful than deterministic TM", "It is equivalent in power to deterministic TM", "It is less powerful than deterministic TM", "It can solve undecidable problems"], "correct": 1 },
        { "text": "A Linear Bounded Automaton (LBA) has tape length limited to:", "options": ["Input length", "Constant", "Exponential", "Infinite"], "correct": 0 },
        { "text": "Which of the following is true about the halting problem?", "options": ["It is decidable", "It is undecidable", "It is context-sensitive", "It is regular"], "correct": 1 },
        { "text": "A Turing machine can act as an enumerator. An enumerator:", "options": ["Lists all strings in a language (possibly with repetitions)", "Counts the number of strings", "Sorts strings", "None of these"], "correct": 0 },
        { "text": "Which languages are accepted by Turing machines that always halt?", "options": ["Recursive languages", "Recursively enumerable languages", "Context-free languages", "Regular languages"], "correct": 0 },
        { "text": "The equivalence between unrestricted grammars and Turing machines means:", "options": ["They generate/recognize the same class of languages", "Unrestricted grammars are more powerful", "TMs are more powerful", "They are unrelated"], "correct": 0 },
        { "text": "Which of the following is a variant of Turing machine?", "options": ["Multi-tape TM", "Multi-head TM", "Offline TM", "All of these"], "correct": 3 },
        { "text": "The language {a^n b^n c^n | n≥0} is:", "options": ["Context-sensitive", "Recursive", "Both A and B", "Only recursively enumerable"], "correct": 2 },
        { "text": "A context-sensitive grammar has productions of the form α → β with:", "options": ["|α| ≤ |β|", "|α| = |β|", "|α| ≥ |β|", "No restriction"], "correct": 0 },
        { "text": "Which of the following is not a closure property of recursive languages?", "options": ["Union", "Complement", "Intersection", "Kleene star"], "correct": 1 },
        { "text": "The class of recursively enumerable languages is closed under:", "options": ["Union", "Intersection", "Concatenation", "All of these"], "correct": 3 },
        { "text": "Which of the following is false about Turing machines?", "options": ["They can simulate any computer algorithm", "They can solve the halting problem", "They can have multiple tapes", "They can be nondeterministic"], "correct": 1 },
        { "text": "The Church-Turing thesis states:", "options": ["Anything computable can be computed by a Turing machine", "All problems are decidable", "Turing machines are more powerful than any computer", "None of these"], "correct": 0 },
        { "text": "A universal Turing machine:", "options": ["Can simulate any other Turing machine", "Can decide all languages", "Is more powerful than an ordinary TM", "Cannot exist"], "correct": 0 },
        { "text": "The language L = { <M,w> | M is a TM that halts on input w } is:", "options": ["Decidable", "Undecidable but recognizable", "Not recognizable", "Regular"], "correct": 1 },
        { "text": "Which of the following is true about context-sensitive languages?", "options": ["They are closed under complement (proved)", "They are not closed under union", "They are not closed under intersection", "They are not recursive"], "correct": 0 },
        { "text": "A Turing machine with a read-only input tape and a separate work tape is called:", "options": ["Offline TM", "Multi-tape TM", "Multi-head TM", "Universal TM"], "correct": 0 },
        { "text": "The equivalence of nondeterministic and deterministic Turing machines means:", "options": ["They recognize the same class of languages", "Nondeterministic TMs are faster", "Deterministic TMs are more powerful", "They are different classes"], "correct": 0 }
      ]
    },
    {
      "name": "📒 Unit 5: Undecidability",
      "questions": [
        { "text": "The Church-Turing thesis is a:", "options": ["Mathematical theorem", "Hypothesis about computation", "Proven fact", "None of these"], "correct": 1 },
        { "text": "A universal Turing machine is one that:", "options": ["Simulates any other TM", "Decides the halting problem", "Has infinite tape", "Never halts"], "correct": 0 },
        { "text": "The concept of diagonalization is used in computability theory to:", "options": ["Show existence of undecidable languages", "Minimize automata", "Parse context-free languages", "Convert NFA to DFA"], "correct": 0 },
        { "text": "Rice's theorem states that:", "options": ["Any non-trivial property of recursively enumerable languages is undecidable", "All properties of regular languages are decidable", "All properties of CFLs are decidable", "None of these"], "correct": 0 },
        { "text": "Which of the following problems is undecidable?", "options": ["Whether a given CFG generates a regular language", "Whether a given DFA accepts an empty language", "Whether two DFAs are equivalent", "Whether a given string is accepted by a DFA"], "correct": 0 },
        { "text": "A language A reduces to language B (A ≤ B) means:", "options": ["If B is decidable then A is decidable", "If A is decidable then B is decidable", "A and B are equal", "A is a subset of B"], "correct": 0 },
        { "text": "P and NP are classes of:", "options": ["Decision problems", "Optimization problems", "Function problems", "All of these"], "correct": 0 },
        { "text": "Which of the following is true about NP-complete problems?", "options": ["They are the hardest problems in NP", "They are all decidable", "If any NP-complete problem is in P, then P = NP", "All of these"], "correct": 3 },
        { "text": "The halting problem is:", "options": ["NP-complete", "Undecidable but recognizable", "Decidable", "None of these"], "correct": 1 },
        { "text": "Which of the following is an example of an NP-complete problem?", "options": ["Boolean satisfiability (SAT)", "Halting problem", "String matching", "Sorting"], "correct": 0 },
        { "text": "If P ≠ NP, then:", "options": ["No NP-complete problem is in P", "All NP-complete problems are in P", "P = NP is still possible", "None of these"], "correct": 0 },
        { "text": "Reduction theorem allows us to:", "options": ["Prove undecidability by reducing from a known undecidable problem", "Prove decidability", "Minimize automata", "Convert grammars"], "correct": 0 },
        { "text": "Which of the following properties of recursive enumerable languages is decidable?", "options": ["Emptiness", "Finiteness", "Membership (for a specific TM)?", "None of these"], "correct": 2 },
        { "text": "A problem is NP-hard if:", "options": ["Every problem in NP reduces to it", "It is in NP", "It is in P", "It is undecidable"], "correct": 0 },
        { "text": "Which of the following is true about the class NP?", "options": ["It stands for nondeterministic polynomial time", "It is a subset of EXPTIME", "It contains P", "All of these"], "correct": 3 },
        { "text": "The language of all Turing machines that accept the empty string is:", "options": ["Undecidable", "Decidable", "Regular", "Context-free"], "correct": 0 },
        { "text": "Which of the following is undecidable by Rice's theorem?", "options": ["Whether a TM accepts exactly 5 strings", "Whether a TM has 10 states", "Whether a TM halts on a specific input", "All of these"], "correct": 0 },
        { "text": "Diagonalization language (D) is defined as set of strings that are not accepted by the corresponding TM. This language is:", "options": ["Not recursively enumerable", "Recursively enumerable", "Decidable", "Regular"], "correct": 0 },
        { "text": "The class P contains problems that are:", "options": ["Solvable in polynomial time", "Solvable in exponential time", "Undecidable", "None of these"], "correct": 0 },
        { "text": "Which of the following is a property of reduction?", "options": ["Transitivity", "Reflexivity", "Antisymmetry", "All of these"], "correct": 0 },
        { "text": "A language L is decidable iff L and its complement are:", "options": ["Both recursively enumerable", "Both regular", "Both context-free", "None of these"], "correct": 0 },
        { "text": "The problem of determining whether two CFGs generate the same language is:", "options": ["Undecidable", "Decidable", "NP-complete", "Regular"], "correct": 0 },
        { "text": "If a problem is NP-complete and is found to be in P, then:", "options": ["P = NP", "P ≠ NP", "NP ⊂ P", "None of these"], "correct": 0 }
      ]
    }
  ]
},


{
  "id": "dbms",
  "name": "🗄️ Database Management System",
  "units": [
    {
      "name": "📘 Unit 1: Overview of the Database Management System",
      "questions": [
        { "text": "What is a database?", "options": ["A collection of related data", "A collection of programs", "A collection of hardware", "A collection of users"], "correct": 0 },
        { "text": "Which of the following is an advantage of using a database?", "options": ["Data redundancy", "Data inconsistency", "Data sharing", "Data isolation"], "correct": 2 },
        { "text": "In a relational data model, a row in a table is called:", "options": ["Domain", "Attribute", "Tuple", "Relation"], "correct": 2 },
        { "text": "Which of the following is NOT a characteristic of a database?", "options": ["Self-describing nature", "Insulation between program and data", "Support for multiple views", "High data redundancy"], "correct": 3 },
        { "text": "A centralized database system has:", "options": ["Single database at one location", "Multiple databases at different locations", "Client and server architecture", "Parallel processing"], "correct": 0 },
        { "text": "Which type of database system splits the database across multiple machines connected via network?", "options": ["Centralized", "Parallel", "Client/Server", "Distributed"], "correct": 3 },
        { "text": "In client/server database system, the server is responsible for:", "options": ["User interface", "Data storage and query processing", "Application logic only", "Network communication"], "correct": 1 },
        { "text": "Which of the following is an application of database?", "options": ["Banking", "Airline reservation", "University management", "All of these"], "correct": 3 },
        { "text": "The term 'domain' in relational data model refers to:", "options": ["Set of allowable values for an attribute", "Name of a table", "Key of a relation", "Number of rows"], "correct": 0 },
        { "text": "Which of the following is a disadvantage of file processing system?", "options": ["Data redundancy", "Data inconsistency", "Data isolation", "All of these"], "correct": 3 },
        { "text": "DBMS stands for:", "options": ["Database Management System", "Data Backup Management System", "Database Manipulation System", "Data Binary Management System"], "correct": 0 },
        { "text": "Which of the following is an advantage of DBMS over file processing system?", "options": ["Data integrity", "Security control", "Concurrent access", "All of these"], "correct": 3 },
        { "text": "In a relational model, a table is also called a:", "options": ["Relation", "Tuple", "Domain", "Attribute"], "correct": 0 },
        { "text": "Which system uses multiple CPUs connected via high-speed network to process queries in parallel?", "options": ["Centralized DB", "Parallel DB", "Distributed DB", "Client/Server DB"], "correct": 1 },
        { "text": "Traditional databases are also known as:", "options": ["NoSQL databases", "Hierarchical and network databases", "Object-oriented databases", "Graph databases"], "correct": 1 },
        { "text": "Data abstraction in DBMS refers to:", "options": ["Hiding complexity from users", "Storing data in encrypted form", "Compressing data", "Backing up data"], "correct": 0 },
        { "text": "Which of the following is a characteristic of DBMS?", "options": ["ACID properties", "Self-describing", "Multiple views", "All of these"], "correct": 3 },
        { "text": "The need for database arises due to:", "options": ["Large volume of data", "Multiple users", "Data consistency requirements", "All of these"], "correct": 3 },
        { "text": "An attribute in a relational model is equivalent to:", "options": ["Column of a table", "Row of a table", "Key of a table", "Value of a cell"], "correct": 0 },
        { "text": "Which type of database system is best for high availability and fault tolerance?", "options": ["Centralized", "Parallel", "Distributed", "None of these"], "correct": 2 },
        { "text": "Data redundancy means:", "options": ["Duplicate data", "Missing data", "Incorrect data", "Large data"], "correct": 0 },
        { "text": "Which of the following is not a traditional database model?", "options": ["Hierarchical", "Network", "Relational", "Document-based"], "correct": 3 },
        { "text": "In a parallel database system, the main goal is:", "options": ["Improve performance", "Distribute data geographically", "Reduce cost", "Simplify management"], "correct": 0 }
      ]
    },
    {
      "name": "📗 Unit 2: Relational Database Management System (RDBMS)",
      "questions": [
        { "text": "RDBMS stands for:", "options": ["Relational Database Management System", "Relational Data Backup Management System", "Real Database Management System", "Relational DB Manipulation System"], "correct": 0 },
        { "text": "Which of the following is an example of a strong entity set?", "options": ["Entity that has a primary key", "Entity that depends on another entity", "Entity without any attribute", "Entity that is weak"], "correct": 0 },
        { "text": "A candidate key that is not chosen as primary key is called:", "options": ["Foreign key", "Alternate key", "Super key", "Composite key"], "correct": 1 },
        { "text": "Which constraint ensures that a foreign key value matches a primary key value in the referenced table?", "options": ["Domain constraint", "Entity integrity constraint", "Referential integrity constraint", "Key constraint"], "correct": 2 },
        { "text": "In an E-R diagram, a weak entity set is represented by:", "options": ["Double rectangle", "Single rectangle", "Diamond", "Ellipse"], "correct": 0 },
        { "text": "Which of the following is a type of attribute in E-R model?", "options": ["Simple attribute", "Composite attribute", "Derived attribute", "All of these"], "correct": 3 },
        { "text": "A super key is:", "options": ["A set of attributes that uniquely identifies a tuple", "The minimal super key", "A foreign key", "A primary key"], "correct": 0 },
        { "text": "Which integrity constraint ensures that every tuple has a unique non-null primary key?", "options": ["Domain constraint", "Entity integrity constraint", "Referential integrity constraint", "Key constraint"], "correct": 1 },
        { "text": "In E-R diagram, an attribute that can be divided into smaller sub-parts is called:", "options": ["Simple attribute", "Composite attribute", "Derived attribute", "Multi-valued attribute"], "correct": 1 },
        { "text": "The conversion of E-R diagram into tables involves mapping:", "options": ["Entities to tables", "Relationships to foreign keys", "Attributes to columns", "All of these"], "correct": 3 },
        { "text": "Which key is used to establish a relationship between two tables?", "options": ["Primary key", "Foreign key", "Candidate key", "Super key"], "correct": 1 },
        { "text": "A weak entity set is identified by:", "options": ["Its own attributes only", "Its partial key and the primary key of owner entity", "Foreign key only", "Composite key"], "correct": 1 },
        { "text": "In E-R diagram, a derived attribute is shown with:", "options": ["Dashed ellipse", "Double ellipse", "Underlined attribute", "Ellipse within ellipse"], "correct": 0 },
        { "text": "The instance of a relation refers to:", "options": ["Current set of tuples", "Structure of the relation", "Definition of attributes", "Constraints on the relation"], "correct": 0 },
        { "text": "Which of the following is NOT a component of E-R diagram?", "options": ["Entity", "Attribute", "Relationship", "Index"], "correct": 3 },
        { "text": "A primary key is chosen from:", "options": ["Super keys", "Candidate keys", "Foreign keys", "Alternate keys"], "correct": 1 },
        { "text": "The domain constraint specifies:", "options": ["The type of values for an attribute", "Uniqueness of tuples", "Referential integrity", "Primary key constraint"], "correct": 0 },
        { "text": "In E-R diagram, a multi-valued attribute is represented by:", "options": ["Double ellipse", "Dashed ellipse", "Underlined attribute", "Rectangle"], "correct": 0 },
        { "text": "The schema of a relation is its:", "options": ["Logical structure", "Current data", "Index structure", "Storage representation"], "correct": 0 },
        { "text": "Which of the following is an E-R design issue?", "options": ["Whether to use entity or attribute", "Whether to use entity or relationship", "Choice of primary key", "All of these"], "correct": 3 },
        { "text": "A foreign key in one table refers to:", "options": ["Primary key of another table", "Candidate key of same table", "Any column of another table", "Super key of same table"], "correct": 0 },
        { "text": "Entity integrity constraint prevents:", "options": ["Null values in primary key", "Duplicate foreign key values", "Invalid data types", "Referential violations"], "correct": 0 },
        { "text": "Which of the following is true about weak entity?", "options": ["It does not have a primary key of its own", "It always has a composite key", "It is represented by a double rectangle", "All of these"], "correct": 3 }
      ]
    },
    {
      "name": "📙 Unit 3: Relational Database Design",
      "questions": [
        { "text": "Functional dependency X → Y means:", "options": ["Each X value determines exactly one Y value", "Each Y value determines exactly one X value", "X and Y are always equal", "X is foreign key of Y"], "correct": 0 },
        { "text": "The closure of a set of functional dependencies is:", "options": ["All FDs that can be inferred from the given set", "The minimal set of FDs", "The set of all candidate keys", "The set of all super keys"], "correct": 0 },
        { "text": "A relation is in 1NF if:", "options": ["It has no composite attributes", "It has no multi-valued attributes", "It has no repeating groups", "All of these"], "correct": 3 },
        { "text": "Second normal form (2NF) eliminates:", "options": ["Partial dependencies", "Transitive dependencies", "Multi-valued dependencies", "All dependencies"], "correct": 0 },
        { "text": "A relation is in 3NF if it is in 2NF and:", "options": ["No transitive dependency", "No partial dependency", "No multi-valued dependency", "All attributes are prime"], "correct": 0 },
        { "text": "BCNF is stricter than 3NF. BCNF requires:", "options": ["For every FD X→Y, X must be a super key", "No transitive dependencies", "No partial dependencies", "All non-key attributes depend on whole key"], "correct": 0 },
        { "text": "Denormalization is the process of:", "options": ["Combining tables to improve performance", "Splitting tables to reduce redundancy", "Adding redundant data intentionally", "Both A and C"], "correct": 3 },
        { "text": "Which of the following is a benefit of denormalization?", "options": ["Improved query performance", "Reduced redundancy", "Better data integrity", "Simpler updates"], "correct": 0 },
        { "text": "A transitive dependency occurs when:", "options": ["A non-key attribute depends on another non-key attribute", "A non-key attribute depends on part of the key", "A key attribute depends on non-key", "None of these"], "correct": 0 },
        { "text": "Which normal form is considered sufficient for most practical database designs?", "options": ["1NF", "2NF", "3NF", "BCNF"], "correct": 2 },
        { "text": "Given FDs: A → B, B → C. The closure of A is:", "options": ["{A,B,C}", "{A,B}", "{A,C}", "{A}"], "correct": 0 },
        { "text": "A relation is in BCNF if it is in 3NF and:", "options": ["Every determinant is a candidate key", "No partial dependencies", "No transitive dependencies", "All attributes are atomic"], "correct": 0 },
        { "text": "Which of the following is a drawback of denormalization?", "options": ["Increased data redundancy", "Slower writes", "Potential data inconsistency", "All of these"], "correct": 3 },
        { "text": "Lossless join decomposition means:", "options": ["No information is lost when joining decomposed tables", "No redundancy remains", "All FDs are preserved", "The decomposition is in BCNF"], "correct": 0 },
        { "text": "The main goal of normalization is:", "options": ["Minimize redundancy", "Maximize performance", "Increase storage", "Simplify queries"], "correct": 0 },
        { "text": "A partial dependency occurs when:", "options": ["A non-key attribute depends on part of a composite key", "A non-key attribute depends on another non-key", "A key attribute depends on non-key", "None of these"], "correct": 0 },
        { "text": "Which normal form deals with multi-valued dependencies?", "options": ["2NF", "3NF", "BCNF", "4NF"], "correct": 3 },
        { "text": "The closure of functional dependencies is denoted as:", "options": ["F+", "F*", "F^c", "F'"], "correct": 0 },
        { "text": "A relation R(A,B,C) with FDs: AB→C, C→B. What normal form is it in?", "options": ["1NF", "2NF", "3NF", "BCNF"], "correct": 2 },
        { "text": "Which of the following is NOT a normal form?", "options": ["1NF", "2NF", "3NF", "4NF", "All are normal forms"], "correct": 4 },
        { "text": "Decomposition must be both lossless and:", "options": ["Dependency preserving", "Redundancy free", "BCNF compliant", "3NF compliant"], "correct": 0 },
        { "text": "A relation is in 2NF if it is in 1NF and:", "options": ["No partial dependency", "No transitive dependency", "All attributes are atomic", "No multi-valued dependency"], "correct": 0 },
        { "text": "Which of the following is a disadvantage of normalization?", "options": ["More tables lead to complex queries", "Increased redundancy", "Slower read operations", "Poor data integrity"], "correct": 0 }
      ]
    },
    {
      "name": "📕 Unit 4: Relational Algebra & SQL",
      "questions": [
        { "text": "Which relational algebra operation selects rows that satisfy a condition?", "options": ["Project", "Select", "Join", "Union"], "correct": 1 },
        { "text": "The projection operation in relational algebra is used to:", "options": ["Choose columns", "Choose rows", "Combine tables", "Rename columns"], "correct": 0 },
        { "text": "Which join operation returns all rows from left table and matching rows from right table?", "options": ["Inner join", "Left outer join", "Right outer join", "Full outer join"], "correct": 1 },
        { "text": "Which SQL clause is used to filter groups after aggregation?", "options": ["WHERE", "GROUP BY", "HAVING", "ORDER BY"], "correct": 2 },
        { "text": "Which aggregate function returns the number of rows?", "options": ["SUM", "COUNT", "AVG", "TOTAL"], "correct": 1 },
        { "text": "DDL stands for:", "options": ["Data Definition Language", "Data Manipulation Language", "Data Control Language", "Data Query Language"], "correct": 0 },
        { "text": "Which SQL command is used to remove a table from the database?", "options": ["DELETE", "DROP", "REMOVE", "TRUNCATE"], "correct": 1 },
        { "text": "A correlated subquery is one that:", "options": ["References columns from outer query", "Returns a single value", "Uses aggregate functions", "Is executed once"], "correct": 0 },
        { "text": "Which of the following is a DML command?", "options": ["CREATE", "ALTER", "INSERT", "GRANT"], "correct": 2 },
        { "text": "The Cartesian product of two relations is also known as:", "options": ["Cross join", "Inner join", "Natural join", "Equi join"], "correct": 0 },
        { "text": "Which SQL clause is used to sort the result set?", "options": ["GROUP BY", "ORDER BY", "SORT BY", "HAVING"], "correct": 1 },
        { "text": "Natural join combines tables based on:", "options": ["Common column names", "Primary key - foreign key", "Explicit condition", "All columns"], "correct": 0 },
        { "text": "Which of the following is a DCL command?", "options": ["GRANT", "COMMIT", "ROLLBACK", "SELECT"], "correct": 0 },
        { "text": "What does the 'GROUP BY' clause do?", "options": ["Groups rows with same values into summary rows", "Filters rows before grouping", "Sorts the groups", "Removes duplicate rows"], "correct": 0 },
        { "text": "Which operator returns the intersection of two result sets?", "options": ["UNION", "INTERSECT", "EXCEPT", "MINUS"], "correct": 1 },
        { "text": "The 'COMMIT' command in TCL is used to:", "options": ["Save all transactions permanently", "Undo transactions", "Set a savepoint", "Abort transaction"], "correct": 0 },
        { "text": "An equi join is a join with a condition using:", "options": ["Equality operator (=)", "Inequality operator", "LIKE operator", "IN operator"], "correct": 0 },
        { "text": "Which of the following is a valid SQL aggregate function?", "options": ["MAX", "MIN", "AVG", "All of these"], "correct": 3 },
        { "text": "A nested query is also known as:", "options": ["Subquery", "Join", "Union", "Cartesian product"], "correct": 0 },
        { "text": "Which SQL statement retrieves data from a database?", "options": ["SELECT", "INSERT", "UPDATE", "DELETE"], "correct": 0 },
        { "text": "The 'ROLLBACK' command in TCL:", "options": ["Undoes all transactions since last commit", "Saves current transaction", "Sets a savepoint", "Ends a transaction"], "correct": 0 },
        { "text": "Which join returns all rows when there is a match in either left or right table?", "options": ["Inner join", "Left join", "Right join", "Full outer join"], "correct": 3 },
        { "text": "The 'HAVING' clause is used with:", "options": ["GROUP BY", "ORDER BY", "WHERE", "JOIN"], "correct": 0 }
      ]
    },
    {
      "name": "📒 Unit 5: Other Schema Objects",
      "questions": [
        { "text": "A view in SQL is:", "options": ["A virtual table based on a SELECT query", "A physical copy of data", "A backup of a table", "An index"], "correct": 0 },
        { "text": "Which command is used to create a view?", "options": ["CREATE VIEW", "CREATE TABLE", "CREATE INDEX", "CREATE SEQUENCE"], "correct": 0 },
        { "text": "A sequence in SQL is used for:", "options": ["Generating unique numeric values", "Storing large objects", "Creating indexes", "Encrypting data"], "correct": 0 },
        { "text": "Which of the following is a benefit of using indexes?", "options": ["Faster data retrieval", "Slower data modification", "Increased storage", "All of these"], "correct": 3 },
        { "text": "A synonym in SQL is:", "options": ["An alias for a table or view", "A copy of a table", "A type of index", "A constraint"], "correct": 0 },
        { "text": "Which command is used to drop a view?", "options": ["DROP VIEW", "DELETE VIEW", "REMOVE VIEW", "ALTER VIEW"], "correct": 0 },
        { "text": "A unique index ensures:", "options": ["No duplicate values in indexed columns", "Fast access", "Sorted order", "All values are non-null"], "correct": 0 },
        { "text": "The syntax to create a sequence starts with:", "options": ["CREATE SEQUENCE", "CREATE SERIES", "CREATE SEQ", "CREATE AUTO"], "correct": 0 },
        { "text": "Which of the following is true about views?", "options": ["Views can be updated under certain conditions", "Views always physically store data", "Views cannot be joined", "All views are read-only"], "correct": 0 },
        { "text": "A composite index is created on:", "options": ["Multiple columns", "A single column", "All columns of a table", "Foreign key columns only"], "correct": 0 },
        { "text": "Which command removes a sequence from the database?", "options": ["DROP SEQUENCE", "DELETE SEQUENCE", "REMOVE SEQUENCE", "ALTER SEQUENCE"], "correct": 0 },
        { "text": "The main purpose of a sequence is to:", "options": ["Generate auto-increment values", "Sort data", "Create unique constraints", "Store temporary data"], "correct": 0 },
        { "text": "Which of the following is NOT a type of index?", "options": ["Unique index", "Composite index", "Clustered index", "Sequence index"], "correct": 3 },
        { "text": "Creating a synonym for a remote table allows:", "options": ["Simplified access without specifying full path", "Faster queries", "Automatic replication", "Data encryption"], "correct": 0 },
        { "text": "The command to create an index is:", "options": ["CREATE INDEX", "MAKE INDEX", "ADD INDEX", "NEW INDEX"], "correct": 0 },
        { "text": "A view that is based on multiple tables is called:", "options": ["Complex view", "Simple view", "Read-only view", "Materialized view"], "correct": 0 },
        { "text": "Which of the following is a benefit of using sequences?", "options": ["Avoiding concurrency issues", "Generating primary keys", "Reducing network traffic", "All of these"], "correct": 3 },
        { "text": "The command to drop an index is:", "options": ["DROP INDEX", "DELETE INDEX", "REMOVE INDEX", "ERASE INDEX"], "correct": 0 },
        { "text": "A private synonym is accessible by:", "options": ["Only the owner", "All users", "Specific roles", "Public"], "correct": 0 },
        { "text": "Which clause is used to alter a sequence?", "options": ["ALTER SEQUENCE", "MODIFY SEQUENCE", "CHANGE SEQUENCE", "UPDATE SEQUENCE"], "correct": 0 },
        { "text": "Materialized view differs from simple view because it:", "options": ["Stores data physically", "Is always updatable", "Cannot be indexed", "Is faster for writes"], "correct": 0 },
        { "text": "A synonym can be created for:", "options": ["Tables", "Views", "Sequences", "All of these"], "correct": 3 },
        { "text": "Which of the following is a drawback of indexes?", "options": ["Slower DML operations", "Increased storage", "Overhead on updates", "All of these"], "correct": 3 }
      ]
    }
  ]
},




{
  "id": "coa",
  "name": "🖥️ Computer Organization & Architecture",
  "units": [
    {
      "name": "📘 Unit 1: Basic Computer Organization and Design",
      "questions": [
        { "text": "The stored program organization concept means:", "options": ["Instructions and data are stored in memory", "Programs are stored on disk only", "Instructions are hardwired", "Data is stored in registers only"], "correct": 0 },
        { "text": "Which of the following is the correct sequence of the instruction cycle?", "options": ["Fetch, Decode, Execute", "Decode, Fetch, Execute", "Execute, Fetch, Decode", "Fetch, Execute, Decode"], "correct": 0 },
        { "text": "An interrupt that can be disabled by the processor is called:", "options": ["Non-maskable interrupt", "Maskable interrupt", "Hardware interrupt", "Software interrupt"], "correct": 1 },
        { "text": "Which bus is responsible for carrying memory addresses?", "options": ["Data bus", "Address bus", "Control bus", "System bus"], "correct": 1 },
        { "text": "In register transfer, the notation R1 ← R2 indicates:", "options": ["Copy content of R2 to R1", "Copy content of R1 to R2", "Swap R1 and R2", "Add R1 and R2"], "correct": 0 },
        { "text": "Which addressing mode uses the address field to point to the address of the operand?", "options": ["Direct addressing", "Indirect addressing", "Immediate addressing", "Register addressing"], "correct": 1 },
        { "text": "A conditional branch instruction changes the program counter if:", "options": ["A specified condition is true", "Always executed", "Never executed", "The stack is empty"], "correct": 0 },
        { "text": "The instruction that performs a subroutine call typically stores the return address in:", "options": ["Stack", "Register", "Memory location", "Program counter"], "correct": 0 },
        { "text": "Which of the following is a register reference instruction?", "options": ["CLA (Clear Accumulator)", "ADD", "LDA", "STA"], "correct": 0 },
        { "text": "Memory reference instructions refer to:", "options": ["Instructions that access memory", "Instructions that use registers only", "Instructions that perform I/O", "Instructions that handle interrupts"], "correct": 0 },
        { "text": "Which type of interrupt is generated by software (e.g., division by zero)?", "options": ["Hardware interrupt", "Software interrupt", "External interrupt", "Maskable interrupt"], "correct": 1 },
        { "text": "A non-maskable interrupt (NMI) is:", "options": ["Cannot be disabled", "Can be disabled", "Used for normal I/O", "Generated by software"], "correct": 0 },
        { "text": "The control word in general register organization determines:", "options": ["Which operations are performed by ALU", "Memory address", "Interrupt priority", "Bus arbitration"], "correct": 0 },
        { "text": "In stack organization, a push operation:", "options": ["Adds data to stack", "Removes data from stack", "Clears the stack", "Initializes stack pointer"], "correct": 0 },
        { "text": "Immediate addressing mode has the operand:", "options": ["In the instruction itself", "In memory", "In a register", "At a memory address pointed by register"], "correct": 0 },
        { "text": "Which of the following is an example of a conditional branch instruction?", "options": ["BZ (Branch if Zero)", "JMP", "CALL", "RET"], "correct": 0 },
        { "text": "The program counter (PC) holds:", "options": ["Address of next instruction", "Current instruction", "Data value", "Stack pointer"], "correct": 0 },
        { "text": "Which type of bus arbitration allows multiple bus masters to request the bus?", "options": ["Daisy chaining", "Polling", "Independent request", "All of these"], "correct": 3 },
        { "text": "The instruction cycle includes interrupt cycle when:", "options": ["Interrupt is enabled and occurred", "Always", "Never", "Only for software interrupts"], "correct": 0 },
        { "text": "Which register holds the address of the next instruction to be fetched?", "options": ["Program Counter", "Instruction Register", "Memory Address Register", "Accumulator"], "correct": 0 },
        { "text": "A subroutine return instruction (RET) typically:", "options": ["Pops return address into PC", "Pushes return address", "Clears stack", "Branches conditionally"], "correct": 0 },
        { "text": "Which of the following is a characteristic of memory stack?", "options": ["Uses RAM for stack", "Uses CPU registers only", "Faster than register stack", "Limited size"], "correct": 0 },
        { "text": "In the fetch cycle, the instruction is loaded from memory into:", "options": ["Instruction Register (IR)", "Accumulator", "Program Counter", "Memory Buffer Register"], "correct": 0 }
      ]
    },
    {
      "name": "📗 Unit 2: Arithmetic and Logic Unit",
      "questions": [
        { "text": "For signed magnitude addition, if signs are different, the operation performed is:", "options": ["Subtract smaller from larger", "Add magnitudes", "Complement both", "Multiply"], "correct": 0 },
        { "text": "Booth's algorithm is used for:", "options": ["Multiplication of signed numbers", "Division of signed numbers", "Floating point addition", "Square root"], "correct": 0 },
        { "text": "In hardware implementation of addition/subtraction, the overflow condition occurs when:", "options": ["Carry into sign bit ≠ Carry out of sign bit", "Sum is zero", "Both operands are zero", "Carry is zero"], "correct": 0 },
        { "text": "Which of the following is a floating point operation?", "options": ["Addition with exponent alignment", "Integer multiplication", "Logical shift", "Bitwise AND"], "correct": 0 },
        { "text": "The IEEE 754 standard defines:", "options": ["Floating point number representation", "Integer representation", "Character encoding", "Instruction set"], "correct": 0 },
        { "text": "An array multiplier is:", "options": ["Combinational circuit for multiplication", "Sequential circuit for multiplication", "Division circuit", "Floating point unit"], "correct": 0 },
        { "text": "Divide overflow occurs when:", "options": ["Divisor is zero", "Dividend is zero", "Quotient is too large for register", "Remainder exceeds divisor"], "correct": 2 },
        { "text": "In floating point addition, the steps include:", "options": ["Align exponents, add significands, normalize", "Multiply significands, add exponents", "Subtract exponents, normalize", "Divide significands"], "correct": 0 },
        { "text": "What is the range of a 32-bit IEEE 754 floating point number exponent bias?", "options": ["127", "128", "255", "1023"], "correct": 0 },
        { "text": "Booth's algorithm reduces the number of:", "options": ["Additions/subtractions in multiplication", "Multiplications", "Divisions", "Shifts"], "correct": 0 },
        { "text": "In signed 2's complement addition, overflow is detected by:", "options": ["XOR of carries into and out of sign bit", "AND of carries", "OR of carries", "NOT of carries"], "correct": 0 },
        { "text": "The hardware for multiplication of signed magnitude numbers involves:", "options": ["Multiplying magnitudes and determining sign separately", "2's complement conversion", "Booth algorithm only", "Floating point conversion"], "correct": 0 },
        { "text": "A decimal arithmetic unit operates on:", "options": ["BCD numbers", "Binary numbers", "Hexadecimal numbers", "Octal numbers"], "correct": 0 },
        { "text": "In floating point subtraction, if the exponents are equal:", "options": ["Significands are subtracted directly", "One exponent is increased", "Both exponents are adjusted", "Numbers are normalized first"], "correct": 0 },
        { "text": "The IEEE standard for floating point includes which of the following?", "options": ["Single precision (32-bit)", "Double precision (64-bit)", "Both A and B", "Fixed point only"], "correct": 2 },
        { "text": "The Booth algorithm encodes the multiplier to:", "options": ["Group consecutive 1s", "Convert to 2's complement", "Add zeros", "Subtract ones"], "correct": 0 },
        { "text": "In signed magnitude addition, hardware implementation requires:", "options": ["Comparator, adder, subtractor", "Only adder", "Only subtractor", "Multiplier"], "correct": 0 },
        { "text": "What is the binary representation of -5 in 8-bit signed 2's complement?", "options": ["11111011", "10000101", "11111010", "10000100"], "correct": 0 },
        { "text": "A floating point number is normalized when the significand is in the range:", "options": ["1 ≤ significand < 2", "0 ≤ significand < 1", "0.5 ≤ significand < 1", "1 ≤ significand < 10"], "correct": 0 },
        { "text": "Divide overflow can be prevented by:", "options": ["Checking divisor size before division", "Increasing register size", "Using floating point", "Using Booth algorithm"], "correct": 0 },
        { "text": "The array multiplier uses:", "options": ["AND gates and full adders", "OR gates and half adders", "XOR gates only", "NAND gates"], "correct": 0 },
        { "text": "In IEEE 754 single precision, the exponent field has how many bits?", "options": ["8", "11", "23", "1"], "correct": 0 },
        { "text": "The main advantage of Booth's algorithm is:", "options": ["Efficient for multipliers with consecutive 1s", "Faster for all multipliers", "Uses less hardware", "Simpler to implement"], "correct": 0 }
      ]
    },
    {
      "name": "📙 Unit 3: Input-Output Organization",
      "questions": [
        { "text": "Which mode of data transfer uses CPU to continuously check the status of I/O device?", "options": ["Programmed I/O", "Interrupt-driven I/O", "DMA", "Serial I/O"], "correct": 0 },
        { "text": "DMA stands for:", "options": ["Direct Memory Access", "Direct Module Access", "Data Memory Access", "Dynamic Memory Access"], "correct": 0 },
        { "text": "In handshaking, the sender sets the data valid line when:", "options": ["Data is ready", "Data is accepted", "Receiver is busy", "Transmission ends"], "correct": 0 },
        { "text": "Which of the following is an advantage of interrupt-initiated I/O over programmed I/O?", "options": ["CPU not wasted in polling", "Simpler hardware", "Faster data transfer", "No need for interrupt controller"], "correct": 0 },
        { "text": "The I/O interface module is responsible for:", "options": ["Decoding device address and data buffering", "Executing instructions", "Memory management", "Cache control"], "correct": 0 },
        { "text": "In memory-mapped I/O, I/O devices are accessed using:", "options": ["Same memory address space", "Separate address space", "Special I/O instructions", "Interrupts"], "correct": 0 },
        { "text": "Asynchronous data transfer uses:", "options": ["Handshaking or strobe signals", "Common clock", "Synchronous clock", "No control signals"], "correct": 0 },
        { "text": "A DMA controller transfers data between:", "options": ["I/O device and memory", "CPU and memory", "Two I/O devices", "Two memory locations"], "correct": 0 },
        { "text": "Which protocol uses start and stop bits for each character?", "options": ["Character-oriented protocol", "Bit-oriented protocol", "Synchronous protocol", "Parallel protocol"], "correct": 0 },
        { "text": "Serial communication transmits data:", "options": ["One bit at a time", "One byte at a time", "Multiple bits parallel", "In blocks"], "correct": 0 },
        { "text": "Parallel communication is faster than serial but limited by:", "options": ["Distance and cable cost", "Clock speed", "Encoding", "Handshaking"], "correct": 0 },
        { "text": "In I/O versus Memory bus, isolated I/O uses:", "options": ["Separate I/O instructions", "Same instructions as memory", "DMA only", "Interrupts only"], "correct": 0 },
        { "text": "The handshaking process ensures:", "options": ["Reliable data transfer", "Faster transfer", "No data loss", "All of these"], "correct": 3 },
        { "text": "Which type of protocol is HDLC (High-Level Data Link Control)?", "options": ["Bit-oriented protocol", "Character-oriented protocol", "Byte-oriented protocol", "Parallel protocol"], "correct": 0 },
        { "text": "In DMA transfer, who controls the system bus?", "options": ["DMA controller", "CPU", "I/O device", "Memory controller"], "correct": 0 },
        { "text": "Which of the following is an example of an I/O interface module?", "options": ["UART", "ALU", "Cache", "Register file"], "correct": 0 },
        { "text": "The main disadvantage of programmed I/O is:", "options": ["CPU busy waiting", "High hardware cost", "Complex software", "Slow I/O devices"], "correct": 0 },
        { "text": "In asynchronous communication interface, the baud rate refers to:", "options": ["Number of signal changes per second", "Bytes per second", "Bits per second", "Frames per second"], "correct": 0 },
        { "text": "Which of the following is true about serial communication?", "options": ["Requires fewer lines than parallel", "Faster than parallel", "More expensive than parallel", "Used only for short distances"], "correct": 0 },
        { "text": "DMA transfer cycles include:", "options": ["Burst mode and cycle stealing", "Only burst mode", "Only cycle stealing", "Polling mode"], "correct": 0 },
        { "text": "Interrupt-initiated I/O requires:", "options": ["Interrupt controller", "DMA controller", "Polling", "No hardware"], "correct": 0 },
        { "text": "A UART is used for:", "options": ["Serial to parallel conversion", "Parallel to serial conversion", "Both A and B", "DMA control"], "correct": 2 },
        { "text": "Character-oriented protocols use:", "options": ["Special characters for control", "Bit flags", "Fixed frame size", "No overhead"], "correct": 0 }
      ]
    },
    {
      "name": "📕 Unit 4: Memory Organization",
      "questions": [
        { "text": "Which memory has the fastest access time?", "options": ["Cache memory", "RAM", "ROM", "Magnetic disk"], "correct": 0 },
        { "text": "In cache memory, direct mapping means:", "options": ["Each block mapped to exactly one cache line", "Any block can go to any line", "Blocks mapped to a set of lines", "No mapping"], "correct": 0 },
        { "text": "The hit ratio is defined as:", "options": ["Number of hits / Total accesses", "Number of misses / Total accesses", "Hit time / Miss time", "Cache size / Memory size"], "correct": 0 },
        { "text": "Virtual memory allows:", "options": ["Execution of programs larger than physical memory", "Faster cache access", "Direct disk access", "Less memory fragmentation"], "correct": 0 },
        { "text": "LRU page replacement algorithm replaces:", "options": ["Least recently used page", "Most recently used page", "First page", "Random page"], "correct": 0 },
        { "text": "Which of the following is an example of auxiliary memory?", "options": ["Hard disk", "Cache", "RAM", "ROM"], "correct": 0 },
        { "text": "In associative memory, data is accessed by:", "options": ["Content (value)", "Address", "Index", "Tag only"], "correct": 0 },
        { "text": "Which cache mapping technique allows the most flexibility?", "options": ["Fully associative", "Direct mapped", "Set associative", "Sector mapping"], "correct": 0 },
        { "text": "What is the effective memory access time (EMAT) formula?", "options": ["Hit ratio × Hit time + Miss ratio × Miss penalty", "Hit time + Miss time", "Miss ratio × Hit time", "Hit ratio × Miss penalty"], "correct": 0 },
        { "text": "The memory hierarchy is based on:", "options": ["Cost vs speed trade-off", "Only speed", "Only cost", "Size only"], "correct": 0 },
        { "text": "ROM is:", "options": ["Non-volatile, read-only memory", "Volatile, read-write memory", "Fast cache", "Magnetic storage"], "correct": 0 },
        { "text": "In 2D memory organization, each word is selected by:", "options": ["One address decoder (X-select)", "Two decoders (X and Y)", "No decoder", "Content match"], "correct": 0 },
        { "text": "A TLB (Translation Lookaside Buffer) is used for:", "options": ["Virtual to physical address translation", "Cache mapping", "Page replacement", "Memory allocation"], "correct": 0 },
        { "text": "Which page replacement may cause Belady's anomaly?", "options": ["FIFO", "LRU", "Optimal", "Clock"], "correct": 0 },
        { "text": "In set associative mapping, a cache is divided into:", "options": ["Sets of lines", "Blocks", "Words", "Sectors"], "correct": 0 },
        { "text": "Cache write policy 'write-through' means:", "options": ["Write to both cache and main memory", "Write only to cache", "Write only to main memory", "Write to cache later"], "correct": 0 },
        { "text": "The miss penalty is:", "options": ["Time to fetch a block from lower memory", "Time to check cache", "Hit ratio", "Miss ratio"], "correct": 0 },
        { "text": "Which memory type requires periodic refresh?", "options": ["DRAM", "SRAM", "ROM", "Flash"], "correct": 0 },
        { "text": "In virtual memory, address space is:", "options": ["Logical addresses seen by program", "Physical addresses in RAM", "Hard disk addresses", "Cache addresses"], "correct": 0 },
        { "text": "Which of the following is a page replacement algorithm?", "options": ["FIFO", "LRU", "Optimal", "All of these"], "correct": 3 },
        { "text": "Magnetic tape is an example of:", "options": ["Sequential access memory", "Random access memory", "Direct access memory", "Cache memory"], "correct": 0 },
        { "text": "In 2.5D memory organization, the number of decoders is:", "options": ["Two (X and Y)", "One", "Three", "None"], "correct": 0 },
        { "text": "The main advantage of virtual memory is:", "options": ["Multitasking and large address space", "Faster memory access", "Lower cost", "Simpler hardware"], "correct": 0 }
      ]
    },
    {
      "name": "📒 Unit 5: Pipelining and Vector Processing",
      "questions": [
        { "text": "Pipelining improves:", "options": ["Instruction throughput", "Instruction latency", "Clock frequency", "Memory bandwidth"], "correct": 0 },
        { "text": "In a 5-stage pipeline (IF, ID, EX, MEM, WB), the ID stage stands for:", "options": ["Instruction Decode", "Instruction Fetch", "Execute", "Memory Access"], "correct": 0 },
        { "text": "A structural hazard occurs when:", "options": ["Hardware resources conflict", "Data dependency exists", "Branch is taken", "Interrupt occurs"], "correct": 0 },
        { "text": "Data hazards can be resolved by:", "options": ["Forwarding (bypassing)", "Stalling pipeline", "Both A and B", "Increasing clock speed"], "correct": 2 },
        { "text": "The effective memory access time (EMAT) includes:", "options": ["Cache access time and miss penalty", "Only cache time", "Only main memory time", "Disk access time"], "correct": 0 },
        { "text": "Pipeline scale factor indicates:", "options": ["Speedup compared to non-pipelined", "Number of stages", "Clock cycle time", "Hazard count"], "correct": 0 },
        { "text": "Which of the following is NOT a pipeline hazard?", "options": ["Structural hazard", "Data hazard", "Control hazard", "Memory hazard"], "correct": 3 },
        { "text": "Control hazards are caused by:", "options": ["Branch and jump instructions", "Arithmetic instructions", "Load instructions", "Store instructions"], "correct": 0 },
        { "text": "In pipelining, the clock cycle is determined by:", "options": ["Slowest pipeline stage", "Fastest pipeline stage", "Average stage time", "Number of stages"], "correct": 0 },
        { "text": "The speedup of a pipelined processor over non-pipelined is ideally equal to:", "options": ["Number of pipeline stages", "Clock frequency", "Instruction count", "Latency"], "correct": 0 },
        { "text": "A data hazard of type RAW (Read After Write) means:", "options": ["Instruction reads operand before previous write", "Write after read", "Write after write", "Read after read"], "correct": 0 },
        { "text": "Forwarding (bypassing) solves data hazard by:", "options": ["Routing result directly to ALU input", "Stalling pipeline", "Inserting NOPs", "Flushing pipeline"], "correct": 0 },
        { "text": "The access time of a memory is:", "options": ["Time to read/write a single word", "Time to transfer a block", "Latency for first word", "Bandwidth"], "correct": 0 },
        { "text": "EMAT is calculated as:", "options": ["h × t_cache + (1-h) × t_miss", "t_cache + t_miss", "h × t_miss + t_cache", "(1-h) × t_cache"], "correct": 0 },
        { "text": "Which processor design exploits instruction level parallelism?", "options": ["Pipelined processor", "Single-cycle processor", "Multi-cycle processor", "Microcoded processor"], "correct": 0 },
        { "text": "In pipelining, the instruction fetch stage uses:", "options": ["Program Counter and Instruction Memory", "ALU", "Register file", "Data memory"], "correct": 0 },
        { "text": "A pipeline bubble (stall) is inserted to:", "options": ["Resolve hazards", "Increase throughput", "Reduce power", "Simplify control"], "correct": 0 },
        { "text": "The scale factor of a pipeline with 5 stages and ideal speedup is:", "options": ["5", "4", "6", "1"], "correct": 0 },
        { "text": "Which of the following is a method to handle control hazards?", "options": ["Branch prediction", "Delayed branch", "Flushing pipeline", "All of these"], "correct": 3 },
        { "text": "The pipeline register between stages holds:", "options": ["Intermediate results and control", "Only data", "Only addresses", "Only instructions"], "correct": 0 },
        { "text": "In a pipelined processor, the ideal CPI (Cycles Per Instruction) is:", "options": ["1", "2", "Number of stages", "0.5"], "correct": 0 },
        { "text": "EMAT stands for:", "options": ["Effective Memory Access Time", "Extended Memory Access Time", "Estimated Memory Access Time", "External Memory Access Time"], "correct": 0 },
        { "text": "Vector processing is efficient for:", "options": ["Operations on arrays/vectors", "Scalar operations", "Branch-intensive code", "I/O operations"], "correct": 0 }
      ]
    }
  ]
},



{
  "id": "pc-hardware",
  "name": "💻 Computer Troubleshooting & Maintenance ",
  "units": [
    {
      "name": "📘 Unit 1: Internal Components of the PC",
      "questions": [
        { "text": "Which of the following is an example of a supercomputer?", "options": ["IBM Summit", "Dell XPS", "iPad", "Raspberry Pi"], "correct": 0 },
        { "text": "The motherboard's main function is to:", "options": ["Connect all components and allow communication", "Store data permanently", "Provide power to CPU", "Display graphics"], "correct": 0 },
        { "text": "Which cache level is typically the fastest and smallest?", "options": ["L1 cache", "L2 cache", "L3 cache", "L4 cache"], "correct": 0 },
        { "text": "BIOS stands for:", "options": ["Basic Input Output System", "Binary Input Output System", "Basic Internal Operating System", "Boot Initialization Operating System"], "correct": 0 },
        { "text": "Which memory module shape is used in modern desktop PCs?", "options": ["DIMM", "SIPP", "SIMM", "DIP"], "correct": 0 },
        { "text": "DDR SDRAM stands for:", "options": ["Double Data Rate Synchronous DRAM", "Dual Data Rate Static DRAM", "Direct Data Rate SDRAM", "Dynamic Data Rate SRAM"], "correct": 0 },
        { "text": "SMPS in a computer stands for:", "options": ["Switched-Mode Power Supply", "Single Mode Power Supply", "Standard Main Power Supply", "System Memory Power Supply"], "correct": 0 },
        { "text": "Which type of UPS provides continuous power with no transfer time?", "options": ["Online UPS", "Offline UPS", "Standby UPS", "Line-interactive UPS"], "correct": 0 },
        { "text": "A microcontroller differs from a microprocessor by having:", "options": ["Integrated memory and I/O on chip", "Higher clock speed", "More cache", "Larger word size"], "correct": 0 },
        { "text": "The system bus consists of:", "options": ["Data bus, address bus, control bus", "USB, SATA, PCIe", "Cache, RAM, ROM", "CPU, GPU, Northbridge"], "correct": 0 },
        { "text": "In a multi-core processor, each core has its own:", "options": ["L1 cache", "Shared L3 cache", "RAM controller", "Power supply"], "correct": 0 },
        { "text": "BIOS settings are stored in:", "options": ["CMOS memory", "Hard disk", "SSD", "CPU registers"], "correct": 0 },
        { "text": "Which memory technology was introduced as Fast Page Mode (FPM) DRAM?", "options": ["Early dynamic RAM with page access", "Synchronous DRAM", "Rambus DRAM", "DDR2"], "correct": 0 },
        { "text": "A common symptom of a failing power supply is:", "options": ["Random reboots or no power", "Blue screen with memory error", "Hard drive clicking", "Keyboard not working"], "correct": 0 },
        { "text": "Which of the following is a type of laptop memory module?", "options": ["SO-DIMM", "DIMM", "RIMM", "SIPP"], "correct": 0 },
        { "text": "The purpose of CMOS battery is to:", "options": ["Maintain BIOS settings and clock", "Power the CPU", "Charge laptop battery", "Run the fan"], "correct": 0 },
        { "text": "Which processor architecture uses two cores on a single die?", "options": ["Dual-core", "Single-core", "Quad-core", "Octa-core"], "correct": 0 },
        { "text": "EDO DRAM improved upon FPM DRAM by:", "options": ["Overlapping memory access", "Doubling data rate", "Reducing voltage", "Increasing capacity"], "correct": 0 },
        { "text": "Offline UPS (standby) switches to battery when:", "options": ["Power failure is detected", "Always running on battery", "Voltage drops below 10%", "User presses button"], "correct": 0 },
        { "text": "Which of the following is NOT a motherboard form factor?", "options": ["ATX", "Micro-ATX", "Mini-ITX", "SATA"], "correct": 3 },
        { "text": "The clock speed of a processor is measured in:", "options": ["GHz", "GB/s", "MB/s", "FPS"], "correct": 0 },
        { "text": "In BIOS, boot device priority determines:", "options": ["Order to check devices for operating system", "Speed of devices", "Power allocation", "Device drivers"], "correct": 0 },
        { "text": "Which memory module was used in older Pentium systems with 72 pins?", "options": ["SIMM", "DIMM", "RIMM", "SODIMM"], "correct": 0 }
      ]
    },
    {
      "name": "📗 Unit 2: Input Device, Output Device, and Storage Devices",
      "questions": [
        { "text": "Which keyboard interface is most common on modern PCs?", "options": ["USB", "PS/2", "Serial", "Parallel"], "correct": 0 },
        { "text": "An optical mouse works by:", "options": ["Using LED and sensor to detect movement", "Using a ball and rollers", "Using laser only", "Using mechanical switches"], "correct": 0 },
        { "text": "Which scanner type uses a moving CCD array?", "options": ["Flatbed scanner", "Drum scanner", "Handheld scanner", "Film scanner"], "correct": 0 },
        { "text": "Inkjet printers create images by:", "options": ["Spraying tiny ink droplets", "Melting toner onto paper", "Striking ribbon", "Thermal transfer"], "correct": 0 },
        { "text": "The part of a LaserJet printer that transfers toner to paper is the:", "options": ["Transfer roller", "Fuser assembly", "Drum", "Laser scanning unit"], "correct": 0 },
        { "text": "What does VGA stand for?", "options": ["Video Graphics Array", "Visual Graphics Adapter", "Variable Graphics Accelerator", "Virtual Graphics Array"], "correct": 0 },
        { "text": "LCD displays work based on:", "options": ["Liquid crystals that change polarization", "Gas plasma excitation", "Light emitting diodes only", "Cathode ray tube"], "correct": 0 },
        { "text": "RAID 0 provides:", "options": ["Striping without redundancy", "Mirroring", "Parity", "Backup only"], "correct": 0 },
        { "text": "Serial ATA (SATA) is an interface for:", "options": ["Hard drives and SSDs", "Keyboards", "Monitors", "Printers"], "correct": 0 },
        { "text": "A hard disk's seek time is:", "options": ["Time to move head to correct track", "Time for platter to rotate", "Time to transfer data", "Time to power on"], "correct": 0 },
        { "text": "What is the function of a hard disk controller?", "options": ["Manages data transfer between disk and system", "Spins the platters", "Moves the actuator arm", "Amplifies signals"], "correct": 0 },
        { "text": "A pendrive (USB flash drive) uses which type of memory?", "options": ["NAND flash", "NOR flash", "DRAM", "SRAM"], "correct": 0 },
        { "text": "Which graphics card standard introduced 256-color display at 640x480?", "options": ["VGA", "CGA", "EGA", "SVGA"], "correct": 0 },
        { "text": "The MBR (Master Boot Record) is located at:", "options": ["First sector of hard disk", "Last sector", "Any sector", "In RAM"], "correct": 0 },
        { "text": "What is a cluster in disk geometry?", "options": ["Smallest unit of disk space allocation", "A group of sectors", "A track sector", "A cylinder"], "correct": 0 },
        { "text": "Plasma displays use:", "options": ["Ionized gases to excite phosphors", "Liquid crystals", "LED backlight", "OLED technology"], "correct": 0 },
        { "text": "SSD stands for:", "options": ["Solid State Drive", "Serial SATA Drive", "System Storage Device", "Secure Data Drive"], "correct": 0 },
        { "text": "Which hard disk interface uses daisy-chaining for up to 15 devices?", "options": ["SCSI", "SATA", "EIDE", "USB"], "correct": 0 },
        { "text": "Latency in hard disk performance refers to:", "options": ["Rotational delay", "Head movement time", "Data transfer time", "Controller processing time"], "correct": 0 },
        { "text": "Which printer type uses a ribbon and pins to strike paper?", "options": ["Dot matrix printer", "Inkjet printer", "Laser printer", "Thermal printer"], "correct": 0 },
        { "text": "The fuser unit in a laser printer does:", "options": ["Melts toner onto paper", "Charges the drum", "Exposes the drum", "Cleans residual toner"], "correct": 0 },
        { "text": "What is the main advantage of SSD over HDD?", "options": ["Faster access time and no moving parts", "Higher capacity", "Lower cost per GB", "Longer lifespan"], "correct": 0 },
        { "text": "Zone bit recording in hard disks increases capacity by:", "options": ["Having more sectors on outer tracks", "Using smaller sector sizes", "Increasing platter speed", "Reducing head movement"], "correct": 0 }
      ]
    },
    {
      "name": "📙 Unit 3: Software, Malware, Security, and Drivers",
      "questions": [
        { "text": "Which command in Windows Command Prompt displays IP configuration?", "options": ["ipconfig", "ifconfig", "netstat", "ping"], "correct": 0 },
        { "text": "Which file system is commonly used by Windows?", "options": ["NTFS", "ext4", "HFS+", "FAT16"], "correct": 0 },
        { "text": "A computer virus is a type of:", "options": ["Malware", "Application software", "Driver", "Firmware"], "correct": 0 },
        { "text": "Which software is used for spreadsheet creation?", "options": ["Microsoft Excel", "Microsoft Word", "Adobe Photoshop", "WordPress"], "correct": 0 },
        { "text": "A device driver is necessary because:", "options": ["OS needs a translator to communicate with hardware", "Hardware cannot work without software", "User cannot install hardware", "Drivers provide power"], "correct": 0 },
        { "text": "Plug and Play (PnP) allows:", "options": ["Automatic detection and configuration of hardware", "Manual driver installation", "Hot swapping of CPU", "Wireless connection"], "correct": 0 },
        { "text": "Which of the following is a sign of malware infection?", "options": ["Slow performance, pop-ups, unauthorized activity", "Faster boot time", "Increased storage space", "Better graphics"], "correct": 0 },
        { "text": "Google Docs is an example of:", "options": ["Cloud-based word processor", "Desktop application", "Operating system", "Antivirus software"], "correct": 0 },
        { "text": "Adobe Photoshop is used for:", "options": ["Image editing", "Video editing", "Web development", "Spreadsheet"], "correct": 0 },
        { "text": "Which Windows tool manages user accounts and permissions?", "options": ["Control Panel → User Accounts", "Device Manager", "Disk Management", "Task Manager"], "correct": 0 },
        { "text": "A Trojan horse is characterized by:", "options": ["Disguising as legitimate software", "Self-replicating without user action", "Infecting boot sector", "Encrypting files for ransom"], "correct": 0 },
        { "text": "WordPress is primarily used for:", "options": ["Website and blog creation", "Word processing", "Spreadsheet", "Database management"], "correct": 0 },
        { "text": "What is the purpose of Windows Update?", "options": ["Download security patches and feature updates", "Update hardware drivers only", "Upgrade Microsoft Office", "Clean registry"], "correct": 0 },
        { "text": "A driver signature ensures:", "options": ["Driver is verified by Microsoft for compatibility", "Driver is fast", "Driver is free", "Driver works on all OS"], "correct": 0 },
        { "text": "Which of the following is NOT a common malware type?", "options": ["Compiler", "Ransomware", "Spyware", "Adware"], "correct": 0 },
        { "text": "Adobe Dreamweaver is used for:", "options": ["Web design and development", "Image editing", "Animation", "Database management"], "correct": 0 },
        { "text": "In Windows, the 'Disk Cleanup' tool helps to:", "options": ["Remove temporary and unnecessary files", "Defragment hard drive", "Check for errors", "Backup data"], "correct": 0 },
        { "text": "A keylogger is a type of malware that:", "options": ["Records keystrokes", "Displays fake antivirus", "Locks files", "Spreads via email"], "correct": 0 },
        { "text": "Google Slides is analogous to:", "options": ["Microsoft PowerPoint", "Microsoft Word", "Microsoft Excel", "Adobe Photoshop"], "correct": 0 },
        { "text": "The command 'chkdsk' in Windows is used to:", "options": ["Check disk for errors", "Change disk label", "Format disk", "Partition disk"], "correct": 0 },
        { "text": "Which of the following is a method to remove malware?", "options": ["Run antivirus scan", "Delete system32", "Disable firewall", "Uninstall all drivers"], "correct": 0 },
        { "text": "What is the role of a device driver in plug and play?", "options": ["Automatically loaded when device connected", "Must be installed manually every time", "Only works for printers", "Requires reboot for every device"], "correct": 0 },
        { "text": "Which software is used for content management and blogging?", "options": ["WordPress", "Adobe Photoshop", "Google Sheets", "Microsoft Access"], "correct": 0 }
      ]
    },
    {
      "name": "📕 Unit 4: Network and Internet Connectivity",
      "questions": [
        { "text": "A network switch operates at which OSI layer?", "options": ["Layer 2 (Data Link)", "Layer 1 (Physical)", "Layer 3 (Network)", "Layer 4 (Transport)"], "correct": 0 },
        { "text": "A router connects different:", "options": ["Networks", "Devices on same network", "Switches", "Cables"], "correct": 0 },
        { "text": "Which type of firewall is a software running on a computer?", "options": ["Software-based firewall", "Hardware firewall", "Proxy firewall", "Packet filter"], "correct": 0 },
        { "text": "Broadband internet connection is characterized by:", "options": ["High-speed always-on", "Dial-up", "Low bandwidth", "Satellite only"], "correct": 0 },
        { "text": "VPN stands for:", "options": ["Virtual Private Network", "Very Private Network", "Virtual Public Network", "Verified Protected Network"], "correct": 0 },
        { "text": "A leased line connection provides:", "options": ["Dedicated point-to-point connection", "Shared bandwidth", "Wireless access", "Dial-up service"], "correct": 0 },
        { "text": "Packet filtering firewall examines:", "options": ["Packet headers (IP, port)", "Application data", "User credentials", "Encryption keys"], "correct": 0 },
        { "text": "An uplink port on a switch is used to:", "options": ["Connect to another switch or router", "Connect end devices", "Connect power supply", "Connect console cable"], "correct": 0 },
        { "text": "Which of the following is a type of router?", "options": ["Core router, edge router", "Layer 2 switch", "Bridge", "Repeater"], "correct": 0 },
        { "text": "A proxy server acts as an intermediary for:", "options": ["Client requests to other servers", "Switching packets", "Routing only", "Firewall only"], "correct": 0 },
        { "text": "What is the primary purpose of a firewall?", "options": ["Block unauthorized access", "Increase internet speed", "Route packets", "Assign IP addresses"], "correct": 0 },
        { "text": "Which device forwards data based on IP addresses?", "options": ["Router", "Switch", "Hub", "Bridge"], "correct": 0 },
        { "text": "An access point (AP) in a network provides:", "options": ["Wireless connectivity to devices", "Wired connectivity", "Routing between networks", "Firewall protection"], "correct": 0 },
        { "text": "Which type of switch is managed and configurable?", "options": ["Managed switch", "Unmanaged switch", "Smart switch", "Both A and C"], "correct": 3 },
        { "text": "Internet connectivity via cable modem uses:", "options": ["Coaxial cable infrastructure", "Telephone line", "Fiber optic only", "Satellite"], "correct": 0 },
        { "text": "What is WPA3 used for?", "options": ["Wi-Fi security encryption", "VPN protocol", "Routing protocol", "Switch configuration"], "correct": 0 },
        { "text": "A hardware firewall is often built into:", "options": ["Router or dedicated appliance", "Operating system", "Application software", "Network card"], "correct": 0 },
        { "text": "The command 'ping' is used to:", "options": ["Test reachability of a host", "Configure router", "Set IP address", "View routing table"], "correct": 0 },
        { "text": "Which of the following is an example of broadband?", "options": ["DSL", "Dial-up 56k", "ISDN 128k", "All of these"], "correct": 0 },
        { "text": "What is the function of NAT (Network Address Translation) in a router?", "options": ["Map private IP to public IP", "Filter packets", "Route based on MAC", "Assign DHCP addresses"], "correct": 0 },
        { "text": "A switch learns MAC addresses by:", "options": ["Building a MAC address table from source addresses", "Manual configuration", "ARP requests", "Broadcast flooding"], "correct": 0 },
        { "text": "Which of the following is not a typical router parameter?", "options": ["DNS server", "Default gateway", "Magnetic field strength", "Subnet mask"], "correct": 2 },
        { "text": "A VPN creates a secure tunnel over:", "options": ["Public internet", "Leased line only", "Cellular network only", "Direct cable"], "correct": 0 }
      ]
    },
    {
      "name": "📒 Unit 5: Data Recovery and System Performance Optimization",
      "questions": [
        { "text": "Which of the following is a common cause of data loss?", "options": ["Human error", "Hardware failure", "Malware", "All of these"], "correct": 3 },
        { "text": "A full backup copies:", "options": ["All selected data", "Only changed files since last full", "Only changed files since last incremental", "Only system files"], "correct": 0 },
        { "text": "Incremental backup copies:", "options": ["Changes since last backup of any type", "All data every time", "Changes since last full backup only", "Only system state"], "correct": 0 },
        { "text": "Differential backup copies:", "options": ["Changes since last full backup", "Changes since last incremental", "All data", "Only deleted files"], "correct": 0 },
        { "text": "Which of the following is a system performance metric?", "options": ["CPU usage", "Memory usage", "Disk I/O", "All of these"], "correct": 3 },
        { "text": "Registry cleaning in Windows aims to:", "options": ["Remove obsolete entries to improve performance", "Increase RAM", "Clean virus", "Defragment hard disk"], "correct": 0 },
        { "text": "Which hardware upgrade would most improve system performance for gaming?", "options": ["Graphics card (GPU)", "Power supply", "Optical drive", "Monitor"], "correct": 0 },
        { "text": "Overheating in a PC can be mitigated by:", "options": ["Cleaning dust from fans and heatsinks", "Increasing CPU voltage", "Disabling fans", "Closing all air vents"], "correct": 0 },
        { "text": "Direct-to-cloud backup means:", "options": ["Backing up data directly to cloud storage", "Backing up to local disk then cloud", "Cloud backup via physical media", "No local copy"], "correct": 0 },
        { "text": "A volume restore in data recovery refers to:", "options": ["Restoring an entire partition or drive", "Restoring single file", "Restoring from snapshot", "Restoring boot sector"], "correct": 0 },
        { "text": "Which backup strategy requires the most storage space?", "options": ["Full backup", "Incremental backup", "Differential backup", "All require same"], "correct": 0 },
        { "text": "SaaS backup refers to backing up data from:", "options": ["Software as a Service applications (e.g., Office 365)", "Physical servers", "User desktops", "Network devices"], "correct": 0 },
        { "text": "Managing background tasks can improve performance by:", "options": ["Freeing CPU and memory", "Increasing disk space", "Updating drivers", "Disabling antivirus"], "correct": 0 },
        { "text": "Which of the following is a symptom of hardware failure?", "options": ["Frequent crashes, blue screen, strange noises", "Slow internet", "High CPU usage", "Low memory"], "correct": 0 },
        { "text": "Cloud virtualization in data recovery means:", "options": ["Restoring from cloud-based virtual machine backups", "Local backup only", "Physical tape backup", "Offline storage"], "correct": 0 },
        { "text": "What is the purpose of cooling solutions like liquid cooling?", "options": ["Dissipate heat from high-performance components", "Reduce noise", "Save power", "Increase clock speed beyond limits"], "correct": 0 },
        { "text": "A migration error that causes data loss can occur during:", "options": ["Moving data between systems or storage", "Regular file copy", "Antivirus scan", "System shutdown"], "correct": 0 },
        { "text": "Which of the following is NOT a typical data backup strategy?", "options": ["No backup", "Full + incremental", "Full + differential", "Weekly full + daily diff"], "correct": 0 },
        { "text": "To optimize system performance, you should:", "options": ["Upgrade RAM, use SSD, clean dust", "Install more software", "Increase page file size only", "Disable all startup programs"], "correct": 0 },
        { "text": "A natural disaster causing data loss includes:", "options": ["Fire, flood, earthquake", "Power surge", "Theft", "Spilling coffee"], "correct": 0 },
        { "text": "What is the advantage of cloud-to-cloud backup?", "options": ["Backs up data from one cloud service to another", "Faster than local backup", "Requires no internet", "Free of cost"], "correct": 0 },
        { "text": "Which Windows tool can be used to monitor performance metrics?", "options": ["Task Manager / Performance Monitor", "Disk Cleanup", "Registry Editor", "Command Prompt"], "correct": 0 },
        { "text": "Upgrading from HDD to SSD primarily improves:", "options": ["Boot and load times", "Graphics performance", "CPU speed", "Network speed"], "correct": 0 }
      ]
    }
  ]
}


];

// ---------- APP STATE ----------
let currentSubjectId = null;
let currentUnitIndex = 0;
let currentQuestionsList = [];
let quizQuestions = [];
let currentQIndex = 0;
let currentScore = 0;
let timerInterval = null;
let canAnswer = true;
let totalQuestionsInQuiz = 0;
let selectedUnitName = "";

// DOM elements
const startScreen = document.getElementById('startScreen');
const quizScreen = document.getElementById('quizScreen');
const resultScreen = document.getElementById('resultScreen');
const subjectSelect = document.getElementById('subjectSelect');
const unitSelect = document.getElementById('unitSelect');
const unitInfoBox = document.getElementById('unitInfoBox');
const startBtn = document.getElementById('startQuizBtn');
const restartResultBtn = document.getElementById('restartFromResultBtn');
const questionTextEl = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const currentQnoSpan = document.getElementById('currentQno');
const totalQcountSpan = document.getElementById('totalQcount');
const liveScoreSpan = document.getElementById('liveScore');
const timerSecSpan = document.getElementById('timerSec');
const timerFill = document.getElementById('timerFill');
const feedbackOverlay = document.getElementById('feedbackOverlay');

// Helper: show dynamic overlay message
function showOverlayMessage(message, isCorrect = null) {
  feedbackOverlay.textContent = message;
  feedbackOverlay.classList.remove('correct-bg', 'wrong-bg');
  if (isCorrect === true) {
    feedbackOverlay.classList.add('correct-bg');
  } else if (isCorrect === false) {
    feedbackOverlay.classList.add('wrong-bg');
  } else {
    // neutral or timeout
    feedbackOverlay.classList.add('wrong-bg');
  }
  feedbackOverlay.classList.add('show');
  setTimeout(() => {
    feedbackOverlay.classList.remove('show');
  }, 1200);
}

// Helper: populate subjects
function populateSubjects() {
  subjectSelect.innerHTML = '<option value="">-- Select Subject --</option>';
  SUBJECTS_DATA.forEach((sub, idx) => {
    const option = document.createElement('option');
    option.value = sub.id;
    option.textContent = sub.name;
    subjectSelect.appendChild(option);
  });
  subjectSelect.value = "";
  unitSelect.innerHTML = '<option disabled>First pick a subject</option>';
  unitSelect.disabled = true;
  unitInfoBox.innerHTML = "📘 Choose a subject & unit to start";
}

function loadUnits() {
  const selectedId = subjectSelect.value;
  if (!selectedId) {
    unitSelect.innerHTML = '<option disabled>Select subject first</option>';
    unitSelect.disabled = true;
    unitInfoBox.innerHTML = "✨ Pick a subject to see units ✨";
    return;
  }
  const subject = SUBJECTS_DATA.find(s => s.id === selectedId);
  if (!subject) return;
  currentSubjectId = selectedId;
  unitSelect.disabled = false;
  unitSelect.innerHTML = '<option value="">-- Select Unit --</option>';
  subject.units.forEach((unit, idx) => {
    const opt = document.createElement('option');
    opt.value = idx;
    opt.textContent = `${unit.name} (${unit.questions.length} Qs)`;
    unitSelect.appendChild(opt);
  });
  unitSelect.value = "";
  unitInfoBox.innerHTML = `📌 Subject: ${subject.name} — choose a unit above`;
}

function showQuestionCount() {
  const unitIdx = unitSelect.value;
  if (unitIdx === "" || !currentSubjectId) {
    unitInfoBox.innerHTML = "🧠 Select a unit to view question count";
    return;
  }
  const subject = SUBJECTS_DATA.find(s => s.id === currentSubjectId);
  const unit = subject.units[parseInt(unitIdx)];
  if (unit) {
    unitInfoBox.innerHTML = `🎯 UNIT: ${unit.name} <br> 📚 Contains ${unit.questions.length} interactive questions — ready to challenge!`;
    selectedUnitName = unit.name;
    currentQuestionsList = [...unit.questions];
  }
}

function startQuiz() {
  if (!subjectSelect.value) { showOverlayMessage("⚠️ Select a subject first!", false); return; }
  const unitIdx = unitSelect.value;
  if (unitIdx === "" || unitIdx === null) { showOverlayMessage("📖 Choose a unit to start!", false); return; }
  const subject = SUBJECTS_DATA.find(s => s.id === subjectSelect.value);
  const unit = subject.units[parseInt(unitIdx)];
  if (!unit || unit.questions.length === 0) { showOverlayMessage("❌ No questions in this unit.", false); return; }

  quizQuestions = [...unit.questions];
  totalQuestionsInQuiz = quizQuestions.length;
  currentQIndex = 0;
  currentScore = 0;
  canAnswer = true;
  if (timerInterval) clearInterval(timerInterval);
  
  startScreen.classList.add('hidden');
  quizScreen.classList.remove('hidden');
  resultScreen.classList.add('hidden');
  
  updateScoreUI();
  totalQcountSpan.innerText = totalQuestionsInQuiz;
  loadQuestion();
}

function loadQuestion() {
  if (currentQIndex >= totalQuestionsInQuiz) {
    endQuiz();
    return;
  }
  if (timerInterval) clearInterval(timerInterval);
  canAnswer = true;
  const questionObj = quizQuestions[currentQIndex];
  questionTextEl.innerText = questionObj.text;
  currentQnoSpan.innerText = currentQIndex + 1;
  
  optionsContainer.innerHTML = "";
  const letters = ["A", "B", "C", "D"];
  questionObj.options.forEach((opt, idx) => {
    const optionDiv = document.createElement('div');
    optionDiv.classList.add('option');
    optionDiv.innerHTML = `<span class="option-prefix">${letters[idx]}</span> ${opt}`;
    optionDiv.addEventListener('click', () => handleAnswer(idx, optionDiv));
    optionsContainer.appendChild(optionDiv);
  });
  
  let timeLeft = 30;
  timerSecSpan.innerText = `${timeLeft}s`;
  timerFill.style.width = `100%`;
  timerInterval = setInterval(() => {
    if (!canAnswer) return;
    timeLeft--;
    timerSecSpan.innerText = `${timeLeft}s`;
    const percent = (timeLeft / 30) * 100;
    timerFill.style.width = `${Math.max(0, percent)}%`;
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      if (canAnswer) handleTimeout();
    }
  }, 1000);
}

function handleAnswer(selectedIdx, element) {
  if (!canAnswer) return;
  canAnswer = false;
  clearInterval(timerInterval);
  const currentQ = quizQuestions[currentQIndex];
  const isCorrect = (selectedIdx === currentQ.correct);
  if (isCorrect) {
    currentScore++;
    updateScoreUI();
    showOverlayMessage("🎉 Correct! +1 point", true);
  } else {
    const correctAnswerText = currentQ.options[currentQ.correct];
    showOverlayMessage(`❌ Wrong! Correct: ${correctAnswerText}`, false);
  }
  const allOptions = document.querySelectorAll('.option');
  allOptions.forEach((opt, idx) => {
    opt.classList.add('disabled-option');
    if (idx === currentQ.correct) {
      opt.classList.add('correct');
    }
    if (idx === selectedIdx && idx !== currentQ.correct) {
      opt.classList.add('wrong');
    }
  });
  setTimeout(() => {
    currentQIndex++;
    if (currentQIndex < totalQuestionsInQuiz) {
      loadQuestion();
    } else {
      endQuiz();
    }
  }, 1300);
}

function handleTimeout() {
  if (!canAnswer) return;
  canAnswer = false;
  const currentQ = quizQuestions[currentQIndex];
  const correctAnswerText = currentQ.options[currentQ.correct];
  showOverlayMessage(`⏰ Time's up! Answer: ${correctAnswerText}`, false);
  const allOptions = document.querySelectorAll('.option');
  allOptions.forEach((opt, idx) => {
    opt.classList.add('disabled-option');
    if (idx === currentQ.correct) {
      opt.classList.add('correct');
    }
  });
  timerSecSpan.style.color = "#FFBB88";
  setTimeout(() => { timerSecSpan.style.color = ""; }, 500);
  setTimeout(() => {
    currentQIndex++;
    if (currentQIndex < totalQuestionsInQuiz) {
      loadQuestion();
    } else {
      endQuiz();
    }
  }, 1300);
}

function updateScoreUI() {
  liveScoreSpan.innerText = currentScore;
}

function endQuiz() {
  if (timerInterval) clearInterval(timerInterval);
  quizScreen.classList.add('hidden');
  resultScreen.classList.remove('hidden');
  const percentage = (currentScore / totalQuestionsInQuiz) * 100;
  let gradeMsg = "";
  if (percentage >= 80) gradeMsg = "🏅 EXCELLENT! MASTER ENGINEER!";
  else if (percentage >= 60) gradeMsg = "⭐ GOOD JOB! KEEP GROWING!";
  else if (percentage >= 40) gradeMsg = "📘 NICE TRY! REVIEW & IMPROVE";
  else gradeMsg = "🌱 KEEP PRACTICING! YOU'LL RISE!";
  
  const resultDiv = document.getElementById('resultText');
  resultDiv.innerHTML = `<span class="finish-emoji">${percentage>=70?'🎉✨': '📚🔧'}</span><br>
  🧠 SCORE: ${currentScore} / ${totalQuestionsInQuiz}<br>
  🎯 ACCURACY: ${Math.round(percentage)}% <br>
  ${gradeMsg}<br>
  <span style="font-size: 1rem; display:block; margin-top:12px;">🌟 ${selectedUnitName} completed 🌟</span>`;
}

function backToStart() {
  if (timerInterval) clearInterval(timerInterval);
  startScreen.classList.remove('hidden');
  quizScreen.classList.add('hidden');
  resultScreen.classList.add('hidden');
  populateSubjects();
  unitSelect.disabled = true;
  unitInfoBox.innerHTML = "✨ Ready for new adventure? Pick subject & unit ✨";
  currentQuestionsList = [];
  canAnswer = true;
}

// attach event listeners
subjectSelect.addEventListener('change', loadUnits);
unitSelect.addEventListener('change', showQuestionCount);
startBtn.addEventListener('click', startQuiz);
restartResultBtn.addEventListener('click', backToStart);

// initial load
populateSubjects();