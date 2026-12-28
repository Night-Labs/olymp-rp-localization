// Creations (docs/creations-plan.md): player-made worlds and their matches.
import { page } from './page';
import { hud } from './hud';
import { server } from './server';
import { catalogs } from './catalogs';
import { people } from './people';
import { blocks } from './blocks';
import { board } from './board';
import { world } from './world';
import { editing } from './editing';
import { editor } from './editor';
import { templates } from './templates';
import { screens } from './screens';
import { guide } from './guide';
import { help } from './help';

export default {
    // The arena's section, a creation's page and the forms.
    page,
    // The HUD of a match and the panel of whoever watches it.
    hud,
    // Notifications and announcements.
    server,
    // Weapons, vehicles, sounds, icons: what an author picks from.
    catalogs,
    // People and animals, of the film studio's lists too.
    people,
    // The blocks of the scripts and the Logic tab.
    blocks,
    // The canvas of the Logic tab: menus, cards, lists.
    board,
    // What stands in the world of a match: buttons and shops.
    world,
    // Notifications of the editor.
    editing,
    // The page of the editor.
    editor,
    // What is written inside the templates.
    templates,
    // The author's screens: in a match and in their editor.
    screens,
    // The page that explains the scripts.
    guide,
    // What each block is for, what fits into it and what it needs first.
    help,
};
