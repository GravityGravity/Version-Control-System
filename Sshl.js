/*  Space Version Control System: Shell

    File Desc: Holds implementations of shell and handles shell command inputs from user
/* 
OPERATIONS:

STARTUP (LEVEL1):
--DELETE REPOSITORY
--CREATE REPOSITORY
--ACCESS REPOSITORY
--LIST REPOS
!!Close bsh terminal for Space VCS


LEVEL2:
--LIST VERSION NAMES ??== CHANGELOG LIST
--CHANGELOG LIST
--COMMIT
--RECALL
*/

let shellState = 0;
let stringShlState = 'initial>';
let mainRepo;

//Dependecies
const readline = require('node:readline/promises');
const { repoHandle, getRepo } = require('./macroRepoHandler.js');
const { versHandler } = require('./microRepoHandler.js');

shlLoop();

/**
 * @description Shell Father Function: infinite loop awaiting commands from user
*/
async function shlLoop () {

    while(true) {       

        const rl = readline.createInterface({

        input: process.stdin,
        output: process.stdout,

        });

        
        //Parse user input
        let line = await rl.question('\u001b[33m<' + __dirname + '>\u001b[0m \u001b[34m' + stringShlState + '\u001b[0m');

        rl.close();

        try {
            line = await parseLine(line);
        } catch(e) {
            console.log(e);
        }

        console.log(line);
        
        await commitHandler(line[0], mainRepo);


        switch (line[0]) {
            case 'exit':
                console.log('...Exiting Sapce Version Control Shell... [exit Called]');
                return ;

            case 'cd':
                if (line[1] === '..') {


                } else if (line[1] !== undefined) {


                } else {

                    
                };
                
                break;

                // case 'access':
                //     if (getRepo(line[1]) !== undefined) {

                //         mainRepo = await getRepo(line[1]);
                //         shellState++;
                //         console.log('   ...ShellState: ' + shellState)
                //         break;
                //     } else {

                //         console.log(`   ERROR!! Could not access repository ${line[1]}`);
                //         break;
                //     }

            default:
                try {
                        await repoHandle(line[0], line[1]);
                } catch (e) {
                    console.log(e);
                    break;
                }
        }

    };
};

/**
 * Parse user command input into an array
 * @param {string} shlInput: user command input as string
*/
async function parseLine (shlInput) {
    
    let parseInput = shlInput.toLowerCase();

    parseInput = parseInput.match(/\"(.*)\"|[^ ]+/g);

    if (parseInput.length > 4) {

        console.log(`TOO MANY ARGUMENTS IN COMMAND INPUT: 
                [cmd] [RepositoryName (No Spaces)]`);
    }
    
    return parseInput;
};

function initialization () { //Check for repository json file exists with in VCS installation directory

};
