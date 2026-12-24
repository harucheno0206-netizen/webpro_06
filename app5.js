const express = require("express");
const app = express();


app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let station = [
  { id:1, code:"JE01", name:"東京駅"},
  { id:2, code:"JE07", name:"舞浜駅"},
  { id:3, code:"JE12", name:"新習志野駅"},
  { id:4, code:"JE13", name:"幕張豊砂駅"},
  { id:5, code:"JE14", name:"海浜幕張駅"},
  { id:6, code:"JE05", name:"新浦安駅"},
];

let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156,distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

let vocaloid = [
  { id: 1, title: "千本桜", composer: "黒うさP", vocal: "初音ミク", url: "https://youtube.com", published: "2014-12-02", views: 89000000 },
  { id: 2, title: "アンノウン・マザーグース", composer: "wowaka", vocal: "初音ミク", url: "https://youtu.be", published: "2017-08-22", views: 45000000 },
  { id: 3, title: "初音ミクの消失", composer: "cosMo＠暴走P", vocal: "初音ミク", url: "https://youtu.be", published: "2018-04-08", views: 25000000 },
  { id: 4, title: "劣等上等", composer: "Giga", vocal: "鏡音リン,鏡音レン", url: "https://youtu.be", published: "2018-07-13", views: 71000000 },
  { id: 5, title: "グッバイ宣言", composer: "Chinozo", vocal: "flower", url: "https://youtu.be", published: "2020-04-13", views: 140000000 },
  { id: 6, title: "脳漿炸裂ガール", composer: "れるりり", vocal: "初音ミク,GUMI", url: "https://youtu.be", published: "2012-10-19", views: 65000000 },
  { id: 7, title: "少女A", composer: "椎名もた", vocal: "鏡音リン", url: "https://youtu.be", published: "2013-10-17", views: 238000000 },
  { id: 8, title: "シャルル", composer: "バルーン", vocal: "flower", url: "https://youtu.be", published: "2016-10-12", views: 55000000 },
  { id: 9, title: "少女レイ", composer: "みきとP", vocal: "初音ミク", url: "https://youtu.be", published: "2018-07-18", views: 65000000 },
  { id: 10, title: "きゅうくらりん", composer: "いよわ", vocal: "可不", url: "https://youtu.be", published: "2021-08-29", views: 110000000 }
];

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

let intangible = [
  { id: 1, regNo: "00163", name: "歌舞伎", countries: "日本", domains: "芸能,伝統工芸技術", year: 2008 },
  { id: 2, regNo: "00363", name: "フラメンコ", countries: "スペイン", domains: "口承による伝統及び表現,芸能,社会的慣習、儀式及び祭礼行事,自然及び万物に関する知識及び慣習,伝統工芸技術", year: 2010 },
  { id: 3, regNo: "01163", name: "ヨガ", countries: "インド", domains: "口承による伝統及び表現,芸能,社会的慣習、儀式及び祭礼行事,自然及び万物に関する知識及び慣習", year: 2016 },
  { id: 4, regNo: "00258", name: "タンゴ", countries: "アルゼンチン,ウルグアイ", domains: "口承による伝統及び表現,芸能,社会的慣習、儀式及び祭礼行事", year: 2009 },
  { id: 5, regNo: "02263", name: "書道", countries: "日本", domains: "口承による伝統及び表現,社会的慣習、儀式及び祭礼行事,伝統工芸技術", year: 2026 },
  { id: 6, regNo: "00418", name: "京劇", countries: "中国", domains: "芸能", year: 2010 },
  { id: 7, regNo: "00170", name: "インドネシアのバティック", countries: "インドネシア", domains: "口承による伝統及び表現,社会的慣習、儀式及び祭礼行事,伝統工芸技術", year: 2009 },
  { id: 8, regNo: "00722", name: "ナポリのピッツァ職人の技術", countries: "イタリア", domains: "口承による伝統及び表現,社会的慣習、儀式及び祭礼行事,伝統工芸技術", year: 2017 },
  { id: 9, regNo: "00405", name: "組踊", countries: "日本", domains: "芸能", year: 2010 },
  { id: 10, regNo: "00201", name: "宣紙の伝統的手漉き工芸", countries: "中国", domains: "社会的慣習、儀式及び祭礼行事,伝統工芸技術", year: 2009 }
];

//vocaloid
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
  const id = req.params.id;
  const detail = vocaloid[ id ];
  res.render('vocaloid_detail', {id: id, data: detail} );
});

// Delete
app.get("/vocaloid/delete/:id", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  vocaloid.splice( req.params.id, 1 );
  res.redirect('/vocaloid' );
});

// Create
app.post("/vocaloid", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = vocaloid.length + 1;
  const title = req.body.title;
  const composer = req.body.composer;
  const vocal = req.body.vocal;
  const url = req.body.url;
  const published = req.body.published;
  const views = req.body.views;
  vocaloid.push( { id: id, title: title, composer: composer, vocal: vocal, url: url, published: published, views: views } );
  console.log( vocaloid );
  //res.render('vocaloid', {data: vocaloid} );
  res.redirect('/vocaloid')
});

// Edit
app.get("/vocaloid/edit/:id", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = req.params.id;
  const detail = vocaloid[ id ];
  res.render('vocaloid_edit', {id: id, data: detail} );
});

// Update
app.post("/vocaloid/update/:id", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  vocaloid[req.params.id].title = req.body.title;
  vocaloid[req.params.id].composer = req.body.composer;
  vocaloid[req.params.id].vocal = req.body.vocal;
  vocaloid[req.params.id].url = req.body.url;
  vocaloid[req.params.id].published = req.body.published;
  vocaloid[req.params.id].views = req.body.views;
  console.log( vocaloid );
  res.redirect('/vocaloid' );
});




// 一覧
app.get("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('keiyo2', {data: station2} );
});

// Create
app.get("/keiyo2/create", (req, res) => {
  res.redirect('/public/keiyo2_new.html');
});

// Read
app.get("/keiyo2/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_detail', {id: number, data: detail} );
});

// Delete
app.get("/keiyo2/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2.splice( req.params.number, 1 );
  res.redirect('/keiyo2' );
});

// Create
app.post("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = station2.length + 1;
  const code = req.body.code;
  const name = req.body.name;
  const change = req.body.change;
  const passengers = req.body.passengers;
  const distance = req.body.distance;
  station2.push( { id: id, code: code, name: name, change: change, passengers: passengers, distance: distance } );
  console.log( station2 );
  res.render('keiyo2', {data: station2} );
});

// Edit
app.get("/keiyo2/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_edit', {id: number, data: detail} );
});

// Update
app.post("/keiyo2/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2[req.params.number].code = req.body.code;
  station2[req.params.number].name = req.body.name;
  station2[req.params.number].change = req.body.change;
  station2[req.params.number].passengers = req.body.passengers;
  station2[req.params.number].distance = req.body.distance;
  console.log( station2 );
  res.redirect('/keiyo2' );
});

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

app.get("/keiyo_add", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = { id: id, code: code, name: name };
  station.push( newdata );
  res.render('db1', { data: station });
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
