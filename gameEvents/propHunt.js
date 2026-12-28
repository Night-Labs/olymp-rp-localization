// The Prop Hunt HUD (webviews systems/propHunt, docs/prop-hunt-design.md).
export default {
    top: {
        own: { ru: 'Ваша команда', ua: 'Ваша команда', en: 'Your team', de: 'Dein Team' },
        enemy: { ru: 'Соперники', ua: 'Суперники', en: 'Opponents', de: 'Gegner' },
        round: { ru: 'Раунд {{round}} из {{rounds}}', ua: 'Раунд {{round}} з {{rounds}}', en: 'Round {{round}} of {{rounds}}', de: 'Runde {{round}} von {{rounds}}' },
        hiders: { ru: 'Прячутся: {{alive}} из {{total}}', ua: 'Ховаються: {{alive}} з {{total}}', en: 'Hiding: {{alive}} of {{total}}', de: 'Versteckt: {{alive}} von {{total}}' },
    },
    phase: {
        hide: { ru: 'Время прятаться', ua: 'Час ховатися', en: 'Time to hide', de: 'Zeit zum Verstecken' },
        hunt: { ru: 'Идёт поиск', ua: 'Триває пошук', en: 'The hunt is on', de: 'Die Suche läuft' },
        roundEnd: { ru: 'Раунд окончен', ua: 'Раунд завершено', en: 'Round over', de: 'Runde vorbei' },
    },
    announce: {
        hide: {
            title: { ru: 'Вы прячетесь', ua: 'Ви ховаєтеся', en: 'You hide', de: 'Du versteckst dich' },
            line: {
                ru: 'Наведитесь на предмет и нажмите {{key}}, чтобы стать им. Найдите место, где он не бросается в глаза',
                ua: 'Наведіться на предмет і натисніть {{key}}, щоб стати ним. Знайдіть місце, де він не впадає в око',
                en: 'Aim at an object and press {{key}} to become it. Find a spot where it does not stand out',
                de: 'Ziele auf einen Gegenstand und drücke {{key}}, um dich zu verwandeln. Such dir einen Platz, an dem er nicht auffällt',
            },
        },
        huntHider: {
            title: { ru: 'Вас ищут', ua: 'Вас шукають', en: 'They are looking for you', de: 'Du wirst gesucht' },
            line: {
                ru: 'Не дайте себя найти до конца раунда. Время от времени ваш предмет сам издаёт звук',
                ua: 'Не дайте себе знайти до кінця раунду. Час від часу ваш предмет сам видає звук',
                en: 'Stay hidden until the round ends. From time to time your object makes a sound by itself',
                de: 'Bleib bis zum Ende der Runde unentdeckt. Ab und zu macht dein Gegenstand von selbst ein Geräusch',
            },
        },
        huntHunter: {
            title: { ru: 'Ищите', ua: 'Шукайте', en: 'Go and find them', de: 'Los, such sie' },
            line: {
                ru: 'Соперники притворились предметами. Слушайте звуки и стреляйте в то, что стоит не на своём месте',
                ua: 'Суперники прикинулися предметами. Слухайте звуки та стріляйте в те, що стоїть не на своєму місці',
                en: 'Your opponents are disguised as objects. Listen for sounds and shoot whatever looks out of place',
                de: 'Die Gegner haben sich als Gegenstände getarnt. Achte auf Geräusche und schieß auf alles, was nicht dorthin gehört',
            },
        },
        found: {
            title: { ru: 'Вас нашли', ua: 'Вас знайшли', en: 'You were found', de: 'Du wurdest gefunden' },
            line: {
                ru: 'До конца раунда вы наблюдаете за своей командой',
                ua: 'До кінця раунду ви спостерігаєте за своєю командою',
                en: 'You watch your team until the round ends',
                de: 'Bis zum Ende der Runde schaust du deinem Team zu',
            },
        },
    },
    hint: {
        take: { ru: 'Стать этим предметом', ua: 'Стати цим предметом', en: 'Become this object', de: 'In diesen Gegenstand verwandeln' },
        far: { ru: 'Подойдите ближе', ua: 'Підійдіть ближче', en: 'Come closer', de: 'Geh näher heran' },
        noRoom: { ru: 'Здесь мало места для этого предмета', ua: 'Тут замало місця для цього предмета', en: 'This object does not fit here', de: 'Dieser Gegenstand passt hier nicht hin' },
        noChanges: { ru: 'Менять предмет больше нельзя', ua: 'Змінювати предмет більше не можна', en: 'No changes left', de: 'Kein Wechsel mehr übrig' },
    },
    hit: {
        found: { ru: 'Найден', ua: 'Знайдено', en: 'Found', de: 'Gefunden' },
    },
    found: {
        left: { ru: '{{name}}: выход из матча', ua: '{{name}}: вихід із матчу', en: '{{name}} left the match', de: '{{name}} hat das Match verlassen' },
    },
    self: {
        turn: { ru: 'Колесо мыши поворачивает предмет', ua: 'Коліщатко миші повертає предмет', en: 'The mouse wheel turns the object', de: 'Das Mausrad dreht den Gegenstand' },
        forcedTaunt: { ru: 'Предмет издаст звук через {{seconds}} с', ua: 'Предмет видасть звук через {{seconds}} с', en: 'Your object makes a sound in {{seconds}} s', de: 'Dein Gegenstand macht in {{seconds}} s ein Geräusch' },
    },
    // Under the icons of the action tiles: one short word.
    actions: {
        take: { ru: 'Спрятаться', ua: 'Сховатися', en: 'Disguise', de: 'Tarnen' },
        change: { ru: 'Сменить', ua: 'Змінити', en: 'Change', de: 'Wechseln' },
        lock: { ru: 'Замереть', ua: 'Завмерти', en: 'Freeze', de: 'Stillstehen' },
        unlock: { ru: 'Отмереть', ua: 'Рухатися', en: 'Move', de: 'Bewegen' },
        decoy: { ru: 'Приманка', ua: 'Приманка', en: 'Decoy', de: 'Köder' },
        flash: { ru: 'Вспышка', ua: 'Спалах', en: 'Flash', de: 'Blendung' },
        taunt: { ru: 'Звук', ua: 'Звук', en: 'Sound', de: 'Geräusch' },
        scan: { ru: 'Сканер', ua: 'Сканер', en: 'Scan', de: 'Scannen' },
    },
    spectator: {
        label: { ru: 'Вы наблюдаете', ua: 'Ви спостерігаєте', en: 'You are watching', de: 'Du schaust zu' },
        switch: { ru: 'Другой игрок', ua: 'Інший гравець', en: 'Another player', de: 'Anderer Spieler' },
    },
    knocked: {
        title: { ru: 'Вы без сознания', ua: 'Ви непритомні', en: 'You are knocked out', de: 'Du bist bewusstlos' },
        line: {
            ru: 'Выстрелы мимо и по приманкам отнимают здоровье. Вы продолжите со старта',
            ua: 'Постріли повз і по приманках забирають здоров\'я. Ви продовжите зі старту',
            en: 'Missed shots and decoys cost health. You go on from the start',
            de: 'Fehlschüsse und Köder kosten Gesundheit. Du machst am Start weiter',
        },
    },
    // The hunters' dark screen while the others hide.
    wait: {
        title: { ru: 'Вы ищете', ua: 'Ви шукаєте', en: 'You hunt', de: 'Du suchst' },
        line: {
            ru: 'Соперники сейчас превращаются в предметы. Найдите и подстрелите всех, пока не вышло время',
            ua: 'Суперники зараз перетворюються на предмети. Знайдіть і підстрельте всіх, поки не вийшов час',
            en: 'Your opponents are turning into objects right now. Find and shoot them all before the time runs out',
            de: 'Die Gegner verwandeln sich gerade in Gegenstände. Finde und triff alle, bevor die Zeit abläuft',
        },
        note: { ru: 'Поиск начнётся, когда время выйдет', ua: 'Пошук почнеться, коли час вийде', en: 'The hunt starts when the time is up', de: 'Die Suche beginnt, wenn die Zeit um ist' },
    },
    roundEnd: {
        won: { ru: 'Раунд за вами', ua: 'Раунд за вами', en: 'Round won', de: 'Runde gewonnen' },
        lost: { ru: 'Раунд проигран', ua: 'Раунд програно', en: 'Round lost', de: 'Runde verloren' },
        hider: { ru: 'Нашли не всех', ua: 'Знайшли не всіх', en: 'Not everyone was found', de: 'Nicht alle wurden gefunden' },
        hunter: { ru: 'Нашли всех', ua: 'Знайшли всіх', en: 'Everyone was found', de: 'Alle wurden gefunden' },
        survivors: { ru: 'Не нашли: {{names}}', ua: 'Не знайшли: {{names}}', en: 'Not found: {{names}}', de: 'Nicht gefunden: {{names}}' },
        nextHunter: { ru: 'В следующем раунде вы ищете', ua: 'У наступному раунді ви шукаєте', en: 'Next round you hunt', de: 'In der nächsten Runde suchst du' },
        nextHider: { ru: 'В следующем раунде вы прячетесь', ua: 'У наступному раунді ви ховаєтеся', en: 'Next round you hide', de: 'In der nächsten Runde versteckst du dich' },
    },
    result: {
        win: { ru: 'Победа', ua: 'Перемога', en: 'Victory', de: 'Sieg' },
        loss: { ru: 'Поражение', ua: 'Поразка', en: 'Defeat', de: 'Niederlage' },
        draw: { ru: 'Ничья', ua: 'Нічия', en: 'Draw', de: 'Unentschieden' },
        byTime: {
            ru: 'Раундов поровну. Победила команда, которая дольше пряталась',
            ua: 'Раундів порівну. Перемогла команда, яка довше ховалася',
            en: 'Rounds are even. The team that stayed hidden longer wins',
            de: 'Gleichstand bei den Runden. Es gewinnt das Team, das länger versteckt blieb',
        },
        found: { ru: 'Находки', ua: 'Знахідки', en: 'Found', de: 'Gefunden' },
        survived: { ru: 'В укрытии', ua: 'У схованці', en: 'Hidden for', de: 'Versteckt' },
        points: { ru: 'Очки', ua: 'Очки', en: 'Points', de: 'Punkte' },
        backIn: { ru: 'Возврат на арену через {{time}}', ua: 'Повернення на арену через {{time}}', en: 'Back to the arena in {{time}}', de: 'Zurück zur Arena in {{time}}' },
    },
};
