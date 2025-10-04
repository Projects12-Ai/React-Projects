import React from "react";

const Result = ({ term, secretNum }) => {
    let result;
    const guess = parseInt(term);
    if (term) {
        if (secretNum > guess) {
            result = 'Lower'
        }
        else if (secretNum < guess) {
            result = 'Higher'
        }
        else if (secretNum === guess) {
            result = 'Yippee, correct!'
        }
        else {
            result = "Enter Valid Input"
        }
    }
    return <h3>You Guessed: {result}</h3>
}

export default Result