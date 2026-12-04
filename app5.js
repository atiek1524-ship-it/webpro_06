"use strict";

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

app.get("/keiyo", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('db1', { data: station });
});

app.get("/keiyo_add", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = { id: id, code: code, name: name };
  station.push( newdata );
  res.redirect('/public/keiyo_add.html');
});

let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156,distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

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
  station2.splice(req.params.number, 1);
  res.redirect('/keiyo2');
});

// Create
app.post("/keiyo2", (req, res) => {
  const id = station2.length + 1;
  const code = req.body.code;
  const name = req.body.name;
  const change = req.body.change;
  const passengers = req.body.passengers;
  const distance = req.body.distance;

  station2.push({
    id: id,
    code: code,
    name: name,
    change: change,
    passengers: passengers,
    distance: distance
  });

  console.log(station2);
  res.render('keiyo2', {data: station2});
});

// サッカー日本代表選手
let soccer_japan = [
  { id:1, name:"塩貝健人", position:"FW", number:25, team:"ヴォルフスブルク", league:"ブンデスリーガ２部" },
  { id:2, name:"冨安健洋", position:"DF", number:22, team:"クリスタルパレス", league:"プレミアリーグ" },
  { id:3, name:"久保建英", position:"MF", number:20, team:"レアル・ソシエダ", league:"ラ・リーガ" },
  { id:4, name:"鎌田大地", position:"MF", number:10, team:"クリスタルパレス", league:"プレミアリーグ" },
];

let nextSoccerId = 5;

// 一覧
app.get("/soccer", (req, res) => {
  res.render('soccer', {data: soccer_japan});
});

// Create
app.get("/soccer/create", (req, res) => {
  res.redirect('/public/soccer_new.html');
});

// Read
app.get("/soccer/:number", (req, res) => {
  const number = req.params.number;
  const detail = soccer_japan[number];
  res.render('soccer_detail', {id: number, data: detail});
});

// Delete
app.get("/soccer/delete/:number", (req, res) => {
  soccer_japan.splice(req.params.number, 1);
  res.redirect('/soccer');
});

// Create
app.post("/soccer", (req, res) => {
  const id = nextSoccerId++;
  const name = req.body.name;
  const position = req.body.position;
  const number = req.body.number;
  const team = req.body.team;
  const league = req.body.league;

  soccer_japan.push({
    id: id,
    name: name,
    position: position,
    number: number,
    team: team,
    league: league
  });

  console.log(soccer_japan);
  res.redirect('/soccer');
});

// Edit
app.get("/soccer/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = soccer_japan[number];
  res.render('soccer_edit', {id: number, data: detail});
});

// Update
app.post("/soccer/update/:number", (req, res) => {
  soccer_japan[req.params.number].name = req.body.name;
  soccer_japan[req.params.number].position = req.body.position;
  soccer_japan[req.params.number].number = req.body.number;
  soccer_japan[req.params.number].team = req.body.team;
  soccer_japan[req.params.number].league = req.body.league;

  console.log(soccer_japan);
  res.redirect('/soccer');
});

// 歌手情報
let artists = [
  { id:1, name:"SEKAI NO OWARI", genre:"J-POP", debutYear:2011, representativeSong:"RPG" },
  { id:2, name:"Aimer", genre:"J-POP", debutYear:2011, representativeSong:"残響散歌" },
  { id:3, name:"米津玄師", genre:"J-POP", debutYear:2012, representativeSong:"Lemon" },
];

let nextArtistId = 4;

// 一覧
app.get("/artists", (req, res) => {
  res.render('artists', {data: artists});
});

// Create
app.get("/artists/create", (req, res) => {
  res.redirect('/public/artists_new.html');
});

// Read
app.get("/artists/:number", (req, res) => {
  const number = req.params.number;
  const detail = artists[number];
  res.render('artists_detail', {id: number, data: detail});
});

// Delete
app.get("/artists/delete/:number", (req, res) => {
  artists.splice(req.params.number, 1);
  res.redirect('/artists');
});

// Create
app.post("/artists", (req, res) => {
  const id = nextArtistId++;
  const name = req.body.name;
  const genre = req.body.genre;
  const debutYear = req.body.debutYear;
  const representativeSong = req.body.representativeSong;

  artists.push({
    id: id,
    name: name,
    genre: genre,
    debutYear: debutYear,
    representativeSong: representativeSong
  });

  console.log(artists);
  res.redirect('/artists');
});

// Edit
app.get("/artists/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = artists[number];
  res.render('artists_edit', {id: number, data: detail});
});

// Update
app.post("/artists/update/:number", (req, res) => {
  artists[req.params.number].name = req.body.name;
  artists[req.params.number].genre = req.body.genre;
  artists[req.params.number].debutYear = req.body.debutYear;
  artists[req.params.number].representativeSong = req.body.representativeSong;

  console.log(artists);
  res.redirect('/artists');
});

// 名探偵コナン登場人物
let conan = [
  { id:1, name:"江戸川コナン", affiliation:"帝丹小学校", role:"探偵", description:"正体は工藤新一" },
  { id:2, name:"毛利蘭", affiliation:"帝丹高校", role:"高校生", description:"空手が得意" },
  { id:3, name:"灰原哀", affiliation:"少年探偵団", role:"小学生", description:"元黒ずくめの組織の研究者" },
  { id:4, name:"毛利小五郎", affiliation:"毛利探偵事務所", role:"探偵", description:"眠りの小五郎" },
];

let nextConanId = 5;

// 一覧
app.get("/conan", (req, res) => {
  res.render('conan', {data: conan});
});

// Create
app.get("/conan/create", (req, res) => {
  res.redirect('/public/conan_new.html');
});

// Read
app.get("/conan/:number", (req, res) => {
  const number = req.params.number;
  const detail = conan[number];
  res.render('conan_detail', {id: number, data: detail});
});

// Delete
app.get("/conan/delete/:number", (req, res) => {
  conan.splice(req.params.number, 1);
  res.redirect('/conan');
});

// Create
app.post("/conan", (req, res) => {
  const id = nextConanId++;
  const name = req.body.name;
  const affiliation = req.body.affiliation;
  const role = req.body.role;
  const description = req.body.description;

  conan.push({
    id: id,
    name: name,
    affiliation: affiliation,
    role: role,
    description: description
  });

  console.log(conan);
  res.redirect('/conan');
});

// Edit
app.get("/conan/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = conan[number];
  res.render('conan_edit', {id: number, data: detail});
});

// Update
app.post("/conan/update/:number", (req, res) => {
  conan[req.params.number].name = req.body.name;
  conan[req.params.number].affiliation = req.body.affiliation;
  conan[req.params.number].role = req.body.role;
  conan[req.params.number].description = req.body.description;

  console.log(conan);
  res.redirect('/conan');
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

app.listen(8080, () => console.log("Example app listening on port 8080!"));
