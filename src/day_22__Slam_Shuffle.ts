import { promises as fs } from 'fs';
import * as readline from 'readline';

/*
 * --- Day 22: Slam Shuffle ---
 * https://adventofcode.com/2019/day/23
 * 
 * https://www.reddit.com/r/adventofcode/comments/ee0rqi/2019_day_22_solutions/
 * 
 */

function wl( pString : string ) // wl = short for "writeLog"
{
    console.log( pString );
}


function padL( pInput : string | number, pPadLeft : number ) : string 
{
    let str_result : string = pInput.toString();

    while ( str_result.length < pPadLeft )
    { 
        str_result = " " + str_result;
    }

    return str_result;
}


function dealIntoNewStack( pDeckRead : number[], pDeckWrite : number[] ) : void
{
    wl( "deal into new stack" );

    let index_deck_read  : number = 0;
    let index_deck_write : number = pDeckRead.length - 1;

    while ( index_deck_write >= 0 )
    {
        pDeckWrite[ index_deck_write ] = pDeckRead[ index_deck_read ]!;

        index_deck_write--;
        index_deck_read++;
    }
}


function cutNCards( pDeckRead : number[], pDeckWrite : number[], pAmountCutCards : number ) : void
{
    wl( "cut n cards " + pAmountCutCards );

    if ( pAmountCutCards > 0 )
    {
        let index_deck_read  : number = pAmountCutCards  - 1;
        let index_deck_write : number = pDeckRead.length - 1;

        while ( index_deck_read >= 0 )
        {
            pDeckWrite[ index_deck_write ] = pDeckRead[ index_deck_read ]!;

            index_deck_write--;
            index_deck_read--;
        }

        index_deck_read = pDeckRead.length - 1;

        while ( index_deck_write >= 0 )
        {
            pDeckWrite[ index_deck_write ] = pDeckRead[ index_deck_read ]!;

            index_deck_write--;
            index_deck_read--;
        }
    }
    else
    {
        let abs_amout        : number = Math.abs( pAmountCutCards );
        let index_cut        : number = ( pDeckRead.length  ) - abs_amout;
        let index_deck_read  : number = index_cut;
        let index_deck_write : number = 0;

        while ( index_deck_write < abs_amout )
        {
            pDeckWrite[ index_deck_write ] = pDeckRead[ index_deck_read ]!;

            index_deck_write++;
            index_deck_read++;
        }

        index_deck_read = 0;

        while ( index_deck_read < index_cut )
        {
            pDeckWrite[ index_deck_write ] = pDeckRead[ index_deck_read ]!;

            index_deck_write++;
            index_deck_read++;
        }
    }
}

function dealWithIncrementN( pDeckRead : number[], pDeckWrite : number[], pIncrement : number ) : void
{
    wl( "deal with increment " + pIncrement );

    let len_count        : number = pDeckWrite.length;
    let index_deck_read  : number = 0;
    let index_deck_write : number = 0;

    while ( index_deck_read < len_count )
    {
        pDeckWrite[ index_deck_write ] = pDeckRead[ index_deck_read ]!;

        index_deck_read++;

        index_deck_write += pIncrement;

        if ( index_deck_write >= len_count )
        {
            index_deck_write -= len_count;
        }
    }
}


function calcArray( pArray : string[], pNumberOfCards : number, pKnzDebug : boolean = true ) : void 
{
    wl( "" );
    wl( "------------------------------------------------------------------" );

    let deck_read  : number[] = Array.from( { length: pNumberOfCards }, ( _, i ) => i );

    let deck_write : number[] = Array.from( { length: pNumberOfCards }, ( _, i ) => i );

    let deck_temp  : number[] = [];

    for ( const cur_input_str of pArray ) 
    {
        deck_temp = deck_read;

        deck_read = deck_write;

        deck_write = deck_temp;

        if ( cur_input_str.startsWith( "cut" ) )
        {
            cutNCards( deck_read, deck_write, Number( cur_input_str.substring( 4 ) ) );
        }
        else if ( cur_input_str.startsWith( "deal with increment" ) )
        {
            dealWithIncrementN( deck_read, deck_write, Number( cur_input_str.substring( 20 ) ) );
        }
        else if ( cur_input_str.startsWith( "deal into new stack" ) )
        {
            dealIntoNewStack( deck_read, deck_write );
        }
    }

    let result_part_01 : number = 0;

    while ( ( result_part_01 < pNumberOfCards) && ( deck_write[ result_part_01 ] !== 2019 ) ) 
    {
        result_part_01++;
    }

    wl( "" );
    wl( "Result Part 1 = " + result_part_01 );
    wl( "Result Part 2 = " );
}


async function readFileLines() : Promise<string[]> 
{
    const filePath : string = "/mnt/hd4tbb/daten/zdownload/advent_of_code_2019__day22_input.txt";

    const lines : string[] = [];

    const fileStream = await fs.open( filePath, 'r' ).then( handle => handle.createReadStream() );

    const rl = readline.createInterface( { input: fileStream, crlfDelay: Infinity } );

    for await ( const line of rl ) 
    {
        lines.push( line );
    }

    rl.close();

    fileStream.destroy();

    return lines;
}


function checkReaddatei() : void 
{
    ( async () => {

        const arrFromFile = await readFileLines();

        calcArray( arrFromFile, 10_007, false );
    } )();
}


wl( "" );
wl( "--- Day 22: Slam Shuffle ---" );
wl( "" );

checkReaddatei();

wl( "" )
wl( "Day 22 - End " );
