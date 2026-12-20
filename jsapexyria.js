/* ---------------------------------------
   CONFIG VARIABLES - Set up your own food
   ---------------------------------------
*/

const foodName = "minecraft:baked_potato"
//The amount of hunger the food restores. One icon is 2.
const foodRestore = 5;

/* ---------------------------------------
   CONFIG VARIABLES - DO NOT CHANGE UNLESS YOU KNOW WHAT YOU ARE DOING
   ---------------------------------------
*/

const logbreakspeed =  [[8,6,5,4,3,2],
                        [7,5,4,3,2,2],
                        [6,5,4,3,2,2]];
const leavesbreakspeed = [6,5,5];
const breakdelay = 6;
const safetyDelay = 2;

const treeDistance = 8;
const trunkBreakDistance = 3;
const floorHeight = 8;

const treesPerRow = 15;
const rows = 15;
const floors = 4;
const minSapplingCount = treesPerRow*rows*floors

const lodestoneCoords = [4821, -1059];
const firstTreeDistanceFromLodestone = 4
const firstFloorY = 106;

const harvestDirection = "S"
const rowDirection = "E"

const toolSlot = 1;
const saplingSlot = 2;
const foodSlot = 9;
const toolDurabilityThreshold = 18;
const toolName = "minecraft:diamond_axe"
const saplingName = "minecraft:jungle_sapling"
const report_group = "Exilus_Farm"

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
    const targetX = (x >= 0) ? x + 0.5 : x - 0.5;
    const targetZ = (z >= 0) ? z + 0.5 : z - 0.5;
    do {
        KeyBind.keyBind("key.forward", true);
        lookAtCenter(x, Player.getPlayer().getY() + 1.62, z);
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
    const targetX = (x >= 0) ? x + 0.5 : x - 0.5;
    const targetZ = (z >= 0) ? z + 0.5 : z - 0.5;
    do {
        KeyBind.keyBind("key.forward", true);
        KeyBind.keyBind("key.sprint", true);
        lookAtCenter(x, Player.getPlayer().getY() + 1.62, z);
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
    const targetX = (x >= 0) ? x + 0.5 : x - 0.5;
    const targetZ = (z >= 0) ? z + 0.5 : z - 0.5;
    do {
        KeyBind.keyBind("key.forward", true);
        lookAtCenter(x, Player.getPlayer().getY() + 1.62, z);
        Client.waitTick();
    } while (Math.abs(Player.getPlayer().getX() - targetX) > 0.075 || Math.abs(Player.getPlayer().getZ() - targetZ) > 0.075);
    KeyBind.keyBind("key.forward", false);
}

function walkToPrecise(x, z) {
    let height = 1.62;
    const targetX = (x >= 0) ? x + 0.5 : x - 0.5;
    const targetZ = (z >= 0) ? z + 0.5 : z - 0.5;
    do {
        KeyBind.keyBind("key.forward", true);
        lookAtCenter(x, Player.getPlayer().getY() + height, z);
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
            height = 1.27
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

function yawFromCardinal(cardinal){
    if (cardinal == "S"){
        return 0;
    } else if (cardinal == "W"){
        return 90;
    } else if (cardinal == "N"){
        return 180;
    } else if (cardinal == "E"){
        return 270;
    } else{
        Chat.log("Invalid cardinal");
        return false;
    }
}

function directionFromCardinal(cardinal){
    if (cardinal == "S"){
        return [0,1];
    } else if (cardinal == "W"){
        return [-1,0];
    } else if (cardinal == "N"){
        return [0,-1];
    } else if (cardinal == "E"){
        return [1,0];
    } else{
        Chat.log("Invalid cardinal");
        return false;
    }
}

function checkTool(){
    if(i.getSlot(toolSlot+35).getDurability()<=toolDurabilityThreshold){
        return toolChange();
    }
    return true;
}

function toolChange(){
    let toolList = i.findItem(toolName);
    for(let j = 0; j < toolList.length;j++){
        if(i.getSlot(toolList[j]).getDurability()>toolDurabilityThreshold){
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

function checkSapling(){
    if(i.getSlot(toolSlot+35).getCount()==0){
        return saplingRestock();
    }
    return true;
}

function saplingRestock(){
    let saplingList = i.findItem(saplingName);
    if(saplingList.length == 0){
        Chat.log("Not enough saplings. Interrupting");
        return false;
    }
    if(saplingList[0] == saplingSlot+35){
        return true;
    }
    i.click(saplingList[0]);
    Time.sleep(30);
    i.click(saplingSlot+35);
    Time.sleep(30);
    i.click(saplingList[0]);
    Time.sleep(30);
    return true
}

function countSaplings(){
    let saplingList = i.findItem(saplingName);
    let saplingCount = 0;
    for(let j = 0; j < saplingList.length; j++){
        saplingCount+=i.getSlot(saplingList[j]).getCount();
    }
    return saplingCount;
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
    let foodList = i.findItem(foodName);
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

function dumpItems(){
    let invSaplings = 0;
    let invFood = 0;
    p.lookAt(-45,45)
    Time.sleep(200)
    for(let j = 9; j < 45; j++){
        currentItem = i.getSlot(j);
        if (currentItem.getItemId() == saplingName){
            if (invSaplings >= minSapplingCount-finishedTrees){
                i.dropSlot(j, true);
                Client.waitTick();
            } else{
                invSaplings+=currentItem.getCount();
            }
        } else if (currentItem.getItemId() == foodName){
            if(invFood >= 64){
                i.dropSlot(j, true);
                Client.waitTick();
            } else {
                invFood+=currentItem.getCount();
            }
        } else if (!(currentItem.getItemId()==toolName)){
            i.dropSlot(j, true);
            Client.waitTick();
        }
    }
    if (!foodRestock()){
        return false;
    }
    if (!saplingRestock()){
        return false;
    }
    return true
}

function getEFLevel(){
    let current_tool_enchantment = i.getSlot(i.getSelectedHotbarSlotIndex()+36).getEnchantment("efficiency");
    if(current_tool_enchantment == null){
        return 0;
    } else{
        return current_tool_enchantment.getLevel();
    }
}

function getHasteLevel(){
    let statusEffectList = p.getStatusEffects();
    for(let j = 0; j < statusEffectList.length; j++){
        if(statusEffectList[j].getId()=="minecraft:haste"){
            return statusEffectList[j].getStrength();
        }
    }
    return 0;
}

function chopTree(yaw,trunkBreakBlock,treeBlock){
    let haste = getHasteLevel();
    let ef = getEFLevel();
    p.lookAt(yaw,0);
    Time.sleep(20);
    if(!walkTo(trunkBreakBlock[0],trunkBreakBlock[1])){
        return false
    }
    p.lookAt(yaw,0);
    Time.sleep(20);
    k.keyBind(`key.hotbar.${foodSlot}`,true);
    c.waitTick(1)
    k.keyBind(`key.hotbar.${foodSlot}`,false);
    k.keyBind("key.attack", true);
    c.waitTick((leavesbreakspeed[haste]+breakdelay)*(2)+safetyDelay);
    k.keyBind("key.attack", false);
    k.keyBind(`key.hotbar.${toolSlot}`,true);
    c.waitTick(1)
    k.keyBind(`key.hotbar.${toolSlot}`,false);
    p.lookAt(yaw,12);
    c.waitTick(breakdelay);
    k.keyBind("key.attack", true);
    c.waitTick(logbreakspeed[haste][ef]*2+breakdelay*2+safetyDelay);
    k.keyBind("key.attack", false);
    if(!walkToPrecise(treeBlock[0],treeBlock[1])){
        return false
    }
    p.lookAt(yaw,-90);
    c.waitTick(breakdelay);
    k.keyBind("key.attack", true);
    c.waitTick(logbreakspeed[haste][ef]*4+breakdelay*4+safetyDelay);
    k.keyBind("key.attack", false);
    k.keyBind(`key.hotbar.${saplingSlot}`,true);
    c.waitTick(1)
    k.keyBind(`key.hotbar.${saplingSlot}`,false);
    p.lookAt(yaw,90);
    Time.sleep(100);
    k.keyBind("key.use",true);
    Time.sleep(100);
    k.keyBind("key.use",false);
    p.lookAt(yaw,0);
    k.keyBind(`key.hotbar.${foodSlot}`,true);
    c.waitTick(1)
    k.keyBind(`key.hotbar.${foodSlot}`,false);
    Time.sleep(100);
    k.keyBind("key.attack", true);
    c.waitTick((leavesbreakspeed[haste]+breakdelay)*(2)+safetyDelay);
    k.keyBind("key.attack", false);
    finishedTrees += 1;
    return true
}

function determineStartPos(){
    px=Math.trunc(p.getX())
    py=Math.trunc(p.getY())
    pz=Math.trunc(p.getZ())
    let startFloor = Math.trunc((py-firstFloorY)/floorHeight)
    let startRow;
    let startTree;
    if(harvestDirection == "N" || harvestDirection == "S"){
        startRow = Math.abs(Math.trunc((px-lodestoneCoords[0])/treeDistance))
        startTree = Math.abs(Math.trunc((pz-lodestoneCoords[1]+firstTreeDistanceFromLodestone)/treeDistance))
    } else{
        startTree = Math.abs(Math.trunc((px-lodestoneCoords[0]+firstTreeDistanceFromLodestone)/treeDistance))
        startRow = Math.abs(Math.trunc((pz-lodestoneCoords[1])/treeDistance))
    }
    return [startFloor,startRow,startTree]
}

function harvestFarm(){
    let starter = determineStartPos();
    Chat.say(`Jungle tree farm bot started from floor ${starter[0]+1}, row ${starter[1]+1}, tree ${starter[2]+1}`)
    finishedTrees = starter[0]*rows*treesPerRow+treesPerRow*starter[1]+starter[2];
    Chat.log(finishedTrees)
    if(countSaplings()+finishedTrees<minSapplingCount){
        Chat.log(`Not enough saplings to start. At least ${minSapplingCount-finishedTrees} saplings are needed.`)
        return false
    }
    toolChange();
    saplingRestock();
    foodRestock();
    k.keyBind(`key.hotbar.${saplingSlot}`,true);
    c.waitTick(1)
    k.keyBind(`key.hotbar.${saplingSlot}`,false);
    for(let currentFloor = starter[0]; currentFloor < floors; currentFloor++){
        griefYThresh = Math.trunc(p.getY());
        jumpcancelYlevel = griefYThresh+1;
        for(let currentRow = starter[1]; currentRow < rows; currentRow++){
            let StartingPointOfRow = [lodestoneCoords[0]+currentRow*directionFromCardinal(rowDirection)[0]*treeDistance,lodestoneCoords[1]+currentRow*directionFromCardinal(rowDirection)[1]*treeDistance]
            if(starter[2]==0){
                if(!walkTo(StartingPointOfRow[0],StartingPointOfRow[1])){
                    return false
                }
            }
            Time.sleep(50);
            let firstTreeCords = [lodestoneCoords[0]+directionFromCardinal(harvestDirection)[0]*firstTreeDistanceFromLodestone+currentRow*directionFromCardinal(rowDirection)[0]*treeDistance,
                                  lodestoneCoords[1]+directionFromCardinal(harvestDirection)[1]*firstTreeDistanceFromLodestone+currentRow*directionFromCardinal(rowDirection)[1]*treeDistance]
            if (!checkTool()){
                return false
            }
            if (!checkSapling()){
                return false
            }
            if(!eat()){
                return false
            }
            for(let currentTree = starter[2]; currentTree < treesPerRow; currentTree++){
                let currentYaw = yawFromCardinal(harvestDirection);
                let currentBreakBlock = [firstTreeCords[0]+directionFromCardinal(harvestDirection)[0]*treeDistance*currentTree-directionFromCardinal(harvestDirection)[0]*trunkBreakDistance,firstTreeCords[1]+directionFromCardinal(harvestDirection)[1]*treeDistance*currentTree-directionFromCardinal(harvestDirection)[1]*trunkBreakDistance]
                let currentTreeBlock = [firstTreeCords[0]+directionFromCardinal(harvestDirection)[0]*treeDistance*currentTree,firstTreeCords[1]+directionFromCardinal(harvestDirection)[1]*treeDistance*currentTree]
                if(!chopTree(currentYaw,currentBreakBlock,currentTreeBlock)){
                    return false
                }
                if(!checkTool()){
                    return false
                }
                if(!checkSapling()){
                    return false
                }
                if(!eat()){
                    return false
                }
            }
            if(currentRow == 0){
                if(!walkTo(StartingPointOfRow[0],StartingPointOfRow[1])){
                    return false;
                }
                if(!dumpItems()){
                    return false
                }
            } else{
                if(!walkToPrecise(firstTreeCords[0]+directionFromCardinal(harvestDirection)[0]*((treesPerRow-1)*treeDistance+firstTreeDistanceFromLodestone),firstTreeCords[1]+directionFromCardinal(harvestDirection)[1]*((treesPerRow-1)*treeDistance+firstTreeDistanceFromLodestone))){
                    return false
                }
                if(!walkToPrecise(firstTreeCords[0]+directionFromCardinal(harvestDirection)[0]*((treesPerRow-1)*treeDistance+firstTreeDistanceFromLodestone)-directionFromCardinal(rowDirection)[0]*treeDistance,firstTreeCords[1]+directionFromCardinal(harvestDirection)[1]*((treesPerRow-1)*treeDistance+firstTreeDistanceFromLodestone)-directionFromCardinal(rowDirection)[1]*treeDistance)){
                    return false
                }
                if(!sprintTo(StartingPointOfRow[0]-directionFromCardinal(rowDirection)[0]*treeDistance,StartingPointOfRow[1]-directionFromCardinal(rowDirection)[1]*treeDistance)){
                    return false
                }
                if(!dumpItems()){
                    return false
                }
            }
            starter[2] = 0
            Chat.say(`Finished floor ${currentFloor+1}, row ${currentRow+1}.`)
        }
        walkTo(lodestoneCoords[0],lodestoneCoords[1]);
        if(currentFloor!=floors-1){  
            k.keyBind("key.jump",true);
            c.waitTick(1);
            k.keyBind(`key.jump`,false);
        }
        Time.sleep(500)
        starter[1] = 0
        Chat.say(`Finished floor ${currentFloor+1}.`)
    }
    dumpItems();
    return true
}
let finishedTrees;
let griefYThresh;
let jumpcancelYlevel;
const startTime = Date.now();
Chat.say(`/g ${report_group}`);
let harvestResult = harvestFarm();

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

if(harvestResult){
    Chat.log(`Done! Finished in ${rTHrs}:${displayMins}:${displaySecs}. Ending script.`);
    Chat.say(`Accra oak bot done! Finished in ${rTHrs}:${displayMins}:${displaySecs}. Ending script.`);
} else{
    Chat.log("An error has occured. Ending script.")
    Chat.say(`Accra oak bot interrupted after ${rTHrs}:${displayMins}:${displaySecs}. Ending script.`);
}
Chat.say("/logout")