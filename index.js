import account from './account';
import character from './character';
import antispam from './antispam';
import main from './main';
import hud from './hud';
import helpCards from './helpCards';
import house from './house';
import blips from './blips';
import vehicles from './vehicles';
import interactions from './interactions';
import shops from './shops';
import inventory from './inventory';
import items from './inventory/index';
import jobs from './jobs';
import carshop from './carshop';
import carWash from './carWash';
import testdrive from './testdrive';
import rent from './rent';
import factionVehicles from './factionVehicles';
import appearance from './appearance';
import casino from './casino';
// import { casinoRoulette } from './casino/server/games/roulette';
import tuning from './tuning';
import discord from './discord';
import donate from './donate';
// import { casinoCashier } from './casino/server/cashier';
import bank from './bank';
import safetyBelt from './safetyBelt';
import scrapyard from './scrapyard';
import cruiseControl from './cruiseControl';
import autopilot from './autopilot';
import driftMode from './driftMode';
import player from './player';
import chat from './chat';
import interaction from './interaction/interaction';
import admin from './admin';
import quests from './quests';
import menu from './menu';
import phone from './phone';
import { animations } from './animations/animations';
import randomQuests from './randomQuests';
import { gameEvents } from './gameEvents';
import dmZone from './dmZone';
import { contraband } from './contraband';
import death from './death';
import offers from './offers';
import { faction } from './faction/faction';
import { web } from './web/web';
import handling from './handling';
import crash from './crash';
import jail from './jail';
import cityhall from './cityhall';
import licenses from './licenses';
import gunClub from './gunClub';
import carjacker from './carjacker';
import colors from './colors';
import workshop from './workshop';
import dispatch from './dispatch';
import drugCourier from './drugCourier';
import adminMP from './adminMP';
import trading from './trading';
import referral from './referral';
import buyer from './buyer/buyer';
import { gasStation } from './gasStation/gasStation';
import cayoPerico from './cayoPerico';
import spawnSelector from './spawnSelector';
import seller from './seller';
import party from './party';
import xmas from './xmas';
import musicPlayer from './musicPlayer';
import games from './games/games';
import flappyWinds from './flappyWinds';
import funnyBirds from './funnyBirds';
import grandmaster from './grandmaster';
import walkieTalkie from './walkieTalkie';
import drone from './drone';
import tanks from './tanks';
import insideJob from './insideJob';
import photoCamera from './photoCamera';
import filmStudio from './filmStudio';
import creations from './creations';
import elevators from './elevators';
import shootingRange from './shootingRange';
import prism from './prism';
import diving from './diving';
import garbage from './garbage';
import sorting from './sorting';
import airCargo from './airCargo';
import cashCollector from './cashCollector';
import drivingSchool from './drivingSchool';
import drugs from './drugs';
import modifiers from './modifiers';
import drivingLicenses from './drivingLicenses';
import business from './business/business';
import furnitureEditor from './furnitureEditor/furnitureEditor';
import casinoEditor from './casinoEditor/casinoEditor';
import sitEditor from './sitEditor/sitEditor';
import animationPicker from './animationPicker/animationPicker';
import keyBinds from './keyBinds/keyBinds';
import taxi from './taxi/taxi';
import gym from './gym';
import achievements from './achievements';
import realtor from './realtor';
import diceGame from './diceGame';
import darts from './darts';
import offcies from './offcies';
import warehouses from './warehouses';
import sections from './sections';
import organizationRegistration from './organizationRegistration';
import organizations from './organizations';
import activityLog from './activityLog';
import dateRange from './dateRange';
import bankRobbery from './bankRobbery';
import factories from './factories';
import tennis from './tennis';
import armWrestling from './armWrestling';
import pool from './pool';
import monopoly from './monopoly';
import trade from './trade';
import battlePass from './battlePass';
import vehicleInfo from './vehicleInfo';
import carInsurance from './carInsurance';
import marriage from './marriage';
import canteen from './canteen';
import sewingFactory from './sewingFactory';
import laundromat from './laundromat';
import wars from './wars';
import effects from './effects';
import numberPlates from './numberPlates';
import vehicleKeys from './vehicleKeys';
import payment from './payment';
import militaryGates from './militaryGates';
import designEditor from './designEditor';
import funicular from './funicular';
import fairground from './fairground';
import lumber from './lumber';
import sawmillHeadrig from './sawmillHeadrig';
import sawmillCarpentry from './sawmillCarpentry';
import sawmillFirewood from './sawmillFirewood';
import lumberForest from './lumberForest';
import yachts from './yachts';
import yachtBroker from './yachtBroker';
import freightTrain from './freightTrain';
import fortAttack from './fortAttack';
import hummerWar from './hummerWar';
import ping from './ping';
import weaponAttachments from './weaponAttachments';
import financialMonitoring from './financialMonitoring';
import reports from './reports';
import cooking from './cooking';
import trunkHide from './trunkHide';
import vehiclePush from './vehiclePush';
import steelhead from './steelhead';

export default {
    account,
    antispam,
    character,
    main,
    hud,
    helpCards,
    house,
    blips,
    vehicles,
    jobs,
    interactions,
    shops,
    items,
    inventory,
    carshop,
    carWash,
    testdrive,
    rent,
    factionVehicles,
    appearance,
    casino,
    // casinoRoulette,
    tuning,
    discord,
    donate,
    // casinoCashier,
    bank,
    safetyBelt,
    scrapyard,
    cruiseControl,
    autopilot,
    driftMode,
    player,
    chat,
    admin,
    interaction,
    quests,
    menu,
    phone,
    animations,
    randomQuests,
    gameEvents,
    dmZone,
    contraband,
    handling,
    death,
    offers,
    faction,
    web,
    crash,
    jail,
    cityhall,
    licenses,
    gunClub,
    carjacker,
    colors,
    workshop,
    dispatch,
    drugCourier,
    greenCourier: drugCourier, // alias for backward compatibility (renamed from greenCourier -> drugCourier)
    adminMP,
    trading,
    referral,
    buyer,
    gasStation,
    cayoPerico,
    seller,
    party,
    spawnSelector,
    xmas,
    musicPlayer,
    games,
    flappyWinds,
    funnyBirds,
    grandmaster,
    walkieTalkie,
    drone,
    tanks,
    insideJob,
    photoCamera,
    filmStudio,
    creations,
    elevators,
    shootingRange,
    diving,
    garbage,
    sorting,
    airCargo,
    cashCollector,
    prism,
    drivingSchool,
    drugs,
    modifiers,
    drivingLicenses,
    numberPlates,
    vehicleKeys,
    payment,
    business,
    furnitureEditor,
    casinoEditor,
    sitEditor,
    animationPicker,
    keyBinds,
    taxi,
    gym,
    achievements,
    realtor,
    diceGame,
    darts,
    offcies,
    warehouses,
    sections,
    organizationRegistration,
    organizations,
    activityLog,
    dateRange,
    bankRobbery,
    factories,
    tennis,
    armWrestling,
    pool,
    monopoly,
    trade,
    battlePass,
    vehicleInfo,
    carInsurance,
    marriage,
    canteen,
    sewingFactory,
    laundromat,
    wars,
    effects,
    militaryGates,
    designEditor,
    funicular,
    fairground,
    lumber,
    sawmillHeadrig,
    sawmillCarpentry,
    sawmillFirewood,
    lumberForest,
    yachts,
    yachtBroker,
    freightTrain,
    fortAttack,
    hummerWar,
    ping,
    weaponAttachments,
    financialMonitoring,
    reports,
    cooking,
    trunkHide,
    vehiclePush,
    steelhead,
};



