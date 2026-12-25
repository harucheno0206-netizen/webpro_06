"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

// データベースの代わりに変数を使う
let vocaloid = [
  { id: 1, title: "千本桜", composer: "黒うさP", vocal: "初音ミク", url: "https://youtu.be/shs0rAiwsGQ?si=4NyjsjcUH6Oe9s11", published: "2014-12-02", views: 89000000 },
  { id: 2, title: "アンノウン・マザーグース", composer: "wowaka", vocal: "初音ミク", url: "https://youtu.be/P_CSdxSGfaA?si=exKpeGncIbIyeAQA", published: "2017-08-22", views: 45000000 },
  { id: 3, title: "初音ミクの消失", composer: "cosMo＠暴走P", vocal: "初音ミク", url: "https://youtu.be/VWVtIg5cdDU?si=uHx1fc0QsAXsgAhx", published: "2018-04-08", views: 25000000 },
  { id: 4, title: "劣等上等", composer: "Giga", vocal: "鏡音リン,鏡音レン", url: "https://youtu.be/oEkGC2HV7rc?si=DAt_bwh88sVEqeKF", published: "2018-07-13", views: 71000000 },
  { id: 5, title: "グッバイ宣言", composer: "Chinozo", vocal: "flower", url: "https://youtu.be/dHXC_ahjtEE?si=kkILkT13J0-FJ54R", published: "2020-04-13", views: 140000000 },
  { id: 6, title: "脳漿炸裂ガール", composer: "れるりり", vocal: "初音ミク,GUMI", url: "https://youtu.be/Ey_NHZNYTeE?si=S_Vlsn_OV6iNEiNu", published: "2012-10-19", views: 65000000 },
  { id: 7, title: "少女A", composer: "椎名もた", vocal: "鏡音リン", url: "https://youtu.be/AqI97zHMoQw?si=Nb4R5vM43S1McD0n", published: "2013-10-17", views: 238000000 },
  { id: 8, title: "シャルル", composer: "バルーン", vocal: "flower", url: "https://youtu.be/TA5OFS_xX0c?si=VKINRjVRr8ZdnZ4Z", published: "2016-10-12", views: 55000000 },
  { id: 9, title: "少女レイ", composer: "みきとP", vocal: "初音ミク", url: "https://youtu.be/JW3N-HvU0MA?si=ya57t1sKIpy7KSS0", published: "2018-07-18", views: 65000000 },
  { id: 10, title: "きゅうくらりん", composer: "いよわ", vocal: "可不", url: "https://youtu.be/2b1IexhKPz4?si=2oe3hVKrsYvcKk2b", published: "2021-08-29", views: 110000000 }
];
let vocaloidNextId = 11;

let heritage = [
  { id: 1, unescoId: 28, name: "イエローストーン国立公園", country: "アメリカ", category: "自然", year: 1978, visitors: 4800000 },
  { id: 2, unescoId: 438, name: "万里の長城", country: "中国", category: "文化", year: 1987, visitors: 10000000 },
  { id: 3, unescoId: 252, name: "タージ・マハル", country: "インド", category: "文化", year: 1983, visitors: 7000000 },
  { id: 4, unescoId: 274, name: "マチュ・ピチュの歴史保護区", country: "ペルー", category: "複合", year: 1983, visitors: 1500000 },
  { id: 5, unescoId: 668, name: "アンコール遺跡群", country: "カンボジア", category: "文化", year: 1992, visitors: 2500000 },
  { id: 6, unescoId: 80, name: "モン-サン-ミシェルとその湾", country: "フランス", category: "文化", year: 1979, visitors: 3000000 },
  { id: 7, unescoId: 662, name: "屋久島", country: "日本", category: "自然", year: 1993, visitors: 300000 },
  { id: 8, unescoId: 404, name: "アテネのアクロポリス", country: "ギリシャ", category: "文化", year: 1987, visitors: 4000000 },
  { id: 9, unescoId: 394, name: "ヴェネツィアとその潟", country: "イタリア", category: "文化", year: 1987, visitors: 20000000 },
  { id: 10, unescoId: 154, name: "グレート・バリア・リーフ", country: "オーストラリア", category: "自然", year: 1981, visitors: 2000000 }
];
let heritageNextId = 11;

let intangible = [
  { id: 1, regNo: "00163", name: "歌舞伎", countries: "日本", domains: ["芸能", "伝統工芸技術"], year: 2008 },
  { id: 2, regNo: "00363", name: "フラメンコ", countries: "スペイン", domains: ["口承による伝統及び表現", "芸能", "社会的慣習、儀式及び祭礼行事", "自然及び万物に関する知識及び慣習", "伝統工芸技術"], year: 2010 },
  { id: 3, regNo: "01163", name: "ヨガ", countries: "インド", domains: ["口承による伝統及び表現", "芸能", "社会的慣習、儀式及び祭礼行事", "自然及び万物に関する知識及び慣習"], year: 2016 },
  { id: 4, regNo: "00258", name: "タンゴ", countries: "アルゼンチン,ウルグアイ", domains: ["口承による伝統及び表現", "芸能", "社会的慣習、儀式及び祭礼行事"], year: 2009 },
  { id: 5, regNo: "02263", name: "書道", countries: "日本", domains: ["口承による伝統及び表現", "社会的慣習、儀式及び祭礼行事", "伝統工芸技術"], year: 2026 },
  { id: 6, regNo: "00418", name: "京劇", countries: "中国", domains: ["芸能"], year: 2010 },
  { id: 7, regNo: "00170", name: "インドネシアのバティック", countries: "インドネシア", domains: ["口承による伝統及び表現", "社会的慣習、儀式及び祭礼行事", "伝統工芸技術"], year: 2009 },
  { id: 8, regNo: "00722", name: "ナポリのピッツァ職人の技術", countries: "イタリア", domains: ["口承による伝統及び表現", "社会的慣習、儀式及び祭礼行事", "伝統工芸技術"], year: 2017 },
  { id: 9, regNo: "00405", name: "組踊", countries: "日本", domains: ["芸能"], year: 2010 },
  { id: 10, regNo: "00201", name: "宣紙の伝統的手漉き工芸", countries: "中国", domains: ["社会的慣習、儀式及び祭礼行事", "伝統工芸技術"], year: 2009 }
];
let intangibleNextId = 11;

// エラー画面のメッセージ
const MSG_EMPTY = "未入力の項目があります";
const MSG_NOT_FOUND = "指定されたデータは存在しません";
const MSG_DUP_UNESCO_ID = "その登録IDは既に登録されています";
const MSG_DUP_REG_NO = "その登録番号は既に登録されています";

// 共通の関数

// idが一致する要素の位置を返す（見つからなければ -1）
function findIndex( list, id ) {
  for( let i = 0; i < list.length; i++ ) {
    if( list[i].id === Number( id ) ) return i;
  }
  return -1;
}

// 未入力かどうかを返す（数値に変換する前の値で判定する）
function isEmpty( value ) {
  return value === undefined || String( value ).trim() === "";
}

// チェックボックスの値を配列にそろえる（未選択：undefined，1つ：文字列，複数：配列）
function toArray( value ) {
  if( value === undefined ) return [];
  if( typeof value === "string" ) return [ value ];
  return value;
}

// 登録IDが重複しているか（exceptIndex の位置の要素は比べない）
function isDuplicateUnescoId( unescoId, exceptIndex ) {
  for( let i = 0; i < heritage.length; i++ ) {
    if( i !== exceptIndex && heritage[i].unescoId === unescoId ) return true;
  }
  return false;
}

// 登録番号が重複しているか（exceptIndex の位置の要素は比べない）
function isDuplicateRegNo( regNo, exceptIndex ) {
  for( let i = 0; i < intangible.length; i++ ) {
    if( i !== exceptIndex && intangible[i].regNo === regNo ) return true;
  }
  return false;
}

// ----------------------------------------------------------------
// 入口のページ（3つのシステムへのリンク）
// ----------------------------------------------------------------
app.get("/system", (req, res) => {
  res.render('system');
});

// ----------------------------------------------------------------
// vocaloid
// ----------------------------------------------------------------

// 一覧
app.get("/vocaloid", (req, res) => {
  res.render('vocaloid', {data: vocaloid} );
});

// Create
app.get("/vocaloid/create", (req, res) => {
  res.redirect('/public/vocaloid_new.html');
});

// Read
app.get("/vocaloid/:id", (req, res) => {
  const index = findIndex( vocaloid, req.params.id );
  if( index < 0 ) {
    res.render('error', {message: MSG_NOT_FOUND, back: '/vocaloid'} );
    return;
  }
  res.render('vocaloid_detail', {id: req.params.id, data: vocaloid[ index ]} );
});

// Delete（確認画面）
app.get("/vocaloid/delete/:id", (req, res) => {
  const index = findIndex( vocaloid, req.params.id );
  if( index < 0 ) {
    res.render('error', {message: MSG_NOT_FOUND, back: '/vocaloid'} );
    return;
  }
  res.render('vocaloid_delete', {id: req.params.id, data: vocaloid[ index ]} );
});

// Delete（実行）
app.post("/vocaloid/delete/:id", (req, res) => {
  const index = findIndex( vocaloid, req.params.id );
  if( index < 0 ) {
    res.render('error', {message: MSG_NOT_FOUND, back: '/vocaloid'} );
    return;
  }
  vocaloid.splice( index, 1 );
  res.redirect('/vocaloid' );
});

// Create（登録）
app.post("/vocaloid", (req, res) => {
  const title = req.body.title;
  const composer = req.body.composer;
  const vocal = req.body.vocal;
  const url = req.body.url;
  const published = req.body.published;
  const views = req.body.views;
  if( isEmpty( title ) || isEmpty( composer ) || isEmpty( vocal ) ||
      isEmpty( url ) || isEmpty( published ) || isEmpty( views ) ) {
    res.render('error', {message: MSG_EMPTY, back: '/vocaloid'} );
    return;
  }
  vocaloid.push( { id: vocaloidNextId, title: title, composer: composer, vocal: vocal, url: url, published: published, views: Number( views ) } );
  vocaloidNextId += 1;
  console.log( vocaloid );
  res.redirect('/vocaloid' );
});

// Edit
app.get("/vocaloid/edit/:id", (req, res) => {
  const index = findIndex( vocaloid, req.params.id );
  if( index < 0 ) {
    res.render('error', {message: MSG_NOT_FOUND, back: '/vocaloid'} );
    return;
  }
  res.render('vocaloid_edit', {id: req.params.id, data: vocaloid[ index ]} );
});

// Update
app.post("/vocaloid/update/:id", (req, res) => {
  const index = findIndex( vocaloid, req.params.id );
  if( index < 0 ) {
    res.render('error', {message: MSG_NOT_FOUND, back: '/vocaloid'} );
    return;
  }
  const title = req.body.title;
  const composer = req.body.composer;
  const vocal = req.body.vocal;
  const url = req.body.url;
  const published = req.body.published;
  const views = req.body.views;
  if( isEmpty( title ) || isEmpty( composer ) || isEmpty( vocal ) ||
      isEmpty( url ) || isEmpty( published ) || isEmpty( views ) ) {
    res.render('error', {message: MSG_EMPTY, back: '/vocaloid'} );
    return;
  }
  vocaloid[index].title = title;
  vocaloid[index].composer = composer;
  vocaloid[index].vocal = vocal;
  vocaloid[index].url = url;
  vocaloid[index].published = published;
  vocaloid[index].views = Number( views );
  console.log( vocaloid );
  res.redirect('/vocaloid' );
});

// ----------------------------------------------------------------
// heritage
// ----------------------------------------------------------------

// 一覧
app.get("/heritage", (req, res) => {
  res.render('heritage', {data: heritage} );
});

// Create
app.get("/heritage/create", (req, res) => {
  res.redirect('/public/heritage_new.html');
});

// Read
app.get("/heritage/:id", (req, res) => {
  const index = findIndex( heritage, req.params.id );
  if( index < 0 ) {
    res.render('error', {message: MSG_NOT_FOUND, back: '/heritage'} );
    return;
  }
  res.render('heritage_detail', {id: req.params.id, data: heritage[ index ]} );
});

// Delete（確認画面）
app.get("/heritage/delete/:id", (req, res) => {
  const index = findIndex( heritage, req.params.id );
  if( index < 0 ) {
    res.render('error', {message: MSG_NOT_FOUND, back: '/heritage'} );
    return;
  }
  res.render('heritage_delete', {id: req.params.id, data: heritage[ index ]} );
});

// Delete（実行）
app.post("/heritage/delete/:id", (req, res) => {
  const index = findIndex( heritage, req.params.id );
  if( index < 0 ) {
    res.render('error', {message: MSG_NOT_FOUND, back: '/heritage'} );
    return;
  }
  heritage.splice( index, 1 );
  res.redirect('/heritage' );
});

// Create（登録）
app.post("/heritage", (req, res) => {
  const unescoId = req.body.unescoId;
  const name = req.body.name;
  const country = req.body.country;
  const category = req.body.category;
  const year = req.body.year;
  const visitors = req.body.visitors;
  if( isEmpty( unescoId ) || isEmpty( name ) || isEmpty( country ) ||
      isEmpty( category ) || isEmpty( year ) || isEmpty( visitors ) ) {
    res.render('error', {message: MSG_EMPTY, back: '/heritage'} );
    return;
  }
  if( isDuplicateUnescoId( Number( unescoId ), -1 ) ) {
    res.render('error', {message: MSG_DUP_UNESCO_ID, back: '/heritage'} );
    return;
  }
  heritage.push( { id: heritageNextId, unescoId: Number( unescoId ), name: name, country: country, category: category, year: Number( year ), visitors: Number( visitors ) } );
  heritageNextId += 1;
  console.log( heritage );
  res.redirect('/heritage' );
});

// Edit
app.get("/heritage/edit/:id", (req, res) => {
  const index = findIndex( heritage, req.params.id );
  if( index < 0 ) {
    res.render('error', {message: MSG_NOT_FOUND, back: '/heritage'} );
    return;
  }
  res.render('heritage_edit', {id: req.params.id, data: heritage[ index ]} );
});

// Update
app.post("/heritage/update/:id", (req, res) => {
  const index = findIndex( heritage, req.params.id );
  if( index < 0 ) {
    res.render('error', {message: MSG_NOT_FOUND, back: '/heritage'} );
    return;
  }
  const unescoId = req.body.unescoId;
  const name = req.body.name;
  const country = req.body.country;
  const category = req.body.category;
  const year = req.body.year;
  const visitors = req.body.visitors;
  if( isEmpty( unescoId ) || isEmpty( name ) || isEmpty( country ) ||
      isEmpty( category ) || isEmpty( year ) || isEmpty( visitors ) ) {
    res.render('error', {message: MSG_EMPTY, back: '/heritage'} );
    return;
  }
  if( isDuplicateUnescoId( Number( unescoId ), index ) ) {
    res.render('error', {message: MSG_DUP_UNESCO_ID, back: '/heritage'} );
    return;
  }
  heritage[index].unescoId = Number( unescoId );
  heritage[index].name = name;
  heritage[index].country = country;
  heritage[index].category = category;
  heritage[index].year = Number( year );
  heritage[index].visitors = Number( visitors );
  console.log( heritage );
  res.redirect('/heritage' );
});

// ----------------------------------------------------------------
// intangible
// ----------------------------------------------------------------

// 一覧
app.get("/intangible", (req, res) => {
  res.render('intangible', {data: intangible} );
});

// Create
app.get("/intangible/create", (req, res) => {
  res.redirect('/public/intangible_new.html');
});

// Read
app.get("/intangible/:id", (req, res) => {
  const index = findIndex( intangible, req.params.id );
  if( index < 0 ) {
    res.render('error', {message: MSG_NOT_FOUND, back: '/intangible'} );
    return;
  }
  res.render('intangible_detail', {id: req.params.id, data: intangible[ index ]} );
});

// Delete（確認画面）
app.get("/intangible/delete/:id", (req, res) => {
  const index = findIndex( intangible, req.params.id );
  if( index < 0 ) {
    res.render('error', {message: MSG_NOT_FOUND, back: '/intangible'} );
    return;
  }
  res.render('intangible_delete', {id: req.params.id, data: intangible[ index ]} );
});

// Delete（実行）
app.post("/intangible/delete/:id", (req, res) => {
  const index = findIndex( intangible, req.params.id );
  if( index < 0 ) {
    res.render('error', {message: MSG_NOT_FOUND, back: '/intangible'} );
    return;
  }
  intangible.splice( index, 1 );
  res.redirect('/intangible' );
});

// Create（登録）
app.post("/intangible", (req, res) => {
  const regNo = req.body.regNo;
  const name = req.body.name;
  const countries = req.body.countries;
  const domains = toArray( req.body.domains );
  const year = req.body.year;
  if( isEmpty( regNo ) || isEmpty( name ) || isEmpty( countries ) ||
      domains.length === 0 || isEmpty( year ) ) {
    res.render('error', {message: MSG_EMPTY, back: '/intangible'} );
    return;
  }
  if( isDuplicateRegNo( regNo, -1 ) ) {
    res.render('error', {message: MSG_DUP_REG_NO, back: '/intangible'} );
    return;
  }
  intangible.push( { id: intangibleNextId, regNo: regNo, name: name, countries: countries, domains: domains, year: Number( year ) } );
  intangibleNextId += 1;
  console.log( intangible );
  res.redirect('/intangible' );
});

// Edit
app.get("/intangible/edit/:id", (req, res) => {
  const index = findIndex( intangible, req.params.id );
  if( index < 0 ) {
    res.render('error', {message: MSG_NOT_FOUND, back: '/intangible'} );
    return;
  }
  res.render('intangible_edit', {id: req.params.id, data: intangible[ index ]} );
});

// Update
app.post("/intangible/update/:id", (req, res) => {
  const index = findIndex( intangible, req.params.id );
  if( index < 0 ) {
    res.render('error', {message: MSG_NOT_FOUND, back: '/intangible'} );
    return;
  }
  const regNo = req.body.regNo;
  const name = req.body.name;
  const countries = req.body.countries;
  const domains = toArray( req.body.domains );
  const year = req.body.year;
  if( isEmpty( regNo ) || isEmpty( name ) || isEmpty( countries ) ||
      domains.length === 0 || isEmpty( year ) ) {
    res.render('error', {message: MSG_EMPTY, back: '/intangible'} );
    return;
  }
  if( isDuplicateRegNo( regNo, index ) ) {
    res.render('error', {message: MSG_DUP_REG_NO, back: '/intangible'} );
    return;
  }
  intangible[index].regNo = regNo;
  intangible[index].name = name;
  intangible[index].countries = countries;
  intangible[index].domains = domains;
  intangible[index].year = Number( year );
  console.log( intangible );
  res.redirect('/intangible' );
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
