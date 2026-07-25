import { promises as fs } from 'fs';
import * as readline from 'readline';

/*
 * --- Day 16: Flawed Frequency Transmission ---
 * https://adventofcode.com/2019/day/16
 * 
 * https://www.reddit.com/r/adventofcode/comments/ebai4g/2019_day_16_solutions/
 * 
 * /home/ea234/.nvm/versions/node/v20.16.0/bin/node ./dist/day16/day_16__Flawed_Frequency_Transmission.js
 * 
 * Day 16: Flawed Frequency Transmission
 * 
 * Repeat Patterns
 * Repeat pattern for digit nr 0 = 1,0,-1,0,1,0,-1,0,1,0
 * Repeat pattern for digit nr 1 = 0,1,1,0,0,-1,-1,0,0,1
 * Repeat pattern for digit nr 2 = 0,0,1,1,1,0,0,0,-1,-1
 * Repeat pattern for digit nr 3 = 0,0,0,1,1,1,1,0,0,0
 * Repeat pattern for digit nr 4 = 0,0,0,0,1,1,1,1,1,0
 * Repeat pattern for digit nr 5 = 0,0,0,0,0,1,1,1,1,1
 * Repeat pattern for digit nr 6 = 0,0,0,0,0,0,1,1,1,1
 * Repeat pattern for digit nr 7 = 0,0,0,0,0,0,0,1,1,1
 * 
 * Calc Digit Nr 1 = 1 *  1 + 2 *  0 + 3 * -1 + 4 *  0 + 5 *  1 + 6 *  0 + 7 * -1 + 8 *  0 =  -4 = 4
 * Calc Digit Nr 2 = 1 *  0 + 2 *  1 + 3 *  1 + 4 *  0 + 5 *  0 + 6 * -1 + 7 * -1 + 8 *  0 =  -8 = 8
 * Calc Digit Nr 3 = 1 *  0 + 2 *  0 + 3 *  1 + 4 *  1 + 5 *  1 + 6 *  0 + 7 *  0 + 8 *  0 =  12 = 2
 * Calc Digit Nr 4 = 1 *  0 + 2 *  0 + 3 *  0 + 4 *  1 + 5 *  1 + 6 *  1 + 7 *  1 + 8 *  0 =  22 = 2
 * Calc Digit Nr 5 = 1 *  0 + 2 *  0 + 3 *  0 + 4 *  0 + 5 *  1 + 6 *  1 + 7 *  1 + 8 *  1 =  26 = 6
 * Calc Digit Nr 6 = 1 *  0 + 2 *  0 + 3 *  0 + 4 *  0 + 5 *  0 + 6 *  1 + 7 *  1 + 8 *  1 =  21 = 1
 * Calc Digit Nr 7 = 1 *  0 + 2 *  0 + 3 *  0 + 4 *  0 + 5 *  0 + 6 *  0 + 7 *  1 + 8 *  1 =  15 = 5
 * Calc Digit Nr 8 = 1 *  0 + 2 *  0 + 3 *  0 + 4 *  0 + 5 *  0 + 6 *  0 + 7 *  0 + 8 *  1 =   8 = 8
 * 
 * Calc Digit Nr 1 = 4 *  1 + 8 *  0 + 2 * -1 + 2 *  0 + 6 *  1 + 1 *  0 + 5 * -1 + 8 *  0 =   3 = 3
 * Calc Digit Nr 2 = 4 *  0 + 8 *  1 + 2 *  1 + 2 *  0 + 6 *  0 + 1 * -1 + 5 * -1 + 8 *  0 =   4 = 4
 * Calc Digit Nr 3 = 4 *  0 + 8 *  0 + 2 *  1 + 2 *  1 + 6 *  1 + 1 *  0 + 5 *  0 + 8 *  0 =  10 = 0
 * Calc Digit Nr 4 = 4 *  0 + 8 *  0 + 2 *  0 + 2 *  1 + 6 *  1 + 1 *  1 + 5 *  1 + 8 *  0 =  14 = 4
 * Calc Digit Nr 5 = 4 *  0 + 8 *  0 + 2 *  0 + 2 *  0 + 6 *  1 + 1 *  1 + 5 *  1 + 8 *  1 =  20 = 0
 * Calc Digit Nr 6 = 4 *  0 + 8 *  0 + 2 *  0 + 2 *  0 + 6 *  0 + 1 *  1 + 5 *  1 + 8 *  1 =  14 = 4
 * Calc Digit Nr 7 = 4 *  0 + 8 *  0 + 2 *  0 + 2 *  0 + 6 *  0 + 1 *  0 + 5 *  1 + 8 *  1 =  13 = 3
 * Calc Digit Nr 8 = 4 *  0 + 8 *  0 + 2 *  0 + 2 *  0 + 6 *  0 + 1 *  0 + 5 *  0 + 8 *  1 =   8 = 8
 * 
 * Calc Digit Nr 1 = 3 *  1 + 4 *  0 + 0 * -1 + 4 *  0 + 0 *  1 + 4 *  0 + 3 * -1 + 8 *  0 =   0 = 0
 * Calc Digit Nr 2 = 3 *  0 + 4 *  1 + 0 *  1 + 4 *  0 + 0 *  0 + 4 * -1 + 3 * -1 + 8 *  0 =  -3 = 3
 * Calc Digit Nr 3 = 3 *  0 + 4 *  0 + 0 *  1 + 4 *  1 + 0 *  1 + 4 *  0 + 3 *  0 + 8 *  0 =   4 = 4
 * Calc Digit Nr 4 = 3 *  0 + 4 *  0 + 0 *  0 + 4 *  1 + 0 *  1 + 4 *  1 + 3 *  1 + 8 *  0 =  11 = 1
 * Calc Digit Nr 5 = 3 *  0 + 4 *  0 + 0 *  0 + 4 *  0 + 0 *  1 + 4 *  1 + 3 *  1 + 8 *  1 =  15 = 5
 * Calc Digit Nr 6 = 3 *  0 + 4 *  0 + 0 *  0 + 4 *  0 + 0 *  0 + 4 *  1 + 3 *  1 + 8 *  1 =  15 = 5
 * Calc Digit Nr 7 = 3 *  0 + 4 *  0 + 0 *  0 + 4 *  0 + 0 *  0 + 4 *  0 + 3 *  1 + 8 *  1 =  11 = 1
 * Calc Digit Nr 8 = 3 *  0 + 4 *  0 + 0 *  0 + 4 *  0 + 0 *  0 + 4 *  0 + 3 *  0 + 8 *  1 =   8 = 8
 * 
 * Calc Digit Nr 1 = 0 *  1 + 3 *  0 + 4 * -1 + 1 *  0 + 5 *  1 + 5 *  0 + 1 * -1 + 8 *  0 =   0 = 0
 * Calc Digit Nr 2 = 0 *  0 + 3 *  1 + 4 *  1 + 1 *  0 + 5 *  0 + 5 * -1 + 1 * -1 + 8 *  0 =   1 = 1
 * Calc Digit Nr 3 = 0 *  0 + 3 *  0 + 4 *  1 + 1 *  1 + 5 *  1 + 5 *  0 + 1 *  0 + 8 *  0 =  10 = 0
 * Calc Digit Nr 4 = 0 *  0 + 3 *  0 + 4 *  0 + 1 *  1 + 5 *  1 + 5 *  1 + 1 *  1 + 8 *  0 =  12 = 2
 * Calc Digit Nr 5 = 0 *  0 + 3 *  0 + 4 *  0 + 1 *  0 + 5 *  1 + 5 *  1 + 1 *  1 + 8 *  1 =  19 = 9
 * Calc Digit Nr 6 = 0 *  0 + 3 *  0 + 4 *  0 + 1 *  0 + 5 *  0 + 5 *  1 + 1 *  1 + 8 *  1 =  14 = 4
 * Calc Digit Nr 7 = 0 *  0 + 3 *  0 + 4 *  0 + 1 *  0 + 5 *  0 + 5 *  0 + 1 *  1 + 8 *  1 =   9 = 9
 * Calc Digit Nr 8 = 0 *  0 + 3 *  0 + 4 *  0 + 1 *  0 + 5 *  0 + 5 *  0 + 1 *  0 + 8 *  1 =   8 = 8
 * 
 * Input 12345678 after 4 phases 0,1,0,2,9,4,9,8
 * 
 * 24176176
 * 73745418
 * 52432133
 * 
 * 
 * Result Part 1 = 89576828
 * Result Part 2 = 0
 * 
 */

type RepeatType = Record< number, number[] >;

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


function getRepeatType( pInputVector : number[], pKnzDebug : boolean ) : RepeatType
{
    let repeat_vectors : RepeatType = {};

    let repeat_pattern : number[] = [ 0, 1, 0, -1 ];

    for ( let digit_nr_out : number = 1; digit_nr_out <= pInputVector.length; digit_nr_out++ )
    {
        let vector_cur  : number[] = [ ...pInputVector ];
        let vector_idx  : number = 0;
        let repeat_idx  : number = 0;
        let repeat_nr   : number = 0;
        let skip_marker : number = 1;

        for ( let round_repeat : number = 1; round_repeat <= pInputVector.length + 3; round_repeat++ )
        {
            if ( skip_marker === 1)
            {
                skip_marker = 0;
            }
            else
            {
                vector_cur[ vector_idx ] = repeat_pattern[ repeat_idx ]!;

                vector_idx++;
            }

            repeat_nr++;

            if ( repeat_nr === digit_nr_out )
            {
                repeat_nr = 0;
                
                repeat_idx++;

                if ( repeat_idx === repeat_pattern.length )
                {
                    repeat_idx = 0;
                }
            }
        }

        repeat_vectors[ digit_nr_out - 1 ] = vector_cur;
    }

    if ( pKnzDebug )
    {
        wl( "" );
        wl( "Repeat Patterns" );

        for ( let digit_nr_out : number = 0; digit_nr_out < 8; digit_nr_out++ )
        {
            wl( "Repeat pattern for digit nr " + digit_nr_out + " = " + repeat_vectors[ digit_nr_out ] );
        }

        wl( "" );
    }

    return repeat_vectors;
}


function calcOutputVector( pInputVector : number[], pRepeatType : RepeatType, pCalculateXPhases : number, pKnzDebug : boolean ) : number[]
{
    let output_signal : number[] = [ ...pInputVector ];

    /*
     * Outer loop for number of phases
     */
    for ( let phase_nr : number = 0; phase_nr < pCalculateXPhases; phase_nr++ )
    {
        /*
         * Get the input values from the last output values 
         */
        let x_input_signal : number[] = [ ...output_signal ];

        /*
         * Calculate each output position
         */
        for ( let outp_idx = 0; outp_idx < x_input_signal.length; outp_idx++ )
        {
            /*
             * Get the repeat vector for the current output position
             */
            let cur_repeat_vector : number[] = pRepeatType[ outp_idx ]!;

            let dbg_str : string = ( outp_idx + 1 ) + " = ";

            /*
             * Set the current output digit to 0
             */
            output_signal[ outp_idx ]! = 0;

            /*
             * Calculate the current output digits
             */
            for ( let calc_idx = 0; calc_idx < x_input_signal.length; calc_idx++ )
            {
                output_signal[ outp_idx ]! += x_input_signal[ calc_idx ]! * cur_repeat_vector[ calc_idx ]!;

                if ( pKnzDebug )
                {
                    dbg_str += ( calc_idx === 0 ? "" : " + " ) + x_input_signal[ calc_idx ]! + " * " + padL( cur_repeat_vector[ calc_idx ]!, 2 );
                }
            }

            if ( pKnzDebug ) dbg_str += " = " + padL( output_signal[ outp_idx ]!, 3 );

            /*
             * Only the ones digit is kept: 38 becomes 8, -17 becomes 7
             */
            output_signal[ outp_idx ]! = Math.abs( output_signal[ outp_idx ]! ) % 10;

            if ( pKnzDebug )
            {
                dbg_str += " = " + output_signal[ outp_idx ];

                wl( "Calc Digit Nr " + dbg_str );
            }
        }
        
        if ( pKnzDebug ) wl( "" );
    }

    return output_signal;
}


function calcX( pInput : string, pCalculateXPhases : number, pKnzDebug : boolean ) : string
{
    let input_signal : number[] = Array.from( pInput, Number );

    let repeat_type  : RepeatType = getRepeatType( input_signal, pKnzDebug );

    let out_vector   : number[]   = calcOutputVector( input_signal, repeat_type, pCalculateXPhases, pKnzDebug );

    if ( pKnzDebug )
    {
        if ( pInput.length < 50 )
        {
            wl( "Input " + pInput + " after " + pCalculateXPhases + " phases " + out_vector );
        }
        else 
        {
            wl( "Ausgabe = " + out_vector );
        }
    }

    return out_vector.slice( 0, 8 ).join( "" );
}


function calcArray( pArray : string[], pKnzDebug : boolean = true ) : void 
{
    let result_part_01 : string = calcX( pArray[0]!, 100, false );
    let result_part_02 : number = 0;

    wl( "" );
    wl( "Result Part 1 = " + result_part_01 );
    wl( "Result Part 2 = " + result_part_02 );
}


async function readFileLines() : Promise<string[]> 
{
    const filePath: string = "/mnt/hd4tbb/daten/zdownload/advent_of_code_2019__day16_input.txt";

    const lines: string[] = [];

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

        calcArray( arrFromFile, true );
    } )();
}


wl( "" );
wl( "Day 16: Flawed Frequency Transmission" );
wl( "" );

calcX( "12345678", 4, true );

wl( calcX( "80871224585914546619083218645595", 100, false ) ); // 24176176
wl( calcX( "19617804207202209144916044189917", 100, false ) ); // 73745418
wl( calcX( "69317163492948606335995924319873", 100, false ) ); // 52432133

checkReaddatei();

wl( "" )
wl( "Day 16 - End " );
