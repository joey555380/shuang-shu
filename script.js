document.addEventListener('DOMContentLoaded', function() {
    const inputText = document.getElementById('input-text');
    const aggressionLevel = document.getElementById('aggression-level');
    const levelDisplay = document.getElementById('level-display');
    const convertBtn = document.getElementById('convert-btn');
    const outputText = document.getElementById('output-text');
    const copyBtn = document.getElementById('copy-btn');

    const levelTitles = {
        1: "微言大義",
        2: "認知落差",
        3: "望周知",
        4: "監視器真相",
        5: "全場無異議"
    };

    // 擴充後的語料庫：隨機組合讓內容更多元
    const openers = [
        "我只是想說望周知，關於「{input}」這件事，",
        "看來我們的認知有很大的落差.. 關於「{input}」，",
        "我有在那邊靠邀嗎？但我必須先求自保，關於「{input}」，",
        "你們都有自己的理由，也很會說話，但關於「{input}」，",
        "我不希望大家把我們想成會吃豆腐的學姊，所以關於「{input}」，",
        "流言蜚語和惡性人際關係真的很不ok，針對「{input}」，",
        "這場會議不是為了檢討大家，而是看大家能力足不足，尤其是「{input}」這部分，"
    ];

    const transition = [
        "畢竟我以為我們8點以前還是朋友，結果順序都不對。",
        "監視器畫面也有錄到，只有你的理由是合理的嗎？我到底要相信什麼？",
        "我是建議你不要再繼續這類型的話題了，你懂我的意思嗎？",
        "請不要扯遠我的話題，也不要以為我們會毀掉年輕人的職涯。",
        "這讓我很心煩，畢竟老娘只外耗不內耗，懂？",
        "這已經不是指教的問題了，是人品的問題。",
        "如果你們連這點自覺都沒有，那我真的無話可說。"
    ];

    const punchlines = [
        "你們應該也知道自己被投訴到爆吧？",
        "我絕對不會和這些作惡多端的人和好的。",
        "以後都聽我的吧，全場無異議通過！",
        "這場會議結束後請提供R3班表，謝謝。",
        "我想這是尊重，如果你們不懂，那就去學。",
        "不要再無中生有或造謠生事了，我心很累。",
        "希望你們改善能力不足的地方，而不是只會說話。"
    ];

    aggressionLevel.addEventListener('input', function() {
        levelDisplay.textContent = `Level ${this.value}: ${levelTitles[this.value]}`;
    });

    convertBtn.addEventListener('click', function() {
        const input = inputText.value.trim() || "工作表現";
        const level = parseInt(aggressionLevel.value);
        let output = "";

        // 根據等級決定組合的複雜度
        const op = getRandom(openers).replace("{input}", input);
        const tr = getRandom(transition);
        const pu = getRandom(punchlines);
        const tr2 = getRandom(transition);

        switch (level) {
            case 1:
                output = `${op}${tr}`;
                break;
            case 2:
                output = `${op}${tr} 我覺得我們認知落差很大。`;
                break;
            case 3:
                output = `${op}${tr} ${pu}`;
                break;
            case 4:
                output = `${op}監視器畫面都錄到了，${tr} 你到底要我相信什麼？${pu}`;
                break;
            case 5:
                output = `${op}${tr} ${tr2} 好的，老娘只外耗不內耗，這場會議全場無異議通過！以後都聽我的，結束後記得給R3班表。`;
                break;
        }

        outputText.value = output;
    });

    copyBtn.addEventListener('click', function() {
        outputText.select();
        document.execCommand('copy');
        copyBtn.textContent = "已複製語錄！";
        setTimeout(() => copyBtn.textContent = "複製語錄", 2000);
    });

    function getRandom(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    }
});