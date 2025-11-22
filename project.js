// PROJECT SLOT MACHINE
// 1. Deposit some money
// 2. Determine number of lines bet
// 3. Collect a bet amount
// 4. Spin the slot machine
// 5. Check if the user won
// 6. Give the user their winnings/ take their bet if they lost
// 7. play again/handle a situation where the user has no money left

const prompt = require("prompt-sync")();
// CREATION OF GLOBAL VARIABLES AFTER DEALING WITH THE 3 STEPS ABOVE
// number of ROWS and COLumnsS in the slot-machine
const ROWS = 3;
const COLS = 3;

// number of symbols per key => A has 2 of itself, B has 4 of itself and etc.
const SYMBOLS_COUNT = {
  A: 2,
  B: 4,
  C: 6,
  D: 8,
};

//multiplier value as SYMBOL_ VALUES
const SYMBOL_VALUES = {
  A: 5,
  B: 4,
  C: 3,
  D: 2,
};

const deposit = () => {
  while (true) {
    const depositAmount = prompt("Enter a deposit amount: ");
    const numberDepositAmount = parseFloat(depositAmount);
    if (isNaN(numberDepositAmount) || numberDepositAmount <= 0) {
      console.log("Invalid deposit amount, try again.");
    } else {
      return numberDepositAmount;
    }
  }
};
// DONE WITH STEP 1
const getNumberOfLines = () => {
  while (true) {
    const lines = prompt("Enter the number of lines to bet on (1-3): ");
    const numberOfLines = parseFloat(lines);
    if (isNaN(numberOfLines) || numberOfLines <= 0 || numberOfLines > 3) {
      console.log("Invalid number of lines, try again.");
    } else {
      return numberOfLines;
    }
  }
};
// DONE WITH STEP 2

const getBet = (balance, lines) => {
  while (true) {
    const bet = prompt("Enter the bet per line: ");
    const numberBet = parseFloat(bet);
    if (isNaN(numberBet) || numberBet <= 0 || numberBet > balance / lines) {
      console.log("Invalid number of bet, try again.");
    } else {
      return numberBet;
    }
  }
};
// DONE WITH STEP 3

const spin = () => {
  const symbols = [];
  for (const [symbol, count] of Object.entries(SYMBOLS_COUNT)) {
    for (let i = 0; i < count; i++) {
      symbols.push(symbol);
      // Since A has a value of 2, the second loop reiterates the symbol twice so => "A","A" then pushes into the empty array
    }
  }
  const reels = [];
  for (let i = 0; i < COLS; i++) {
    reels.push([]);
    const reelSymbols = [...symbols];
    for (let j = 0; j < ROWS; j++) {
      const randomIndex = Math.floor(Math.random() * reelSymbols.length);
      const selectedSymbol = reelSymbols[randomIndex];
      reels[i].push(selectedSymbol);
      reelSymbols.splice(randomIndex, 1);
    }
  }
  return reels;
};
// DONE WITH STEP 4. We move to transpose the matrix into columns
const transpose = (reels) => {
  const rows = [];
  for (let i = 0; i < ROWS; i++) {
    rows.push([]);
    for (let j = 0; j < COLS; j++) {
      rows[i].push(reels[j][i]);
    }
  }
  return rows;
};

const printRows = (rows) => {
  for (const row of rows) {
    let rowString = "";
    for (const [i, symbol] of row.entries()) {
      rowString += symbol;
      if (i != rows.length - 1) {
        rowString += " | ";
      }
    }
    console.log(rowString);
  }
};
// Changed the format into rows and columns using "|"

const getWinnings = (rows, bet, lines) => {
  let winnings = 0;
  for (let row = 0; row < lines; row++) {
    const symbols = rows[row];
    let allSame = true;
    for (const symbol of symbols) {
      if (symbol != symbol[0]) {
        allSame = false;
        break; // not the most efficient since the condition runs
      }
    }
    if (allSame) {
      winnings += bet * SYMBOL_VALUES[symbols[0]];
    }
  }
  return winnings;
};
// Step 5 complete 🥳 Now we focus on offering to replay the game

const game = () => {
  let balance = deposit();
  while (true) {
    console.log("You have a balance of $" + balance)
    const numberOfLines = getNumberOfLines();
    const bet = getBet(balance, numberOfLines);
    balance -= bet * numberOfLines;
    const reels = spin();
    const rows = transpose(reels);
    printRows(rows);
    const winnings = getWinnings(rows, bet, numberOfLines);
    balance += winnings
    console.log("You won, $" + winnings.toString());

    if (balance <= 0){
      console.log("You ran out of money!");
      break;
    }
    const playAgain = prompt("Do you want to play again (y/n) ");
    if (playAgain != "y") break;
  }
};

game();


