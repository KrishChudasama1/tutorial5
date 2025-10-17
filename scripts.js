let nextPlayer = 'X'; // takes a value of either 'X' or 'O' according to the game turns

//initalize the game by setting the value inside next-lbl to nextPlayer
//hint: you could use innerText for this 
document.getElementById('next-lbl').innerText = nextPlayer;


//This call will create the buttons needed for the gameboard.
createGameBoard()

function createGameBoard()
{
   // Get all table cells with ids c1 to c9
    for (let i = 1; i <= 9; i++) {
        let cell = document.getElementById('c' + i);
        // Add a button with [ ] to each cell
        cell.innerHTML = '<button>[ ]</button>';
    }

    // Programatically add 'takeCell' as an event listener to all the buttons on the board
    let btns = document.querySelectorAll('button');

    for (let i=0; i<btns.length; i++)
    {
        btns[i].addEventListener('click', (event) => takeCell(event));
    }
}

// This function will be used to respond to a click event on any of the board buttons.
function takeCell(event)
{
   let btn = event.target;

    // Replace [ ] with the symbol of the current player
    btn.innerText = `[${nextPlayer}]`;

    // Disable the button so it can't be clicked again
    btn.disabled = true;

    // Switch player
    nextPlayer = nextPlayer === 'X' ? 'O' : 'X';

    // Update label
    document.getElementById('next-lbl').innerText = nextPlayer;

    if (isGameOver())
    {
                document.getElementById('game-over-lbl').innerHTML = '<h1>Game Over</h1>';
    }

    // I'll leave declaring the winner for your intrinsic motivation, it's not required for this assignment 
}

function isGameOver()
{
    let btns = document.querySelectorAll('button');
    for (let i = 0; i < btns.length; i++) {
        if (!btns[i].disabled) {
            return false;
        }
    }
    return true;   // This function returns true if all the buttons are disabled and false otherwise 
}
