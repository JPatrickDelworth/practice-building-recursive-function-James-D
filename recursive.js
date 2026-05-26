/*
Instructions:

1. Write a function called reverseString that takes a string as input.
2. The function should:
    - Return the string itself if it contains only one character (base case).
    - Use recursion to reverse the string by concatenating the last character 
      of the string with the result of the recursive call on the remaining part 
      of the string (recursive case).
3. Test the function with warious string inputs to verify its correctness.
*/

function reverseString(words) {

  if (words.length <= 1) { // If the length of the string in words is less than or equal to 1, print the string (which will be one character, or an empty string). Condition to end recursion.
    return words; // Will return a one character string or an empty string.
  }

  return words.slice(-1) + reverseString(words.slice(0, -1)); // returns (the final character in words) + reverseString(all characters in words except the last character). Recursive statement.
}
 

console.log(reverseString("Hello There!"));
console.log(reverseString("Did you ever hear the Tragedy of Darth Plagueis the Wise?"));
console.log(reverseString("I don’t like sand. It’s coarse and rough and irritating… and it gets everywhere."));

/*
Pseudocode Breakdown:

- Let's say words = "hello".
- "hello" is passed into the function.
- "hello" is first checked against the first if statement. Is the length of hello <= 1? It isn't. "hello" is equal to 5.
- The program then moves onto return "hello".slice(-1) + reverseString("hello".slice(0, -1)).
   - The .slice() method extracts a portion of a string and returns it as a new string. It accepts 2 arguments, the beginning index (inclusive) and the ending index (exclusive).
      - Our example, "hello" has a length of 5 and indices 0 - 4, with "h" being at index 0, "e" being at index 1 etc.
      - If a negative number is used, it counts backwards from the last index. For example, with "hello" slice(-1) would return "o". slice(-2) would return "lo"
         - So from left to right, the indicies for "hello" are 0 = "h", 1 = "e", 2 = "l", 3 = "l", 4 = "o". From right to left they are -1 = "o", -2 = "l", -3 = "l", -4 = "e", -5 = "h".
         - It is important to remember that while negative numbers count backwards to find the specified index, once they locate it, they calculate to the right like normal.
- So, return "hello".slice(-1) + reverseString("hello".slice(0, -1)) simplifies to:
   - "o" + reverseString("hell") We need to resolve reverseString("hell"). So we move to the next level and pass in "hell".
- Now we enter reverseString again to resolve for "hell". return "hell".slice(-1) + recerseString("hell".slice(0, -1)) simplifies to:
   -  "l" + reverseString("hel"). reverseString isn't resolved again, so we go to the next level, passing in "hel".
- The next level passes in "hel". We skip the if statement again and now we have, return "hel".slice(-1) + reverseString("hel".slice(0, -1)) which simplifies to:
   - "l" + reverseString("he"). reverseString still isn't resolved. So we move to the next level and pass in "he".
- Passing in "he" is still larger than the first if statement so it is skipped again. So we now have return "he".slice(-1) + reverseString("he".slice(0, -1)) which simplifies to:
   - "e" + reverseString("h"). reverseString still isn't resolved, so we move to the next reverseString level passing in "h".
- We pass in "h" for this reverseString method. Finally, it fulfills the if statement since "h" <=1. So, we return "h".
- We move to the outer reverseString where we had: "e" + reverseString("h"). reverseString("h") resolved to "h". This simplifies the statement to:
   - "e" + "h". This resolves to "eh".
- We move to the next outer reverseString where we had "l" + reverseString("he"). reverseString("he") resolved to "eh". This simplifies the statement to:
   - "l" + "eh". This resolves to "leh".
- We move to the next outer reverseString where we had "l" + reverseString("hel"). reverseString("hel") resolved to "leh". This simplifies the statement to:
   - "l" + "leh". This resolves to "lleh".
- We move to the final outer reverseString function, "o" + reverseString("hell"). reverseString("hell") resolved to "lleh". This simplifies the statement to:
   - "o" + "lleh". This resolves to "olleh".
- Now that the function has been fully resolved, the resolution "olleh" is returned to the function call, where console.log prints the resolution "olleh" to console.

*/