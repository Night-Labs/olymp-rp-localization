export const hud = {
    checkpoint: { ru: 'Чекпоинт', ua: 'Чекпоінт', en: 'Checkpoint', de: 'Checkpoint' },
    lap: { ru: 'Круг', ua: 'Коло', en: 'Lap', de: 'Runde' },
    ownTime: { ru: 'Ваше время', ua: 'Ваш час', en: 'Your time', de: 'Deine Zeit' },
    kills: { ru: 'Убийства', ua: 'Вбивства', en: 'Kills', de: 'Kills' },
    lives: { ru: 'Жизни', ua: 'Життя', en: 'Lives', de: 'Leben' },
    // Dead, and brought back by the rules of the creation alone.
    waiting: { ru: 'Вы ждёте возвращения в игру', ua: 'Ви чекаєте на повернення в гру', en: 'You are waiting to be brought back', de: 'Du wartest auf den Wiedereinstieg' },
    youAreOut: { ru: 'Вы выбыли', ua: 'Ви вибули', en: 'You are out', de: 'Du bist ausgeschieden' },

    // Staff who watch a match.
    players: { ru: 'Игроков:', ua: 'Гравців:', en: 'Players:', de: 'Spieler:' },
    noPlayers: { ru: 'Игроков нет', ua: 'Гравців немає', en: 'No players', de: 'Keine Spieler' },
    // In place of the time of a player who went out.
    out: { ru: 'выбыл', ua: 'вибув', en: 'out', de: 'raus' },
    // Over the name of the player the buttons act on, or over "Free camera" with nobody chosen.
    following: { ru: 'Вы следите за игроком', ua: 'Ви стежите за гравцем', en: 'You are following', de: 'Du folgst' },
    chosen: { ru: 'Выбран игрок', ua: 'Обрано гравця', en: 'Chosen player', de: 'Ausgewählter Spieler' },
    camera: { ru: 'Камера', ua: 'Камера', en: 'Camera', de: 'Kamera' },
    freeCamera: { ru: 'Свободная камера', ua: 'Вільна камера', en: 'Free camera', de: 'Freie Kamera' },
    toCheckpoint: { ru: 'К чекпоинту', ua: 'До чекпоінту', en: 'To checkpoint', de: 'Zum Checkpoint' },
    remove: { ru: 'Удалить', ua: 'Видалити', en: 'Remove', de: 'Entfernen' },
    leave: { ru: 'Выйти', ua: 'Вийти', en: 'Leave', de: 'Verlassen' },
    messageToAll: { ru: 'Сообщение всем', ua: 'Повідомлення всім', en: 'Message to all', de: 'Nachricht an alle' },
    send: { ru: 'Отправить', ua: 'Надіслати', en: 'Send', de: 'Senden' },
    stop: { ru: 'Завершить матч', ua: 'Завершити матч', en: 'End the match', de: 'Match beenden' },
    // The same two of an open world.
    stopWorld: { ru: 'Закрыть мир', ua: 'Закрити світ', en: 'Close the world', de: 'Welt schließen' },
    cancelPrizes: { ru: 'Отменить призы', ua: 'Скасувати призи', en: 'Cancel prizes', de: 'Preise streichen' },
    // The whole creation, off the list.
    hide: { ru: 'Скрыть режим', ua: 'Приховати режим', en: 'Hide the mode', de: 'Modus ausblenden' },
    back: { ru: 'Отмена', ua: 'Скасувати', en: 'Cancel', de: 'Abbrechen' },
    keys: {
        switch: { ru: 'Другой игрок', ua: 'Інший гравець', en: 'Another player', de: 'Anderer Spieler' },
        fly: { ru: 'Полет', ua: 'Політ', en: 'Fly', de: 'Fliegen' },
        speed: { ru: 'Скорость', ua: 'Швидкість', en: 'Speed', de: 'Tempo' },
        panel: { ru: 'Панель', ua: 'Панель', en: 'Panel', de: 'Panel' },
        putBack: { ru: 'Удерживайте: назад на трассу', ua: 'Утримуйте: назад на трасу', en: 'Hold: back on the course', de: 'Halten: zurück auf die Strecke' },
    },
    ask: {
        remove: { ru: 'Удалить {{name}}?', ua: 'Видалити {{name}}?', en: 'Remove {{name}}?', de: '{{name}} entfernen?' },
        removeText: { ru: 'Игрок сразу покинет матч', ua: 'Гравець одразу залишить матч', en: 'The player leaves the match at once', de: 'Der Spieler verlässt das Match sofort' },
        stop: { ru: 'Завершить матч?', ua: 'Завершити матч?', en: 'End the match?', de: 'Match beenden?' },
        stopText: { ru: 'Матч закончится сейчас для всех', ua: 'Матч закінчиться зараз для всіх', en: 'The match ends now for everyone', de: 'Das Match endet jetzt für alle' },
        stopPrizes: {
            ru: 'Матч закончится сейчас для всех. Что будет с призами?',
            ua: 'Матч закінчиться зараз для всіх. Що буде з призами?',
            en: 'The match ends now for everyone. What becomes of the prizes?',
            de: 'Das Match endet jetzt für alle. Was geschieht mit den Preisen?',
        },
        prizesPay: { ru: 'Выдать по местам тем, кто уже достиг цели', ua: 'Видати за місцями тим, хто вже досяг мети', en: 'Pay those who have met the goal, by place', de: 'Nach Plätzen an alle, die das Ziel erreicht haben' },
        prizesNone: { ru: 'Не выдавать', ua: 'Не видавати', en: 'No prizes', de: 'Keine Preise' },
        prizesMissing: { ru: 'Сначала выберите, что будет с призами', ua: 'Спершу виберіть, що буде з призами', en: 'Choose what becomes of the prizes first', de: 'Wähle zuerst, was mit den Preisen geschieht' },
        removeWorldText: {
            ru: 'Игрок сразу покинет мир и сможет вернуться через час',
            ua: 'Гравець одразу залишить світ і зможе повернутися за годину',
            en: 'The player leaves the world at once and can come back in an hour',
            de: 'Der Spieler verlässt die Welt sofort und kann in einer Stunde zurückkommen',
        },
        stopWorld: { ru: 'Закрыть мир?', ua: 'Закрити світ?', en: 'Close the world?', de: 'Welt schließen?' },
        stopWorldText: { ru: 'Мир сохранится и закроется сейчас для всех', ua: 'Світ збережеться і закриється зараз для всіх', en: 'The world is saved and closes now for everyone', de: 'Die Welt wird gespeichert und schließt jetzt für alle' },
        hide: { ru: 'Скрыть режим?', ua: 'Приховати режим?', en: 'Hide the mode?', de: 'Modus ausblenden?' },
        hideText: {
            ru: 'Режим пропадёт из каталога. Этот матч продолжится, пока вы его не завершите. Автор увидит причину.',
            ua: 'Режим зникне з каталогу. Цей матч триватиме, доки ви його не завершите. Автор побачить причину.',
            en: 'The mode leaves the catalogue. This match goes on until you end it. The author sees the reason.',
            de: 'Der Modus verschwindet aus dem Katalog. Dieses Match läuft weiter, bis du es beendest. Der Autor sieht den Grund.',
        },
        hideWorldText: {
            ru: 'Режим пропадёт из каталога, а его миры сохранятся и закроются. Автор увидит причину.',
            ua: 'Режим зникне з каталогу, а його світи збережуться і закриються. Автор побачить причину.',
            en: 'The mode leaves the catalogue, and its worlds are saved and close. The author sees the reason.',
            de: 'Der Modus verschwindet aus dem Katalog, seine Welten werden gespeichert und geschlossen. Der Autor sieht den Grund.',
        },
        cancelPrizes: { ru: 'Отменить призы?', ua: 'Скасувати призи?', en: 'Cancel the prizes?', de: 'Preise streichen?' },
        cancelPrizesText: {
            ru: 'За этот матч никто не получит приз. Вернуть призы будет нельзя',
            ua: 'За цей матч ніхто не отримає приз. Повернути призи буде неможливо',
            en: 'Nobody gets a prize for this match. The prizes cannot be brought back',
            de: 'Für dieses Match bekommt niemand einen Preis. Die Preise lassen sich nicht zurückholen',
        },
    },
};
