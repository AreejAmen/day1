
const student = {
  name: "Amina",
  age: 19,
  contact: {
    email: "amina@example.com",
    phones: ["+201100000000", "+201122233344"]
  },
  favorites: {
    colors: ["red", "green", "blue"],    
    books: [
      { title: "Eloquent JavaScript", authors: ["Marijn Haverbeke"] },
      { title: "You Don't Know JS", authors: ["Kyle Simpson"] }
    ]
  }
};

const classroom = {
  courseName: "Intro to JavaScript",
  batches: [
    {
      id: "AUG",
      students: [
        { id: "s1", name: "Amina", scores: [10, 15, 20] },
        { id: "s2", name: "Omar", scores: [12, 18, 17] } 
      ]                                                  
    },
    {
      id: "SEP",
      students: [
        { id: "s3", name: "Sara", scores: [20, 19, 18] }
      ]
    }
  ],
  materials: ["console", "strings", "arrays", "objects"]
};

// 1) Log the course name from `classroom`.
console.log(classroom.courseName);

// 3) Log the entire `student` object, then log only `student.contact`.
console.log(student);
console.log(student.contact);

// 4) How many phone numbers does Amina have? (use phones array length from student object)
console.log(student.contact.phones.length);

// 5) Log the third course material from classroom materials (use materials array from classroom object)
console.log(classroom.materials[2]);

// ========================================================
// B) Strings vs. numbers (the `+` operator)
// ========================================================


// 6) Predict the outputs, then log them:
console.log(2 + 3); // 5
console.log("2" + 3); // 23
console.log(2 + "3"); //23
console.log("2" + "3"); //23
console.log(2 + 3 + "5"); //55
console.log("5" + 2 + 3); //55

// 7) a="10", b=5. Log numeric sum (15) and string concatenation ("105").
const a = "10";
const b = 5;
console.log(a+b);
num=Number(a);
console.log(num+b);
// TODO: console.log(/* numeric sum */);
// TODO: console.log(/* string concatenation */);

// ========================================================
// C) Arrays & objects (direct access)
// ========================================================


// 9) Log Amina’s first phone number.
console.log(student.contact.phones[0]);

// 10) Log the LAST favorite color (no hardcoded index).
lastindx=student.favorites.colors.length-1;
console.log(student.favorites.colors[lastindx]);

// 11) Log the title of the second favorite book.
console.log(student.favorites.books[1].title);

// 12) From classroom.batches[0], log the name of the second student.
console.log(classroom.batches[0].students[1]);

// 13) Add "purple" to favorite colors, then log the updated array.
/* TODO: push to student.favorites.colors */
student.favorites.colors.push("purple");
console.log(student.favorites.colors);

// ========================================================
// D) Deeply nested access (no loops required)
// ========================================================


// 14) Log the first author of the first favorite book.
console.log(student.favorites.books[0].authors);

// 15) Log the second score for Omar.
console.log(classroom.batches[0].students[1].scores[1]);

// ========================================================
// E) String methods practice
// ========================================================

const phrase = "  JavaScript is Fun and Powerful!  ";

// 19) Trim spaces from the phrase and log the result. (use phrase variable)
console.log(phrase.trim());
varr=phrase.trim();
// 20) Log the phrase in UPPERCASE, then in lowercase. (use phrase variable)
console.log(varr.toUpperCase());
console.log(varr.toLowerCase());

// 22) Replace "Fun" with "Awesome" and log the new phrase. (use phrase variable)
console.log(varr.replace("Fun","Awesome"));


const csv = "Amina,19,amina@example.com";
/* TODO: split and log csv variable */
console.log(csv.split(","));

// ========================================================
// F) Small challenge (no loops; indexing only)
// ========================================================

// 26) For each student in AUG, log: "Name — last score: X — contains 'a'? true/false"
// Use only console logs and indexing (no loops yet).
console.log("Name"+classroom.batches[0].students[0].name +"last score: "+classroom.batches[0].students[0].scores[classroom.batches[0].students[0].scores.length-1]+"contains 'a'?"+classroom.batches[0].students[0].name.includes("a") );
console.log("Name"+classroom.batches[0].students[1].name +"last score: "+classroom.batches[0].students[1].scores[classroom.batches[0].students[1].scores.length-1]+"contains 'a'?"+classroom.batches[0].students[1].name.includes("a") );

// ----------------------------------------------------
// End of practice. Great job!
// ----------------------------------------------------

