(function () {
    "use strict";

    var config = window.TTS_SUPABASE || {};
    var list = document.getElementById("reviewsList");
    var empty = document.getElementById("reviewsEmpty");
    var form = document.getElementById("reviewForm");
    var message = document.getElementById("reviewMessage");
    var submitButton = document.getElementById("reviewSubmit");
    var reviews = [];
    var loadState = "loading";

    if (!list || !empty || !form) return;

    var copy = {
        ru: {
            empty: "Пока нет опубликованных отзывов. Вы можете оставить первый.",
            loadError: "Отзывы временно не загрузились. Попробуйте обновить страницу позже.",
            sending: "Отправляем…",
            success: "Спасибо! Ваш отзыв отправлен.",
            submitError: "Не удалось отправить отзыв. Попробуйте ещё раз позже.",
            wait: "Отзыв уже отправлен. Пожалуйста, подождите немного.",
            rating: "Оценка: {value} из 5"
        },
        en: {
            empty: "There are no published reviews yet. You can leave the first one.",
            loadError: "Reviews could not be loaded. Please refresh the page later.",
            sending: "Sending…",
            success: "Thank you! Your review was sent.",
            submitError: "Your review could not be sent. Please try again later.",
            wait: "A review has already been sent. Please wait a little.",
            rating: "Rating: {value} out of 5"
        },
        zh: {
            empty: "暂时还没有已发布的评价。欢迎留下第一条评价。",
            loadError: "暂时无法加载评价，请稍后刷新页面。",
            sending: "正在发送…",
            success: "谢谢！您的评价已提交。",
            submitError: "评价发送失败，请稍后重试。",
            wait: "评价已发送，请稍等片刻。",
            rating: "评分：{value}/5"
        }
    };

    function language() {
        var lang = document.documentElement.lang || "ru";
        if (lang.indexOf("zh") === 0) return "zh";
        if (lang.indexOf("en") === 0) return "en";
        return "ru";
    }

    function text(key) {
        return copy[language()][key];
    }

    function api(path, options) {
        options = options || {};
        options.headers = Object.assign({
            apikey: config.anonKey,
            Authorization: "Bearer " + config.anonKey,
            "Content-Type": "application/json"
        }, options.headers || {});
        return fetch(config.url.replace(/\/$/, "") + "/rest/v1/" + path, options);
    }

    function formatDate(value) {
        var locale = language() === "zh" ? "zh-CN" : language() === "en" ? "en-GB" : "ru-RU";
        try {
            return new Intl.DateTimeFormat(locale, {day: "numeric", month: "long", year: "numeric"}).format(new Date(value));
        } catch (error) {
            return "";
        }
    }

    function makeStars(value) {
        var wrap = document.createElement("span");
        wrap.className = "review-stars";
        wrap.textContent = "★★★★★";
        wrap.setAttribute("aria-label", text("rating").replace("{value}", value));
        return wrap;
    }

    function render() {
        list.innerHTML = "";
        empty.textContent = loadState === "error" ? text("loadError") : text("empty");
        empty.hidden = reviews.length > 0;

        reviews.forEach(function (review) {
            var card = document.createElement("article");
            card.className = "review-card";
            card.setAttribute("data-no-i18n", "");

            var top = document.createElement("div");
            top.className = "review-card-top";
            var person = document.createElement("div");
            var name = document.createElement("strong");
            name.textContent = review.name;
            person.appendChild(name);
            if (review.route) {
                var route = document.createElement("span");
                route.textContent = review.route;
                person.appendChild(route);
            }
            top.append(person, makeStars(review.rating));

            var quote = document.createElement("p");
            quote.className = "review-card-text";
            quote.textContent = review.review;
            var date = document.createElement("time");
            date.dateTime = review.created_at;
            date.textContent = formatDate(review.created_at);
            card.append(top, quote, date);
            list.appendChild(card);
        });
    }

    async function loadReviews() {
        if (!config.url || !config.anonKey) return;
        try {
            var response = await api("reviews?select=id,name,route,rating,review,created_at&approved=eq.true&order=created_at.desc&limit=6");
            if (!response.ok) throw new Error("Reviews request failed");
            reviews = await response.json();
            loadState = "loaded";
            render();
            document.documentElement.dataset.reviewsStatus = "loaded";
        } catch (error) {
            loadState = "error";
            render();
            document.documentElement.dataset.reviewsStatus = "fallback";
        }
    }

    function setMessage(value, type) {
        message.textContent = value;
        message.className = "review-message" + (type ? " " + type : "");
    }

    form.addEventListener("submit", async function (event) {
        event.preventDefault();
        if (!config.url || !config.anonKey) return setMessage(text("submitError"), "error");
        if (document.getElementById("reviewWebsite").value) {
            form.reset();
            return setMessage(text("success"), "success");
        }

        var lastSent = 0;
        try { lastSent = Number(localStorage.getItem("tts-review-sent") || 0); } catch (error) {}
        if (Date.now() - lastSent < 30000) return setMessage(text("wait"), "error");

        var payload = {
            name: document.getElementById("reviewName").value.trim(),
            route: document.getElementById("reviewRoute").value.trim() || null,
            rating: Number(form.elements.rating.value),
            review: document.getElementById("reviewText").value.trim()
        };

        submitButton.disabled = true;
        setMessage(text("sending"));
        try {
            var response = await api("reviews", {
                method: "POST",
                headers: {Prefer: "return=minimal"},
                body: JSON.stringify(payload)
            });
            if (!response.ok) throw new Error("Review insert failed");
            try { localStorage.setItem("tts-review-sent", String(Date.now())); } catch (error) {}
            form.reset();
            document.getElementById("rating5").checked = true;
            setMessage(text("success"), "success");
        } catch (error) {
            setMessage(text("submitError"), "error");
        } finally {
            submitButton.disabled = false;
        }
    });

    window.addEventListener("tts:languagechange", render);
    render();
    loadReviews();
})();
