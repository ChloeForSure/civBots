/* ---------------------------------------
   CONFIG VARIABLES
   ---------------------------------------
*/

// for these, put the exact coords of the furthest blocks of the FARM PLOT area as they would show up in F3
// take the full value and truncate it (e.g. -33.6 would be -33, ignore the "rounded" values)
const xWest = -4101;
const xEast = -4056;
const zSouth = -2130;
const zNorth = -2160;

// x coord of the easternmost and westernmost melons in a row
const xrowWest = -4096;
const xrowEast = -4061;

// z coord of the southernmost row
const zrowSouth = -2132;

//Number of rows on a floor (A row is two melons wide!)
const rowsPerFloor = 6;

//Gap in blocks between two rows
const rowGaps = 3;

// put the spot the player should stand
const chuteCoords = [-4058, -2135];

const fpsWhenDone = 60;

const groundFloory = 86;
const floorHeight = 4;
const floors = 17;
const food = "minecraft:cooked_porkchop";
const food_restore = 8;
const tool = "Diamond Axe"

//The number of 50 ms blocks that needs to pass while stationary to be deemed stuck.
const unstuck_counter_length = 3;
const unstuck_walkback_time=8;

const report_group = "Micronook_AutoFarm"

//setup
let griefYThresh;
let jumpcancelYlevel;
const startTime = Date.now();
let currentToolSlot = 1;

function eat(){
    let food_slot = Player.openInventory().findItem(food)[0]-35;
    KeyBind.keyBind(`key.hotbar.${food_slot}`, true);
    Time.sleep(30);
    KeyBind.keyBind(`key.hotbar.${food_slot}`, false);
    KeyBind.keyBind(`key.use`, true);
    Time.sleep(1800);
    KeyBind.keyBind(`key.use`, false);
    KeyBind.keyBind(`key.hotbar.${currentToolSlot}`, true);
    Time.sleep(30);
    KeyBind.keyBind(`key.hotbar.${currentToolSlot}`, false);

}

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

function lookAtCenter(x, y, z) {
    let tx = (x >= 0) ? x + 0.5 : x - 0.5;
    let tz = (z >= 0) ? z + 0.5 : z - 0.5;
    Player.getPlayer().lookAt(tx, y, tz);
}

function dumpCrops() {
    Player.getPlayer().lookAt(-75, 0);
    Time.sleep(150);

    const inv = Player.openInventory();
    //Chat.log("dumping crops :)");
    for (let i = 9; i < 45; i++)
    {   
        // Chat.log(inv.getSlot(i).getItemID());
        if (inv.getSlot(i).getItemID() == "minecraft:melon")
        {
            //Chat.log("carrots wow baby");
            melonsHarvested += inv.getSlot(i).getCount();
            inv.dropSlot(i, true);
            Client.waitTick();
        }
        // else
        // {
        //     Client.waitTick();
        // }
    }
    inv.close();
    Client.waitTick();
}

function harvestHalfRowNoHaste(dir,targetx) {
    while (Math.trunc(Player.getPlayer().getX()) !== targetx) {
        if (Player.openInventory().getSlot(Player.openInventory().getSelectedHotbarSlotIndex()+36).getDurability()<=10){
            Chat.log("Switching to next tool")
            KeyBind.keyBind("key.attack", false);
            KeyBind.keyBind("key.forward", false);
            KeyBind.keyBind("key.sprint", false);
            currentToolSlot = currentToolSlot+1;
            KeyBind.keyBind(`key.hotbar.${currentToolSlot}`, true);
            Time.sleep(200);
            KeyBind.keyBind(`key.hotbar.${currentToolSlot}`, false);
            if(!(Player.openInventory().getSlot(Player.openInventory().getSelectedHotbarSlotIndex()+36).getName() !== tool)){
                Chat.log(`Item in slot ${currentToolSlot} isn't the right tool. Interrupting script.`)
                return 1
            }
        }
        KeyBind.keyBind("key.forward", true);
        KeyBind.keyBind("key.sprint", true);
        Player.getPlayer().lookAt(dir, 30);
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
            KeyBind.keyBind("key.sprint", false);
            Chat.log("Bot fell through floor! Farm is not intact as expected! Logging out.");
            Client.waitTick(10);
            return 1;
        }
        if (Player.getPlayer().getY() > jumpcancelYlevel) {
            Chat.log(`Jump interrupt ${griefYThresh}`);
            KeyBind.keyBind("key.attack", false);
            KeyBind.keyBind("key.forward", false);
            KeyBind.keyBind("key.sprint", false);
            Chat.log("Bot interrupted by jumping.");
            Client.waitTick(10);
            return 1;
        }
        if(Player.getPlayer().hasStatusEffect("minecraft:haste")){
            KeyBind.keyBind("key.attack", false);
            KeyBind.keyBind("key.forward", false);
            KeyBind.keyBind("key.back",true);
            KeyBind.keyBind("key.sprint", false);
            Time.sleep(50*unstuck_walkback_time);
            KeyBind.keyBind("key.back",false);
            return 2;
        }
    }
    KeyBind.keyBind("key.forward", false);
    KeyBind.keyBind("key.sprint", false);
    KeyBind.keyBind("key.attack", false);
    Time.sleep(100);
    return 0;
}

function harvestHalfRow(dir,targetx) {
    let unstuck=false;
    let unstuck_counter = 0;
    let unstuck_timer = 0;
    let prev_pos = Player.getPlayer().getX();
    while (Math.trunc(Player.getPlayer().getX()) !== targetx) {
        if (Player.openInventory().getSlot(Player.openInventory().getSelectedHotbarSlotIndex()+36).getDurability()<=10){
            Chat.log(`Switching to slot ${currentToolSlot}`)
            KeyBind.keyBind("key.attack", false);
            KeyBind.keyBind("key.back",false);
            KeyBind.keyBind("key.forward", false);
            KeyBind.keyBind("key.sprint", false);
            currentToolSlot = currentToolSlot+1;
            KeyBind.keyBind(`key.hotbar.${currentToolSlot}`, true);
            Time.sleep(30);
            KeyBind.keyBind(`key.hotbar.${currentToolSlot}`, false);
            if(!(Player.openInventory().getSlot(Player.openInventory().getSelectedHotbarSlotIndex()+36).getName() !== tool)){
                Chat.log(`Item in slot ${currentToolSlot} isn't the right tool. Interrupting script.`)
                return 1
            }
        }
        if(prev_pos == Player.getPlayer().getX()){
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
        Player.getPlayer().lookAt(dir, 20);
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
            return 1;
        }
        if (Player.getPlayer().getY() > jumpcancelYlevel) {
            Chat.log(`Jump interrupt ${griefYThresh}`);
            KeyBind.keyBind("key.attack", false);
            KeyBind.keyBind("key.forward", false);
            KeyBind.keyBind("key.back",false);
            KeyBind.keyBind("key.sprint", false);
            Chat.log("Bot interrupted by jumping.");
            Client.waitTick(10);
            return 1;
        }
        if(!Player.getPlayer().hasStatusEffect("minecraft:haste")){
            KeyBind.keyBind("key.attack", false);
            KeyBind.keyBind("key.forward", true);
            KeyBind.keyBind("key.back",false);
            KeyBind.keyBind("key.sprint", true);
            Time.sleep(50*unstuck_walkback_time);
            KeyBind.keyBind("key.forward", false);
            KeyBind.keyBind("key.sprint", false);
            return 2;
        }
    }
    KeyBind.keyBind("key.forward", false);
    KeyBind.keyBind("key.sprint", false);
    KeyBind.keyBind("key.attack", false);
    KeyBind.keyBind("key.back",false);
    return 0;
}
function harvestRow(z) {
    Player.getPlayer().lookAt(90, 0);
    let returnvalue;
    do{
        if(Player.getPlayer().hasStatusEffect("minecraft:haste")){
            returnvalue = harvestHalfRow(90,xrowWest);
        }else{
            returnvalue = harvestHalfRowNoHaste(90,xrowWest);
        }
        if (returnvalue == 1){
            return false
        }
    }while(returnvalue != 0);

    /*
    if (!(harvestHalfRow(90,xrowWest))){
        KeyBind.keyBind("key.attack", false);
        KeyBind.keyBind("key.forward", false);
        return false;
    }
    */
    if(!walkToPrecise(xrowWest-1,z)){
        return false
    }
    if(!walkToPrecise(xrowWest-1,z-1)){
        return false
    }
    Player.getPlayer().lookAt(-90, 0);
    do{
        if(Player.getPlayer().hasStatusEffect("minecraft:haste")){
            returnvalue = harvestHalfRow(-90,xrowEast);
        }else{
            returnvalue = harvestHalfRowNoHaste(-90,xrowEast);
        }
        if (returnvalue == 1){
            return false
        }
    }while(returnvalue != 0);
    /*
    if (!(harvestHalfRow(-90,xrowEast))){
        KeyBind.keyBind("key.attack", false);
        KeyBind.keyBind("key.forward", false);
        return false;
    }
        */
    if(!sprintTo(xrowWest-1,z-1)){
        return false
    }
    if(!walkTo(xrowWest-1,z)){
        return false
    }
    if(!sprintTo(xrowEast+1,z)){
        return false
    }
    if(Player.getPlayer().getFoodLevel()<=20-food_restore){
        eat();
    }
    return true
}

function harvestFloor(y,rowstart) {
    griefYThresh = y-1
    jumpcancelYlevel = y
    KeyBind.keyBind(`key.hotbar.${currentToolSlot}`, true);
    Time.sleep(30);
    KeyBind.keyBind(`key.hotbar.${currentToolSlot}`, false);
    for(let i = rowstart; i < rowsPerFloor; i++){
        if(!walkToPrecise(xrowEast+1,zrowSouth-(i*(2+rowGaps)))){
            return false;
        }
        if(!(harvestRow(zrowSouth-(i*(2+rowGaps))))){
            return false;
        }
    }
    if(!walkTo(xrowEast+1,zrowSouth-(5*(2+rowGaps))-2)){
        return false;
    }
    if(!walkToPrecise(chuteCoords[0],chuteCoords[1])){
        return false;
    }
    dumpCrops();
    return true;
}

function getFloor(y){
    return Math.trunc((y-groundFloory)/4)
}

function getRow(z){
    return Math.trunc((zrowSouth-z+2)/(2+rowGaps))
}

function harvestFarm(){
    let startFloor = getFloor(Math.trunc(Player.getPlayer().getY()));
    let startRow=getRow(Math.trunc(Player.getPlayer().getZ()));
    Chat.say(`/g ${report_group}`)
    KeyBind.keyBind(`key.hotbar.${currentToolSlot}`, true);
    Time.sleep(30);
    KeyBind.keyBind(`key.hotbar.${currentToolSlot}`, false);
    if(!(Player.openInventory().getSlot(Player.openInventory().getSelectedHotbarSlotIndex()+36).getName() !== tool)){
        Chat.log(`Item in slot ${currentToolSlot} isn't the right tool. Interrupting script.`)
        return false
    }
    if (startFloor == 0){
        Chat.log(`Starting from the ground floor`);
        Chat.say(`Melon farm started from the ground floor`);
    }else{
        Chat.log(`Starting from floor ${startFloor}, row ${startRow}`);
        Chat.say(`Melon farm started from floor ${startFloor}, row ${startRow}`);
    }
    for (let iter = startFloor; iter <= floors;iter++){
        if(iter !== 0){
            if(!(harvestFloor(groundFloory+(iter*floorHeight),startRow))){
                return false;
            }
            Chat.log(`Floor ${iter} done!`);
        }
        if(iter < floors){
            walkToNoInterrupt(chuteCoords[0]-1,chuteCoords[1]);
            walkToNoInterrupt(chuteCoords[0]-1,chuteCoords[1]+2);
            walkToNoInterrupt(chuteCoords[0]+1,chuteCoords[1]+2);
            walkToNoInterrupt(chuteCoords[0]+1,chuteCoords[1]+5);
        }
        startRow=0;
    }
    return true;
}



let melonsHarvested = 0;

Client.getGameOptions().getVideoOptions().setMaxFps(30);

let result = harvestFarm();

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
