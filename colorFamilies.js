export const COLOR_FAMILIES = [
  {id:"red",label:"赤系",swatch:"#c45656"},
  {id:"pink",label:"ピンク系",swatch:"#e59aaf"},
  {id:"orange",label:"オレンジ系",swatch:"#e08a4f"},
  {id:"yellow",label:"黄系",swatch:"#e3c15a"},
  {id:"green",label:"緑系",swatch:"#6f9160"},
  {id:"blue",label:"青系",swatch:"#6a90b8"},
  {id:"purple",label:"紫系",swatch:"#9a7eb0"},
  {id:"brown",label:"茶系",swatch:"#8b6548"},
  {id:"beige",label:"ベージュ系",swatch:"#d2bea3"},
  {id:"natural",label:"生成り",swatch:"#efe6d4"},
  {id:"gray",label:"グレー系",swatch:"#9b9b96"},
  {id:"black",label:"黒系",swatch:"#3c3c3a"},
  {id:"white",label:"白系",swatch:"#f7f5f1"},
  {id:"multi",label:"多色",swatch:"#8a7aa0"}
];

const FAMILY_WORDS = [
  ["multi","ミックス"],["multi","マルチカラー"],["multi","マルチ"],["multi","段染め"],["multi","段染"],["multi","かすり"],["multi","カスリ"],["multi","レインボー"],["multi","グラデーション"],["multi","スペースダイ"],["multi","mix"],["multi","rainbow"],
  ["natural","生成り"],["natural","きなり"],["natural","エクリュ"],["natural","ecru"],["natural","ナチュラル"],["natural","natural"],
  ["pink","ローズピンク"],["pink","コーラルピンク"],["pink","ピンク"],["pink","ローズ"],["pink","桜色"],["pink","さくら"],["pink","サーモン"],["pink","ピーチ"],["pink","コーラル"],["pink","pink"],["pink","rose"],["pink","salmon"],["pink","coral"],["pink","peach"],
  ["orange","アプリコット"],["orange","オレンジ"],["orange","橙色"],["orange","だいだい"],["orange","apricot"],["orange","orange"],
  ["purple","ラベンダー"],["purple","ライラック"],["purple","バイオレット"],["purple","パープル"],["purple","ぶどう"],["purple","葡萄"],["purple","藤色"],["purple","紫"],["purple","lavender"],["purple","lilac"],["purple","violet"],["purple","purple"],
  ["brown","チョコレート"],["brown","コーヒー"],["brown","キャメル"],["brown","ブラウン"],["brown","モカ"],["brown","チョコ"],["brown","茶色"],["brown","茶"],["brown","chocolate"],["brown","coffee"],["brown","camel"],["brown","mocha"],["brown","brown"],
  ["beige","サンドベージュ"],["beige","ベージュ"],["beige","アイボリー"],["beige","クリーム"],["beige","オーツ"],["beige","beige"],["beige","ivory"],["beige","cream"],["beige","sand"],["beige","oat"],
  ["green","エメラルドグリーン"],["green","青緑"],["green","オリーブ"],["green","カーキ"],["green","ビリジアン"],["green","抹茶"],["green","ミント"],["green","若草"],["green","グリーン"],["green","緑"],["green","emerald"],["green","olive"],["green","khaki"],["green","mint"],["green","green"],
  ["blue","ターコイズブルー"],["blue","ネイビー"],["blue","インディゴ"],["blue","サックス"],["blue","セルリアン"],["blue","ターコイズ"],["blue","シアン"],["blue","デニム"],["blue","水色"],["blue","藍色"],["blue","紺"],["blue","藍"],["blue","青"],["blue","ブルー"],["blue","navy"],["blue","indigo"],["blue","sax"],["blue","turquoise"],["blue","cyan"],["blue","denim"],["blue","aqua"],["blue","blue"],
  ["yellow","マスタード"],["yellow","レモンイエロー"],["yellow","ゴールド"],["yellow","金色"],["yellow","レモン"],["yellow","からし"],["yellow","山吹色"],["yellow","山吹"],["yellow","黄土"],["yellow","黄色"],["yellow","黄"],["yellow","mustard"],["yellow","lemon"],["yellow","gold"],["yellow","yellow"],
  ["red","ワインレッド"],["red","ボルドー"],["red","スカーレット"],["red","クリムゾン"],["red","カーマイン"],["red","深紅"],["red","真紅"],["red","エンジ"],["red","レッド"],["red","赤"],["red","朱"],["red","wine"],["red","bordeaux"],["red","scarlet"],["red","crimson"],["red","red"],
  ["gray","チャコールグレー"],["gray","チャコール"],["gray","アッシュ"],["gray","シルバー"],["gray","グレー"],["gray","グレイ"],["gray","灰色"],["gray","銀"],["gray","charcoal"],["gray","silver"],["gray","gray"],["gray","grey"],["gray","ash"],
  ["black","ブラック"],["black","漆黒"],["black","黒"],["black","墨"],["black","black"],
  ["white","オフホワイト"],["white","ホワイト"],["white","白"],["white","スノー"],["white","white"],["white","snow"]
].sort((a, b) => b[1].length - a[1].length);

export function inferFamily(text) {
  let s = String(text || "").toLowerCase().replace(/\s+/g, "");
  if (!s) return "";
  const hits = [];
  for (const [id, word] of FAMILY_WORDS) {
    const w = word.toLowerCase();
    if (!s.includes(w)) continue;
    hits.push(id);
    s = s.split(w).join("");
  }
  const unique = [...new Set(hits)];
  if (unique.length > 1) return "multi";
  return unique[0] || "";
}

export function familyById(id) {
  return COLOR_FAMILIES.find(f => f.id === id);
}
