// The tasks of the underwater station (webviews `systems/insideJob/tasks/station`): one short phrase with a verb per phase of a
// task, keyed by minigame id and phase.
export const gamesStation = {
    done: { ru: 'Готово', ua: 'Готово', en: 'Done', de: 'Fertig' },

    faultFinding: {
        probe: { ru: 'Проверь предохранители индикатором', ua: 'Перевір запобіжники індикатором', en: 'Check the fuses with the tester', de: 'Teste die Sicherungen mit dem Prüfer' },
        pull: { ru: 'Вытащи сгоревший предохранитель', ua: 'Витягни перегорілий запобіжник', en: 'Pull out the blown fuse', de: 'Zieh die durchgebrannte Sicherung heraus' },
        insert: { ru: 'Вставь новый предохранитель', ua: 'Встав новий запобіжник', en: 'Insert the new fuse', de: 'Setz die neue Sicherung ein' },
    },

    diveTag: {
        remember: { ru: 'Запомни жетон своего цвета', ua: "Запам'ятай жетон свого кольору", en: 'Remember the tag of your colour', de: 'Merk dir die Marke in deiner Farbe' },
        follow: { ru: 'Следи за своим жетоном', ua: 'Стеж за своїм жетоном', en: 'Follow your tag', de: 'Behalte deine Marke im Auge' },
        find: { ru: 'Найди свой жетон', ua: 'Знайди свій жетон', en: 'Find your tag', de: 'Finde deine Marke' },
    },

    hullWeld: {
        weld: { ru: 'Завари трещину', ua: 'Завари тріщину', en: 'Weld the crack shut', de: 'Schweiß den Riss zu' },
        cool: { ru: 'Перегрев. Подожди', ua: 'Перегрів. Зачекай', en: 'Too hot. Wait', de: 'Zu heiß. Warte' },
    },

    sonar: {
        watch: { ru: 'Отметь 3 движущиеся точки', ua: 'Познач 3 рухомі точки', en: 'Mark the 3 moving dots', de: 'Markiere die 3 bewegten Punkte' },
    },

    ballast: {
        level: { ru: 'Удержи пузырёк между метками', ua: 'Утримай бульбашку між мітками', en: 'Hold the bubble between the marks', de: 'Halte die Blase zwischen den Marken' },
    },

    handPump: {
        pump: { ru: 'Качай, когда стрелка в зелёной зоне', ua: 'Качай, коли стрілка в зеленій зоні', en: 'Pump while the needle is in the green', de: 'Pumpe, wenn der Zeiger im Grünen ist' },
    },

    manipulator: {
        grab: { ru: 'Возьми образец клешнёй', ua: 'Візьми зразок клешнею', en: 'Grab the sample with the claw', de: 'Greif die Probe mit der Zange' },
        drop: { ru: 'Отпусти образец над корзиной', ua: 'Відпусти зразок над кошиком', en: 'Drop the sample into the basket', de: 'Leg die Probe in den Korb' },
    },

    cryoTongs: {
        lift: {
            ru: 'Вытащи пробирку, не касаясь льда',
            ua: 'Витягни пробірку, не торкаючись льоду',
            en: 'Lift the tube out without touching the ice',
            de: 'Zieh das Röhrchen hoch, meide das Eis',
        },
    },

    titration: {
        drip: { ru: 'Капай, пока цвет не совпадёт', ua: 'Крапай, доки колір не збіжиться', en: 'Add drops until the colours match', de: 'Tropfe, bis die Farben gleich sind' },
        over: { ru: 'Перелил. Начни заново', ua: 'Перелив. Почни знову', en: 'Too much. Start again', de: 'Zu viel. Fang neu an' },
    },

    specimen: {
        find: { ru: 'Найди организм, который шевелится', ua: 'Знайди організм, який ворушиться', en: 'Find the organism that moves', de: 'Finde den Organismus, der sich bewegt' },
        focus: { ru: 'Наведи резкость', ua: 'Наведи різкість', en: 'Bring it into focus', de: 'Stell das Bild scharf' },
    },

    netFish: {
        catch: { ru: 'Поймай больную рыбу', ua: 'Спіймай хвору рибу', en: 'Catch the sick fish', de: 'Fang den kranken Fisch' },
    },

    waterFill: {
        lower: {
            ru: 'Крути ручку: опусти бутылку до метки',
            ua: 'Крути ручку: опусти пляшку до мітки',
            en: 'Turn the crank: lower the bottle to the mark',
            de: 'Dreh die Kurbel: Flasche bis zur Marke',
        },
        fill: { ru: 'Бутылка набирается', ua: 'Пляшка набирається', en: 'The bottle is filling', de: 'Die Flasche füllt sich' },
        raise: { ru: 'Подними бутылку', ua: 'Підніми пляшку', en: 'Raise the bottle', de: 'Hol die Flasche hoch' },
    },

    waterTest: {
        insert: { ru: 'Поставь бутылку в анализатор', ua: 'Постав пляшку в аналізатор', en: 'Put the bottle into the analyser', de: 'Stell die Flasche in das Prüfgerät' },
        lid: { ru: 'Закрой крышку', ua: 'Закрий кришку', en: 'Close the lid', de: 'Schließ den Deckel' },
        start: { ru: 'Нажми кнопку', ua: 'Натисни кнопку', en: 'Press the button', de: 'Drück den Knopf' },
        run: { ru: 'Идёт анализ', ua: 'Триває аналіз', en: 'Analysing', de: 'Analyse läuft' },
    },

    waterLog: {
        copy: { ru: 'Перенеси число с чека в журнал', ua: 'Перенеси число з чека в журнал', en: 'Copy the number from the slip into the log', de: 'Übertrag die Zahl vom Zettel ins Protokoll' },
    },

    droneLaunch: {
        insert: { ru: 'Вставь батарею', ua: 'Встав батарею', en: 'Insert the battery', de: 'Setz die Batterie ein' },
        latch: { ru: 'Закрой 3 защёлки', ua: 'Закрий 3 засувки', en: 'Close the 3 latches', de: 'Schließ die 3 Verschlüsse' },
    },

    scrubber: {
        insert: { ru: 'Вставь картридж', ua: 'Встав картридж', en: 'Insert the cartridge', de: 'Setz die Kartusche ein' },
        turn: { ru: 'Поверни картридж до щелчка', ua: 'Поверни картридж до клацання', en: 'Turn the cartridge until it clicks', de: 'Dreh die Kartusche, bis sie einrastet' },
    },
};
