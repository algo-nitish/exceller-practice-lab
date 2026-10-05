import { advancedGroups } from "./advancedQuestions.js";

const groups = [
  {
    id: "ai",
    name: "AI Literacy",
    lane: "AI Literacy",
    questions: [
      ["AI foundations", "Which description best fits artificial intelligence?", ["A system that uses computation to perform tasks associated with human reasoning or perception", "A database that stores only images", "Any program that runs without an internet connection", "A computer with more than one processor"], 0, "AI covers methods that let systems perform tasks such as prediction, language work, and perception."],
      ["Generative AI", "What is the main purpose of a generative AI model?", ["To create new content based on patterns learned from data", "To store a fixed list of answers only", "To guarantee that every output is factual", "To replace every database query"], 0, "Generative models produce new text, images, audio, or other content from learned patterns."],
      ["Large language models", "A language model generates a response mainly by estimating:", ["The next token from the context so far", "The exact source file that contains the answer", "The user's identity from the prompt", "The number of web pages on a topic"], 0, "An LLM predicts likely next tokens repeatedly to form a response."],
      ["Tokens", "Which statement about tokens is most accurate?", ["A token can be a word, part of a word, or punctuation", "A token is always one complete English word", "A token is the same as a training example", "A token is a permanent user profile"], 0, "Tokenizers split text into units that do not always match whole words."],
      ["Model limitations", "A model gives a confident answer with invented details. This is commonly called:", ["Hallucination", "Normalization", "Compilation", "Caching"], 0, "A hallucination is plausible-sounding generated content that is unsupported or false."],
      ["Training and inference", "What happens during inference?", ["A trained model processes an input to produce an output", "The model's training dataset is always rewritten", "A programmer changes the model's source code", "The user's browser installs a new database"], 0, "Inference is the use of an existing model to make predictions or generate content."],
      ["Model settings", "For a fixed prompt, increasing a language model's temperature usually makes outputs:", ["More varied and less predictable", "Guaranteed to be more correct", "Shorter in every case", "Independent of the prompt"], 0, "Temperature affects sampling variation; it does not guarantee factual quality."],
      ["Prompt structure", "Which prompt is most likely to produce a useful answer?", ["State the goal, context, constraints, and required output format", "Ask a broad question with no background", "Repeat the same instruction many times", "Use only a one-word command"], 0, "Clear goals and constraints give the model a better target."],
      ["Prompt structure", "A user needs a five-line summary for a nontechnical manager. Which detail should be included in the prompt?", ["Audience and length", "The model's hidden weights", "A random sample value", "The name of an unrelated tool"], 0, "Audience and length guide the response's tone and scope."],
      ["Context windows", "What is a context window?", ["The amount of input and generated text a model can consider in one request", "A browser window that stores passwords", "A screen size measured in pixels", "A list of all model developers"], 0, "The context window limits how much text and other input can be processed together."],
      ["Few-shot prompting", "A prompt includes two input-output examples before a new task. This is:", ["Few-shot prompting", "Model fine-tuning", "Data normalization", "Semantic caching"], 0, "Few-shot prompts demonstrate the requested pattern with examples."],
      ["Grounding", "What does it mean to ground an answer in supplied material?", ["Ask the model to use the provided facts and identify unsupported gaps", "Tell it to ignore the supplied facts", "Increase its temperature", "Remove the user's question"], 0, "Grounding ties the response to the source context instead of relying only on learned patterns."],
      ["Retrieval augmented generation", "In a retrieval-augmented generation workflow, retrieval happens to:", ["Find relevant source passages before the model drafts an answer", "Train the model from scratch for every question", "Convert every answer into a database table", "Remove the need to evaluate outputs"], 0, "RAG retrieves relevant information and supplies it as context for generation."],
      ["Embeddings", "A text embedding is most useful for:", ["Representing meaning as numbers for similarity search", "Encrypting a password so it cannot be read", "Compiling Java source code", "Guaranteeing a document is current"], 0, "Embeddings represent text in a vector space where similar meanings can be compared."],
      ["AI agents", "What makes an AI workflow agentic?", ["It can plan steps and use tools toward a goal with feedback", "It only returns a fixed greeting", "It works without any input or limits", "It always has full administrator access"], 0, "Agentic systems can choose steps or tools and use results to continue a task."],
      ["Tool use", "Before an AI agent sends an email or changes a record, a safe design should:", ["Check the action, scope, and authorization before it runs", "Give the agent every available permission", "Hide the action from the user", "Skip logging because the model chose it"], 0, "External actions need permission checks and a clear confirmation boundary."],
      ["Responsible AI", "A hiring model performs worse for one demographic group. The first useful step is to:", ["Measure the difference and inspect data and evaluation by group", "Hide the result from the team", "Assume the model is fair because it is automated", "Remove all validation data"], 0, "Group-level evaluation helps identify bias and directs a careful review."],
      ["Privacy", "A user asks an AI tool to summarize a document with personal details. The safest practice is to:", ["Use only an approved service and minimize unnecessary personal data", "Paste any sensitive data into a public tool", "Include passwords to improve context", "Share the document with everyone"], 0, "Use approved tools and limit personal data to what the task needs."],
      ["Output validation", "A generated SQL query will update customer records. What should happen before execution?", ["Review the query, test it safely, and verify its scope", "Run it immediately because AI wrote it", "Remove the WHERE clause", "Assume generated SQL cannot make mistakes"], 0, "Generated code can be wrong or destructive, so review and safe testing matter."],
      ["AI evaluation", "A good way to compare two prompt versions is to:", ["Run both on a representative test set and assess task-specific quality", "Judge one answer from memory", "Choose the longer response", "Compare only their punctuation"], 0, "A representative evaluation set makes quality comparisons more consistent."],
    ],
  },
  {
    id: "programming",
    name: "Programming Logic",
    lane: "Technical",
    questions: [
      ["Variables", "A variable is best described as:", ["A named reference to a value used by a program", "A comment that the compiler executes", "A network connection", "A database table"], 0, "Variables let a program refer to values by name."],
      ["Data types", "Why does a programming language use data types?", ["To define what values can be represented and which operations are valid", "To make every value consume identical memory", "To replace all variable names", "To ensure a program has no bugs"], 0, "Types describe the values and operations a program can use."],
      ["Integer division", "In Java, what is the value of 7 / 2 when both operands are integers?", ["3", "3.5", "4", "2"], 0, "Integer division discards the fractional part when both operands are integers."],
      ["Boolean logic", "What is the value of (true && false) || true?", ["true", "false", "null", "It does not compile"], 0, "The first part is false, and false OR true evaluates to true."],
      ["Short-circuiting", "In Java, why can (items != null && items.length > 0) safely check the length?", ["The second condition is skipped when items is null", "The first condition changes null into an array", "The operator converts null to zero", "The expression always evaluates both sides"], 0, "Logical AND short-circuits, so the second side is not evaluated after false."],
      ["Conditionals", "Which structure is best for choosing between two outcomes based on a condition?", ["if/else", "import/export", "try/finally only", "package declaration"], 0, "An if/else selects a path based on whether a condition is true."],
      ["Loops", "How many times does for (int i = 0; i < 4; i++) execute its body?", ["4", "3", "5", "It never ends"], 0, "The values 0, 1, 2, and 3 satisfy i < 4."],
      ["Nested loops", "Two nested loops each run n times. What is the usual time complexity?", ["O(n²)", "O(1)", "O(log n)", "O(n)"], 0, "The inner loop runs n times for each of n outer iterations."],
      ["Methods", "A method's return type states:", ["What kind of value the method returns", "How many files the project contains", "Which user is logged in", "How quickly the network responds"], 0, "The return type tells callers what value to expect, or void when none is returned."],
      ["Arrays", "For an array of length n, what is the last valid zero-based index?", ["n - 1", "n", "1", "n + 1"], 0, "Zero-based indices run from 0 through n - 1."],
      ["Errors", "An ArrayIndexOutOfBoundsException usually means the program:", ["Accessed an array index outside its valid range", "Used a valid index in every case", "Could not connect to a server", "Declared a class"], 0, "The requested index is below zero or at least the array length."],
      ["Recursion", "What prevents a recursive method from calling itself forever?", ["A base case that stops further recursive calls", "A larger variable name", "An additional import", "A print statement"], 0, "A reachable base case ends the recursive chain."],
      ["Debugging", "A loop skips the final array element. Which condition is a common off-by-one cause?", ["i < length - 1", "i < length", "i <= length - 1", "i starts at 0"], 0, "Using length - 1 as the exclusive bound stops before index length - 1."],
      ["Exceptions", "What is the purpose of a try/catch block?", ["Handle an exception or take a recovery path", "Repeat a loop forever", "Declare a new data type", "Sort an array"], 0, "try/catch lets code respond to specified exceptional conditions."],
      ["Strings", "In Java, which method compares the content of two String objects?", ["equals", "== only", "length", "compareToIgnoreCase only"], 0, "equals compares String contents; == compares object references."],
      ["Operators", "What does the expression count++ do?", ["Increase count by one", "Set count to zero", "Divide count by two", "Compare count with one"], 0, "The increment operator adds one to the variable."],
      ["Input and output", "Why should input be validated before it is used?", ["To handle invalid or unexpected values safely", "To make every input identical", "To prevent the program from printing", "To remove all data types"], 0, "Validation checks that input matches the expected format and range."],
      ["Complexity", "A single pass over n elements with constant work per element is usually:", ["O(n)", "O(n²)", "O(log n)", "O(1)"], 0, "Each element is processed once, so work grows linearly with n."],
      ["Problem solving", "What is a useful first step when a problem statement is unclear?", ["Write down inputs, outputs, constraints, and examples", "Start coding without reading examples", "Choose a data structure at random", "Ignore the constraints"], 0, "A precise problem model helps select and test the solution."],
      ["Testing", "Which test is most useful for a function that finds the maximum value in an array?", ["A one-element array", "Only a large positive array", "An array with no maximum", "A test that never calls the function"], 0, "A one-element case checks a small boundary where the answer is easy to verify."],
    ],
  },
  {
    id: "dsa",
    name: "Data Structures & Algorithms",
    lane: "Technical",
    questions: [
      ["Arrays", "What is the typical time complexity of reading an array element by index?", ["O(1)", "O(n)", "O(log n)", "O(n²)"], 0, "An array index directly addresses its element."],
      ["Searching", "Binary search requires the input collection to be:", ["Sorted by the searched key", "Stored in a linked list only", "Made of unique values", "Smaller than ten items"], 0, "Binary search discards half the remaining range using sorted order."],
      ["Searching", "What is the worst-case time complexity of linear search through n elements?", ["O(n)", "O(1)", "O(log n)", "O(n log n)"], 0, "It may inspect every element before finding a match or confirming absence."],
      ["Hashing", "A hash map is especially useful when a program needs:", ["Fast key-based lookup", "Elements always kept in sorted order", "Only last-in-first-out access", "A fixed-size numeric matrix"], 0, "Hash maps map keys to values and usually provide average constant-time lookup."],
      ["Stacks", "Which structure follows last-in, first-out order?", ["Stack", "Queue", "Binary search tree", "Hash map"], 0, "A stack removes the most recently added item first."],
      ["Queues", "Which structure follows first-in, first-out order?", ["Queue", "Stack", "Heap", "Trie"], 0, "A queue removes the oldest enqueued item first."],
      ["Graphs", "Which traversal is commonly used to find shortest paths in an unweighted graph?", ["Breadth-first search", "Depth-first search only", "Heap sort", "Binary search"], 0, "BFS explores vertices by distance in number of edges."],
      ["Graphs", "Depth-first search explores a graph by:", ["Following a path as far as possible before backtracking", "Visiting only the smallest vertex", "Sorting every edge by weight", "Checking only direct neighbours"], 0, "DFS continues down a branch and backtracks when it reaches a dead end."],
      ["Linked lists", "Inserting a node at the head of a singly linked list can be O(1) because:", ["Only the new node's next pointer and the head reference need updating", "Every existing node must be sorted", "The list has to be copied", "The last node must always be found"], 0, "Head insertion does not require traversing the list."],
      ["Trees", "In a balanced binary search tree, search takes about:", ["O(log n)", "O(n²)", "O(1) for all cases", "O(2ⁿ)"], 0, "A balanced tree reduces the remaining search space at each level."],
      ["Heaps", "In a min-heap, which item is at the root?", ["A minimum element", "A maximum element in every heap", "The most recently inserted item", "The median element"], 0, "The min-heap property keeps a minimum value at the root."],
      ["Sorting", "What is the time complexity of merge sort in its usual implementation?", ["O(n log n)", "O(n²)", "O(1)", "O(log n)"], 0, "Merge sort repeatedly divides and merges, producing O(n log n) time."],
      ["Sorting", "Which statement about a stable sort is correct?", ["Equal-key elements keep their relative order", "It always runs in O(1) time", "It never uses extra memory", "It sorts only numeric values"], 0, "Stability preserves the original order of items whose keys are equal."],
      ["Two pointers", "Two pointers are often effective for finding a pair with a target sum when the array is:", ["Sorted", "Encrypted", "A tree", "Guaranteed to contain one value"], 0, "On sorted data, moving one pointer can increase or decrease the sum predictably."],
      ["Sliding window", "A sliding-window approach is designed mainly for problems over:", ["Contiguous ranges in a sequence", "Every possible tree shape", "Unrelated database tables", "A single constant value"], 0, "A window tracks a contiguous segment while its boundaries move."],
      ["Prefix sums", "What does a prefix-sum array help answer efficiently?", ["Range-sum queries", "Whether a class has a constructor", "Which URL uses HTTPS", "The height of any tree without traversal"], 0, "Subtracting two prefix sums gives a range sum in constant time after preprocessing."],
      ["Cycle detection", "Floyd's tortoise-and-hare algorithm detects a linked-list cycle by:", ["Moving two pointers at different speeds", "Sorting the list", "Storing every node in a queue", "Reversing every pointer twice"], 0, "If a cycle exists, the fast and slow pointers eventually meet."],
      ["Shortest paths", "Dijkstra's algorithm assumes edge weights are:", ["Non-negative", "All exactly one", "All negative", "Strings"], 0, "Negative edge weights can invalidate Dijkstra's greedy finalization step."],
      ["Dynamic programming", "Dynamic programming is useful when a problem has:", ["Overlapping subproblems and reusable sub-results", "No repeated computations", "Only one possible input", "A required linked list"], 0, "DP stores results of repeated subproblems, often with optimal substructure."],
      ["Topological order", "A topological ordering exists for a directed graph when it is:", ["A directed acyclic graph", "A graph with a directed cycle", "An undirected complete graph only", "A weighted tree only"], 0, "A directed cycle makes it impossible to place every prerequisite before its dependent node."],
    ],
  },
  {
    id: "software",
    name: "Software & Data",
    lane: "Technical",
    questions: [
      ["OOP", "Encapsulation in object-oriented programming means:", ["Keeping data and related behavior together while controlling access", "Copying every class into one file", "Making all fields public", "Turning objects into database rows automatically"], 0, "Encapsulation groups state and behavior and exposes a controlled interface."],
      ["OOP", "Inheritance allows a class to:", ["Reuse or extend behavior from a parent class", "Run without a type", "Store only static data", "Replace every method call"], 0, "A subclass can inherit and extend members from a base class."],
      ["OOP", "Polymorphism lets code:", ["Use a common interface while different implementations provide behavior", "Avoid all methods", "Run only one class in a program", "Convert every value to a string"], 0, "Different object types can respond to the same interface or method call."],
      ["OOP", "Method overloading usually means:", ["Methods share a name but have different parameter lists", "A method calls itself forever", "A class has no constructor", "A field is hidden from all code"], 0, "Overloaded methods are distinguished by their parameter signatures."],
      ["OOP", "A constructor is primarily used to:", ["Initialize a new object", "Delete a database", "Sort a list", "Handle every exception"], 0, "Constructors set up an object's initial state."],
      ["SQL", "Which SQL clause filters individual rows before grouping?", ["WHERE", "HAVING", "ORDER BY", "CREATE"], 0, "WHERE filters rows before GROUP BY aggregates them."],
      ["SQL", "Which clause filters groups after an aggregate such as COUNT is computed?", ["HAVING", "WHERE", "FROM", "INSERT"], 0, "HAVING applies conditions to grouped results."],
      ["SQL joins", "An INNER JOIN returns rows that:", ["Have a matching join key on both sides", "Appear only in the left table", "Have no value in either table", "Are sorted by primary key"], 0, "An inner join keeps matches that satisfy the join condition."],
      ["Database keys", "A primary key should be:", ["Unique and not null for each row", "Repeated in every row", "A free-text comment", "The same as every foreign key"], 0, "A primary key uniquely identifies each table row."],
      ["Database keys", "A foreign key is used to:", ["Reference a key in another table and support referential integrity", "Encrypt the database", "Sort a table alphabetically", "Replace every column name"], 0, "Foreign keys express relationships between rows in tables."],
      ["Normalization", "First normal form generally requires each field to contain:", ["An atomic value rather than a repeating list", "A duplicate of the whole row", "Only a number", "A foreign key"], 0, "1NF avoids repeating groups by storing individual values in fields."],
      ["Indexes", "What is a common trade-off of adding a database index?", ["Reads can become faster, while writes and storage can cost more", "All writes become free", "Queries no longer need conditions", "The table cannot be updated"], 0, "Indexes speed some lookups but require maintenance and storage."],
      ["Transactions", "Which ACID property means a transaction either completes fully or has no effect?", ["Atomicity", "Consistency", "Isolation", "Durability"], 0, "Atomicity prevents a transaction from being only partially applied."],
      ["SQL security", "Which practice best helps prevent SQL injection?", ["Use parameterized queries", "Concatenate raw user input into SQL", "Grant every user administrator access", "Hide the query text"], 0, "Parameters keep user data separate from executable SQL syntax."],
      ["REST", "Which HTTP method is normally used to retrieve a resource without changing it?", ["GET", "POST", "PATCH", "DELETE"], 0, "GET requests a representation of a resource and should not change server state."],
      ["HTTP methods", "Which statement about PUT is generally correct in REST APIs?", ["Repeating the same full replacement request should have the same intended effect", "It always creates a different resource each time", "It is used only to read data", "It is a browser styling language"], 0, "PUT is intended to be idempotent when it replaces a resource at a known URI."],
      ["HTTP status", "What does HTTP status 404 usually mean?", ["The requested resource was not found", "The request succeeded", "The client is authenticated", "The server has finished compiling"], 0, "404 indicates that the server did not find the requested resource."],
      ["Git", "What is the difference between commit and push in Git?", ["Commit records a change locally; push sends commits to a remote", "Commit deletes a branch; push creates a class", "They are always identical operations", "Push writes only to the local working tree"], 0, "A commit saves a local snapshot; push transfers commits to a remote repository."],
      ["Testing", "A unit test usually focuses on:", ["A small unit such as one function or method", "The entire production network", "A user's screen resolution only", "Every company's hiring process"], 0, "Unit tests isolate small pieces of program behavior."],
      ["Continuous integration", "Continuous integration commonly runs automated checks when:", ["Code changes are pushed or proposed", "A user changes their wallpaper", "A laptop is shut down", "A database row is read"], 0, "CI pipelines run checks on code changes to catch issues early."],
    ],
  },
  {
    id: "engineering",
    name: "Modern Engineering",
    lane: "Technical",
    questions: [
      ["Networking", "Which transport protocol provides reliable, ordered delivery?", ["TCP", "UDP", "DNS", "ARP"], 0, "TCP provides connection-oriented, ordered, retransmitted delivery."],
      ["Networking", "What does DNS usually do?", ["Maps a domain name to network address records", "Encrypts every file on a computer", "Compiles a web page", "Stores a program's variables"], 0, "DNS lets clients look up records such as the IP address associated with a domain."],
      ["Networking", "HTTPS protects web traffic using:", ["TLS encryption and authentication", "A plain-text password in the URL", "A database index", "A CSS stylesheet"], 0, "HTTPS uses TLS to protect data in transit and authenticate the server."],
      ["Networking", "A load balancer helps a service by:", ["Distributing requests across available servers", "Converting Java into SQL", "Replacing all backups", "Removing authentication"], 0, "Load balancing spreads incoming work across service instances."],
      ["Cloud", "Which cloud service model provides virtual machines and networking for the customer to manage?", ["IaaS", "SaaS", "PaaS", "DNS"], 0, "IaaS provides infrastructure such as compute, storage, and networking."],
      ["Cloud", "Autoscaling is used to:", ["Adjust service capacity as demand changes", "Change a user's password automatically", "Remove application tests", "Guarantee that code has no defects"], 0, "Autoscaling adds or removes capacity based on configured signals."],
      ["Cloud", "Horizontal scaling means:", ["Adding more instances of a service", "Giving one server a faster CPU only", "Reducing all data to one file", "Changing the screen width"], 0, "Horizontal scaling adds machines or instances to share work."],
      ["Containers", "A container image is:", ["A packaged template used to create containers", "A running process itself in every case", "A network cable", "A screenshot of a database"], 0, "An image packages application files and dependencies; containers run from images."],
      ["Containers", "Compared with a virtual machine, a container typically:", ["Shares the host operating-system kernel", "Includes its own physical processor", "Cannot run application code", "Requires a separate hardware server"], 0, "Containers isolate processes while sharing the host kernel."],
      ["Security", "The principle of least privilege means:", ["Give each identity only the permissions needed for its task", "Give every account full access", "Disable all logs", "Share one password across a team"], 0, "Limiting permissions reduces the damage caused by mistakes or compromise."],
      ["Security", "A secret API key should be:", ["Kept in a secret store or protected environment setting", "Committed to a public repository", "Added to a screenshot", "Sent in a query string to everyone"], 0, "Secrets should be kept out of source code and exposed only to authorized runtime components."],
      ["Security", "JWT signatures primarily help a receiver verify that a token:", ["Has not been altered and was signed by a trusted issuer", "Is encrypted so nobody can read its claims", "Will never expire", "Contains only public information"], 0, "A JWT signature provides integrity and authenticity; it does not itself encrypt the payload."],
      ["Security", "Encryption at rest protects data when it is:", ["Stored on disk or other persistent storage", "Moving between two network hosts only", "Being typed into a form", "Displayed in a chart"], 0, "At-rest encryption protects stored data if storage is accessed improperly."],
      ["Security", "Multi-factor authentication improves account security by:", ["Requiring evidence from more than one factor", "Using a longer username", "Turning off password checks", "Sharing a recovery code"], 0, "Different authentication factors make a stolen password less sufficient on its own."],
      ["Agile", "A sprint in Scrum is:", ["A time-boxed period for completing a selected set of work", "A network speed test", "A production database backup", "A programming language"], 0, "A sprint is a fixed-length work period with a goal and selected backlog items."],
      ["DevOps", "CI/CD aims to:", ["Automate integration, testing, and delivery steps", "Remove the need to review changes", "Make every release manual", "Replace all monitoring"], 0, "CI/CD automates repeatable checks and delivery steps."],
      ["Operations", "Why are application logs useful?", ["They record events that help diagnose behavior and failures", "They prevent all outages", "They replace source code", "They guarantee secure passwords"], 0, "Logs give engineers evidence about what happened in a running system."],
      ["Operations", "Monitoring is most useful when it:", ["Tracks service health and alerts on actionable conditions", "Collects every possible metric without purpose", "Hides errors from operators", "Runs only after an incident"], 0, "Useful monitoring helps teams spot and respond to meaningful failures."],
      ["Resilience", "A rate limit can help protect an API from:", ["Excessive request volume from a client or source", "A valid SQL join", "A missing class constructor", "A screen reader"], 0, "Rate limits constrain request volume over a period."],
      ["Caching", "A CDN can improve delivery of static content by:", ["Serving cached copies from locations closer to users", "Replacing application authentication", "Changing source code on every request", "Turning images into database keys"], 0, "A content delivery network serves cached content from distributed locations."],
    ],
  },
  {
    id: "logical",
    name: "Logical Reasoning",
    lane: "Cognitive",
    questions: [
      ["Number series", "What number comes next: 2, 6, 12, 20, 30, ...?", ["42", "40", "44", "48"], 0, "The differences are 4, 6, 8, and 10; the next difference is 12."],
      ["Number series", "What number comes next: 3, 9, 27, 81, ...?", ["243", "162", "108", "90"], 0, "Each term is multiplied by 3."],
      ["Letter series", "What letter comes next: C, F, J, O, ...?", ["U", "T", "V", "W"], 0, "The alphabet steps are +3, +4, +5, then +6."],
      ["Odd one out", "Which item does not belong with the others?", ["Cube", "Square", "Triangle", "Circle"], 0, "A cube is three-dimensional; the others are two-dimensional shapes."],
      ["Syllogisms", "All analysts are readers. Some readers are runners. What must be true?", ["All analysts are readers", "Some analysts are runners", "No readers are analysts", "All runners are analysts"], 0, "The first statement directly guarantees that every analyst is a reader."],
      ["Syllogisms", "All roses are flowers. No flower is made of metal. Which conclusion follows?", ["No rose is made of metal", "All metal objects are roses", "Some roses are metal", "No flowers are roses"], 0, "Roses are within the set of flowers, and flowers are not metal."],
      ["Directions", "A person faces north, turns right, then turns right again. Which direction are they facing?", ["South", "North", "East", "West"], 0, "Two right turns make a half-turn from north to south."],
      ["Directions", "Maya walks 4 m east and then 3 m north. How far is she from her starting point?", ["5 m", "7 m", "1 m", "12 m"], 0, "The route forms a 3-4-5 right triangle."],
      ["Coding patterns", "If every letter is shifted forward by two places, CAT becomes ECV. What does DOG become?", ["FQI", "EPH", "FQH", "DPI"], 0, "D shifts to F, O to Q, and G to I."],
      ["Work rate", "Three identical machines make 3 parts in 3 minutes. At the same rate, how many parts do 6 machines make in 6 minutes?", ["12", "6", "9", "18"], 0, "Each machine makes one part in three minutes, so six machines make twelve in six minutes."],
      ["Calendar", "If today is Wednesday, what day will it be 45 days later?", ["Saturday", "Friday", "Sunday", "Monday"], 0, "45 days is 6 weeks plus 3 days; Wednesday plus 3 days is Saturday."],
      ["Ordering", "Ava arrives before Ben. Ben arrives before Chen. Who arrives first?", ["Ava", "Ben", "Chen", "It cannot be determined"], 0, "The two conditions place Ava before both Ben and Chen."],
      ["Logical deduction", "Some engineers are musicians. Every musician reads music. Which conclusion follows?", ["Some engineers read music", "Every engineer reads music", "No musician is an engineer", "Every reader is an engineer"], 0, "The engineers who are musicians must also read music."],
      ["Family relations", "Ravi is the brother of Neha's mother. How is Ravi related to Neha?", ["Uncle", "Brother", "Father", "Cousin"], 0, "A mother's brother is an uncle."],
      ["Number series", "What number comes next: 1, 4, 9, 16, ...?", ["25", "20", "24", "32"], 0, "These are consecutive squares: 1², 2², 3², 4², then 5²."],
      ["Number series", "What number comes next: 81, 27, 9, 3, ...?", ["1", "0", "2", "6"], 0, "Each term is divided by 3."],
      ["Probability", "A fair coin is tossed once. What is the probability of tails?", ["1/2", "1/4", "1", "0"], 0, "A fair coin has two equally likely outcomes."],
      ["Comparisons", "A is taller than B. C is shorter than B. Who is tallest?", ["A", "B", "C", "Cannot be determined"], 0, "A is above B, and B is above C in height."],
      ["Clock reasoning", "What is the smaller angle between clock hands at 3:30?", ["75°", "90°", "60°", "105°"], 0, "At 3:30 the minute hand is at 180° and the hour hand at 105°, a 75° gap."],
      ["Set logic", "A group has 18 people. Twelve know Java, and 8 know C++. At least how many know both?", ["2", "0", "4", "8"], 0, "At most 18 people can cover 12 + 8 memberships, so at least 2 are counted twice."],
    ],
  },
];

const coreQuestionGroups = groups.map(({ id, name, lane, questions: items }) => ({
  id,
  name,
  lane,
  count: items.length,
}));

const coreQuestions = groups.flatMap(({ id, name, lane, questions: items }, groupIndex) =>
  items.map(([topic, prompt, choices, answer, explanation], index) => {
    const shift = (index + groupIndex) % choices.length;
    return {
      id: id + "-" + String(index + 1).padStart(2, "0"),
      groupId: id,
      group: name,
      lane,
      topic,
      prompt,
      choices: [...choices.slice(-shift), ...choices.slice(0, -shift)],
      answer: (answer + shift) % choices.length,
      explanation,
      difficulty: "Core",
    };
  })
);

const advancedQuestions = advancedGroups.flatMap(({ id, questions: items }) => {
  const group = groups.find((item) => item.id === id);
  const groupIndex = groups.findIndex((item) => item.id === id);
  return items.map(([topic, prompt, choices, answer, explanation], index) => {
    const shift = (index + groupIndex + 1) % choices.length;
    return {
      id: id + "-advanced-" + String(index + 1).padStart(2, "0"),
      groupId: id,
      group: group.name,
      lane: group.lane,
      topic,
      prompt,
      choices: [...choices.slice(-shift), ...choices.slice(0, -shift)],
      answer: (answer + shift) % choices.length,
      explanation,
      difficulty: "Advanced",
    };
  });
});

export const questionGroups = coreQuestionGroups.map((group) => ({
  ...group,
  count: group.count + advancedGroups.find((extra) => extra.id === group.id).questions.length,
}));

export const questions = [...coreQuestions, ...advancedQuestions];

export const TOTAL_QUESTIONS = questions.length;
