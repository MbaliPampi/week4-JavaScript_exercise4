

// 1. Function that validates user input

function validateUserInput(name, age) {
    if (typeof name !== "string" || name.trim() === "") {
        throw new Error("Name must be a valid string.");
    }

    if (typeof age !== "number" || age <= 0) {
        throw new Error("Age must be a positive number.");
    }

    return "User input is valid.";
}

// Testing input validation

try {
    console.log(validateUserInput("Mbali", 22));
} catch (error) {
    console.log("Validation error:", error.message);
}

// 2. Demonstrate multiple error types
function demonstrateErrors() {

    // ReferenceError
    try {
        console.log(unknownVariable);
    } catch (error) {
        console.log("Reference error:", error.message);
    }

    // TypeError

    try {
        let name = null;
        console.log(name.toUpperCase());
    } catch (error) {
        console.log("Type error:", error.message);
    }

    // SyntaxError (created manually)

    try {
        throw new SyntaxError("This is an example of a syntax error.");
    } catch (error) {
        console.log("Syntax error:", error.message);
    }

    // Custom error
    try {
        throw new Error("This is a custom error message.");
    } catch (error) {
        console.log("Custom error:", error.message);
    }
}

demonstrateErrors();

// 3. Helper functions for strings

const stringHelpers = {

    toUpperCase: function(text) {
        return text.toUpperCase();
    },

    toLowerCase: function(text) {
        return text.toLowerCase();
    },

    reverseString: function(text) {
        return text.split("").reverse().join("");
    },

    countCharacters: function(text) {
        return text.length;
    }
};

// Testing string helper functions
console.log("Uppercase:", stringHelpers.toUpperCase("hello world"));
console.log("Lowercase:", stringHelpers.toLowerCase("HELLO WORLD"));
console.log("Reversed:", stringHelpers.reverseString("Mbali"));
console.log("Character count:", stringHelpers.countCharacters("JavaScript"));

// 4. Helper functions for arrays

const arrayHelpers = {

    getFirst: function(array) {
        return array[0];
    },

    getLast: function(array) {
        return array[array.length - 1];
    },

    getSum: function(array) {
        return array.reduce((total, number) => total + number, 0);
    },

    getLength: function(array) {
        return array.length;
    },

    sortArray: function(array) {
        return [...array].sort((a, b) => a - b);
    }
};

// Testing array helper functions
let numbers = [5, 2, 8, 1, 10];

console.log("First element:", arrayHelpers.getFirst(numbers));
console.log("Last element:", arrayHelpers.getLast(numbers));
console.log("Sum:", arrayHelpers.getSum(numbers));
console.log("Array length:", arrayHelpers.getLength(numbers));
console.log("Sorted array:", arrayHelpers.sortArray(numbers));


