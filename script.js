document.addEventListener('DOMContentLoaded', function() {
    const inputText = document.getElementById('input-text');
    const aggressionLevel = document.getElementById('aggression-level');
    const levelDisplay = document.getElementById('level-display');
    const convertBtn = document.getElementById('convert-btn');
    const outputText = document.getElementById('output-text');
    const copyBtn = document.getElementById('copy-btn');

    // --- 1. 動作資料庫 (增加臨場感) ---
    const acts = ["(冷笑)", "(翻白眼)", "(重摔病歷)", "(吸了一大口珍奶後嘆氣)", "(盯著你看5秒)", "(撥頭髮)", "(看手錶)", "(冷淡地看著遠方)", "(把原子筆按得卡噠響)", "(用吸管用力攪拌冰塊)"];

    // --- 2. 職場瑣事/人豪/病房 (打破制式感) ---
    const trivial = [
        "剛才在物理治療室那邊我就聽說了，", "人豪好事將近，大家都在忙，就你在那邊...", "我剛剛去查過房了，結果你寫的評估...", 
        "這件事我昨天才跟阿長聊過，", "現在 R1 真的很有個性，連學姊的話都...", "我剛剛一邊在對帳一邊在想這件事，", 
        "你以為躲在護理站我就不知道嗎？", "監視器畫面我都調出來看了，", "病人都跟我告狀說你態度有問題，"
    ];

    // --- 3. 邏輯歪理與攻擊 (10倍擴充的核心) ---
    const logicJumps = [
        "我以為我們8點以前還是朋友，但現在看來你順序完全不對！", "流言蜚語真的很不ok，我必須先求自保，懂？", 
        "你這不是在溝通，是在跟我討價還價嗎？", "我不同意！看來我們認知落差比護理站到大門口還遠。", 
        "請不要扯遠我的話題，我們現在是在討論你的能力問題。", "你要不要聽聽看你現在說的是人話嗎？", 
        "我有在那邊靠邀嗎？但我真的覺得你很不ok。", "你知不知道你被投訴到爆？只有你的理由是合理的嗎？",
        "沒有人想毀掉年輕人的職涯，但你這樣我們真的很難做。", "如果你連這點自覺都沒有，那真的不需要請多指教了。",
        "不要再無中生有、造謠生事了，我心真的很累。", "你以為你躲得過監視器，躲得過學姊的眼睛嗎？"
    ];

    // --- 4. 關鍵字專屬反擊 (增加針對性) ---
    const keywords = {
        "下班": ["準時下班？你紀錄寫完了嗎？擺位弄好了嗎？", "現在小孩真的只想過好日子，下班比病人還重要？", "我以前當 R1 的時候根本不知道什麼叫下班！"],
        "累": ["誰不累？我也很累啊！我有像你這樣在那邊推脫嗎？", "累的人是我，因為要幫你收爛攤子！", "老娘只外耗不內耗，懂？你累關我什麼事？"],
        "病人": ["病人的命重要還是你的面子重要？", "病人如果出事，你要去寫悔過書嗎？", "我看你根本沒把醫療專業放在眼裡。"],
        "班表": ["班表是給你參考的，不是讓你用來抱怨的！", "R3 班表就是最後通牒，全場無異議通過，懂？", "你要是有能力，班表怎麼排都不會累。"],
        "人豪": ["人豪好事將近，你還在這邊弄這些流言蜚語？", "你以為人豪會挺你？他現在都自顧不暇了！"],
        "紀錄": ["你寫的那是紀錄還是小說？內容落差也太大了吧！", "如果你紀錄有你講話一半好，我就謝天謝地了。"]
    };

    // --- 5. 霸凌式結尾 ---
    const punch = ["全場無異議通過！以後都聽我的。", "散會！明天早上我要看到改善報告。", "不要再讓我看到你這種態度，尊重，懂嗎？", "班表交出來，你可以滾了。", "老娘外耗不內耗，懂？這是尊重。", "請不要把我們想成會吃學弟妹豆腐的學姊。"];

    const get = (arr) => arr[Math.floor(Math.random() * arr.length)];

    convertBtn.addEventListener('click', function() {
        const input = inputText.value.trim();
        const level = parseInt(aggressionLevel.value);
        if (!input) {
            outputText.value = "(冷笑) 啞巴了嗎？針對你的無能，你連個字都打不出來？";
            return;
        }

        let segments = [];
        segments.push(get(acts)); // 開場動作
        segments.push(`針對「${input}」這件事，`); // 帶入使用者輸入

        // 偵測關鍵字
        Object.keys(keywords).forEach(key => {
            if (input.includes(key)) segments.push(get(keywords[key]));
        });

        // 根據 Level 決定語句深度 (10倍變化的關鍵)
        let loops = level === 5 ? 6 : level + 1;
        for (let i = 0; i < loops; i++) {
            let chunk = (i % 2 === 0) ? get(trivial) : get(logicJumps);
            if (!segments.includes(chunk)) segments.push(chunk);
        }

        // 隨機插入神經質的語助詞
        if (level >= 3) segments.splice(3, 0, "停～～～聽我說！");
        if (level >= 4) segments.push("(拍桌) 監視器都有拍到！你到底要我相信什麼？");

        // 結尾
        segments.push(get(punch));

        // Level 5 強制結尾
        if (level === 5) segments.push("班表！R3班表！現在！立刻！");

        outputText.value = segments.join(" ");
    });

    // 等級標籤
    aggressionLevel.addEventListener('input', () => {
        const labels = ["微酸", "認知落差", "望周知", "監視器真相", "雙姝合體暴走"];
        levelDisplay.textContent = `Level ${aggressionLevel.value}: ${labels[aggressionLevel.value-1]}`;
    });

    copyBtn.addEventListener('click', () => {
        outputText.select();
        document.execCommand('copy');
        copyBtn.textContent = "已複製，快傳給學弟！";
        setTimeout(() => copyBtn.textContent = "複製語錄", 2000);
    });
});
