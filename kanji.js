const kanjiN5Data = [
  // Foto 3 (No. 1 - 13)
  { no: 1, kanji: '一', kun: ['ひとつ', 'ひと'] },
  { no: 2, kanji: '二', kun: ['ふた', 'ふたつ'] },
  { no: 3, kanji: '三', kun: ['み', 'みつ', 'みっつ'] },
  { no: 4, kanji: '四', kun: ['よ', 'よん', 'よつ', 'よっつ'] },
  { no: 5, kanji: '五', kun: ['いつつ', 'いつ'] },
  { no: 6, kanji: '六', kun: ['む', 'むつ', 'むっつ', 'むい'] },
  { no: 7, kanji: '七', kun: ['なな', 'ななつ', 'なの'] },
  { no: 8, kanji: '八', kun: ['や', 'やつ', 'やっつ', 'よう'] },
  { no: 9, kanji: '九', kun: ['ここの', 'ここのつ'] },
  { no: 10, kanji: '十', kun: ['とお', 'と'] },
  { no: 11, kanji: '百', kun: ['もも'] },
  { no: 12, kanji: '千', kun: ['ち'] },
  { no: 13, kanji: '万', kun: ['よろず'] },

  // Foto 5 (No. 14 - 35)
  { no: 14, kanji: '円', kun: ['まるい'] },
  { no: 15, kanji: '上', kun: ['うえ', 'うわ', 'かみ', 'あげる', 'あがる', 'のぼる'] },
  { no: 16, kanji: '下', kun: ['した', 'しも', 'もと', 'さげる', 'さがる', 'くだる', 'くだり', 'くだす', 'くださる', 'おろす', 'おりる'] },
  { no: 17, kanji: '中', kun: ['なか', 'うち'] },
  { no: 18, kanji: '外', kun: ['そと', 'ほか', 'はずす', 'はずれる'] },
  { no: 19, kanji: '前', kun: ['まえ'] },
  { no: 20, kanji: '後', kun: ['のち', 'うしろ', 'あと', 'おくれる'] },
  { no: 21, kanji: '左', kun: ['ひだり'] },
  { no: 22, kanji: '右', kun: ['みぎ'] },
  { no: 23, kanji: '間', kun: ['あいだ', 'ま'] },
  { no: 24, kanji: '日', kun: ['ひ', 'び', 'か'] },
  { no: 25, kanji: '月', kun: ['つき'] },
  { no: 26, kanji: '火', kun: ['ひ', 'び', 'ほ'] },
  { no: 27, kanji: '水', kun: ['みず'] },
  { no: 28, kanji: '木', kun: ['き'] },
  { no: 29, kanji: '金', kun: ['かね', 'かな'] },
  { no: 30, kanji: '土', kun: ['つち'] },
  { no: 31, kanji: '今', kun: ['いま'] },
  { no: 32, kanji: '時', kun: ['とき', 'どき'] },
  { no: 33, kanji: '分', kun: ['わかる', 'わける', 'わかれる'] },
  { no: 34, kanji: '半', kun: ['なかば'] },
  { no: 35, kanji: '毎', kun: ['ごと'] },

  // Foto 4 (No. 36 - 64)
  { no: 37, kanji: '年', kun: ['とし'] },
  { no: 38, kanji: '先', kun: ['まず', 'さき'] },
  { no: 39, kanji: '午', kun: ['うま'] },
  { no: 40, kanji: '北', kun: ['きた'] },
  { no: 41, kanji: '南', kun: ['みなみ'] },
  { no: 42, kanji: '東', kun: ['ひがし'] },
  { no: 43, kanji: '西', kun: ['にし'] },
  { no: 44, kanji: '天', kun: ['あまつ', 'あめ', 'あま'] },
  { no: 45, kanji: '雨', kun: ['あめ', 'あま', 'さめ'] },
  { no: 47, kanji: '気', kun: ['いき'] },
  { no: 48, kanji: '山', kun: ['やま'] },
  { no: 49, kanji: '川', kun: ['かわ'] },
  { no: 50, kanji: '空', kun: ['そら', 'あく', 'から', 'あける', 'すかす', 'むなしい'] },
  { no: 51, kanji: '魚', kun: ['さかな', 'ざかな', 'うお'] },
  { no: 52, kanji: '花', kun: ['はな'] },
  { no: 53, kanji: '人', kun: ['ひと'] },
  { no: 54, kanji: '女', kun: ['おんな'] },
  { no: 55, kanji: '友', kun: ['とも'] },
  { no: 56, kanji: '男', kun: ['おとこ'] },
  { no: 57, kanji: '父', kun: ['ちち'] },
  { no: 58, kanji: '母', kun: ['はは'] },
  { no: 59, kanji: '子', kun: ['こ'] },
  { no: 60, kanji: '体', kun: ['からだ'] },
  { no: 61, kanji: '目', kun: ['め'] },
  { no: 62, kanji: '耳', kun: ['みみ'] },
  { no: 63, kanji: '口', kun: ['くち'] },
  { no: 64, kanji: '手', kun: ['て'] },

  // Foto 1 (No. 65 - 85)
  { no: 65, kanji: '足', kun: ['あし'] },
  { no: 66, kanji: '古', kun: ['ふるい'] },
  { no: 67, kanji: '新', kun: ['あたらしい', 'あらた'] },
  { no: 68, kanji: '大', kun: ['おお', 'おおきい'] },
  { no: 69, kanji: '小', kun: ['ちいさい', 'こ', 'お'] },
  { no: 70, kanji: '少', kun: ['すくない', 'すこし'] },
  { no: 71, kanji: '安', kun: ['やすい', 'やすまる'] },
  { no: 72, kanji: '高', kun: ['たかい', 'たか', 'たかまる', 'たかめる'] },
  { no: 73, kanji: '長', kun: ['ながい'] },
  { no: 74, kanji: '多', kun: ['おおい', 'まさに', 'まさる'] },
  { no: 75, kanji: '白', kun: ['しろ', 'しろい', 'しら'] },
  { no: 76, kanji: '休', kun: ['やすむ', 'やすまる', 'やすめる'] },
  { no: 77, kanji: '会', kun: ['あう', 'あわせる'] },
  { no: 78, kanji: '入', kun: ['いる', 'はいる', 'いれる'] },
  { no: 79, kanji: '出', kun: ['でる', 'で', 'だす', 'かける'] },
  { no: 80, kanji: '言', kun: ['いう', 'こと'] },
  { no: 81, kanji: '見', kun: ['みる', 'みえる', 'みせる'] },
  { no: 82, kanji: '行', kun: ['いく', 'ゆく', 'ゆき', 'おこなう'] },
  { no: 83, kanji: '来', kun: ['くる', 'きたる', 'きたす'] },
  { no: 84, kanji: '書', kun: ['かく', 'がき'] },
  { no: 85, kanji: '生', kun: ['いきる', 'いかす', 'いける', 'うまれる', 'うまれ', 'うむ', 'おう', 'はえる', 'はやす', 'なま'] },

  // Foto 2 (No. 86 - 103)
  { no: 86, kanji: '聞', kun: ['きく', 'きこえる'] },
  { no: 87, kanji: '読', kun: ['よむ'] },
  { no: 88, kanji: '語', kun: ['かたる', 'かたろう'] },
  { no: 89, kanji: '話', kun: ['はなす', 'はなし'] },
  { no: 90, kanji: '買', kun: ['かう'] },
  { no: 91, kanji: '食', kun: ['たべる', 'くう', 'くらう'] },
  { no: 92, kanji: '飲', kun: ['のむ'] },
  { no: 93, kanji: '学', kun: ['まなぶ'] },
  { no: 95, kanji: '本', kun: ['もと'] },
  { no: 96, kanji: '名', kun: ['な'] },
  { no: 97, kanji: '国', kun: ['くに'] },
  { no: 98, kanji: '店', kun: ['みせ'] },
  { no: 99, kanji: '車', kun: ['くるま'] },
  { no: 100, kanji: '道', kun: ['みち'] },
  { no: 102, kanji: '社', kun: ['やしろ'] },
  { no: 103, kanji: '何', kun: ['なに', 'なん'] }
];

function acakKanji(list) {
  const salinan = [...list];
  for (let i = salinan.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [salinan[i], salinan[j]] = [salinan[j], salinan[i]];
  }
  return salinan;
}

function buatSoalKanjiN5(jumlahSoal = 15) {
  const semuaBacaan = [...new Set(kanjiN5Data.flatMap((item) => item.kun))];
  const sumber = acakKanji(kanjiN5Data);
  const soalList = [];

  for (let i = 0; i < jumlahSoal; i++) {
    const target = sumber[i % sumber.length];
    const jawabanBenar = target.kun[0];
    const opsiSalah = acakKanji(
      semuaBacaan.filter((bacaan) => !target.kun.includes(bacaan))
    ).slice(0, 3);

    const pilihan = acakKanji([
      { teks: jawabanBenar, benar: true },
      ...opsiSalah.map((salah) => ({ teks: salah, benar: false })),
    ]);

    soalList.push({
      no: target.no,
      kanji: target.kanji,
      jawabanBenar,
      pilihan,
    });
  }

  return soalList;
}