//　正規化
function normalizeLetter(letter) {
    const small = "ぁぃぅぇぉゃゅょっゎ";
    const large = "あいうえおやゆよつわ";

    letter = letter.normalize("NFD")
        .replace(/[\u3099\u309A]/g, "");

    const index = small.indexOf(letter);

    return index === -1 ? letter : large[index];
}

function getLastLetter(word) {
    word = word.replace(/ー+$/, "");
    return normalizeLetter(word.slice(-1));
}

// 入力チェック
function validateWord(word) {
    if (!/^[ぁ-ゖ][ぁ-ゖー]*$/.test(word)) {
        return "ひらがなだけで入力してください";
    }

    if (currentLetter !== "ん" &&
        normalizeLetter(word[0]) !== currentLetter) {
        return "「" + currentLetter + "」で始まる言葉を入力してください";
    }

    if (!dictionary.includes(word)) {
    return "辞書にない言葉です";
    }

    if (usedWords.has(word)) {
    return "すでに使われた言葉です";
    }

    return "";
}