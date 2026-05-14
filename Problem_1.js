function isValidParentheses(str) {

    let stack = [];

    let pairs = {
        ")": "(",
        "}": "{",
        "]": "["
    };

    for (let i = 0; i < str.length; i++) {

        let current = str[i];

        // Opening brackets
        if (
            current === "(" ||
            current === "{" ||
            current === "["
        ) {
            stack.push(current);
        }

        // Closing brackets
        else {

            let top = stack.pop();

            if (top !== pairs[current]) {
                return false;
            }
        }
    }

    return stack.length === 0;
}

/* Test Cases */
console.log(isValidParentheses("()")); // true
console.log(isValidParentheses("([)]")); // false
console.log(isValidParentheses("{[]}")); // true