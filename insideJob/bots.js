// The AI players of a test match (/mole bots): their names without the Claude API and what they say when it does not answer
// (server/systems/gameEvents/modes/insideJob/bots/talk.ts). A line stays under the chat's 100 characters with the longest colour.
export const bots = {
    names: {
        viktor: { ru: 'Виктор', ua: 'Віктор', en: 'Victor', de: 'Viktor' },
        lena: { ru: 'Лена', ua: 'Олена', en: 'Lena', de: 'Lena' },
        gosha: { ru: 'Гоша', ua: 'Гоша', en: 'George', de: 'Georg' },
        tamara: { ru: 'Тамара', ua: 'Тамара', en: 'Tamara', de: 'Tamara' },
        max: { ru: 'Макс', ua: 'Макс', en: 'Max', de: 'Max' },
        rita: { ru: 'Рита', ua: 'Рита', en: 'Rita', de: 'Rita' },
        boris: { ru: 'Борис', ua: 'Борис', en: 'Boris', de: 'Boris' },
        dina: { ru: 'Дина', ua: 'Діна', en: 'Dina', de: 'Dina' },
        oleg: { ru: 'Олег', ua: 'Олег', en: 'Oleg', de: 'Oleg' },
        zoya: { ru: 'Зоя', ua: 'Зоя', en: 'Zoe', de: 'Zoe' },
        pasha: { ru: 'Паша', ua: 'Паша', en: 'Paul', de: 'Paul' },
        nika: { ru: 'Ника', ua: 'Ніка', en: 'Nika', de: 'Nika' },
        stas: { ru: 'Стас', ua: 'Стас', en: 'Stan', de: 'Stan' },
    },

    lines: {
        // Lines of whoever reported a body; {{colour}} is the victim.
        foundBody: {
            a: { ru: 'Нашлось тело: {{colour}}. Кто был рядом?', ua: 'Знайшлося тіло: {{colour}}. Хто був поруч?', en: 'Found a body: {{colour}}. Who was nearby?', de: 'Leiche gefunden: {{colour}}. Wer war in der Nähe?' },
            b: { ru: 'Тут тело, это {{colour}}. Говорите, кто где был', ua: 'Тут тіло, це {{colour}}. Кажіть, хто де був', en: 'There is a body, it is {{colour}}. Say where you all were', de: 'Da liegt eine Leiche, {{colour}}. Sagt, wo ihr wart' },
            c: { ru: '{{colour}} всё. Кто последний видел живым?', ua: '{{colour}} все. Хто останній бачив живим?', en: '{{colour}} is dead. Who saw them last?', de: '{{colour}} ist tot. Wer hat zuletzt was gesehen?' },
        },
        // Lines of whoever pressed the alarm.
        alarm: {
            a: { ru: 'Это моя кнопка. Давайте сверим, кто где был', ua: 'Це моя кнопка. Звірмо, хто де був', en: 'I pressed it. Let us go over who was where', de: 'Der Alarm war ich. Wer war wo?' },
            b: { ru: 'Собрание нужно: мне тут кое-что не нравится', ua: 'Збори потрібні: мені тут дещо не подобається', en: 'We need to talk, something is off here', de: 'Wir müssen reden, hier stimmt was nicht' },
        },
        // Against {{colour}}.
        accuse: {
            a: { ru: 'По-моему, это {{colour}}', ua: 'Як на мене, це {{colour}}', en: 'I think it is {{colour}}', de: 'Ich glaube, es ist {{colour}}' },
            b: { ru: '{{colour}} ведёт себя странно', ua: '{{colour}} поводиться дивно', en: '{{colour}} is acting strange', de: '{{colour}} benimmt sich komisch' },
            c: { ru: 'Мой голос пойдёт сюда: {{colour}}', ua: 'Мій голос піде сюди: {{colour}}', en: 'My vote goes to {{colour}}', de: 'Meine Stimme geht an {{colour}}' },
            d: { ru: '{{colour}}, у меня к тебе вопросы', ua: '{{colour}}, у мене до тебе питання', en: '{{colour}}, I have questions for you', de: '{{colour}}, ich hab Fragen an dich' },
            e: { ru: 'Кто ещё думает, что это {{colour}}?', ua: 'Хто ще думає, що це {{colour}}?', en: 'Who else thinks it is {{colour}}?', de: 'Wer glaubt auch, dass es {{colour}} ist?' },
        },
        // A question to {{colour}}.
        ask: {
            a: { ru: '{{colour}}, ты где был?', ua: '{{colour}}, ти де був?', en: '{{colour}}, where were you?', de: '{{colour}}, wo warst du?' },
            b: { ru: '{{colour}}, а ты чего молчишь?', ua: '{{colour}}, а ти чого мовчиш?', en: '{{colour}}, why so quiet?', de: '{{colour}}, warum so still?' },
            c: { ru: '{{colour}}, какие у тебя задания?', ua: '{{colour}}, які в тебе завдання?', en: '{{colour}}, what tasks do you have?', de: '{{colour}}, welche Aufgaben hast du?' },
        },
        // The answer of somebody accused or asked.
        defend: {
            a: { ru: 'Это не я, задания делаю', ua: 'Це не я, завдання роблю', en: 'Not me, I am doing my tasks', de: 'Ich war es nicht, ich mache Aufgaben' },
            b: { ru: 'Да вы чего, я тут ни при чём', ua: 'Та ви чого, я тут ні до чого', en: 'Come on, I had nothing to do with it', de: 'Leute, ich hab damit nichts zu tun' },
            c: { ru: 'Мимо. Ищите дальше', ua: 'Повз. Шукайте далі', en: 'Wrong one. Keep looking', de: 'Falsch geraten. Sucht weiter' },
            d: { ru: 'Выкинете меня, и крот останется', ua: 'Викинете мене, і кріт лишиться', en: 'Throw me out and the Mole stays', de: 'Werft mich raus und der Maulwurf bleibt' },
        },
        // Nothing to go by.
        unsure: {
            a: { ru: 'Мне нечего сказать, никого рядом не было', ua: 'Мені нема чого сказати, нікого поруч не було', en: 'Nothing from me, nobody was around', de: 'Von mir nichts, es war niemand da' },
            b: { ru: 'Пока непонятно, без улик не голосую', ua: 'Поки незрозуміло, без доказів не голосую', en: 'No idea yet, not voting without proof', de: 'Noch unklar, ohne Beweise stimme ich nicht' },
            c: { ru: 'У кого есть факты, а не догадки?', ua: 'У кого є факти, а не здогади?', en: 'Does anyone have facts, not guesses?', de: 'Hat jemand Fakten statt Vermutungen?' },
            d: { ru: 'Может, пропустим голос?', ua: 'Може, пропустимо голос?', en: 'Maybe we skip this one?', de: 'Vielleicht lassen wir es diesmal aus?' },
        },
    },

    // Ends a character's description: the gender it speaks of itself in, with the forms that show it.
    gender: {
        man: {
            ru: 'О себе пишет только в мужском роде: я был, видел, нашёл, сам.',
            ua: 'Про себе пише тільки в чоловічому роді: я був, бачив, знайшов, сам.',
            en: 'A man.',
            de: 'Ein Mann.',
        },
        woman: {
            ru: 'О себе пишет только в женском роде: я была, видела, нашла, сама.',
            ua: 'Про себе пише тільки в жіночому роді: я була, бачила, знайшла, сама.',
            en: 'A woman.',
            de: 'Eine Frau.',
        },
    },

    // What people call a room whose name on the map (`insideJob.rooms`) is too long to say.
    rooms: {
        storage: { ru: 'Склад', ua: 'Склад', en: 'Storage', de: 'Lager' },
        pumpRoom: { ru: 'Насосная', ua: 'Насосна', en: 'Pump Room', de: 'Pumpenraum' },
    },

    // How a typed line names a colour, whole words only. A form written here with a capital counts only with one: the German
    // "weiß" is also "I know".
    colours: {
        red: {
            ru: 'красный красного красному красным красном красная красной красную красное красные красных красными',
            ua: 'червоний червоного червоному червоним червона червоної червоній червону червоною червоне червоні червоних червоними',
            en: 'red',
            de: 'rot rote roter rotes roten rotem',
        },
        blue: {
            ru: 'синий синего синему синим синем синяя синей синюю синее синие синих синими',
            ua: 'синій синього синьому синім синя синьої синю синьою синє сині синіх синіми',
            en: 'blue',
            de: 'blau blaue blauer blaues blauen blauem',
        },
        green: {
            ru: 'зелёный зелёного зелёному зелёным зелёном зелёная зелёной зелёную зелёное зелёные зелёных зелёными',
            ua: 'зелений зеленого зеленому зеленим зелена зеленої зеленій зелену зеленою зелене зелені зелених зеленими',
            en: 'green',
            de: 'grün grüne grüner grünes grünen grünem',
        },
        yellow: {
            ru: 'жёлтый жёлтого жёлтому жёлтым жёлтом жёлтая жёлтой жёлтую жёлтое жёлтые жёлтых жёлтыми',
            ua: 'жовтий жовтого жовтому жовтим жовта жовтої жовтій жовту жовтою жовте жовті жовтих жовтими',
            en: 'yellow',
            de: 'gelb gelbe gelber gelbes gelben gelbem',
        },
        orange: {
            ru: 'оранжевый оранжевого оранжевому оранжевым оранжевом оранжевая оранжевой оранжевую оранжевое оранжевые оранжевых оранжевыми',
            ua: 'помаранчевий помаранчевого помаранчевому помаранчевим помаранчева помаранчевої помаранчевій помаранчеву помаранчевою помаранчеве помаранчеві помаранчевих помаранчевими',
            en: 'orange',
            de: 'orange oranger oranges orangen orangem orangene orangener orangenes orangenen orangenem',
        },
        purple: {
            ru: 'фиолетовый фиолетового фиолетовому фиолетовым фиолетовом фиолетовая фиолетовой фиолетовую фиолетовое фиолетовые фиолетовых фиолетовыми',
            ua: 'фіолетовий фіолетового фіолетовому фіолетовим фіолетова фіолетової фіолетовій фіолетову фіолетовою фіолетове фіолетові фіолетових фіолетовими',
            en: 'purple',
            de: 'lila',
        },
        cyan: {
            ru: 'голубой голубого голубому голубым голубом голубая голубую голубое голубые голубых голубыми',
            ua: 'блакитний блакитного блакитному блакитним блакитна блакитної блакитній блакитну блакитною блакитне блакитні блакитних блакитними',
            en: 'cyan',
            de: 'hellblau hellblaue hellblauer hellblaues hellblauen hellblauem',
        },
        pink: {
            ru: 'розовый розового розовому розовым розовом розовая розовой розовую розовое розовые розовых розовыми',
            ua: 'рожевий рожевого рожевому рожевим рожева рожевої рожевій рожеву рожевою рожеве рожеві рожевих рожевими',
            en: 'pink',
            de: 'rosa',
        },
        white: {
            ru: 'белый белого белому белым белом белая белой белую белое белые белых белыми',
            ua: 'білий білого білому білим біла білої білій білу білою біле білі білих білими',
            en: 'white',
            de: 'Weiß weiße weißer weißes weißen weißem Weiss weisse weisser weisses weissen weissem',
        },
        black: {
            ru: 'чёрный чёрного чёрному чёрным чёрном чёрная чёрной чёрную чёрное чёрные чёрных чёрными',
            ua: 'чорний чорного чорному чорним чорна чорної чорній чорну чорною чорне чорні чорних чорними',
            en: 'black',
            de: 'schwarz schwarze schwarzer schwarzes schwarzen schwarzem',
        },
        brown: {
            ru: 'коричневый коричневого коричневому коричневым коричневом коричневая коричневой коричневую коричневое коричневые коричневых коричневыми',
            ua: 'коричневий коричневого коричневому коричневим коричнева коричневої коричневій коричневу коричневою коричневе коричневі коричневих коричневими',
            en: 'brown',
            de: 'braun braune brauner braunes braunen braunem',
        },
        lime: {
            ru: 'салатовый салатового салатовому салатовым салатовом салатовая салатовой салатовую салатовое салатовые салатовых салатовыми',
            ua: 'салатовий салатового салатовому салатовим салатова салатової салатовій салатову салатовою салатове салатові салатових салатовими',
            en: 'lime',
            de: 'hellgrün hellgrüne hellgrüner hellgrünes hellgrünen hellgrünem',
        },
        maroon: {
            ru: 'бордовый бордового бордовому бордовым бордовом бордовая бордовой бордовую бордовое бордовые бордовых бордовыми',
            ua: 'бордовий бордового бордовому бордовим бордова бордової бордовій бордову бордовою бордове бордові бордових бордовими',
            en: 'maroon',
            de: 'weinrot weinrote weinroter weinrotes weinroten weinrotem',
        },
        teal: {
            ru: 'бирюзовый бирюзового бирюзовому бирюзовым бирюзовом бирюзовая бирюзовой бирюзовую бирюзовое бирюзовые бирюзовых бирюзовыми',
            ua: 'бірюзовий бірюзового бірюзовому бірюзовим бірюзова бірюзової бірюзовій бірюзову бірюзовою бірюзове бірюзові бірюзових бірюзовими',
            en: 'teal',
            de: 'petrol petrolfarbene petrolfarbener petrolfarbenen',
        },
    },

    // The words by which talk.ts tells a line that gives a Mole away, or accuses somebody, from any other.
    words: {
        // The speaker as the subject ("I am ...").
        i: {
            ru: 'я мы',
            ua: 'я ми',
            en: 'i im we',
            de: 'ich wir',
        },
        // The speaker at the end of a clause ("... is me").
        me: {
            ru: 'я мы',
            ua: 'я ми',
            en: 'me us',
            de: 'ich wir',
        },
        // "Mole" and "killer" as what somebody is.
        mole: {
            ru: 'крот кротом кроты кротами убийца убийцей',
            ua: 'кріт кротом кроти кротами вбивця вбивцею',
            en: 'mole moles killer murderer',
            de: 'maulwurf maulwürfe mörder killer',
        },
        // Its other cases: they never say what the speaker is.
        moleCases: {
            ru: 'крота кроту кроте кротов кротам кротах',
            ua: 'крота кроту кротові кротів кротам кротах',
            en: 'mole moles',
            de: 'maulwurfs maulwurfes maulwürfen',
        },
        // Between the speaker and one of those cases it does: "one of the Moles".
        oneOf: {
            ru: 'из',
            ua: 'з із',
            en: 'of',
            de: 'von',
        },
        // A kill the speaker owns up to ("I killed ...").
        killed: {
            ru: 'убил убила убили убивал убивала грохнул грохнула прикончил прикончила завалил завалила зарезал зарезала',
            ua: 'убив вбив вбила вбили убила убили вбивав вбивала прикінчив прикінчила завалив завалила зарізав зарізала',
            en: 'killed kill murdered',
            de: 'getötet umgebracht gekillt ermordet erledigt',
        },
        // A partner in crime.
        partner: {
            ru: 'напарник напарника напарнику напарником напарнике напарники напарников напарникам напарниками сообщник сообщника сообщнику сообщником сообщнике сообщники сообщников сообщникам сообщниками подельник подельника подельнику подельником подельнике подельники подельников подельникам подельниками',
            ua: 'напарник напарника напарнику напарникові напарником напарники напарників напарникам напарниками спільник спільника спільнику спільникові спільником спільники спільників спільникам спільниками',
            en: 'partner partners fellow fellows accomplice accomplices teammate teammates',
            de: 'partner partners partnern komplize komplizen mittäter mittätern',
        },
        // What may stand between two of the words above and still say that the one is the other.
        link: {
            ru: 'и или есть это тут здесь же ж сам сама реально правда действительно точно просто да один одна одни из этих тех ваших наших тот та ваш твой мой наш был была были быть оказался оказалась тоже наверное скорее всего может все таки настоящий главный второй ещё его её их',
            ua: 'і й або чи є це тут же ж сам сама реально справді дійсно точно просто так один одна одні з із цих тих ваших наших той та ваш твій мій наш був була були бути виявився виявилась теж мабуть скоріше може все таки справжній головний другий ще його її їх',
            en: 'm am s is was are re were be been a an the one of your our my it that this these those here actually really indeed just totally definitely probably maybe might must could also secretly only real second other and or too ve have had did him her them',
            de: 'bin ist war sind waren sein das der die den dem ein eine einer eines von euer dein mein unser diesen euren unseren hier doch wirklich echt tatsächlich einfach nur auch bestimmt sicher wahrscheinlich vielleicht könnte muss es und oder ja zweite andere habe hab haben ihn sie',
        },
        // Right before one of them: denied, or only supposed.
        unless: {
            ru: 'не ни если бы будто якобы',
            ua: 'не ні якщо якби би б ніби наче',
            en: 'not no never if like would',
            de: 'nicht kein keine nie wenn falls ob',
        },
        // What is said against somebody, besides "Mole".
        against: {
            ru: 'убил убила убийца врёт врёшь лжёт голосую голосуем голос подозрительный подозрительная подозрительно подозреваю выкидываем выкинем',
            ua: 'вбив вбила вбивця бреше брешеш голосую голосуємо голос підозрілий підозріла підозріло підозрюю викидаємо викинемо',
            en: 'killed killer kills murderer vote voting sus suspicious lying lies liar',
            de: 'getötet gekillt killer mörder lügt lügst lügner stimme verdächtig sus raus',
        },
    },
};
