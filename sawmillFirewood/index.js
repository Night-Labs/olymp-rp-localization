// Sawmill firewood splitting (server systems/sawmill/firewood, client world minigame).
export default {
    header: { ru: 'Колка дров', ua: 'Колка дров', en: 'Firewood', de: 'Brennholz' },
    started: {
        ru: 'Смена на колке дров началась. Подойдите к колоде и возьмите колун.',
        ua: 'Зміна на колці дров почалася. Підійдіть до колоди й візьміть колун.',
        en: 'Your firewood shift has started. Walk up to the chopping block and take the maul.',
        de: 'Deine Schicht am Hackklotz hat begonnen. Geh zum Klotz und nimm den Spalthammer.',
    },
    busy: { ru: 'Эта колода уже занята.', ua: 'Ця колода вже зайнята.', en: 'This chopping block is already taken.', de: 'Dieser Hackklotz ist schon besetzt.' },
    handsBusy: { ru: 'У вас заняты руки.', ua: 'У вас зайняті руки.', en: 'Your hands are full.', de: 'Du hast die Hände voll.' },
    leftZone: { ru: 'Вы ушли с участка, смена окончена.', ua: 'Ви пішли з ділянки, зміну завершено.', en: 'You left the work area, the shift is over.', de: 'Du hast den Arbeitsplatz verlassen, die Schicht ist vorbei.' },
    idle: {
        ru: 'Вы давно ничего не делали, смена на колке дров окончена.',
        ua: 'Ви давно нічого не робили, зміну на колці дров завершено.',
        en: 'You have been idle too long, your firewood shift is over.',
        de: 'Du warst zu lange untätig, deine Schicht am Hackklotz ist vorbei.',
    },
    prompt: {
        start: { ru: 'Начать смену на колке дров', ua: 'Почати зміну на колці дров', en: 'Start a firewood shift', de: 'Schicht am Hackklotz beginnen' },
        ready: { ru: 'Взять колун', ua: 'Взяти колун', en: 'Take the maul', de: 'Spalthammer nehmen' },
        gather: { ru: 'Собрать дрова', ua: 'Зібрати дрова', en: 'Gather the firewood', de: 'Brennholz einsammeln' },
        carry: { ru: 'Сложить в поленницу', ua: 'Скласти в дровітню', en: 'Stack it on the rack', de: 'Ins Regal schichten' },
    },
    action: {
        ready: { ru: 'Возьмите колун', ua: 'Візьміть колун', en: 'Take the maul', de: 'Spalthammer nehmen' },
        splitting: { ru: 'Колите чурбаки', ua: 'Коліть цурбаки', en: 'Split the rounds', de: 'Klötze spalten' },
        gather: { ru: 'Соберите дрова', ua: 'Зберіть дрова', en: 'Gather the firewood', de: 'Brennholz einsammeln' },
        carry: { ru: 'Сложите дрова в поленницу', ua: 'Складіть дрова в дровітню', en: 'Stack the firewood', de: 'Brennholz schichten' },
    },
    hint: {
        aim: { ru: 'Наведите лезвие на трещину', ua: 'Наведіть лезо на тріщину', en: 'Aim the edge at the crack', de: 'Schneide auf den Riss richten' },
        swing: { ru: 'Держите и отпустите, когда кольцо сойдётся', ua: 'Тримайте й відпустіть, коли кільце зійдеться', en: 'Hold, let go when the ring closes', de: 'Halten und loslassen, wenn sich der Ring schließt' },
        stop: { ru: 'Положить колун', ua: 'Покласти колун', en: 'Put the maul down', de: 'Spalthammer ablegen' },
    },
    world: {
        clean: { ru: 'Чисто!', ua: 'Чисто!', en: 'Clean split!', de: 'Sauber!' },
        split: { ru: 'Раскололся', ua: 'Розколовся', en: 'Split', de: 'Gespalten' },
        knot: { ru: 'Ещё удар', ua: 'Ще удар', en: 'One more', de: 'Noch ein Schlag' },
        aside: { ru: 'Мимо трещины', ua: 'Повз тріщину', en: 'Off the crack', de: 'Neben dem Riss' },
        early: { ru: 'Рано', ua: 'Зарано', en: 'Too early', de: 'Zu früh' },
        late: { ru: 'Поздно', ua: 'Запізно', en: 'Too late', de: 'Zu spät' },
        stuck: { ru: 'Застрял! Жмите ЛКМ', ua: 'Застряг! Тисніть ЛКМ', en: 'Stuck! Press LMB', de: 'Klemmt! LMB drücken' },
    },
};
