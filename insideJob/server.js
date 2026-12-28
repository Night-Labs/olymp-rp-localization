// What the Inside Job server and client say: notifications, prompts, errors (server/client `gameEvents/modes/insideJob`).
export const server = {
    // Notifications of the server (`insideJob.server.notify.*`).
    notify: {},

    // Prompts and hints the client draws in the world (`insideJob.server.client.*`).
    client: {
        // A staff-only door's card reader refused a press (10).
        accessDenied: { ru: 'Доступ запрещён', ua: 'Доступ заборонено', en: 'Access denied', de: 'Zugriff verweigert' },
        // The server refused a press: somebody else is on it, or it is locked for now.
        unavailable: { ru: 'Сейчас недоступно', ua: 'Зараз недоступно', en: 'Not available right now', de: 'Gerade nicht verfügbar' },
        // What the use key does at the spot the player stands on; a task's own name and a sabotage's are `insideJob.tasks` / `.sabotage`.
        pickUp: {
            battery: { ru: 'Взять батарею', ua: 'Взяти батарею', en: 'Take the battery', de: 'Batterie nehmen' },
            filter: { ru: 'Взять картридж', ua: 'Взяти картридж', en: 'Take the cartridge', de: 'Kartusche nehmen' },
            barrel: { ru: 'Взять бочку', ua: 'Взяти бочку', en: 'Take the barrel', de: 'Fass nehmen' },
        },
        // The way with a prop in the hands: the room it goes to.
        deliver: {
            battery: { ru: 'Отнеси батарею: {{room}}', ua: 'Віднеси батарею: {{room}}', en: 'Deliver the battery: {{room}}', de: 'Batterie abliefern: {{room}}' },
            filter: { ru: 'Отнеси картридж: {{room}}', ua: 'Віднеси картридж: {{room}}', en: 'Deliver the cartridge: {{room}}', de: 'Kartusche abliefern: {{room}}' },
            barrel: { ru: 'Отнеси бочку: {{room}}', ua: 'Віднеси бочку: {{room}}', en: 'Deliver the barrel: {{room}}', de: 'Fass abliefern: {{room}}' },
        },
        alarm: { ru: 'Созвать собрание', ua: 'Скликати збори', en: 'Call a meeting', de: 'Besprechung einberufen' },
        door: { ru: 'Приложить пропуск', ua: 'Прикласти перепустку', en: 'Use the keycard', de: 'Karte benutzen' },
        cctv: { ru: 'Камеры', ua: 'Камери', en: 'Cameras', de: 'Kameras' },
        log: { ru: 'Журнал пропусков', ua: 'Журнал перепусток', en: 'Keycard log', de: 'Kartenprotokoll' },
        occupancy: { ru: 'Табло присутствия', ua: 'Табло присутності', en: 'Occupancy board', de: 'Belegungstafel' },
        sink: { ru: 'Смыть кровь', ua: 'Змити кров', en: 'Wash off the blood', de: 'Blut abwaschen' },
        elevator: { ru: 'Лифт', ua: 'Ліфт', en: 'Lift', de: 'Aufzug' },
    },
};
