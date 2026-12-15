/** Graveyard survival (server gameEvents/modes/graveyardSurvival): waves of the dead at the Hill Valley Church cemetery. */
export default {
    name: { ru: 'Ночь на кладбище', ua: 'Ніч на цвинтарі', en: 'Graveyard Night', de: 'Friedhofsnacht' },
    hud: {
        wave: {
            ru: 'Волна {{wave}}/{{waves}}   Осталось: {{left}}',
            ua: 'Хвиля {{wave}}/{{waves}}   Залишилось: {{left}}',
            en: 'Wave {{wave}}/{{waves}}   Left: {{left}}',
            de: 'Welle {{wave}}/{{waves}}   Übrig: {{left}}',
        },
        next: {
            ru: 'Мёртвые поднимутся через {{seconds}} с',
            ua: 'Мертві підведуться через {{seconds}} с',
            en: 'The dead rise in {{seconds}} s',
            de: 'Die Toten erheben sich in {{seconds}} s',
        },
    },
    message: {
        waveTitle: { ru: 'Волна {{wave}} из {{waves}}', ua: 'Хвиля {{wave}} з {{waves}}', en: 'Wave {{wave}} of {{waves}}', de: 'Welle {{wave}} von {{waves}}' },
        waveText: { ru: 'Мёртвые встают из могил', ua: 'Мертві встають із могил', en: 'The dead are rising from their graves', de: 'Die Toten steigen aus ihren Gräbern' },
        clearedTitle: { ru: 'Волна {{wave}} отбита', ua: 'Хвилю {{wave}} відбито', en: 'Wave {{wave}} cleared', de: 'Welle {{wave}} abgewehrt' },
        clearedText: {
            ru: 'Павшие встают. Следующая волна через {{seconds}} с',
            ua: 'Полеглі встають. Наступна хвиля через {{seconds}} с',
            en: 'The fallen get up. Next wave in {{seconds}} s',
            de: 'Die Gefallenen stehen auf. Nächste Welle in {{seconds}} s',
        },
        wonTitle: { ru: 'Рассвет', ua: 'Світанок', en: 'Dawn', de: 'Morgengrauen' },
        wonText: { ru: 'Вы продержались до утра', ua: 'Ви протрималися до ранку', en: 'You held out until morning', de: 'Ihr habt bis zum Morgen durchgehalten' },
        lostTitle: { ru: 'Мёртвые победили', ua: 'Мертві перемогли', en: 'The dead won', de: 'Die Toten haben gesiegt' },
        lostText: { ru: 'Пали на волне {{wave}}', ua: 'Полягли на хвилі {{wave}}', en: 'Fell on wave {{wave}}', de: 'Gefallen in Welle {{wave}}' },
    },
    notify: {
        outside: {
            ru: 'Вы покинули кладбище. Вернитесь, иначе погибнете',
            ua: 'Ви залишили цвинтар. Поверніться, інакше загинете',
            en: 'You left the cemetery. Get back or you will die',
            de: 'Du hast den Friedhof verlassen. Kehr zurück, sonst stirbst du',
        },
        down: {
            ru: 'Вы пали. Встанете, когда волна будет отбита',
            ua: 'Ви полягли. Підведетеся, коли хвилю буде відбито',
            en: 'You are down. You get up once the wave is cleared',
            de: 'Du bist gefallen. Du stehst auf, sobald die Welle abgewehrt ist',
        },
    },
};
