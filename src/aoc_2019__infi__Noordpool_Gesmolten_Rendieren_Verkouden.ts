import { sprintf } from "sprintf-js";

/*
 * npm install sprintf-js
 * npm install --save-dev @types/sprintf-js
 */

/*
 * --- Infi North Pole Meltdown: Reindeer Catch a Cold ---
 * https://aoc.infi.nl/2019
 * 
 * https://github.com/ea234/Advent_of_Code_2019
 * 
 * Due to climate change, the ice at the North Pole is melting very quickly, and all
 * the reindeer have ended up with wet feet. As a result, they have caught a cold,
 * meaning Santa Claus will have to travel without his reindeer this year. This means
 * that Santa will not be flying through the sky in his sleigh to deliver presents
 * to everyone this Christmas.
 * 
 * Of course, Christmas without presents is unthinkable! That's why Santa has asked
 * his elves to make him a pair of jumping boots. These boots allow him to jump from
 * one apartment building to another, enabling him to travel quickly through the city
 * and still deliver presents to all the children.
 * 
 * Santa had to get used to his new jumping boots and has been practising over the
 * past few months. However, things didn't always go according to plan. Sometimes Santa
 * made a mistake and, rather painfully, landed on the ground instead of on the next
 * apartment building, forcing him to start all over again.
 * 
 * The North Pole also makes use of big data, and the elves have tracked, coded and
 * stored all of Santa's practice journeys.
 * 
 * The big data elves have encoded Santa's movements into 'steps':
 * 
 * - (Rule 1) Before the first step, Santa is standing on the roof of the first apartment building.
 * 
 * - (Rule 2) Each step moves him one position to the right (+1 in the x-coordinate).
 * 
 * - (Rule 3) During each step, Santa can use his jumping boots once.
 * 
 * - (Rule 4) The jumping boots allow Santa to make an additional movement in the positive
 *            x-direction and positive y-direction, where 0 = x + y = 4.
 * 
 * - (Rule 5) If, after moving, Santa is at or above the roof of an apartment building, he lands 
 *            safely on that roof. His new y-coordinate then becomes the height of the roof.
 * 
 * - (Rule 6) If, after moving, Santa is not at or above the roof of an apartment building,
 *            he falls to the ground and the journey fails.
 * 
 * - (Rule 7) Santa is allowed to jump over other buildings, provided that the jump follows
 *            the movement rules.
 * 
 * - (Rule 8) An apartment building always has a width of 1.
 * 
 * Example
 * 
 * Given the following input:
 * 
 * json
 * {
 *   "flats": [[1,4],[3,8],[4,3],[5,7],[7,4],[10,3]],
 *   "jumps": [[2,0],[0,4],[1,0],[0,0]]
 * }
 * 
 * The puzzle is solved in the following way:
 * 
 * - Santa starts on the first apartment building (position x = 1, y = 4).
 * 
 * - During the first step, Santa makes a jump of 2 positions to the right and 0 positions upwards. 
 *   The total movement during the first step is therefore 3 positions to the right and 0 positions upwards.
 * 
 * - After this step, Santa lands on the third apartment building (position x = 4, y = 3). 
 *   During his jump, he passes the second apartment building and lands on the third one.
 * 
 * - During the second step, Santa makes a jump of 0 positions to the right and 4 positions upwards. 
 *   The total movement during the second step is therefore 1 position to the right and 4 positions upwards.
 * 
 * - After this step, Santa lands on the fourth apartment building (position x = 5, y = 7).
 * 
 * - During the third step, Santa makes a jump of 1 position to the right and 0 positions upwards. 
 *   The total movement is therefore 2 positions to the right and 0 positions upwards.
 * 
 * - After this jump, Santa ends up above the fifth apartment building (position x = 7, y = 7), 
 *   but gravity pulls him down onto the roof of the building. His final position is therefore 
 *   the fifth apartment building (position x = 7, y = 4).
 * 
 * - During the fourth step, Santa does not use his jumping boots. 
 *   He therefore only moves 1 position to the right.
 * 
 * - After this step, Santa ends up on the ground and does not reach 
 *   the sixth apartment building (position x = 10, y = 3).
 * 
 * Therefore, the answer to the question "After how many steps does Santa fall to the ground?" is 4 for this input.
 * 
 * After how many steps does Santa fall to the ground?
 * The answer is the step number on which Santa falls to the ground, or 0 if Santa
 * reaches the roof of the last apartment building.
 * 
 * 
 * -----------------------------------------------------------------------------------
 * 
 * X = Flat Number
 * Y = Flat Height
 * 
 * - (Rule 1) Start is at the first flat number 
 * - (Rule 2) Add 1 to the flat number at each step
 *            
 * - Jump     Add the jump instruction ("sprongen") for x and y
 *            x will let santa move forward (never back)
 *            y will increase the current santa height 
 * 
 *            for now, only the x (flat number) is important
 * 
 * - Hashmap  Check the hashmap for a flat number at the current santa x (flat number)
 * 
 *            If there is a flat at that location, than there is a flat height
 *   
 *            If there is not a flat at that location, santa falls down --> END
 * 
 * - Height   If there is a height for flat number, compare it with santas height.
 * 
 *            santa_height >= flat_height     --> santa_height = flat_height
 * 
 *            santa_height < flat_height      --> santa falls down --> END
 * 
 * 
 * Short: go from flat to flat and check that y is always higher or eaqual to the stored height.
 *        increase x, and y should always >= stored height
 * 
 * 
 * 
 * /home/ea234/.nvm/versions/node/v22.23.4/bin/node --experimental-network-inspection ./dist/infi/aoc_2019__infi__Noordpool_Gesmolten_Rendieren_Verkouden.js
 * 
 * Infi Challenge 2019: North Pole Meltdown
 * 
 * Count Flats 6
 * Flat Nr X1 =>  Flat height 4
 * Flat Nr X3 =>  Flat height 8
 * Flat Nr X4 =>  Flat height 3
 * Flat Nr X5 =>  Flat height 7
 * Flat Nr X7 =>  Flat height 4
 * Flat Nr X10 =>  Flat height 3
 * 
 * Count Jumps 4
 * 
 * Start Location => Cur Location X     1, Y     4
 * 
 * Delta X     3, Y     0   => Cur Location X     4, Y     4
 * Delta X     1, Y     4   => Cur Location X     4, Y     8
 * Delta X     2, Y     0   => Cur Location X     5, Y     8
 * Delta X     1, Y     0   => Cur Location X     8, Y     8
 * Delta X     3, Y     0   => Cur Location X     2, Y     8
 * 
 * Result Part 1 = 10
 * Result Part 2 = 0
 * 
 * Infi - End
 */

const FLAT_START    : number = 0;

const FIXED_MOVE_X  : number = 1; // Rule 2

const INDEX_FLAT_X  : number = 0; // = Flat number
const INDEX_FLAT_Y  : number = 1; // = Flat height

const INDEX_MOVE_X  : number = 0; 
const INDEX_MOVE_Y  : number = 1; 

type PropertieMap   = Record< string, number >;

type VectorLocation = [ number, number ];

interface BigDataLog 
{
  flats: VectorLocation[];
  jumps: VectorLocation[];
}


function wl( pString : string ) // wl = short for "writeLog"
{
    console.log( pString );
}


function calcPart01( pJsonString : string, pKnzDebug : boolean = true ) : void 
{
    /*
     * *******************************************************************************************************
     * Creating the data object from json input string
     * *******************************************************************************************************
     */

    const data : BigDataLog = JSON.parse( pJsonString.replace( "sprongen", "jumps" ) );

    /*
     * *******************************************************************************************************
     * Creating a hash-map with the flat x locations as key and the flat y height as value
     * *******************************************************************************************************
     */

    wl( "" );
    wl( "Count Flats " + data.flats.length );

    let map_flats : PropertieMap = {};

    for ( const cur_flat of data.flats ) 
    {
      map_flats[ "X" + cur_flat[ INDEX_FLAT_X ]! ] =  cur_flat[ INDEX_FLAT_Y ]!;
    }

    if ( pKnzDebug )
    {
      for (const [ key, value ] of Object.entries( map_flats ) )
      {
        wl( `Flat Nr ${key} =>  Flat height ${value}` );
      }    
    }

    /*
     * *******************************************************************************************************
     * Doing the movements
     * *******************************************************************************************************
     */

    wl( "" );
    wl( "Count Jumps " + data.jumps.length );

    /*
     * Seperate variable for the length of the move instructions
     */
    let move_instruction_count : number = data!.jumps!.length;

    let move_instruction_index : number = 0;

    /*
     * Total moves, before Santa falls down
     */
    let move_counter        : number = 0;

    let cur_move_location_x : number = data.flats[ FLAT_START ]![ INDEX_FLAT_X ]!;
    let cur_move_location_y : number = data.flats[ FLAT_START ]![ INDEX_FLAT_Y ]!;

    if ( pKnzDebug )
    {
      wl( "" );
      wl( sprintf("Start Location => Cur Location X %5d, Y %5d", cur_move_location_x, cur_move_location_y ) );
      wl( "" );
    }

    let knz_santa_has_fallen_down : boolean = false;

    while ( !knz_santa_has_fallen_down )
    {
      /*
       * Endless loop prevent if
       */
      if ( move_counter >= 10) break;

      move_counter++; // for now this is false to increase the counter here

      /*
       * Get the current move instruction from the data
       */
      let cur_move_instruction : VectorLocation = data.jumps[ move_instruction_index ]!;

      /*
       * Move X (flat number)
       * By applying rule 2, there is always 1 step to the right. 
       * Than applying the right steps from the jump instruction.
       */
      let move_delta_x : number = FIXED_MOVE_X + cur_move_instruction[ INDEX_MOVE_X ]!;

      /*
       * Move Y (flat height)
       * This increases the height of santa
       */
      let move_delta_y : number = cur_move_instruction[ INDEX_MOVE_Y ]!;

      /*
       * Apply the move delta values to the current location values
       */
      cur_move_location_x += move_delta_x;
      cur_move_location_y += move_delta_y;

      /*
       * Do some debug stuff
       */
      wl( sprintf( "Delta X %5d, Y %5d   => Cur Location X %5d, Y %5d", move_delta_x, move_delta_y, cur_move_location_x, cur_move_location_y ) );

      /*
       * Create the location key for inspecting the hashmap
       */
      let hash_map_key = "X" + cur_move_location_x ;

      /*
       * Get the stored VectorLocation from the hashmap key.
       * If there is no value present the variable will be undefined.
       */
      let cur_flat_height_from_hash_map : number =  map_flats[ hash_map_key ] ?? -1;

      if( cur_move_location_y >= cur_flat_height_from_hash_map  ) // Rule 5
      {
        /*
         * If at that location is a value found, adjust the y value
         * to the y value from that location
         */
        cur_move_location_x = cur_flat_height_from_hash_map;

        /*
         * Increase the move counter
         */
        move_counter++;
      }
      else if( cur_flat_height_from_hash_map > 0  ) // Rule 5
      {
        wl( "Error - Flat height > cur height " );

        knz_santa_has_fallen_down = true;
      }
      else
      {
        /*
         * Santa falls down -> End of part 1
         */

        wl( "Error - no location " );

        knz_santa_has_fallen_down = true;
      }

      /*
       * Increase the index for the move instructions
       */
      move_instruction_index++;

      /*
       * Reset the move index, if the value has reached the vector length
       */
      if ( move_instruction_index == move_instruction_count )
      {
        move_instruction_index = 0;
      }
    }

    let result_part_01 : number = move_counter;
    let result_part_02 : number = 0;

    wl( "" );
    wl( "Result Part 1 = " + result_part_01 );
    wl( "Result Part 2 = " + result_part_02 );
}


function getJsonString1() : string 
{
  return `{
      "flats": [[1,4],[3,8],[4,3],[5,7],[7,4],[10,3]],
      "sprongen": [[2,0],[0,4],[1,0],[0,0]]
  }`;
}


function getJsonString2() : string 
{
  return `{
     "flats":[[4,2],[7,4],[8,5],[10,6],[13,7],[16,8],[17,9],[21,10],[26,7],[27,8],[31,2],[34,2],[36,3],[38,5],[41,7],[42,10],[44,10],[49,7],[52,8],[53,10],[57,4],[58,5],[59,6],[62,4]],
     "jumps":[[2,2],[0,1],[1,1],[2,1],[2,1],[0,1],[3,1],[4,0],[0,1],[3,0],[2,0],[1,1],[0,0],[2,2],[0,3],[1,0],[4,0],[2,1],[0,2],[3,0],[0,1],[0,1],[2,0]]
  }`;
}


function getJsonString3() : string 
{
  return `{
      "flats":[[4,2],[5,3],[6,6],[8,7],[10,2],[13,3],[15,6],[19,4],[21,5],[22,7],[23,9],[26,6],[28,6],[31,3],[35,4],[37,5],[38,8],[39,9],[43,5],[48,5],[51,5],[53,7],[55,8],[56,2],[57,4],[61,5]],
      "sprongen":[[0,1],[0,3],[1,1],[1,0],[2,1],[1,3],[3,0],[1,1],[0,2],[0,0],[2,0],[1,0],[2,0],[3,1],[1,1],[0,3],[0,1],[3,0],[4,0],[2,0],[1,2],[1,1],[0,0],[0,2],[3,1]]
  }`;
}


wl( "" );
wl( "Infi Challenge 2019: North Pole Meltdown" );
wl( "" );

calcPart01( getJsonString1(), true );

//calcPart01( getJsonString2(), true );

wl( "" )
wl( "Infi - End " );
