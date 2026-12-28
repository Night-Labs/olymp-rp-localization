export default {
    done: {
        ru: '[Transform] {{model}}: готово за {{ms}} мс, скорость {{before}} -> {{after}} км/ч',
        ua: '[Transform] {{model}}: готово за {{ms}} мс, швидкість {{before}} -> {{after}} км/год',
        en: '[Transform] {{model}}: done in {{ms}} ms, speed {{before}} -> {{after}} km/h',
        de: '[Transform] {{model}}: fertig in {{ms}} ms, Tempo {{before}} -> {{after}} km/h',
    },
    failed: {
        ru: '[Transform] {{model}}: не вышло за {{ms}} мс, машина прежняя, скорость {{before}} -> {{after}} км/ч. Причина в логе сервера, [transform]',
        ua: '[Transform] {{model}}: не вийшло за {{ms}} мс, машина та сама, швидкість {{before}} -> {{after}} км/год. Причина в лозі сервера, [transform]',
        en: '[Transform] {{model}}: failed after {{ms}} ms, the vehicle is unchanged, speed {{before}} -> {{after}} km/h. The reason is in the server log, [transform]',
        de: '[Transform] {{model}}: nach {{ms}} ms gescheitert, das Fahrzeug ist unverändert, Tempo {{before}} -> {{after}} km/h. Der Grund steht im Server-Log, [transform]',
    },
    refused: {
        ru: '[Transform] {{model}}: отказ - {{reason}}',
        ua: '[Transform] {{model}}: відмова - {{reason}}',
        en: '[Transform] {{model}}: refused - {{reason}}',
        de: '[Transform] {{model}}: abgelehnt - {{reason}}',
    },
    cycleStopped: {
        ru: '[Transform] Цикл остановлен: ты вышел из машины или её больше нет.',
        ua: '[Transform] Цикл зупинено: ти вийшов з машини або її більше немає.',
        en: '[Transform] Cycle stopped: you left the vehicle or it is gone.',
        de: '[Transform] Zyklus gestoppt: Du hast das Fahrzeug verlassen oder es existiert nicht mehr.',
    },
    unsupported: {
        ru: 'Платформа этого сервера ещё не умеет менять модель машины. Нужна новая сборка сервера и клиента.',
        ua: 'Платформа цього сервера ще не вміє змінювати модель машини. Потрібна нова збірка сервера та клієнта.',
        en: 'This server runs a platform build without vehicle transform. It needs the new server and client build.',
        de: 'Die Plattform dieses Servers kann das Fahrzeugmodell noch nicht wechseln. Nötig ist der neue Server- und Client-Build.',
    },
};
