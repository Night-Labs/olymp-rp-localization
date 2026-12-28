// One event and the settings of a device, as the rest is to be written: what each entry of a list means stands in `entries`; what an event
// hands over is told by `argTips` of the blocks.
export const patterns = {
    on: {
        death: {
            does: {
                ru: 'Срабатывает каждый раз, когда кто-то из игроков погиб.',
                ua: 'Спрацьовує щоразу, коли хтось із гравців загинув.',
                en: 'Runs every time one of the players dies.',
                de: 'Läuft jedes Mal, wenn ein Spieler stirbt.',
            },
        },
    },
    device: {
        value: {
            does: {
                ru: 'Говорит числом, что сейчас настроено в устройстве.',
                ua: 'Каже числом, що зараз налаштовано в пристрої.',
                en: 'Tells as a number how a device is set now.',
                de: 'Sagt als Zahl, wie ein Gerät gerade eingestellt ist.',
            },
            entries: {
                price: { ru: 'Сколько стоит товар в магазине.', ua: 'Скільки коштує товар у магазині.', en: 'What the goods of a shop cost.', de: 'Was die Ware im Laden kostet.' },
                damage: { ru: 'Сколько здоровья в секунду отнимает опасная зона.', ua: "Скільки здоров'я за секунду забирає небезпечна зона.", en: 'How much health a hazard zone takes each second.', de: 'Wie viel Gesundheit eine Gefahrenzone pro Sekunde nimmt.' },
                amount: { ru: 'Сколько даёт предмет для подбора: патронов, гранат или здоровья.', ua: "Скільки дає предмет для підбирання: набоїв, гранат або здоров'я.", en: 'How much a pickup gives: ammo, grenades or health.', de: 'Wie viel ein Aufsammler gibt: Munition, Granaten oder Gesundheit.' },
                height: { ru: 'На сколько метров вверх подбрасывает батут.', ua: 'На скільки метрів угору підкидає батут.', en: 'How many metres up a jump pad throws.', de: 'Wie viele Meter ein Sprungpad hochwirft.' },
                push: { ru: 'До скольких км/ч разгоняет площадка.', ua: 'До скількох км/год розганяє майданчик.', en: 'How fast a speed pad pushes, in km/h.', de: 'Auf wie viel km/h ein Schubpad beschleunigt.' },
                pace: { ru: 'Скорость платформы. 100 - обычная, 200 - вдвое быстрее.', ua: 'Швидкість платформи. 100 - звичайна, 200 - удвічі швидше.', en: 'Speed of a platform. 100 is normal, 200 is twice as fast.', de: 'Tempo einer Plattform. 100 ist normal, 200 doppelt so schnell.' },
                size: { ru: 'Размер надписи, эффекта или метки на карте. 100 - обычный.', ua: 'Розмір напису, ефекту або мітки на карті. 100 - звичайний.', en: 'Size of a sign, an effect or a map mark. 100 is normal.', de: 'Größe von Schild, Effekt oder Kartenmarke. 100 ist normal.' },
                seenFrom: { ru: 'С какого расстояния видна надпись или маркер, в метрах.', ua: 'З якої відстані видно напис або маркер, у метрах.', en: 'From how many metres a sign or a marker is seen.', de: 'Aus wie vielen Metern man ein Schild oder einen Marker sieht.' },
                brightness: { ru: 'Насколько ярко светит лампа.', ua: 'Наскільки яскраво світить лампа.', en: 'How bright a light is.', de: 'Wie hell ein Licht leuchtet.' },
                range: { ru: 'Как далеко достаёт свет или звук, в метрах.', ua: 'Як далеко сягає світло або звук, у метрах.', en: 'How far a light or a sound reaches, in metres.', de: 'Wie weit Licht oder Ton reicht, in Metern.' },
                volume: { ru: 'Насколько громко играет колонка.', ua: 'Наскільки гучно грає колонка.', en: 'How loud a speaker plays.', de: 'Wie laut ein Lautsprecher spielt.' },
                seconds: { ru: 'Сколько секунд длится раунд.', ua: 'Скільки секунд триває раунд.', en: 'How many seconds a round lasts.', de: 'Wie viele Sekunden eine Runde dauert.' },
                width: { ru: 'Ширина зоны или маркера в метрах.', ua: 'Ширина зони або маркера в метрах.', en: 'Width of a zone or a marker, in metres.', de: 'Breite einer Zone oder eines Markers in Metern.' },
                length: { ru: 'Длина зоны или маркера в метрах. У круглой зоны её нет.', ua: 'Довжина зони або маркера в метрах. У круглої зони її немає.', en: 'Length of a zone or a marker, in metres. A round zone has none.', de: 'Länge einer Zone oder eines Markers in Metern. Eine runde Zone hat keine.' },
                tall: { ru: 'Высота зоны или маркера в метрах. У круглой зоны её нет.', ua: 'Висота зони або маркера в метрах. У круглої зони її немає.', en: 'Height of a zone or a marker, in metres. A round zone has none.', de: 'Höhe einer Zone oder eines Markers in Metern. Eine runde Zone hat keine.' },
                wreck: { ru: 'Через сколько секунд исчезает разбитая машина.', ua: 'Через скільки секунд зникає розбита машина.', en: 'After how many seconds a wrecked vehicle is gone.', de: 'Nach wie vielen Sekunden ein Wrack verschwindet.' },
            },
            note: {
                ru: 'В списке только те настройки, которые есть у выбранного устройства.',
                ua: 'У списку лише ті налаштування, які є у вибраного пристрою.',
                en: 'The list has only the settings the picked device has.',
                de: 'Die Liste zeigt nur, was das gewählte Gerät hat.',
            },
        },
    },
};