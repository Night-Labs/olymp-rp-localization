export default {
    header: { ru: 'Погрузчик', ua: 'Навантажувач', en: 'Forklift', de: 'Gabelstapler' },
    post: {
        start: {
            ru: 'Начать смену на погрузчике',
            ua: 'Почати зміну на навантажувачі',
            en: 'Start a forklift shift here',
            de: 'Hier eine Staplerschicht beginnen',
        },
        stop: {
            ru: 'Закончить смену',
            ua: 'Закінчити зміну',
            en: 'End the shift',
            de: 'Schicht beenden',
        },
    },
    started: {
        ru: 'Погрузчик ваш до конца смены. Заберите поддон с досками у навеса и поставьте его на отмеченное место.',
        ua: 'Навантажувач ваш до кінця зміни. Заберіть піддон із дошками біля навісу і поставте його на позначене місце.',
        en: 'The forklift is yours for the shift. Take the board pallet at the shed and set it down in the marked bay.',
        de: 'Der Stapler gehört dir bis zum Schichtende. Hol die Bretterpalette am Schuppen und stell sie im markierten Platz ab.',
    },
    alreadyOnShift: {
        ru: 'У вас уже есть погрузчик на этой смене.',
        ua: 'У вас уже є навантажувач на цій зміні.',
        en: 'You already have a forklift this shift.',
        de: 'Du hast in dieser Schicht schon einen Stapler.',
    },
    busy: {
        ru: 'Этот погрузчик уже занят.',
        ua: 'Цей навантажувач уже зайнятий.',
        en: 'This forklift is taken.',
        de: 'Dieser Stapler ist schon vergeben.',
    },
    notYours: {
        ru: 'Это чужой погрузчик.',
        ua: 'Це чужий навантажувач.',
        en: 'This is somebody else\'s forklift.',
        de: 'Das ist der Stapler von jemand anderem.',
    },
    usePost: {
        ru: 'Чтобы взять погрузчик, нажмите E рядом с ним.',
        ua: 'Щоб узяти навантажувач, натисніть E поруч із ним.',
        en: 'Press E next to the forklift to take it.',
        de: 'Drück E neben dem Stapler, um ihn zu nehmen.',
    },
    wrecked: {
        ru: 'Погрузчик разбит. Смена окончена.',
        ua: 'Навантажувач розбитий. Зміну закінчено.',
        en: 'The forklift is wrecked. The shift is over.',
        de: 'Der Stapler ist kaputt. Die Schicht ist vorbei.',
    },
    zoneLeft: {
        ru: 'Вы уехали с лесопилки. Смена окончена.',
        ua: 'Ви поїхали з лісопилки. Зміну закінчено.',
        en: 'You left the sawmill. The shift is over.',
        de: 'Du hast das Sägewerk verlassen. Die Schicht ist vorbei.',
    },
    idle: {
        ru: 'Вы давно ничего не привозили. Смена окончена.',
        ua: 'Ви давно нічого не привозили. Зміну закінчено.',
        en: 'Nothing delivered for too long. The shift is over.',
        de: 'Zu lange nichts geliefert. Die Schicht ist vorbei.',
    },
    noBay: {
        ru: 'Все места заняты. Подождите, пока освободится одно из них.',
        ua: 'Усі місця зайняті. Зачекайте, поки звільниться одне з них.',
        en: 'Every bay is full. Wait until one is free.',
        de: 'Alle Plätze sind belegt. Warte, bis einer frei wird.',
    },
    tooFast: {
        ru: 'Поставлено слишком быстро, оплаты нет.',
        ua: 'Поставлено надто швидко, оплати немає.',
        en: 'Set down too fast, no pay.',
        de: 'Zu schnell abgestellt, keine Bezahlung.',
    },
    placed: {
        ru: 'Поддон на месте. Точность {{percent}}%.',
        ua: 'Піддон на місці. Точність {{percent}}%.',
        en: 'Pallet in place. Accuracy {{percent}}%.',
        de: 'Palette am Platz. Genauigkeit {{percent}} %.',
    },
    lost: {
        dropped: {
            ru: 'Поддон опрокинулся, доски рассыпались. Оплаты нет, новый поддон у навеса.',
            ua: 'Піддон перекинувся, дошки розсипалися. Оплати немає, новий піддон біля навісу.',
            en: 'The pallet tipped over and the boards spilled. No pay, a new pallet waits at the shed.',
            de: 'Die Palette ist umgekippt, die Bretter liegen verstreut. Keine Bezahlung, eine neue Palette wartet am Schuppen.',
        },
        stray: {
            ru: 'Поддон слишком долго стоял брошенным. Оплаты нет, новый поддон у навеса.',
            ua: 'Піддон надто довго стояв покинутим. Оплати немає, новий піддон біля навісу.',
            en: 'The pallet was left alone too long. No pay, a new pallet waits at the shed.',
            de: 'Die Palette stand zu lange herum. Keine Bezahlung, eine neue Palette wartet am Schuppen.',
        },
        crash: {
            ru: 'Удар с грузом, доски рассыпались. Оплаты нет, новый поддон у навеса.',
            ua: 'Удар із вантажем, дошки розсипалися. Оплати немає, новий піддон біля навісу.',
            en: 'A crash with the load on, the boards spilled. No pay, a new pallet waits at the shed.',
            de: 'Ein Aufprall mit Ladung, die Bretter liegen verstreut. Keine Bezahlung, eine neue Palette wartet am Schuppen.',
        },
    },
    mark: {
        align: { ru: 'Выровняйте поддон', ua: 'Вирівняйте піддон', en: 'Line the pallet up', de: 'Palette ausrichten' },
        lower: { ru: 'Опустите вилы', ua: 'Опустіть вила', en: 'Lower the forks', de: 'Gabeln absenken' },
        clear: { ru: 'Отъедьте назад', ua: 'Від\'їдьте назад', en: 'Back away', de: 'Zurücksetzen' },
        return: { ru: 'Вернитесь к поддону', ua: 'Поверніться до піддона', en: 'Come back to the pallet', de: 'Komm zur Palette zurück' },
    },
    blip: {
        pickup: { ru: 'Поддон с досками', ua: 'Піддон із дошками', en: 'Board pallet', de: 'Bretterpalette' },
        bay: { ru: 'Место для поддона', ua: 'Місце для піддона', en: 'Pallet bay', de: 'Palettenplatz' },
    },
};
