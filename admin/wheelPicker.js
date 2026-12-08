// /wheel_picker: every Olymp Design wheel, where it is sold and handed out, and its donate item.
export default {
    title: { ru: 'Подбор колёс', ua: 'Підбір коліс', en: 'Wheel picker', de: 'Felgenauswahl' },
    noVehicle: {
        ru: 'Сядьте за руль машины, чтобы примерять колёса',
        ua: 'Сядьте за кермо машини, щоб приміряти колеса',
        en: "Take a car's driver seat to try the wheels on",
        de: 'Setz dich ans Steuer eines Autos, um die Felgen anzuprobieren',
    },

    filter: {
        all: { ru: 'Все', ua: 'Усі', en: 'All', de: 'Alle' },
        free: { ru: 'Нигде нет', ua: 'Ніде немає', en: 'Unused', de: 'Unbenutzt' },
        sale: { ru: 'В продаже', ua: 'У продажу', en: 'On sale', de: 'Im Verkauf' },
        cases: { ru: 'В кейсах', ua: 'У кейсах', en: 'In cases', de: 'In Kisten' },
        battlePass: { ru: 'В БП', ua: 'У БП', en: 'In BP', de: 'Im BP' },
        donate: { ru: 'Донат-предмет', ua: 'Донат-предмет', en: 'Donate item', de: 'Spendengegenstand' },
    },
    tag: {
        case: { ru: 'Кейс', ua: 'Кейс', en: 'Case', de: 'Kiste' },
        battlePass: { ru: 'БП', ua: 'БП', en: 'BP', de: 'BP' },
        donate: { ru: 'Донат', ua: 'Донат', en: 'Donate', de: 'Spende' },
    },

    info: {
        sale: { ru: 'Продажа в LSC', ua: 'Продаж у LSC', en: 'Sold at LSC', de: 'Verkauf bei LSC' },
        cases: { ru: 'Кейсы', ua: 'Кейси', en: 'Cases', de: 'Kisten' },
        battlePass: { ru: 'Боевые пропуска', ua: 'Бойові перепустки', en: 'Battle passes', de: 'Battle Passes' },
        item: { ru: 'Донат-предмет', ua: 'Донат-предмет', en: 'Donate item', de: 'Spendengegenstand' },
        none: { ru: 'нет', ua: 'немає', en: 'none', de: 'keine' },
        inCode: { ru: 'задан в коде', ua: 'заданий у коді', en: 'set in code', de: 'im Code festgelegt' },
        inGame: { ru: 'добавлен из игры', ua: 'доданий із гри', en: 'added in game', de: 'im Spiel hinzugefügt' },
    },

    copyName: { ru: 'Название', ua: 'Назва', en: 'Name', de: 'Name' },
    copyId: { ru: 'ID', ua: 'ID', en: 'ID', de: 'ID' },
    copied: { ru: 'Скопировано', ua: 'Скопійовано', en: 'Copied', de: 'Kopiert' },

    value: { ru: 'Стоимость предмета, коины', ua: 'Вартість предмета, коїни', en: 'Item worth, coins', de: 'Wert des Gegenstands, Coins' },
    add: { ru: 'Добавить в донат-предметы', ua: 'Додати до донат-предметів', en: 'Add to donate items', de: 'Zu Spendengegenständen hinzufügen' },
    addExclusive: {
        ru: 'В LSC колесо появится с замком и будет ставиться только по предмету.',
        ua: "У LSC колесо з'явиться із замком і встановлюватиметься лише за предметом.",
        en: 'The wheel shows up at LSC locked and is fitted with the item only.',
        de: 'Die Felge erscheint bei LSC gesperrt und wird nur mit dem Gegenstand montiert.',
    },
    addVirts: {
        ru: 'Колесо продаётся за вирты: предмет поставит его без оплаты.',
        ua: 'Колесо продається за вірти: предмет встановить його без оплати.',
        en: 'The wheel is sold for virts: the item fits it without paying.',
        de: 'Die Felge wird für Virts verkauft: der Gegenstand montiert sie ohne Bezahlung.',
    },
    remove: { ru: 'Убрать из донат-предметов', ua: 'Прибрати з донат-предметів', en: 'Remove from donate items', de: 'Aus Spendengegenständen entfernen' },
    removeConfirm: { ru: 'Точно убрать? Нажмите ещё раз', ua: 'Точно прибрати? Натисніть ще раз', en: 'Remove it? Click again', de: 'Wirklich entfernen? Erneut klicken' },
    removeHint: {
        ru: 'Предметы, выданные через /give_donate_item, пропадут со складов игроков.',
        ua: 'Предмети, видані через /give_donate_item, зникнуть зі складів гравців.',
        en: "Items handed out with /give_donate_item disappear from the players' warehouses.",
        de: 'Mit /give_donate_item vergebene Gegenstände verschwinden aus den Lagern der Spieler.',
    },
    removeBlocked: {
        ru: 'Колесо есть или было в боевом пропуске, или стоит в кейсе: убрать его нельзя.',
        ua: 'Колесо є або було в бойовій перепустці, або є в кейсі: прибрати його не можна.',
        en: 'The wheel is or was in a battle pass, or is in a case: it cannot be removed.',
        de: 'Die Felge ist oder war in einem Battle Pass oder steckt in einer Kiste: sie kann nicht entfernt werden.',
    },

    notify: {
        added: {
            ru: 'Колесо {{name}} теперь донат-предмет: {{id}}',
            ua: 'Колесо {{name}} тепер донат-предмет: {{id}}',
            en: 'Wheel {{name}} is a donate item now: {{id}}',
            de: 'Felge {{name}} ist jetzt ein Spendengegenstand: {{id}}',
        },
        removed: {
            ru: 'Колесо {{name}} больше не донат-предмет: {{id}}',
            ua: 'Колесо {{name}} більше не донат-предмет: {{id}}',
            en: 'Wheel {{name}} is no longer a donate item: {{id}}',
            de: 'Felge {{name}} ist kein Spendengegenstand mehr: {{id}}',
        },
        already: { ru: 'У этого колеса уже есть донат-предмет', ua: 'У цього колеса вже є донат-предмет', en: 'This wheel has a donate item already', de: 'Diese Felge hat bereits einen Spendengegenstand' },
        notAdded: { ru: 'Это колесо не добавлялось из игры', ua: 'Це колесо не додавалося з гри', en: 'This wheel was not added in game', de: 'Diese Felge wurde nicht im Spiel hinzugefügt' },
        inUse: {
            ru: 'Колесо есть или было в боевом пропуске, или стоит в кейсе: убрать его нельзя',
            ua: 'Колесо є або було в бойовій перепустці, або є в кейсі: прибрати його не можна',
            en: 'The wheel is or was in a battle pass, or is in a case: it cannot be removed',
            de: 'Die Felge ist oder war in einem Battle Pass oder steckt in einer Kiste: sie kann nicht entfernt werden',
        },
        failed: { ru: 'Не удалось сохранить, попробуйте ещё раз', ua: 'Не вдалося зберегти, спробуйте ще раз', en: 'Could not save, try again', de: 'Speichern fehlgeschlagen, versuch es erneut' },
        notFound: { ru: 'Колесо не найдено', ua: 'Колесо не знайдено', en: 'Wheel not found', de: 'Felge nicht gefunden' },
    },
};
