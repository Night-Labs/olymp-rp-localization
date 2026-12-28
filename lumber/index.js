import hub from './hub';
import windowKeys from './window';

export default {
    hub,
    window: windowKeys,
    crane: {
        header: {
            ru: 'Кран-манипулятор',
            ua: 'Кран-маніпулятор',
            en: 'Timber crane',
            de: 'Holzkran',
        },
        hint: {
            reach: { ru: 'Дальше / ближе', ua: 'Далі / ближче', en: 'Out / in', de: 'Weiter / näher' },
            slew: { ru: 'Поворот', ua: 'Поворот', en: 'Slew', de: 'Schwenken' },
            height: { ru: 'Выше / ниже', ua: 'Вище / нижче', en: 'Up / down', de: 'Heben / senken' },
            rotate: { ru: 'Вращать захват', ua: 'Обертати захват', en: 'Turn the grapple', de: 'Greifer drehen' },
            grab: { ru: 'Сжать захват', ua: 'Стиснути захват', en: 'Close the grapple', de: 'Greifer schließen' },
            release: { ru: 'Раскрыть захват', ua: 'Розкрити захват', en: 'Open the grapple', de: 'Greifer öffnen' },
            camera: { ru: 'Камера', ua: 'Камера', en: 'Camera', de: 'Kamera' },
            leave: { ru: 'Сложить кран', ua: 'Скласти кран', en: 'Fold the crane', de: 'Kran einklappen' },
        },
        busy: {
            ru: 'Кран занят или ещё складывается.',
            ua: 'Кран зайнятий або ще складається.',
            en: 'The crane is in use or still folding up.',
            de: 'Der Kran ist belegt oder klappt noch ein.',
        },
        moving: {
            ru: 'Остановите машину.',
            ua: 'Зупиніть машину.',
            en: 'Stop the truck first.',
            de: 'Halte den Lkw zuerst an.',
        },
        bunksFull: {
            ru: 'Кузов полон.',
            ua: 'Кузов повний.',
            en: 'The bunks are full.',
            de: 'Die Rungen sind voll.',
        },
        notHere: {
            ru: 'Сюда бревно не положить.',
            ua: 'Сюди колоду не покласти.',
            en: 'The trunk cannot be put down here.',
            de: 'Hier lässt sich der Stamm nicht ablegen.',
        },
    },
    trunk: {
        cut: {
            ru: 'Распилить ствол',
            ua: 'Розпиляти стовбур',
            en: 'Saw the trunk through',
            de: 'Den Stamm durchsägen',
        },
    },
    chainsaw: {
        missing: {
            ru: 'Возьмите бензопилу в руки: используйте её в инвентаре.',
            ua: 'Візьміть бензопилу в руки: використайте її в інвентарі.',
            en: 'Take the chainsaw out first: use it in your inventory.',
            de: 'Nimm zuerst die Kettensäge in die Hand: benutze sie im Inventar.',
        },
        takeWithYou: {
            ru: 'Сначала переложите бензопилу к себе в карманы.',
            ua: 'Спочатку перекладіть бензопилу до себе в кишені.',
            en: 'Move the chainsaw into your pockets first.',
            de: 'Leg die Kettensäge zuerst in deine Taschen.',
        },
    },
    fell: {
        prompt: {
            ru: 'Валить дерево',
            ua: 'Валити дерево',
            en: 'Fell the tree',
            de: 'Baum fällen',
        },
        busy: {
            ru: 'Это дерево уже пилят.',
            ua: 'Це дерево вже пиляють.',
            en: 'Someone is already cutting this tree.',
            de: 'An diesem Baum sägt schon jemand.',
        },
        power: {
            ru: 'Обороты',
            ua: 'Оберти',
            en: 'Throttle',
            de: 'Drehzahl',
        },
        cut: {
            ru: 'Пропил',
            ua: 'Пропил',
            en: 'Cut',
            de: 'Schnitt',
        },
        stalled: {
            ru: 'Заклинило',
            ua: 'Заклинило',
            en: 'Bound',
            de: 'Verklemmt',
        },
        hint: {
            throttle: { ru: 'Газ', ua: 'Газ', en: 'Throttle', de: 'Gas' },
            stop: { ru: 'Остановиться', ua: 'Зупинитися', en: 'Stop', de: 'Aufhören' },
        },
    },
    job: {
        header: {
            ru: 'Лесопилка',
            ua: 'Лісопилка',
            en: 'Sawmill',
            de: 'Sägewerk',
        },
        blip: {
            ru: 'Лесопилка',
            ua: 'Лісопилка',
            en: 'Sawmill',
            de: 'Sägewerk',
        },
        started: {
            ru: 'Вы устроились лесорубом и получили служебную бензопилу. Грузовик с краном можно арендовать у бригадира за {{price}}.',
            ua: 'Ви влаштувалися лісорубом і отримали службову бензопилу. Вантажівку з краном можна орендувати в бригадира за {{price}}.',
            en: 'You were hired as a lumberjack and got a work chainsaw. The foreman rents out a crane truck for {{price}}.',
            de: 'Du arbeitest jetzt als Holzfäller und hast eine Dienst-Kettensäge bekommen. Beim Vorarbeiter kannst du einen Kran-Lkw für {{price}} mieten.',
        },
        noSpace: {
            ru: 'Освободите место в карманах под бензопилу.',
            ua: 'Звільніть місце в кишенях для бензопили.',
            en: 'Make room in your pockets for the chainsaw.',
            de: 'Mach in deinen Taschen Platz für die Kettensäge.',
        },
        stopped: {
            ru: 'Вы уволились с лесопилки.',
            ua: 'Ви звільнилися з лісопилки.',
            en: 'You quit the sawmill.',
            de: 'Du hast im Sägewerk gekündigt.',
        },
        truckRented: {
            ru: 'Грузовик ждёт вас на площадке лесопилки.',
            ua: 'Вантажівка чекає на вас на майданчику лісопилки.',
            en: 'Your truck is waiting in the sawmill yard.',
            de: 'Dein Lkw wartet auf dem Hof des Sägewerks.',
        },
        truckAlready: {
            ru: 'У вашей бригады уже есть грузовик.',
            ua: 'У вашої бригади вже є вантажівка.',
            en: 'Your crew already has a truck.',
            de: 'Deine Kolonne hat bereits einen Lkw.',
        },
        noSpot: {
            ru: 'Площадка занята, освободите место и попробуйте снова.',
            ua: 'Майданчик зайнятий, звільніть місце й спробуйте знову.',
            en: 'The yard is blocked. Clear a spot and try again.',
            de: 'Der Hof ist belegt. Mach einen Platz frei und versuche es erneut.',
        },
        truckWrecked: {
            ru: 'Грузовик бригады уничтожен. Чтобы работать дальше, арендуйте новый у бригадира.',
            ua: 'Вантажівку бригади знищено. Щоб працювати далі, орендуйте нову в бригадира.',
            en: 'The crew truck was wrecked. Rent a new one from the foreman to keep working.',
            de: 'Der Lkw der Kolonne wurde zerstört. Miete beim Vorarbeiter einen neuen, um weiterzuarbeiten.',
        },
        notYourTruck: {
            ru: 'Это чужой арендованный грузовик.',
            ua: 'Це чужа орендована вантажівка.',
            en: 'This rented truck belongs to someone else.',
            de: 'Dieser gemietete Lkw gehört jemand anderem.',
        },
    },
};
