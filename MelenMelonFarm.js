/* ----------------------------------------
   |           MELEN MELON FARM           |
   |                                      |
   |         made by ChloeForSure         |
   ----------------------------------------
*/

/* ---------------------------------------
   CONFIG VARIABLES, USER SHOULD CHANGE THESE
   ---------------------------------------
*/

//What fps you want your game to return to after the farm is done
const fpsWhenDone = 60;

//Food that you want to eat, and how many hunger it restores (one icon is 2)
const foodId = "minecraft:cooked_porkchop";
const foodRestore = 8;

//Durability threshold where you want to change axes. It's recommended that you keep this at 14
const durabilityThreshold = 14;

/* ---------------------------------------
   CONFIG VARIABLES, DO NOT TOUCH UNLESS YOU KNOW WHAT YOU ARE DOING
   ---------------------------------------
*/

//inventory and tool setup
const toolSlot = 1;
const foodSlot = 9;
const toolId = "minecraft:diamond_axe"

// for these, put the exact coords of the furthest blocks of the FARM PLOT area as they would show up in F3
// take the full value and truncate it (e.g. -33.6 would be -33, ignore the "rounded" values)
const xWest = 6251;
const xEast = 6510;
const zSouth = 903;
const zNorth = 776;

// x coord of the easternmost and westernmost melons in a row in the west farm
const WestFarmXRowWest = 6251;
const WestFarmXRowEast = 6378;

// x coord of the easternmost and westernmost melons in a row in the eastern farm
const EastFarmXRowWest = 6383;
const EastFarmXRowEast = 6510;

// z coord of the northernmost row
const ZRowSouth = 902;

//Number of rows on a floor (A row is two melons wide!)
const rowsPerFloor = 32;

//Gap in blocks between two rows
const rowGaps = 2;

//Lodestone coords
const lodestoneBlock = [6380, 840];
//The block from which the bot should open the door
const insideBunkerDoorOpenBlock = [6377,840]
//The coords of the compactor input chest. For better accuracy, use the middle of the block (adding .5 to each coord)
const compactorChestCoords = [6375.5,56.5,841.5]

const groundFloory = 67;

//The number of 50 ms blocks that needs to pass while stationary to be deemed stuck.
const unstuck_counter_length = 3;
const unstuck_walkback_time=8;

const report_group = "Exilus_Farm"

//setup
let griefYThresh;
let jumpcancelYlevel;
const startTime = Date.now();
let melonsHarvested = 0;
const melonSlotsPerRow = Math.ceil((Math.max(WestFarmXRowEast-WestFarmXRowWest+1,EastFarmXRowEast-EastFarmXRowWest+1)*2)/64)

/* ---------------------------------------
   JSMACRO VARIABLES
   ---------------------------------------
*/

let p = Player.getPlayer();
let i = Player.openInventory();
let k = KeyBind;
let c = Client;

/* ---------------------------------------
   FUNCTIONS
   ---------------------------------------
*/

function walkTo(x, z) {
    let clampedX;
    if (x < xWest) {
        clampedX = xWest + 1;
    } else if (x > xEast) {
        clampedX = xEast;
    } else {
        clampedX = x;
    }
    const targetX = (clampedX >= 0) ? clampedX + 0.5 : clampedX - 0.5;
    const targetZ = (z >= 0) ? z + 0.5 : z - 0.5;
    let tries = 0;
    do {
        KeyBind.keyBind("key.forward", true);
        lookAtCenter(clampedX, Player.getPlayer().getY() + 1.62, z);
        if (Player.getPlayer().getY() < griefYThresh) {
            Chat.log(`Grief Y Threshold ${griefYThresh}`);
            KeyBind.keyBind("key.forward", false);
            Chat.log("Bot fell through floor! Farm is not intact as expected! Logging out.");
            Client.waitTick(10);
            return false;
        }
        if (Player.getPlayer().getY() > jumpcancelYlevel) {
            Chat.log(`Jump interrupt ${griefYThresh}`);
            KeyBind.keyBind("key.forward", false);
            Chat.log("Bot interrupted by jumping.");
            Client.waitTick(10);
            return false;
        }
        Client.waitTick();
    } while (Math.abs(Player.getPlayer().getX() - targetX) > 0.075 || Math.abs(Player.getPlayer().getZ() - targetZ) > 0.075);
    KeyBind.keyBind("key.forward", false);
    return true;
}

function sprintTo(x, z) {
    let clampedX;
    if (x < xWest) {
        clampedX = xWest + 1;
    } else if (x > xEast) {
        clampedX = xEast;
    } else {
        clampedX = x;
    }
    const targetX = (clampedX >= 0) ? clampedX + 0.5 : clampedX - 0.5;
    const targetZ = (z >= 0) ? z + 0.5 : z - 0.5;
    let tries = 0;
    do {
        KeyBind.keyBind("key.forward", true);
        KeyBind.keyBind("key.sprint", true);
        lookAtCenter(clampedX, Player.getPlayer().getY() + 1.62, z);
        if (Player.getPlayer().getY() < griefYThresh) {
            Chat.log(`Grief Y Threshold ${griefYThresh}`);
            KeyBind.keyBind("key.forward", false);
            KeyBind.keyBind("key.sprint", false);
            Chat.log("Bot fell through floor! Farm is not intact as expected! Logging out.");
            Client.waitTick(10);
            return false;
        }
        if (Player.getPlayer().getY() > jumpcancelYlevel) {
            Chat.log(`Jump interrupt ${griefYThresh}`);
            KeyBind.keyBind("key.forward", false);
            KeyBind.keyBind("key.sprint", false);
            Chat.log("Bot interrupted by jumping.");
            Client.waitTick(10);
            return false;
        }
        Client.waitTick();
    } while (Math.abs(Player.getPlayer().getX() - targetX) > 0.075 || Math.abs(Player.getPlayer().getZ() - targetZ) > 0.075);
    KeyBind.keyBind("key.forward", false);
    KeyBind.keyBind("key.sprint", false);
    return true;
}

function walkToNoInterrupt(x, z) {
    let clampedX;
    if (x < xWest) {
        clampedX = xWest + 1;
    } else if (x > xEast) {
        clampedX = xEast;
    } else {
        clampedX = x;
    }
    const targetX = (clampedX >= 0) ? clampedX + 0.5 : clampedX - 0.5;
    const targetZ = (z >= 0) ? z + 0.5 : z - 0.5;
    let tries = 0;
    do {
        KeyBind.keyBind("key.forward", true);
        lookAtCenter(clampedX, Player.getPlayer().getY() + 1.62, z);
        Client.waitTick();
    } while (Math.abs(Player.getPlayer().getX() - targetX) > 0.075 || Math.abs(Player.getPlayer().getZ() - targetZ) > 0.075);
    KeyBind.keyBind("key.forward", false);
}

function walkToPrecise(x, z) {
    let clampedX;
    if (x < xWest) {
        clampedX = xWest + 1;
    } else if (x > xEast) {
        clampedX = xEast;
    } else {
        clampedX = x;
    }
    const targetX = (clampedX >= 0) ? clampedX + 0.5 : clampedX - 0.5;
    const targetZ = (z >= 0) ? z + 0.5 : z - 0.5;
    do {
        KeyBind.keyBind("key.forward", true);
        lookAtCenter(clampedX, Player.getPlayer().getY() + 1.27, z);
        if (Player.getPlayer().getY() < griefYThresh) {
            Chat.log(`Grief Y Threshold ${griefYThresh}`);
            KeyBind.keyBind("key.sneak", false);
            KeyBind.keyBind("key.forward", false);
            Chat.log("Bot fell through floor! Farm is not intact as expected! Logging out.");
            Client.waitTick(10);
            return false;
        }
        if (Player.getPlayer().getY() > jumpcancelYlevel) {
            Chat.log(`Jump interrupt ${griefYThresh}`);
            KeyBind.keyBind("key.sneak", false);
            KeyBind.keyBind("key.forward", false);
            Chat.log("Bot interrupted by jumping.");
            Client.waitTick(10);
            return false;
        }
        Client.waitTick();
        if (Math.abs(Player.getPlayer().getX() - targetX) < 1 && Math.abs(Player.getPlayer().getZ() - targetZ) < 1) {
            KeyBind.keyBind("key.sneak", true);
        }
    } while (Math.abs(Player.getPlayer().getX() - targetX) > 0.075 || Math.abs(Player.getPlayer().getZ() - targetZ) > 0.075);
    KeyBind.keyBind("key.forward", false);
    Time.sleep(30);
    KeyBind.keyBind("key.sneak", false);
    return true;
}

function walkToPreciseNoInterrupt(x, z) {
    let clampedX;
    if (x < xWest) {
        clampedX = xWest + 1;
    } else if (x > xEast) {
        clampedX = xEast;
    } else {
        clampedX = x;
    }
    const targetX = (clampedX >= 0) ? clampedX + 0.5 : clampedX - 0.5;
    const targetZ = (z >= 0) ? z + 0.5 : z - 0.5;
    do {
        KeyBind.keyBind("key.forward", true);
        lookAtCenter(clampedX, Player.getPlayer().getY() + 1.27, z);
        Client.waitTick();
        if (Math.abs(Player.getPlayer().getX() - targetX) < 1 && Math.abs(Player.getPlayer().getZ() - targetZ) < 1) {
            KeyBind.keyBind("key.sneak", true);
        }
    } while (Math.abs(Player.getPlayer().getX() - targetX) > 0.075 || Math.abs(Player.getPlayer().getZ() - targetZ) > 0.075);
    KeyBind.keyBind("key.forward", false);
    Time.sleep(30);
    KeyBind.keyBind("key.sneak", false);
    return true;
}


function lookAtCenter(x, y, z) {
    let tx = (x >= 0) ? x + 0.5 : x - 0.5;
    let tz = (z >= 0) ? z + 0.5 : z - 0.5;
    p.lookAt(tx, y, tz);
}

function leaveBunker(){
    walkToPreciseNoInterrupt(insideBunkerDoorOpenBlock[0],insideBunkerDoorOpenBlock[1]);
    Time.sleep(100);
    p.lookAt(-90,-17)
    Time.sleep(300);
    KeyBind.keyBind(`key.use`, true);
    Time.sleep(30);
    KeyBind.keyBind(`key.use`, false);
    Time.sleep(100);
    walkToNoInterrupt(lodestoneBlock[0],lodestoneBlock[1]);
    Time.sleep(300);
    KeyBind.keyBind(`key.jump`, true);
    Time.sleep(50);
    KeyBind.keyBind(`key.jump`, false);
    Time.sleep(1000);
}

function enterBunker(){
    walkTo(lodestoneBlock[0],lodestoneBlock[1]);
    Time.sleep(500);
    KeyBind.keyBind(`key.sneak`, true);
    Time.sleep(50);
    KeyBind.keyBind(`key.sneak`, false);
    Time.sleep(300);
    p.lookAt(0,90);
    Time.sleep(300);
    KeyBind.keyBind(`key.use`, true);
    Time.sleep(30);
    KeyBind.keyBind(`key.use`, false);
    Time.sleep(100);
    walkToNoInterrupt(insideBunkerDoorOpenBlock[0],insideBunkerDoorOpenBlock[1]);
    Time.sleep(100);

}

function dumpCrops(returnToFarm) {
    enterBunker();
    p.lookAt(compactorChestCoords[0],compactorChestCoords[1],compactorChestCoords[2]);
    Time.sleep(300);
    KeyBind.keyBind(`key.use`, true);
    Time.sleep(30);
    KeyBind.keyBind(`key.use`, false);
    c.waitTick(5)
    //Chat.log("dumping crops :)");
    let chestInv = Player.openInventory()
    let slots = chestInv.getSlots('main', 'hotbar', 'offhand');

    for (const slot of slots) {
        if (chestInv.getSlot(slot).getItemId() == "minecraft:melon") {
            melonsHarvested += chestInv.getSlot(slot).getCount();
            chestInv.quick(slot);
            Client.waitTick();
        }
    }
    chestInv.close();
    c.waitTick(5)
    if(returnToFarm){
        leaveBunker();
    }
}

function checkTool(){
    if((i.getSlot(toolSlot+35).getDurability()<=durabilityThreshold)||(i.getSlot(toolSlot+35).getItemId()!==toolId)){
        return toolChange();
    }
    return true;
}

function toolChange(){
    let toolList = i.findItem(toolId);
    for(let j = 0; j < toolList.length;j++){
        if(i.getSlot(toolList[j]).getDurability()>durabilityThreshold){
            if(toolList[j] == toolSlot+35){
                return true;
            }
            i.click(toolList[j]);
            Time.sleep(30);
            i.click(toolSlot+35);
            Time.sleep(30);
            i.click(toolList[j])
            Time.sleep(30);
            return true
        }
    }
    Chat.log("Not enough axe durability. Interrupting")
    return false
}

function eat(){
    if(Player.getPlayer().getFoodLevel()<=20-foodRestore){
        KeyBind.keyBind(`key.hotbar.${foodSlot}`, true);
        Time.sleep(30);
        KeyBind.keyBind(`key.hotbar.${foodSlot}`, false);
        KeyBind.keyBind(`key.use`, true);
        Time.sleep(2000);
        KeyBind.keyBind(`key.use`, false);
        return foodRestock();
    }
    return true
}

function foodRestock(){
    let foodList = i.findItem(foodId);
    if(foodList.length == 0){
        Chat.log("Not enough food. Interrupting");
        return false;
    }
    if(foodList[0] == foodSlot+35){
        return true;
    }
    i.click(foodList[0]);
    Time.sleep(30);
    i.click(foodSlot+35);
    Time.sleep(30);
    i.click(foodList[0]);
    Time.sleep(30);
    return true
}

function harvestHalfRow(dir,targetx) {
    let unstuck=false;
    let unstuck_counter = 0;
    let unstuck_timer = 0;
    let prev_pos = Player.getPlayer().getX();
    Player.getPlayer().lookAt(dir, 21);
    Time.sleep(50);
    while (Math.trunc(Player.getPlayer().getX()) !== targetx) {
        if (i.getSlot(i.getSelectedHotbarSlotIndex()+36).getDurability()<=durabilityThreshold){
            Chat.log(`Switching to next tool`)
            KeyBind.keyBind("key.attack", false);
            KeyBind.keyBind("key.back",false);
            KeyBind.keyBind("key.forward", false);
            KeyBind.keyBind("key.sprint", false);
            if(!toolChange()){
                return false;
            }
            KeyBind.keyBind(`key.hotbar.${toolSlot}`, true);
            Time.sleep(30);
            KeyBind.keyBind(`key.hotbar.${toolSlot}`, false);
        }
        if(prev_pos == Player.getPlayer().getX() && !unstuck){
            unstuck_counter+=1;
            if(unstuck_counter == unstuck_counter_length){
                unstuck = true;
                unstuck_counter=0;
                unstuck_timer = unstuck_walkback_time;
            }
        }else{
            unstuck_counter = 0;
        }
        prev_pos = Player.getPlayer().getX();
        if(unstuck){
            KeyBind.keyBind("key.back",true);
            KeyBind.keyBind("key.forward", false);
            KeyBind.keyBind("key.sprint", false);
            unstuck_timer-=1;
            if(unstuck_timer == 0){
                unstuck = false
            }
        }else {
            KeyBind.keyBind("key.back",false);
            KeyBind.keyBind("key.forward", true);
            KeyBind.keyBind("key.sprint", true);
        }
        Player.getPlayer().lookAt(dir, 21);
        if (Math.abs (Player.getPlayer().getZ() - targetx) > 2) {
            KeyBind.keyBind("key.attack", true);
        } else{
            KeyBind.keyBind("key.attack", false);
        }
        Time.sleep(50)
        
        // check to make sure we have not fallen (floor grief check)
        if (Player.getPlayer().getY() < griefYThresh) {
            Chat.log(`Grief Y Threshold ${griefYThresh}`);
            KeyBind.keyBind("key.attack", false);
            KeyBind.keyBind("key.forward", false);
            KeyBind.keyBind("key.back",false);
            KeyBind.keyBind("key.sprint", false);
            Chat.log("Bot fell through floor! Farm is not intact as expected! Logging out.");
            Client.waitTick(10);
            return false;
        }
        if (Player.getPlayer().getY() > jumpcancelYlevel) {
            Chat.log(`Jump interrupt ${griefYThresh}`);
            KeyBind.keyBind("key.attack", false);
            KeyBind.keyBind("key.forward", false);
            KeyBind.keyBind("key.back",false);
            KeyBind.keyBind("key.sprint", false);
            Chat.log("Bot interrupted by jumping.");
            Client.waitTick(10);
            return false;
        }
    }
    KeyBind.keyBind("key.forward", false);
    KeyBind.keyBind("key.sprint", false);
    KeyBind.keyBind("key.attack", false);
    KeyBind.keyBind("key.back",false);
    return true;
}
function harvestRowWest(z) {
    if (!harvestHalfRow(90,WestFarmXRowWest)){
        return false;
    }
    p.lookAt(180,60);
    KeyBind.keyBind("key.attack", true);
    c.waitTick(3);
    KeyBind.keyBind("key.attack", false);
    c.waitTick(2);

    if(!walkToPrecise(WestFarmXRowWest,z-1)){
        return false;
    }
    if (!harvestHalfRow(-90,WestFarmXRowEast)){
        return false;
    }
    eat()
    if(!sprintTo(WestFarmXRowWest,z-1)){
        return false
    }
    if(!walkTo(WestFarmXRowWest,z)){
        return false
    }
    if(!sprintTo(WestFarmXRowEast+1,z)){
        return false
    }
    if(!sprintTo(WestFarmXRowEast+1,z-1)){
        return false
    }
    eat()
    return true
}

function harvestRowEast(z) {
    if (!harvestHalfRow(-90,EastFarmXRowEast)){
        return false;
    }
    p.lookAt(180,60);
    KeyBind.keyBind("key.attack", true);
    c.waitTick(3);
    KeyBind.keyBind("key.attack", false);
    c.waitTick(2);

    if(!walkToPrecise(EastFarmXRowEast,z-1)){
        return false;
    }
    if (!harvestHalfRow(90,EastFarmXRowWest)){
        return false;
    }
    eat()
    if(!sprintTo(EastFarmXRowEast,z-1)){
        return false
    }
    if(!walkTo(EastFarmXRowEast,z)){
        return false
    }
    if(!sprintTo(EastFarmXRowWest-1,z)){
        return false
    }
    if(!sprintTo(EastFarmXRowWest-1,z-1)){
        return false
    }
    eat()
    return true
}

function harvestFarm(y,rowstart,skipWestSide) {
    griefYThresh = y-1
    jumpcancelYlevel = y
    KeyBind.keyBind(`key.hotbar.${toolSlot}`, true);
    Time.sleep(30);
    KeyBind.keyBind(`key.hotbar.${toolSlot}`, false);
    for(let i = rowstart; i < rowsPerFloor; i++){
        eat();
        if(!skipWestSide){
            if(!walkToPrecise(WestFarmXRowEast+1,ZRowSouth-(i*(2+rowGaps)))){
                return false;
            }
            if(!(harvestRowWest(ZRowSouth-(i*(2+rowGaps))))){
                return false;
            }
            if(countFreeSlots()<melonSlotsPerRow){
                dumpCrops(true);
            }
        }
        if(!walkToPrecise(EastFarmXRowWest-1,ZRowSouth-(i*(2+rowGaps)))){
            return false;
        }
        if(!(harvestRowEast(ZRowSouth-(i*(2+rowGaps))))){
            return false;
        }
        if(countFreeSlots()<melonSlotsPerRow){
            dumpCrops(true);
        }
        skipWestSide = false;

    }
    dumpCrops(false)
    return true;
}

function getFloor(y){
    return Math.trunc((y-groundFloory)/4)
}

function getRow(z){
    return Math.trunc((ZRowSouth-z+1)/(2+rowGaps))
}

function checkSide(x){
    return (((WestFarmXRowEast+EastFarmXRowWest)/2)<=x)
}

function countFreeSlots(){
    const slots = i.getSlots('main', 'hotbar');
    let freeSlotCount = 0;
    for (const slot of slots) {
        if (i.getSlot(slot).getItemId() == "minecraft:air") {
            freeSlotCount++;
        }
    }
    return freeSlotCount;
}

function start(){
    let startRow=getRow(Math.trunc(p.getZ()));
    let skipWest = checkSide(p.getX())
    Chat.say(`/g ${report_group}`)
    if(p.getY()<groundFloory-1){
        Chat.log(`Starting from the bunker floor`);
        Chat.say(`Melen melon farm started from the bunker`);
        startRow = 0;
        skipWest = false;
        if(Math.trunc(p.getX())==lodestoneBlock[0] && Math.trunc(p.getZ())==lodestoneBlock[1]){
            KeyBind.keyBind(`key.jump`, true);
            Time.sleep(50);
            KeyBind.keyBind(`key.jump`, false);
            Time.sleep(1000);
        }else{
            leaveBunker();
        }
    } else{
        if(skipWest){
            Chat.say(`Melen melon farm started from row ${startRow}, East side`);
        } else{
            Chat.say(`Melen melon farm started from row ${startRow}, West side`);
        }
    }
    KeyBind.keyBind(`key.hotbar.${toolSlot}`, true);
    Time.sleep(30);
    KeyBind.keyBind(`key.hotbar.${toolSlot}`, false);
    if(countFreeSlots()<melonSlotsPerRow){
        dumpCrops(false);
        if(countFreeSlots() < melonSlotsPerRow){
            Chat.log(`Not enough free inventory slots to start the bot. Have at least ${melonSlotsPerRow} free slots.`);
            return false
        }
        leaveBunker();
    }
    if(!checkTool()){
        return false
    }
    if(!foodRestock()){
        return false
    }
    if(!harvestFarm(groundFloory,startRow,skipWest)){
        return false;
    }
    return true;
}

Client.getGameOptions().getVideoOptions().setMaxFps(30);

let result = start();

const endTime = Date.now();
const runTime = endTime - startTime;
// Chat.log(startTime);
// Chat.log(endTime);
// Chat.log(runTime);
const rTSec = Math.floor(runTime / 1000);
const rTMin = Math.floor(rTSec / 60) ;
const rTHrs = Math.floor(rTMin / 60);

const displayMins = rTMin < 10 ? `0${rTMin % 60}` : rTMin % 60;
const displaySecs = rTMin < 10 ? `0${rTSec % 60}` : rTSec % 60;

if(result){
    Chat.log(`Done! Harvested ${Math.floor(melonsHarvested / 64)}ci Melons in ${rTHrs}:${displayMins}:${displaySecs}. Ending script.`);
    Chat.say(`Melon bot done! Harvested ${Math.floor(melonsHarvested / 64)}ci Melons in ${rTHrs}:${displayMins}:${displaySecs}. Ending script.`);
} else {
    const inv = Player.openInventory();
    //Chat.log("dumping crops :)");
    for (let i = 9; i < 45; i++)
    {   
        if (inv.getSlot(i).getItemID() == "minecraft:melon")
        {
            melonsHarvested += inv.getSlot(i).getCount();
        }
    }
    inv.close();
    Client.waitTick();
    Chat.log("An error has occured. Ending script.")
    Chat.say(`Melon bot interrupted. Harvested ${Math.floor(melonsHarvested / 64)}ci Melons in ${rTHrs}:${displayMins}:${displaySecs}. Ending script.`);
}
Chat.say("/logout");
Client.getGameOptions().getVideoOptions().setMaxFps(fpsWhenDone);