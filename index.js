import readline from "readline";
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const difficulty = {
  1: "Easy",
  2: "Medium",
  3: "Hard",
};

const levelChances = {
  Easy: 10,
  Medium: 5,
  Hard: 3,
};

const guessStart = (randomNumber, chances, attempts) => {
  if (chances === 0) {
    console.log(`Game Over!
The correct number was ${randomNumber},  Better Luck next time :)\n`);
    playGame();
  } else {
    rl.question("Enter your guess ", (guess) => {
      let ip = parseInt(guess);
      if (isNaN(ip)) {
        console.log("Please enter a valid number!");
        guessStart(randomNumber, chances, attempts); // Ask again with the same chances
        return;
      }
      if (ip < randomNumber) {
        console.log(`Incorrect the number is greater than ${guess}.\n`);
        chances--;
        attempts++;
        guessStart(randomNumber, chances, attempts);
      } else if (ip > randomNumber) {
        console.log(`Incorrect the number is less than ${guess}.\n`);
        chances--;
        attempts++;
        guessStart(randomNumber, chances, attempts);
      } else if (ip === randomNumber) {
        chances = 0;
        attempts++;
        let str =
          attempts === 1 ? `your very first attempt` : `${attempts} attempts`;
        console.log(
          `Congratulations! You have guessed the correct number in ${str}.\n`
        );
        playGame();
      }
    });
  }
};

const gameStart = () => {
  rl.question(`Enter your choice: `, (level) => {
    level = parseInt(level);
    if (isNaN(level)) {
      console.log("Please enter a number!");
      gameStart();
    } else if (!(level >= 1 && level <= 3)) {
      console.log("Please select a valid option (1 - 3)");
      gameStart();
    } else {
      console.log(`Great You have selected the ${difficulty[level]} level
Let's start the game!\n`);

      let chances = levelChances[difficulty[level]];
      let randomNumber = Math.floor(Math.random() * 100 + 1); // 1 - 100
      //   console.log(randomNumber);
      let attempts = 0;
      guessStart(randomNumber, chances, attempts);
    }
  });
};

const playGame = () => {
  console.log(`1. Play game
2. Quit`);
  rl.question(`Select the option to continue... `, (option) => {
    option = parseInt(option);
    if (isNaN(option)) {
      console.log("Please enter a number!");
      playGame();
    } else if (option > 2 || option < 1) {
      console.log("Please select a valid option (1 or 2)");
      playGame();
    } else if (option === 2) {
      rl.close();
    } else if (option === 1) {
      console.log(`I'm thinking of a number between 1 and 100.\n`);
      console.log(`Please select the difficulty level:
        1. Easy (10 chances)
        2. Medium (5 chances)
        3. Hard (3 chances)\n`);

      gameStart();
    }
  });
};

// cli starts from here
console.log(`Welcome to Number guessing game!`);
playGame();
