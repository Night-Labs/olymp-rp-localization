// The forest side of the sawmill hub (server systems/lumber): forest rank gates, the crew rule at the crane, the log deck.
export default {
    fell: {
        lowRank: {
            ru: 'Этот лес открывается с {{level}} ранга лесоруба.',
            ua: 'Цей ліс відкривається з {{level}} рангу лісоруба.',
            en: 'This forest opens at lumberjack rank {{level}}.',
            de: 'Dieser Wald öffnet sich ab Holzfäller-Rang {{level}}.',
        },
    },
    crane: {
        notYourLog: {
            ru: 'Это бревно свалила другая бригада.',
            ua: 'Цю колоду звалила інша бригада.',
            en: 'Another crew felled this log.',
            de: 'Diesen Stamm hat eine andere Kolonne gefällt.',
        },
    },
    deck: {
        blip: {
            ru: 'Площадка для бревен',
            ua: 'Майданчик для колод',
            en: 'Log deck',
            de: 'Holzlagerplatz',
        },
        tooFast: {
            ru: 'Бревно доставлено слишком быстро и не оплачено.',
            ua: 'Колоду доставлено надто швидко, її не оплачено.',
            en: 'This log arrived too fast to be real: not paid.',
            de: 'Dieser Stamm kam zu schnell an: nicht bezahlt.',
        },
        full: {
            ru: 'Площадка занята, подождите, пока освободится место.',
            ua: 'Майданчик зайнятий, зачекайте, поки звільниться місце.',
            en: 'The log deck is full: wait for a free slot.',
            de: 'Der Lagerplatz ist voll: warte auf einen freien Platz.',
        },
    },
};
