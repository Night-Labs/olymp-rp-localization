import { cef } from './cef';
import { server } from './server';

export default {
    ...cef,
    ...server,
    chat: {
        ...cef.chat,
        ...server.chat,
    },
    // The distance under the map waypoint drawn in the world (client systems/waypointMarker).
    waypoint: {
        metres: { ru: '{{value}} м', ua: '{{value}} м', en: '{{value}} m', de: '{{value}} m' },
        kilometres: { ru: '{{value}} км', ua: '{{value}} км', en: '{{value}} km', de: '{{value}} km' },
    },
};
