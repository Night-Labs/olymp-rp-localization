import ban from './ban';
import { cef } from './cef';
import replays from './replays';
import { server } from './server';
import mute from './mute';
import weaponBan from './weaponBan';
import vehicleBan from './vehicleBan';
import warn from './warn';
import addiction from './addiction';
import objectPlacementBan from './objectPlacementBan';
import musicPlayer from './musicPlayer';
import transferLimit from './transferLimit';
import darts from './darts';
import pool from './pool';
import monopoly from './monopoly';
import territories from './territories';
import battlePass from './battlePass';
import battlePassEditor from './battlePassEditor';
import clothingReview from './clothingReview';
import wheelPicker from './wheelPicker';
import handlingLog from './handlingLog';
import narutoClones from './narutoClones';
import transform from './transform';
import arenaPhotos from './arenaPhotos';
export default {
    ...cef,
    ...server,
    replays,
    arenaPhotos,
    ban,
    mute,
    weaponBan,
    vehicleBan,
    warn,
    addiction,
    objectPlacementBan,
    musicPlayer,
    transferLimit,
    darts,
    pool,
    monopoly,
    territories,
    battlePass,
    battlePassEditor,
    wheelPicker,
    clothingReview,
    handlingLog,
    narutoClones,
    transform,
    getOut: {
        ru: 'Для начала выйди из админки',
        ua: 'Для початку вийди з адмінки',
        en: 'First, get out of the admin panel',
        de: 'Verlasse zuerst den Adminmodus',
        pl: 'Najpierw wyjdź z panelu administratora',
    },
};
