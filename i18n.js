(function () {
    "use strict";

    var sharedPlaces = {
        "Балыкчы": "Balykchy", "Кош-Коль": "Kosh-Kol", "Тамчы": "Tamchy", "Чок-Тал": "Chok-Tal",
        "Орнок": "Ornok", "Чон-Сары-Ой": "Chon-Sary-Oy", "Сары-Ой": "Sary-Oy", "Бает": "Bayet",
        "Кара-Ой": "Kara-Oy", "Чолпон-Ата": "Cholpon-Ata", "Бактуу-Долоноту": "Baktuu-Dolonotu",
        "Бостери": "Bosteri", "Булан-Соготту": "Bulan-Sogottu", "Корумду": "Korumdu", "Темировка": "Temirovka",
        "Григорьевка": "Grigorievka", "Кожояр": "Kozhoyar", "Семёновка": "Semyonovka", "Ананьево": "Ananyevo",
        "Оруктуу": "Oruktu", "Кутургу": "Kuturgu", "Тюп": "Tyup", "Каракол": "Karakol", "Кордай": "Korday",
        "Кант": "Kant", "Сокулук": "Sokuluk", "Беловодское": "Belovodskoye", "Чёрная Речка": "Chernaya Rechka",
        "Токмок": "Tokmok", "Кара-Балта": "Kara-Balta", "Кемин": "Kemin", "Орловка": "Orlovka", "Чалдовар": "Chaldovar",
        "Ала-Арча": "Ala-Archa", "Кой-Таш": "Koy-Tash", "Кашка-Суу": "Kashka-Suu", "12 каминов": "12 Kaminov",
        "Тёплые ключи": "Teplye Klyuchi", "Аламединское ущелье": "Alamedin Gorge", "Ысык-Ата": "Ysyk-Ata",
        "Архар": "Arkhar", "Кашка-Суу айылы": "Kashka-Suu village", "Гавайи": "Gavayi", "Татыр": "Tatyr",
        "Голубиный водопад": "Golubiny Waterfall", "Небесный мост": "Sky Bridge", "Кара-Булак": "Kara-Bulak",
        "Чункурчак": "Chunkurchak", "Мурас Эко": "Muras Eco", "Супара Чункурчак": "Supara Chunkurchak",
        "Кегети": "Kegeti", "Чон-Кемин": "Chon-Kemin", "Кара-Талаа": "Kara-Talaa", "Кызыл-Туу": "Kyzyl-Tuu",
        "Ак-Сай": "Ak-Sai", "Боконбаево": "Bokonbaevo", "Каджи-Сай": "Kaji-Sai", "Тосор": "Tosor", "Тамга": "Tamga",
        "Барскоон": "Barskoon", "Ак-Терек": "Ak-Terek", "Кызыл-Суу": "Kyzyl-Suu", "Марко Поло": "Marco Polo",
        "Жети-Огуз": "Jeti-Oguz", "Кочкор": "Kochkor", "Нарын": "Naryn", "Ат-Башы": "At-Bashy", "Кызарт": "Kyzart",
        "Чаек": "Chaek", "Баетово": "Baetovo", "Казарман": "Kazarman", "Торугарт": "Torugart", "Суусамыр": "Suusamyr",
        "Токтогул": "Toktogul", "Кара-Куль": "Kara-Kul", "Ош": "Osh", "Джалал-Абад": "Jalal-Abad", "Баткен": "Batken",
        "Талас": "Talas", "Бакай-Ата": "Bakai-Ata", "Кызыл-Адыр": "Kyzyl-Adyr", "Семетей": "Semetey",
        "Аманбаево": "Amanbaevo", "Кок-Сай": "Kok-Sai"
    };

    var en = Object.assign({}, sharedPlaces, {
        "Услуги": "Services", "Цены": "Prices", "Автомобили": "Vehicles", "Контакты": "Contacts",
        "Бишкек · междугородние поездки · весь Кыргызстан": "Bishkek · intercity rides · all Kyrgyzstan",
        "Трансфер по Кыргызстану": "Transfers across Kyrgyzstan", "без лишних забот": "comfortable and hassle-free",
        "Заберём по указанному адресу и довезём до места на комфортном автомобиле. Стоимость поездки согласуем заранее.": "We pick you up at your address and take you to your destination in a comfortable car. The price is agreed in advance.",
        "Заказать в WhatsApp": "Book via WhatsApp", "Позвонить": "Call", "Работаем с 2019 года": "Serving since 2019",
        "Цена известна заранее": "Price agreed in advance", "На связи 24/7": "Available 24/7",
        "Поездка под вашу задачу": "A ride for every occasion", "От поездки в соседний город до путешествия через несколько областей.": "From nearby cities to long-distance journeys across several regions.",
        "Основная услуга": "Main service", "Междугородние поездки": "Intercity rides",
        "Заберём по указанному адресу и довезём в нужный город по согласованной заранее цене.": "We pick you up at your address and take you to the city you need for an agreed price.",
        "Поездки на Иссык-Куль": "Trips to Issyk-Kul", "Северный и южный берег, Каракол и другие направления.": "North and south shores, Karakol and other destinations.",
        "Автомобиль с водителем": "Car with driver", "Почасовая аренда от трёх часов — 1000 сом в час.": "Hourly hire from three hours — 1,000 KGS per hour.",
        "Туры и поездки в горы": "Mountain tours and rides", "Ала-Арча, Чункурчак, Кегети, Чон-Кемин и другие места.": "Ala-Archa, Chunkurchak, Kegeti, Chon-Kemin and other destinations.",
        "Популярные маршруты": "Popular routes", "Понятная стоимость поездки": "Clear and simple pricing",
        "Если вашего направления нет в списке, напишите — рассчитаем цену до оформления заказа.": "If your destination is not listed, message us and we will quote the price before booking.",
        "Заказать": "Book", "Почасовая аренда": "Hourly hire", "От 3 часов": "From 3 hours",
        "Полный прайс": "Full price list", "Все направления": "All destinations", "Все цены видны сразу": "All prices shown at once",
        "Иссык-Куль — северный берег": "Issyk-Kul — north shore", "Чуйская область": "Chuy Region",
        "Горы, ущелья и базы отдыха": "Mountains, gorges and resorts", "Иссык-Куль — южный берег": "Issyk-Kul — south shore",
        "Нарынская область": "Naryn Region", "Южные направления": "Southern destinations", "Таласская область": "Talas Region",
        "Условия поездки и итоговую стоимость подтвердим до выезда.": "We confirm the trip details and final price before departure.",
        "Комфорт для одного пассажира и семьи": "Comfort for solo travellers and families",
        "Подберём автомобиль с учётом количества пассажиров, багажа и маршрута.": "We select the right vehicle for your group, luggage and route.",
        "Комфортный седан": "Comfort sedan", "Для города и дальних поездок": "For city and long-distance rides",
        "Просторный минивэн": "Spacious minivan", "Для семьи, группы и багажа": "For families, groups and luggage",
        "Внедорожник": "SUV", "Для сложных и горных маршрутов": "For mountain and challenging routes",
        "Почему нам доверяют": "Why travellers trust us", "Спокойная поездка начинается с понятных условий": "A smooth journey starts with clear terms",
        "Маршрут, время подачи и стоимость обсуждаем заранее. Во время поездки остаёмся на связи.": "We agree the route, pickup time and price in advance and stay available throughout the trip.",
        "Обсудить поездку": "Discuss your trip", "Без скрытых доплат": "No hidden fees", "Согласуем стоимость до поездки.": "We agree the price before the trip.",
        "Документы и отчётность": "Receipts and documents", "Предоставим чек, патент, лицевой счёт или электронную счёт-фактуру.": "We can provide a receipt and the required accounting documents.",
        "Автомобиль под маршрут": "The right car for your route", "Учтём количество пассажиров и объём багажа.": "We account for passengers and luggage.",
        "Связь 24/7": "Available 24/7", "Можно позвонить или написать в удобном мессенджере.": "Call or message us in your preferred messenger.",
        "Бронирование": "Booking", "Напишите маршрут — ответим со стоимостью": "Send your route and get a price",
        "Укажите откуда и куда ехать, дату, время и количество пассажиров.": "Tell us the pickup, destination, date, time and number of passengers.",
        "Отзывы": "Reviews", "Отзывы клиентов": "Customer reviews", "Что говорят пассажиры": "What passengers say",
        "Здесь публикуются отзывы клиентов после поездки.": "Reviews from customers are published here after their trips.",
        "Ваше мнение": "Your feedback", "Оставить отзыв": "Leave a review",
        "Регистрация не нужна.": "No registration required.",
        "Имя": "Name", "Маршрут": "Route", "необязательно": "optional", "Ваша оценка": "Your rating", "Отзыв": "Review",
        "Как вас зовут": "Your name", "Например, Бишкек — Каракол": "For example, Bishkek — Karakol",
        "Расскажите, как прошла поездка": "Tell us about your trip", "Отправить отзыв": "Send review",
        "5 звёзд": "5 stars", "4 звезды": "4 stars", "3 звезды": "3 stars", "2 звезды": "2 stars", "1 звезда": "1 star",
        "Пока нет опубликованных отзывов. Вы можете оставить первый.": "There are no published reviews yet. You can leave the first one.",
        "Быстрый заказ": "Quick booking", "Написать": "Message", "Трансфер по Бишкеку и Кыргызстану.": "Transfers in Bishkek and across Kyrgyzstan.",
        "Бишкек, Кыргызстан": "Bishkek, Kyrgyzstan", "Вход для администратора": "Admin login"
    });

    var zh = Object.assign({}, sharedPlaces, {
        "Бишкек": "比什凯克", "Каракол": "卡拉科尔", "Нарын": "纳伦", "Ош": "奥什", "Джалал-Абад": "贾拉拉巴德", "Баткен": "巴特肯", "Талас": "塔拉斯",
        "Услуги": "服务", "Цены": "价格", "Автомобили": "车辆", "Контакты": "联系方式",
        "Бишкек · междугородние поездки · весь Кыргызстан": "比什凯克 · 城际接送 · 吉尔吉斯斯坦全境",
        "Трансфер по Кыргызстану": "吉尔吉斯斯坦全境接送", "без лишних забот": "舒适、省心",
        "Заберём по указанному адресу и довезём до места на комфортном автомобиле. Стоимость поездки согласуем заранее.": "我们按指定地址接您，并用舒适车辆送达目的地。出发前确认价格。",
        "Заказать в WhatsApp": "WhatsApp 预订", "Позвонить": "电话联系", "Работаем с 2019 года": "自2019年起运营",
        "Цена известна заранее": "提前确认价格", "На связи 24/7": "全天候联系",
        "Поездка под вашу задачу": "满足不同需求的接送服务", "От поездки в соседний город до путешествия через несколько областей.": "从邻近城市到跨地区长途旅行。",
        "Основная услуга": "主要服务", "Междугородние поездки": "城际接送",
        "Заберём по указанному адресу и довезём в нужный город по согласованной заранее цене.": "按指定地址接您，并以提前确认的价格送达所需城市。",
        "Поездки на Иссык-Куль": "伊塞克湖接送", "Северный и южный берег, Каракол и другие направления.": "北岸、南岸、卡拉科尔及其他目的地。",
        "Автомобиль с водителем": "包车带司机", "Почасовая аренда от трёх часов — 1000 сом в час.": "三小时起租，每小时1000索姆。",
        "Туры и поездки в горы": "山区旅行与接送", "Ала-Арча, Чункурчак, Кегети, Чон-Кемин и другие места.": "阿拉阿尔恰、Chunkurchak、Kegeti、Chon-Kemin及其他地点。",
        "Популярные маршруты": "热门路线", "Понятная стоимость поездки": "清晰透明的价格",
        "Если вашего направления нет в списке, напишите — рассчитаем цену до оформления заказа.": "如果列表中没有您的目的地，请联系我们，我们会在预订前报价。",
        "Заказать": "预订", "Почасовая аренда": "按小时包车", "От 3 часов": "3小时起",
        "Полный прайс": "完整价格表", "Все направления": "所有目的地", "Все цены видны сразу": "所有价格一目了然",
        "Иссык-Куль — северный берег": "伊塞克湖—北岸", "Чуйская область": "楚河州",
        "Горы, ущелья и базы отдыха": "山区、峡谷和度假村", "Иссык-Куль — южный берег": "伊塞克湖—南岸",
        "Нарынская область": "纳伦州", "Южные направления": "南部路线", "Таласская область": "塔拉斯州",
        "Условия поездки и итоговую стоимость подтвердим до выезда.": "出发前确认行程条件和最终价格。",
        "Комфорт для одного пассажира и семьи": "适合个人与家庭的舒适出行",
        "Подберём автомобиль с учётом количества пассажиров, багажа и маршрута.": "根据乘客人数、行李和路线安排合适车辆。",
        "Комфортный седан": "舒适轿车", "Для города и дальних поездок": "适合市内和长途行程",
        "Просторный минивэн": "宽敞商务车", "Для семьи, группы и багажа": "适合家庭、团体和行李",
        "Внедорожник": "越野车", "Для сложных и горных маршрутов": "适合山区和复杂路线",
        "Почему нам доверяют": "值得信赖的原因", "Спокойная поездка начинается с понятных условий": "清晰的条件，让旅程更安心",
        "Маршрут, время подачи и стоимость обсуждаем заранее. Во время поездки остаёмся на связи.": "提前确认路线、接车时间和价格，行程中保持联系。",
        "Обсудить поездку": "咨询行程", "Без скрытых доплат": "无隐藏费用", "Согласуем стоимость до поездки.": "出发前确认价格。",
        "Документы и отчётность": "收据和文件", "Предоставим чек, патент, лицевой счёт или электронную счёт-фактуру.": "可提供收据及所需财务文件。",
        "Автомобиль под маршрут": "按路线安排车辆", "Учтём количество пассажиров и объём багажа.": "充分考虑乘客人数和行李。",
        "Связь 24/7": "全天候联系", "Можно позвонить или написать в удобном мессенджере.": "可通过电话或常用通讯软件联系我们。",
        "Бронирование": "预订", "Напишите маршрут — ответим со стоимостью": "发送路线，获取报价",
        "Укажите откуда и куда ехать, дату, время и количество пассажиров.": "请告知出发地、目的地、日期、时间和乘客人数。",
        "Отзывы": "评价", "Отзывы клиентов": "客户评价", "Что говорят пассажиры": "乘客评价",
        "Здесь публикуются отзывы клиентов после поездки.": "这里展示客户行程结束后的评价。",
        "Ваше мнение": "您的意见", "Оставить отзыв": "留下评价",
        "Регистрация не нужна.": "无需注册。",
        "Имя": "姓名", "Маршрут": "路线", "необязательно": "选填", "Ваша оценка": "您的评分", "Отзыв": "评价内容",
        "Как вас зовут": "您的姓名", "Например, Бишкек — Каракол": "例如：比什凯克 — 卡拉科尔",
        "Расскажите, как прошла поездка": "请分享您的乘车体验", "Отправить отзыв": "提交评价",
        "5 звёзд": "5星", "4 звезды": "4星", "3 звезды": "3星", "2 звезды": "2星", "1 звезда": "1星",
        "Пока нет опубликованных отзывов. Вы можете оставить первый.": "暂时还没有已发布的评价。欢迎留下第一条评价。",
        "Быстрый заказ": "快速预订", "Написать": "发送消息", "Трансфер по Бишкеку и Кыргызстану.": "比什凯克及吉尔吉斯斯坦全境接送。",
        "Бишкек, Кыргызстан": "比什凯克，吉尔吉斯斯坦", "Вход для администратора": "管理员登录"
    });

    var dictionaries = {en: en, zh: zh};
    var pageMeta = {
        ru: {title: "Трансфер по Кыргызстану | Transfer Tour Service", description: "Междугородний трансфер из Бишкека по Кыргызстану: Иссык-Куль, Каракол, Нарын, Ош, Талас и другие направления."},
        en: {title: "Transfers across Kyrgyzstan | Transfer Tour Service", description: "Private intercity transfers from Bishkek across Kyrgyzstan with clear prices and comfortable vehicles."},
        zh: {title: "吉尔吉斯斯坦接送服务 | Transfer Tour Service", description: "从比什凯克出发，提供吉尔吉斯斯坦全境舒适城际接送服务，价格透明。"}
    };
    var currentLanguage = "ru";
    var observer;

    function normalize(value) { return String(value || "").trim().replace(/\s+/g, " "); }

    function translateCore(value, language) {
        var clean = normalize(value);
        if (!clean || language === "ru") return clean;
        var dictionary = dictionaries[language];
        if (dictionary[clean]) return dictionary[clean];
        if (/^от\s+[\d ]+\s+сом$/i.test(clean)) {
            var amount = clean.match(/[\d ]+/)[0].trim();
            return language === "zh" ? "起价 " + amount + " 索姆" : "from " + amount + " KGS";
        }
        if (/^[\d ]+\s+сом\/час$/i.test(clean)) {
            var hourly = clean.match(/[\d ]+/)[0].trim();
            return language === "zh" ? hourly + " 索姆/小时" : hourly + " KGS/hour";
        }
        if (/^[\d ]+\s+сом$/i.test(clean)) {
            var price = clean.match(/[\d ]+/)[0].trim();
            return language === "zh" ? price + " 索姆" : price + " KGS";
        }
        return clean;
    }

    function withWhitespace(original, translated) {
        var before = original.match(/^\s*/)[0];
        var after = original.match(/\s*$/)[0];
        return before + translated + after;
    }

    function translateTextNode(node) {
        if (!node.parentElement || node.parentElement.closest("[data-no-i18n], script, style, noscript")) return;
        if (typeof node.__ttsRussianText === "undefined") node.__ttsRussianText = node.nodeValue;
        var translated = translateCore(node.__ttsRussianText, currentLanguage);
        var next = withWhitespace(node.__ttsRussianText, translated);
        if (node.nodeValue !== next) node.nodeValue = next;
    }

    function translateAttribute(element, name) {
        var key = "ttsOriginal" + name.replace(/(^|-)([a-z])/g, function (_, dash, letter) { return letter.toUpperCase(); });
        if (!element.dataset[key]) element.dataset[key] = element.getAttribute(name) || "";
        var original = element.dataset[key];
        var translated = translateCore(original, currentLanguage);
        if (translated) element.setAttribute(name, translated);
    }

    function applyLanguage(language) {
        currentLanguage = ["ru", "en", "zh"].includes(language) ? language : "ru";
        document.documentElement.lang = currentLanguage === "zh" ? "zh-CN" : currentLanguage;
        try { localStorage.setItem("tts-language", currentLanguage); } catch (error) {}

        var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        var node;
        while ((node = walker.nextNode())) translateTextNode(node);

        document.querySelectorAll("[aria-label], [alt], [title], [placeholder]").forEach(function (element) {
            ["aria-label", "alt", "title", "placeholder"].forEach(function (name) {
                if (element.hasAttribute(name) && !element.closest("[data-no-i18n]")) translateAttribute(element, name);
            });
        });

        document.querySelectorAll("[data-language]").forEach(function (button) {
            var active = button.dataset.language === currentLanguage;
            button.classList.toggle("is-active", active);
            button.setAttribute("aria-pressed", active ? "true" : "false");
        });

        document.title = pageMeta[currentLanguage].title;
        var description = document.querySelector('meta[name="description"]');
        if (description) description.content = pageMeta[currentLanguage].description;
        window.dispatchEvent(new CustomEvent("tts:languagechange", {detail: {language: currentLanguage}}));
    }

    function start() {
        var saved = "ru";
        try { saved = localStorage.getItem("tts-language") || "ru"; } catch (error) {}
        document.querySelectorAll("[data-language]").forEach(function (button) {
            button.addEventListener("click", function () { applyLanguage(button.dataset.language); });
        });
        applyLanguage(saved);

        observer = new MutationObserver(function (mutations) {
            mutations.forEach(function (mutation) {
                if (mutation.type === "characterData") {
                    var textNode = mutation.target;
                    var original = textNode.__ttsRussianText;
                    var expected = typeof original === "undefined" ? null : withWhitespace(original, translateCore(original, currentLanguage));
                    if (textNode.nodeValue !== expected) {
                        textNode.__ttsRussianText = textNode.nodeValue;
                        translateTextNode(textNode);
                    }
                    return;
                }
                mutation.addedNodes.forEach(function (added) {
                    if (added.nodeType === Node.TEXT_NODE) translateTextNode(added);
                    else if (added.nodeType === Node.ELEMENT_NODE) {
                        var walker = document.createTreeWalker(added, NodeFilter.SHOW_TEXT);
                        var child;
                        while ((child = walker.nextNode())) translateTextNode(child);
                    }
                });
            });
        });
        observer.observe(document.body, {childList: true, characterData: true, subtree: true});
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();
})();
