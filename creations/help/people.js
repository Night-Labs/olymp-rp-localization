// Help of the blocks about characters (engine/match.ts and modes/creation/people.ts say what they do).
export const people = {
    make: {
        does: {
            ru: 'В мире появляются новые персонажи и сразу действуют сами.',
            ua: "У світі з'являються нові персонажі й одразу діють самі.",
            en: 'New characters appear in the world and act by themselves at once.',
            de: 'Neue Figuren erscheinen in der Welt und handeln sofort von selbst.',
        },
        args: {
            object: {
                ru: 'Кого: устройство "{{dNpc}}". Зоны, точки старта и предметы персонажей не создают.',
                ua: 'Кого: пристрій "{{dNpc}}". Зони, точки старту й предмети персонажів не створюють.',
                en: 'Who: a "{{dNpc}}" device. Zones, spawn points and objects do not make characters.',
                de: 'Wen: ein Gerät "{{dNpc}}". Zonen, Startpunkte und Objekte erzeugen keine Figuren.',
            },
            count: { ru: 'Сколько: от 1 до {{makeMax}} за один раз.', ua: 'Скільки: від 1 до {{makeMax}} за один раз.', en: 'How many: from 1 to {{makeMax}} at a time.', de: 'Wie viele: 1 bis {{makeMax}} auf einmal.' },
            point: {
                ru: 'Где: в зоне каждый встанет в случайном месте, у предмета или игрока - рядом. Если пусто, то там, где стоит устройство.',
                ua: 'Де: у зоні кожен стане у випадковому місці, біля предмета чи гравця - поруч. Якщо порожньо, то там, де стоїть пристрій.',
                en: 'Where: in a zone each stands at a random spot, at an object or a player beside it. Left empty: where the device stands.',
                de: 'Wo: In einer Zone steht jede an einer zufälligen Stelle, bei Objekt oder Spieler daneben. Leer: dort, wo das Gerät steht.',
            },
        },
        first: {
            ru: 'Поставьте на карту устройство "{{dNpc}}". Приказы новым персонажам кладут внутрь этого блока: там есть "{{tNewCharacter}}".',
            ua: 'Поставте на карту пристрій "{{dNpc}}". Накази новим персонажам кладуть усередину цього блока: там є "{{tNewCharacter}}".',
            en: 'Put a "{{dNpc}}" device on the map. Orders to the new characters go inside this block: "{{tNewCharacter}}" is there.',
            de: 'Stell ein Gerät "{{dNpc}}" auf die Karte. Befehle an die neuen Figuren kommen in diesen Block: Dort gibt es "{{tNewCharacter}}".',
        },
        note: {
            ru: 'Устройство и само ставит персонажей в начале игры. Не нужно - поставьте в нём "{{npcAtStart}}" на 0. Живых сразу не больше, чем "{{npcMax}}", и не больше {{peopleMax}} во всём мире.',
            ua: 'Пристрій і сам ставить персонажів на початку гри. Не треба - поставте в ньому "{{npcAtStart}}" на 0. Живих одразу не більше, ніж "{{npcMax}}", і не більше {{peopleMax}} в усьому світі.',
            en: 'The device also puts characters there when the game starts. To stop that set "{{npcAtStart}}" to 0 in it. No more live at once than "{{npcMax}}", and {{peopleMax}} in the whole world.',
            de: 'Das Gerät stellt auch selbst Figuren zum Spielbeginn hin. Willst du das nicht, setze dort "{{npcAtStart}}" auf 0. Zugleich leben nie mehr als "{{npcMax}}" und {{peopleMax}} in der ganzen Welt.',
        },
    },
    remove: {
        does: { ru: 'Один персонаж сразу исчезает.', ua: 'Один персонаж одразу зникає.', en: 'One character disappears at once.', de: 'Eine Figur verschwindet sofort.' },
        note: {
            ru: 'Это не убийство: награды за него нет, и новый на его место не придёт.',
            ua: 'Це не вбивство: нагороди за нього немає, і новий на його місце не прийде.',
            en: 'It is not a kill: nobody is rewarded, and no new one comes in its place.',
            de: 'Das ist kein Kill: Niemand wird belohnt, und es kommt keine neue nach.',
        },
    },
    removeAll: {
        does: {
            ru: 'Сразу исчезают все живые персонажи, которых создало это устройство.',
            ua: 'Одразу зникають усі живі персонажі, яких створив цей пристрій.',
            en: 'All living characters this device has made disappear at once.',
            de: 'Alle lebenden Figuren, die dieses Gerät erzeugt hat, verschwinden sofort.',
        },
        args: {
            object: {
                ru: 'Чьих: устройство "{{dNpc}}", а не один персонаж.',
                ua: 'Чиїх: пристрій "{{dNpc}}", а не один персонаж.',
                en: 'Whose: a "{{dNpc}}" device, not a single character.',
                de: 'Wessen: ein Gerät "{{dNpc}}", nicht eine einzelne Figur.',
            },
        },
        note: {
            ru: 'Новые на их место не придут. Чтобы вернуть, создайте их снова.',
            ua: 'Нові на їхнє місце не прийдуть. Щоб повернути, створіть їх знову.',
            en: 'No new ones come in their place. Make them again to have them back.',
            de: 'Es kommen keine neuen nach. Erzeuge sie noch einmal, wenn du sie wieder brauchst.',
        },
    },
    goTo: {
        does: {
            ru: 'Персонаж идёт или бежит к месту, а там снова действует сам.',
            ua: 'Персонаж іде або біжить до місця, а там знову діє сам.',
            en: 'A character walks or runs to a place and acts by itself again there.',
            de: 'Eine Figur geht oder läuft zu einem Ort und handelt dort wieder von selbst.',
        },
        note: {
            ru: 'В пути он ни на кого не нападает. Простые ящики обойдёт, а в лабиринте или на другом этаже может застрять. В другую локацию сам не дойдёт.',
            ua: 'Дорогою він ні на кого не нападає. Прості ящики обійде, а в лабіринті чи на іншому поверсі може застрягти. В іншу локацію сам не дійде.',
            en: 'It attacks nobody on the way. It goes round simple crates but may get stuck in a maze or on another floor. It cannot walk to another location.',
            de: 'Unterwegs greift sie niemanden an. Um einfache Kisten geht sie herum, in Labyrinthen oder anderen Etagen kann sie hängen bleiben. In eine andere Location kommt sie nicht zu Fuß.',
        },
    },
    attack: {
        does: {
            ru: 'Персонаж нападает на того, кого вы укажете, даже на своего.',
            ua: 'Персонаж нападає на того, кого ви вкажете, навіть на свого.',
            en: 'A character attacks whoever you name, even a friend.',
            de: 'Eine Figur greift an, wen du nennst, sogar einen Freund.',
        },
        args: {
            player: {
                ru: 'На кого: игрок или другой персонаж. Предметы и машины не подходят.',
                ua: 'На кого: гравець або інший персонаж. Предмети й машини не підходять.',
                en: 'Whom: a player or another character. Objects and vehicles do not fit.',
                de: 'Wen: ein Spieler oder eine andere Figur. Objekte und Fahrzeuge passen nicht.',
            },
        },
        note: {
            ru: 'После победы он снова ведёт себя как обычно. Если в устройстве урон 0, он только целится.',
            ua: 'Після перемоги він знову поводиться як звичайно. Якщо в пристрої шкода 0, він лише цілиться.',
            en: 'After winning it behaves as usual again. With damage 0 in the device it only takes aim.',
            de: 'Nach dem Sieg verhält sie sich wieder wie sonst. Mit Schaden 0 im Gerät zielt sie nur.',
        },
    },
    follow: {
        does: {
            ru: 'Персонаж ходит за игроком или за другим персонажем, как спутник.',
            ua: 'Персонаж ходить за гравцем або за іншим персонажем, як супутник.',
            en: 'A character goes along with a player or another character, like a companion.',
            de: 'Eine Figur begleitet einen Spieler oder eine andere Figur.',
        },
        args: {
            at: {
                ru: 'За кем: игрок или другой персонаж. Предметы и машины не подходят.',
                ua: 'За ким: гравець або інший персонаж. Предмети й машини не підходять.',
                en: 'After whom: a player or another character. Objects and vehicles do not fit.',
                de: 'Wem: einem Spieler oder einer anderen Figur. Objekte und Fahrzeuge passen nicht.',
            },
        },
        note: {
            ru: 'В машину садится вместе с ним, если есть свободное место, иначе ждёт. Если отстал больше чем на 90 метров, появится рядом. Чтобы перестал, возьмите "{{bStand}}".',
            ua: 'У машину сідає разом із ним, якщо є вільне місце, інакше чекає. Якщо відстав більш ніж на 90 метрів, з\'явиться поруч. Щоб перестав, візьміть "{{bStand}}".',
            en: 'It gets into their vehicle with them if a seat is free, else it waits. If it is more than 90 metres behind, it appears next to them. To end it use "{{bStand}}".',
            de: 'In ein Fahrzeug steigt sie mit ein, wenn ein Platz frei ist, sonst wartet sie. Liegt sie über 90 Meter zurück, erscheint sie daneben. Mit "{{bStand}}" hört sie auf.',
        },
    },
    flee: {
        does: { ru: 'Персонаж убегает от того, кого вы укажете, и держится от него подальше.', ua: 'Персонаж тікає від того, кого ви вкажете, і тримається від нього подалі.', en: 'A character runs away from whoever you name and keeps its distance.', de: 'Eine Figur läuft vor dem weg, den du nennst, und hält Abstand.' },
        args: {
            at: { ru: 'От кого: игрок или другой персонаж. Предметы и машины не подходят.', ua: 'Від кого: гравець або інший персонаж. Предмети й машини не підходять.', en: 'From whom: a player or another character. Objects and vehicles do not fit.', de: 'Vor wem: ein Spieler oder eine andere Figur. Objekte und Fahrzeuge passen nicht.' },
            metres: { ru: 'Сколько метров: от 5 до 300. Ближе он никого не подпустит.', ua: 'Скільки метрів: від 5 до 300. Ближче він нікого не підпустить.', en: 'How many metres: from 5 to 300. It lets nobody come closer.', de: 'Wie viele Meter: 5 bis 300. Näher lässt sie niemanden heran.' },
        },
        note: { ru: 'Чтобы он боялся всех игроков сам, без логики, выберите в устройстве "{{dNpc}}" поведение "Боится игроков и убегает". Чтобы перестал, возьмите "{{bStand}}".', ua: 'Щоб він боявся всіх гравців сам, без логіки, виберіть у пристрої "{{dNpc}}" поведінку "Боїться гравців і тікає". Щоб перестав, візьміть "{{bStand}}".', en: 'To have it fear all players by itself, without logic, choose "Is afraid of players and runs away" in the "{{dNpc}}" device. To end it use "{{bStand}}".', de: 'Soll sie von selbst vor allen Spielern fliehen, wähle im Gerät "{{dNpc}}" das Verhalten "Hat Angst vor Spielern und flieht". Mit "{{bStand}}" hört sie auf.' },
    },
    stroll: {
        does: { ru: 'Персонаж гуляет вокруг своего места, как прохожий.', ua: 'Персонаж гуляє навколо свого місця, як перехожий.', en: 'A character walks about its place like a passer-by.', de: 'Eine Figur schlendert um ihren Platz wie ein Passant.' },
        args: {
            metres: { ru: 'Как далеко: от 3 до 100 метров от места, где он стоит сейчас.', ua: 'Як далеко: від 3 до 100 метрів від місця, де він стоїть зараз.', en: 'How far: from 3 to 100 metres around where it is now.', de: 'Wie weit: 3 bis 100 Meter um ihre jetzige Stelle.' },
        },
        note: { ru: 'Пока гуляет, ни на кого не нападает. Чтобы перестал, возьмите "{{bStand}}".', ua: 'Поки гуляє, ні на кого не нападає. Щоб перестав, візьміть "{{bStand}}".', en: 'It attacks nobody meanwhile. To end it use "{{bStand}}".', de: 'Dabei greift sie niemanden an. Mit "{{bStand}}" hört sie auf.' },
    },
    pose: {
        does: { ru: 'Персонаж делает что-то на месте: поднимает руки, танцует, сидит, курит.', ua: 'Персонаж робить щось на місці: підіймає руки, танцює, сидить, курить.', en: 'A character does something on the spot: hands up, dancing, sitting, smoking.', de: 'Eine Figur tut etwas auf der Stelle: Hände hoch, tanzen, sitzen, rauchen.' },
        note: { ru: 'Длится до следующего приказа. Из машины он сначала выйдет. Животные этого не умеют.', ua: 'Триває до наступного наказу. З машини він спершу вийде. Тварини цього не вміють.', en: 'It lasts until the next order. It gets out of a vehicle first. Animals cannot do it.', de: 'Es dauert bis zum nächsten Befehl. Aus einem Fahrzeug steigt sie erst aus. Tiere können das nicht.' },
    },
    enter: {
        does: { ru: 'Персонаж садится в транспорт на место, которое вы выберете.', ua: 'Персонаж сідає в транспорт на місце, яке ви виберете.', en: 'A character gets into a vehicle, into the seat you choose.', de: 'Eine Figur steigt in ein Fahrzeug auf den Platz, den du wählst.' },
        args: {
            vehicle: { ru: 'В какой транспорт: устройство "Транспорт", новый транспорт или транспорт игрока.', ua: 'У який транспорт: пристрій "Транспорт", новий транспорт або транспорт гравця.', en: 'Which vehicle: a vehicle device, a new vehicle or that of a player.', de: 'In welches Fahrzeug: ein Fahrzeuggerät, ein neues Fahrzeug oder das eines Spielers.' },
        },
        note: { ru: 'Никого не высаживает: место должно быть свободно. "Сразу" сажает его без пути к двери. Животные не садятся.', ua: 'Нікого не висаджує: місце має бути вільне. "Одразу" садить його без шляху до дверей. Тварини не сідають.', en: 'It pulls nobody out: the seat has to be free. "At once" seats it without the way to the door. Animals do not get in.', de: 'Sie wirft niemanden hinaus: Der Platz muss frei sein. "Sofort" setzt sie ohne Weg zur Tür hinein. Tiere steigen nicht ein.' },
    },
    leave: {
        does: { ru: 'Персонаж выходит из транспорта и снова действует сам.', ua: 'Персонаж виходить із транспорту й знову діє сам.', en: 'A character gets out of its vehicle and acts by itself again.', de: 'Eine Figur steigt aus und handelt wieder von selbst.' },
        note: { ru: 'Приказы идти, напасть или убегать тоже сначала высадят его.', ua: 'Накази йти, напасти або тікати теж спершу висадять його.', en: 'Orders to go, attack or run away also have it get out first.', de: 'Auch bei Befehlen zu gehen, anzugreifen oder zu fliehen steigt sie zuerst aus.' },
    },
    driveTo: {
        does: { ru: 'Персонаж за рулём едет к месту и там останавливается.', ua: 'Персонаж за кермом їде до місця й там зупиняється.', en: 'A character at the wheel drives to a place and stops there.', de: 'Eine Figur am Steuer fährt zu einem Ort und hält dort.' },
        args: {
            speed: { ru: 'Скорость: от 5 до 300 км/ч. На поворотах он сам притормозит.', ua: 'Швидкість: від 5 до 300 км/год. На поворотах він сам пригальмує.', en: 'Speed: from 5 to 300 km/h. It slows down for corners by itself.', de: 'Tempo: 5 bis 300 km/h. In Kurven bremst sie von selbst.' },
        },
        first: { ru: 'Сначала посадите его за руль блоком "{{bEnter}}".', ua: 'Спершу посадіть його за кермо блоком "{{bEnter}}".', en: 'First put it at the wheel with "{{bEnter}}".', de: 'Setze sie zuerst mit "{{bEnter}}" ans Steuer.' },
        note: { ru: 'Дорогу он ищет по улицам города. Там, где дорог нет, выберите "напрямик": построек он не объезжает.', ua: 'Дорогу він шукає вулицями міста. Там, де доріг немає, виберіть "навпростець": споруд він не об’їжджає.', en: 'It looks for a way along the streets of the city. Where there are none choose "straight ahead": it does not drive around what you have built.', de: 'Den Weg sucht sie über die Straßen der Stadt. Wo es keine gibt, wähle "geradeaus": Um deine Bauten fährt sie nicht herum.' },
    },
    driveAfter: {
        does: { ru: 'Персонаж за рулём едет следом и держится чуть позади.', ua: 'Персонаж за кермом їде слідом і тримається трохи позаду.', en: 'A character at the wheel drives after somebody and stays a little behind.', de: 'Eine Figur am Steuer fährt jemandem nach und bleibt knapp dahinter.' },
        args: {
            at: { ru: 'За кем: игрок или другой персонаж, пешком или в машине.', ua: 'За ким: гравець або інший персонаж, пішки чи в машині.', en: 'After whom: a player or another character, on foot or in a vehicle.', de: 'Wem: einem Spieler oder einer anderen Figur, zu Fuß oder im Fahrzeug.' },
            speed: { ru: 'Скорость: от 5 до 300 км/ч. На поворотах он сам притормозит.', ua: 'Швидкість: від 5 до 300 км/год. На поворотах він сам пригальмує.', en: 'Speed: from 5 to 300 km/h. It slows down for corners by itself.', de: 'Tempo: 5 bis 300 km/h. In Kurven bremst sie von selbst.' },
        },
        first: { ru: 'Сначала посадите его за руль блоком "{{bEnter}}".', ua: 'Спершу посадіть його за кермо блоком "{{bEnter}}".', en: 'First put it at the wheel with "{{bEnter}}".', de: 'Setze sie zuerst mit "{{bEnter}}" ans Steuer.' },
        note: { ru: 'Это погоня, а не таран: он не врезается нарочно.', ua: 'Це погоня, а не таран: він не врізається навмисно.', en: 'It is a chase and no ramming: it does not crash into them on purpose.', de: 'Es ist eine Verfolgung, kein Rammen: Sie fährt niemanden absichtlich an.' },
    },
    driveAround: {
        does: { ru: 'Персонаж за рулём катается по улицам, куда захочет.', ua: 'Персонаж за кермом катається вулицями, куди захоче.', en: 'A character at the wheel drives around the streets wherever it likes.', de: 'Eine Figur am Steuer fährt durch die Straßen, wohin sie will.' },
        args: {
            speed: { ru: 'Скорость: от 5 до 300 км/ч. На поворотах он сам притормозит.', ua: 'Швидкість: від 5 до 300 км/год. На поворотах він сам пригальмує.', en: 'Speed: from 5 to 300 km/h. It slows down for corners by itself.', de: 'Tempo: 5 bis 300 km/h. In Kurven bremst sie von selbst.' },
        },
        first: { ru: 'Сначала посадите его за руль блоком "{{bEnter}}".', ua: 'Спершу посадіть його за кермо блоком "{{bEnter}}".', en: 'First put it at the wheel with "{{bEnter}}".', de: 'Setze sie zuerst mit "{{bEnter}}" ans Steuer.' },
        note: { ru: 'Работает там, где есть дороги города.', ua: 'Працює там, де є дороги міста.', en: 'Works where the city has roads.', de: 'Klappt dort, wo die Stadt Straßen hat.' },
    },
    side: {
        does: {
            ru: 'Персонаж переходит на другую сторону и меняет поведение: с кем дерётся и кого защищает.',
            ua: "Персонаж переходить на іншу сторону й змінює поведінку: з ким б'ється і кого захищає.",
            en: 'A character changes sides and behaviour: whom it fights and whom it protects.',
            de: 'Eine Figur wechselt die Seite und ihr Verhalten: gegen wen sie kämpft und wen sie schützt.',
        },
        args: {
            side: {
                ru: 'Сторона: номер от 1 до 8. Персонажи с одним номером - свои друг для друга.',
                ua: 'Сторона: номер від 1 до 8. Персонажі з одним номером - свої одне для одного.',
                en: 'Side: a number from 1 to 8. Characters with the same number are friends.',
                de: 'Seite: eine Nummer von 1 bis 8. Figuren mit derselben Nummer sind Freunde.',
            },
            team: {
                ru: 'Команда: игроков какой команды он атакует или охраняет. Если пусто, то любых.',
                ua: 'Команда: гравців якої команди він атакує або охороняє. Якщо порожньо, то будь-яких.',
                en: 'Team: the players of which team it attacks or guards. Left empty: any player.',
                de: 'Team: die Spieler welches Teams sie angreift oder schützt. Leer: alle Spieler.',
            },
        },
        note: {
            ru: 'Сторона персонажей и команда игроков - разные вещи. Приказы "{{bAttack}}" и "{{bFollow}}" важнее этого поведения.',
            ua: 'Сторона персонажів і команда гравців - різні речі. Накази "{{bAttack}}" та "{{bFollow}}" важливіші за цю поведінку.',
            en: 'A side of characters and a team of players are different things. The orders "{{bAttack}}" and "{{bFollow}}" come before this behaviour.',
            de: 'Eine Seite der Figuren und ein Team der Spieler sind zwei verschiedene Dinge. Die Befehle "{{bAttack}}" und "{{bFollow}}" gehen vor.',
        },
    },
    nearest: {
        does: {
            ru: 'Находит персонажа этой стороны, который ближе всех к месту.',
            ua: 'Знаходить персонажа цієї сторони, який найближче до місця.',
            en: 'Finds the character of this side that is closest to a place.',
            de: 'Findet die Figur dieser Seite, die einem Ort am nächsten ist.',
        },
        args: {
            point: {
                ru: 'К чему: место игрока, предмета или другого персонажа. Его самого блок не найдёт.',
                ua: 'До чого: місце гравця, предмета або іншого персонажа. Його самого блок не знайде.',
                en: 'To what: the place of a player, an object or another character. That one itself is not found.',
                de: 'Wovon: der Ort eines Spielers, eines Objekts oder einer anderen Figur. Sie selbst wird nicht gefunden.',
            },
            side: {
                ru: 'Сторона: номер от 1 до 8, как в устройстве "{{dNpc}}".',
                ua: 'Сторона: номер від 1 до 8, як у пристрої "{{dNpc}}".',
                en: 'Side: a number from 1 to 8, as set in the "{{dNpc}}" device.',
                de: 'Seite: eine Nummer von 1 bis 8, wie im Gerät "{{dNpc}}".',
            },
        },
        note: {
            ru: 'Ищет только живых и не спрятанных. Если таких нет, приказ ему ничего не сделает.',
            ua: 'Шукає лише живих і не схованих. Якщо таких немає, наказ йому нічого не зробить.',
            en: 'Only living ones that are not hidden. If there is none, an order to it does nothing.',
            de: 'Nur lebende, die nicht versteckt sind. Gibt es keine, bewirkt ein Befehl an sie nichts.',
        },
    },
    protect: {
        does: {
            ru: 'Персонажа нельзя ранить и убить, пока вы не выключите это.',
            ua: 'Персонажа не можна поранити чи вбити, доки ви це не вимкнете.',
            en: 'A character cannot be hurt or killed until you turn this off.',
            de: 'Eine Figur kann nicht verletzt oder getötet werden, bis du es ausschaltest.',
        },
        note: {
            ru: 'Блок "{{bRemove}}" и свойство "{{pHealth}}" действуют и на него.',
            ua: 'Блок "{{bRemove}}" і властивість "{{pHealth}}" діють і на нього.',
            en: 'The block "{{bRemove}}" and the property "{{pHealth}}" still work on it.',
            de: 'Der Block "{{bRemove}}" und die Eigenschaft "{{pHealth}}" wirken trotzdem.',
        },
    },
    health: {
        does: {
            ru: 'Говорит числом, сколько здоровья осталось у персонажа.',
            ua: "Каже числом, скільки здоров'я залишилося в персонажа.",
            en: 'Tells as a number how much health a character has left.',
            de: 'Sagt als Zahl, wie viel Gesundheit eine Figur noch hat.',
        },
        note: { ru: 'Если его уже нет, это 0.', ua: 'Якщо його вже немає, це 0.', en: 'If it is gone, this is 0.', de: 'Ist sie weg, ist es 0.' },
    },
    stand: {
        does: {
            ru: 'Персонаж останавливается и ничего не делает, пока не получит новый приказ.',
            ua: 'Персонаж зупиняється й нічого не робить, доки не отримає новий наказ.',
            en: 'A character stops and does nothing until it gets another order.',
            de: 'Eine Figur bleibt stehen und tut nichts, bis sie einen neuen Befehl bekommt.',
        },
        note: { ru: 'Даже не отвечает, когда на него нападают.', ua: 'Навіть не відповідає, коли на нього нападають.', en: 'It does not even fight back.', de: 'Sie wehrt sich nicht einmal.' },
    },
    setHealth: {
        does: {
            ru: 'У персонажа становится столько здоровья, сколько вы впишете.',
            ua: "У персонажа стає стільки здоров'я, скільки ви впишете.",
            en: 'A character has as much health as you write.',
            de: 'Eine Figur hat so viel Gesundheit, wie du einträgst.',
        },
        args: {
            amount: {
                ru: 'Сколько: от 0 до 5000. Много - это босс, 0 - он погибает.',
                ua: 'Скільки: від 0 до 5000. Багато - це бос, 0 - він гине.',
                en: 'How much: from 0 to 5000. A lot makes a boss, 0 kills it.',
                de: 'Wie viel: 0 bis 5000. Viel macht einen Boss, bei 0 stirbt sie.',
            },
        },
    },
    say: {
        does: {
            ru: 'Над головой персонажа появляются ваши слова.',
            ua: "Над головою персонажа з'являються ваші слова.",
            en: 'Your words appear over the head of a character.',
            de: 'Deine Worte erscheinen über dem Kopf einer Figur.',
        },
        args: {
            text: {
                ru: 'Что: любой текст. Имя переменной в скобках {} заменится её значением.',
                ua: 'Що: будь-який текст. Назва змінної в дужках {} заміниться її значенням.',
                en: 'What: any text. The name of a variable in braces {} turns into its value.',
                de: 'Was: ein beliebiger Text. Der Name einer Variable in Klammern {} wird durch ihren Wert ersetzt.',
            },
            seconds: { ru: 'Сколько секунд: от 0 до 30.', ua: 'Скільки секунд: від 0 до 30.', en: 'For how many seconds: from 0 to 30.', de: 'Wie viele Sekunden: 0 bis 30.' },
        },
    },
    count: {
        does: {
            ru: 'Считает, сколько персонажей сейчас живы.',
            ua: 'Рахує, скільки персонажів зараз живі.',
            en: 'Counts how many characters are alive now.',
            de: 'Zählt, wie viele Figuren gerade leben.',
        },
        args: {
            object: {
                ru: 'Чьих: нажмите + и выберите устройство "{{dNpc}}". Без него считает всех.',
                ua: 'Чиїх: натисніть + і виберіть пристрій "{{dNpc}}". Без нього рахує всіх.',
                en: 'Whose: press + and pick a "{{dNpc}}" device. Without it everybody is counted.',
                de: 'Wessen: Drücke + und wähle ein Gerät "{{dNpc}}". Ohne es werden alle gezählt.',
            },
        },
    },
};