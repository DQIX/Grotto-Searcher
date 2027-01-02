const SKILL_DB=[
{id:9,cat:"skill",weapon:"Minstrel",jp:"火ふき芸",en:"Hot Lick",target:"S",at:[128,0],miss:120,ev:0,blk:0,el:5,metal:0,dmg:{s:3,b:20}},
{id:10,cat:"skill",weapon:"Hammer",jp:"ビッグバン",en:"Big Banga",target:"A",at:[74,0],miss:74,ev:0,blk:1,el:10,metal:0,dmg:{s:60,b:300},hiden:1},
{id:11,cat:"spell",jp:"ドルマドン",en:"Kazammle",target:"S",at:[67,0],miss:59,ev:0,blk:1,el:10,metal:0,cls:[10],dmg:{s:30,b:285,m:615,st:"might",lo:480,hi:999}},
{id:12,cat:"spell",jp:"メラガイアー",en:"Kafrizzle",target:"S",at:[55,0],miss:41,ev:0,blk:1,el:5,metal:0,cls:[2],dmg:{s:23,b:292,m:600,st:"might",lo:480,hi:999}},
{id:33,cat:"spell",jp:"バギムーチョ",en:"Kaswooshle",target:"G",at:[46,1],ev:0,blk:0,el:7,metal:0,cls:[11],dmg:{s:50,b:200,m:500,st:"might",lo:550,hi:999}},
{id:26,cat:"skill",weapon:"Boomerang",jp:"ギガスロー",en:"Gigathrow",target:"S",at:[39,0],miss:29,ev:1,blk:1,el:8,metal:0,hiden:1},
{id:24,cat:"skill",weapon:"Whip",jp:"双竜打ち (単体)",en:"Twin Dragon Lash (Single)",target:"S",at:[30,12],ev:1,blk:1,el:0,metal:0,hitRange:{normalMin:2,max:2},mul:1.25,aimGroup:n=>n===1},
{id:31,cat:"spell",jp:"マヒャド",en:"Kacrack",target:"A",at:[29,1],ev:0,blk:1,el:6,metal:0,cls:[2],dmg:{s:12,b:92,m:216,st:"might",lo:200,hi:999}},
{id:25,cat:"skill",weapon:"Whip",jp:"地這い大蛇",en:"Serpent's Bite",target:"G",at:[29,1],ev:1,blk:1,el:9,metal:0,hiden:1,mul:2},
{id:27,cat:"skill",weapon:"Hammer",jp:"ランドインパクト",en:"Crackerwhack",target:"A",at:[29,1],ev:0,blk:1,el:9,metal:0,dmg:{s:15,b:175}},
{id:28,cat:"skill",weapon:"Bow",jp:"シャイニングボウ",en:"Shining Shot",target:"A",at:[29,1],ev:0,blk:1,el:11,metal:0,dmg:{s:5,b:150},hiden:1},
{id:42,cat:"skill",weapon:"Boomerang",jp:"シャインスコール",en:"Starburst Throw",target:"A",at:[29,1],ev:0,blk:1,el:11,metal:0,dmg:{s:10,b:105}},
{id:43,cat:"spell",jp:"イオグランデ",en:"Kaboomle",target:"A",at:[29,1],ev:0,blk:0,el:8,metal:0,cls:[10],dmg:{s:10,b:210,m:480,st:"might",lo:550,hi:999}},
{id:44,cat:"item",jp:"ばくだん石",en:"Rockbomb shard",target:"A",at:[29,1],ev:0,blk:0,el:0,metal:0,dmg:{s:5,b:25}},
{id:40,cat:"item",jp:"マグマの杖",en:"Magma Staff",target:"A",at:[28,1],miss:20,ev:0,blk:0,el:8,metal:0,dmg:{s:5,b:25}},
{id:21,cat:"skill",weapon:"Sword",jp:"ギガブレイク",en:"Gigagash",target:"G",at:[23,1],miss:0,ev:0,blk:1,el:11,metal:0,dmg:{s:75,b:260,m:520,st:"str+might",lo:500,hi:1998},hiden:1},
{id:23,cat:"skill",weapon:"Whip",jp:"らせん打ち",en:"Hypnowhip",target:"S",at:[22,0],miss:14,ev:1,blk:1,el:0,metal:0},
{id:22,cat:"skill",weapon:"Spear",jp:"ジゴスパーク",en:"Lightning Storm",target:"A",at:[20,1],ev:0,blk:1,antiBlk:false,el:8,metal:0,dmg:{s:15,b:205,m:405,st:"str+might",lo:500,hi:1998},hiden:1},
{id:45,cat:"skill",weapon:"Fisticuffs",jp:"ばくれつけん",en:"Multifists",target:"RA",at:[20,8],ev:1,blk:1,el:0,metal:0,hitRange:{normalMin:4,max:4},mul:0.5},
{id:46,cat:"skill",weapon:"Fisticuffs",jp:"岩石おとし",en:"Boulder Toss",target:"A",at:[20,1],ev:1,blk:1,el:9,metal:0,dmg:{s:10,b:110,m:300,st:"str+deft",lo:500,hi:1998}},
{id:30,cat:"spell",jp:"マヒャデドス",en:"Kacrackle",target:"A",at:[17,1],ev:0,blk:0,el:6,metal:0,cls:[2],dmg:{s:20,b:185,m:510,st:"might",lo:550,hi:999}},
{id:47,cat:"spell",jp:"バギクロス",en:"Kaswoosh",target:"G",at:[17,1],ev:0,blk:0,el:7,metal:0,cls:[5,11],dmg:{s:50,b:130,m:205,st:"might",lo:200,hi:999}},
{id:48,cat:"skill",weapon:"Spear",jp:"一閃づき",en:"Thunder Thrust",target:"S",at:[14,0],miss:0,ev:1,blk:1,el:0,metal:0},
{id:35,cat:"skill",weapon:"Whip",jp:"愛のムチ",en:"Lashings of Love",target:"G",at:[14,5],ev:1,blk:1,el:0,metal:0,tmul:{12:1.5}},
{id:36,cat:"skill",weapon:"Claws",jp:"ゴッドスマッシュ",en:"Hand of God",target:"S",at:[14,0],ev:0,blk:1,el:11,metal:0,dmg:{s:40,b:220,m:440,st:"str",lo:300,hi:999},hiden:1},
{id:37,cat:"skill",weapon:"Fan",jp:"波紋演舞",en:"Water Slaughterer",target:"S",at:[14,0],ev:1,blk:1,el:0,metal:0,tmul:{10:1.5}},
{id:49,cat:"skill",weapon:"Axe",jp:"たいぼく斬",en:"Poplar Toppler",target:"S",at:[14,0],ev:1,blk:1,el:0,metal:0,tmul:{4:1.5}},
{id:50,cat:"skill",weapon:"Axe",jp:"蒼天魔斬",en:"Parallax",target:"S",at:[14,0],ev:1,blk:1,el:0,metal:0,mul:1.25},
{id:38,cat:"skill",weapon:"Axe",jp:"オノむそう",en:"Axes of Evil",target:"G",at:[14,4],ev:1,blk:1,el:0,metal:0},
{id:15,cat:"skill",weapon:"Axe",jp:"森羅万象斬",en:"Whopper Chop",target:"S",at:[14,0],ev:0,blk:1,el:0,metal:0,dmg:{s:20,b:200,m:480,st:"str",lo:250,hi:600},hiden:1},
{id:51,cat:"skill",weapon:"Bow",jp:"さみだれうち",en:"Rain of Pain",target:"RA",at:[14,10],ev:1,blk:1,el:0,metal:0,hitRange:{normalMin:4,max:4},mul:0.5},
{id:52,cat:"skill",weapon:"Fisticuffs",jp:"せいけんづき",en:"Knuckle Sandwich",target:"S",at:[14,0],ev:1,blk:1,el:0,metal:0},
{id:4,cat:"skill",weapon:"Gladiator",jp:"とうこん討ち",en:"Clap Trap",target:"S",at:[14,1],ev:1,blk:1,el:0,metal:0,fh:2,mul:1.2},
{id:5,cat:"skill",weapon:"Gladiator",jp:"とうこん討ち(毒針)",baseSkillId:4,en:"Clap Trap (Poison Needle)",target:"S",at:[14,0],ev:1,blk:1,el:0,metal:0,equip:"どくばり"},
{id:29,cat:"skill",weapon:"Paladin",jp:"グランドネビュラ",en:"Solar Flair",target:"G",at:[14,1],ev:0,blk:1,el:11,metal:0,dmg:{s:15,b:195,m:390,st:"mending",lo:200,hi:849},hiden:1},
{id:53,cat:"spell",jp:"ドルモーア",en:"Kazam",target:"S",at:[14,0],ev:0,blk:0,el:10,metal:0,cls:[10],dmg:{s:30,b:150,m:345,st:"might",lo:225,hi:999}},
{id:54,cat:"spell",jp:"バギマ",en:"Swoosh",target:"G",at:[14,1],ev:0,blk:0,el:7,metal:0,cls:[5,11],dmg:{s:15,b:40,m:138,st:"might",lo:100,hi:999}},
{id:13,cat:"spell",jp:"メラゾーマ",en:"Kafrizz",target:"S",at:[11,0],ev:0,blk:1,el:5,metal:0,cls:[2],dmg:{s:12,b:190,m:319,st:"might",lo:220,hi:999}},
{id:55,cat:"spell",jp:"バギ",en:"Woosh",target:"G",at:[11,1],ev:0,blk:0,el:7,metal:0,cls:[5,11],dmg:{s:8,b:16,m:69,st:"might",lo:50,hi:999}},
{id:16,cat:"item",jp:"さばきの杖",en:"Staff of Sentencing",target:"G",at:[11,1],ev:0,blk:0,el:7,metal:0,dmg:{s:8,b:16}},
{id:56,cat:"item",jp:"れっぷうのおうぎ",en:"Foehn Fan",target:"G",at:[11,1],ev:0,blk:0,el:7,metal:0,dmg:{s:8,b:16}},
{id:1,cat:"skill",weapon:"Other",jp:"攻撃",en:"Attack",target:"S",at:[8,8],miss:0,ev:1,blk:1,el:0,metal:0,fh:2},
{id:3,cat:"skill",weapon:"Other",jp:"攻撃(毒針)",baseSkillId:1,en:"Attack (Poison Needle)",target:"S",at:[8,0],miss:0,ev:1,blk:1,el:0,metal:0,equip:"どくばり"},
{id:57,cat:"skill",weapon:"Whip",jp:"攻撃(ｸﾞﾙｰﾌﾟ)",en:"Attack(Group)",target:"G",at:[8,4],miss:0,ev:1,blk:1,el:0,metal:0},
{id:2,cat:"skill",weapon:"Boomerang",jp:"攻撃(全体)",en:"Attack(All)",target:"A",at:[8,4],miss:0,ev:1,blk:1,el:0,metal:0},
{id:58,cat:"skill",weapon:"Sword",jp:"ドラゴン斬り",en:"Dragon Slash",target:"S",at:[8,1],ev:1,blk:1,el:0,metal:0,fh:2,tmul:{1:1.5}},
{id:7,cat:"skill",weapon:"Sword",jp:"メタル斬り",en:"Metal Slash",target:"S",at:[8,1],ev:1,blk:1,el:0,metal:1,fh:2},
{id:6,cat:"skill",weapon:"Sword",jp:"はやぶさ斬り",en:"Falcon Slash",target:"S",at:[8,8],ev:1,blk:1,el:0,metal:0,hit:2,fh:4,mul:0.75},
{id:59,cat:"skill",weapon:"Sword",jp:"ギガスラッシュ",en:"Gigaslash",target:"G",at:[8,4],ev:0,blk:1,el:11,metal:0,dmg:{s:20,b:160,m:360,st:"str+might",lo:500,hi:1998}},
{id:8,cat:"skill",weapon:"Spear",jp:"しっぷうづき",en:"Mercurial Thrust",target:"S",at:[8,0],pri:2,ev:1,blk:1,el:0,metal:0},
{id:60,cat:"skill",weapon:"Spear",jp:"けものづき",en:"Cattle Prod",target:"S",at:[8,0],ev:1,blk:1,el:0,metal:0,tmul:{2:1.5}},
{id:61,cat:"skill",weapon:"Knife",jp:"キラーブーン",en:"Fly Swat",target:"S",at:[8,1],ev:1,blk:1,el:0,metal:0,kph:2,tmul:{5:1.5}},
{id:62,cat:"skill",weapon:"Wand",jp:"悪魔ばらい",en:"Beelzefreeze",target:"S",at:[8,0],ev:1,blk:1,el:0,metal:0},
{id:63,cat:"skill",weapon:"Staff",jp:"黄泉送り",en:"Deliverance",target:"S",at:[8,0],ev:1,blk:1,el:0,metal:0,tmul:{7:1.5}},
{id:64,cat:"skill",weapon:"Claws",jp:"ウィングブロウ",en:"Propeller Blade",target:"S",at:[8,8],ev:1,blk:1,el:7,metal:0,hit:2},
{id:65,cat:"skill",weapon:"Claws",jp:"裂鋼拳",en:"Can Opener",target:"S",at:[8,0],ev:1,blk:1,el:0,metal:0,tmul:{6:1.5}},
{id:66,cat:"skill",weapon:"Claws",jp:"タイガークロー",en:"Hardclaw",target:"S",at:[8,8],ev:1,blk:1,el:0,metal:0,hit:2,mul:0.75},
{id:67,cat:"skill",weapon:"Hammer",jp:"ドラムクラッシュ",en:"Monster Masher",target:"S",at:[8,0],ev:1,blk:1,el:0,metal:0,tmul:{11:1.5}},
{id:68,cat:"skill",weapon:"Bow",jp:"バードシュート",en:"Flutter Disaster",target:"S",at:[8,0],ev:1,blk:1,el:0,metal:0,tmul:{3:1.5}},
{id:69,cat:"skill",weapon:"Boomerang",jp:"クロスカッター",en:"Crosscutter Throw",target:"A",at:[8,4],ev:1,blk:1,el:0,metal:0,mul:0.75},
{id:39,cat:"skill",weapon:"Boomerang",jp:"パワフルスロー",en:"Power Throw",target:"A",at:[8,5],ev:1,blk:1,el:0,metal:0,mul:0.75},
{id:70,cat:"skill",weapon:"Boomerang",jp:"スライムブロウ",en:"Ooze Bruiser",target:"A",at:[8,5],ev:1,blk:1,el:0,metal:0,tmul:{0:1.5}},
{id:71,cat:"skill",weapon:"Boomerang",jp:"バーニングバード",en:"Firebird Throw",target:"RA",at:[8,8],ev:1,blk:1,el:5,metal:0,hitRange:{normalMin:7,max:7},mul:0.3},
{id:72,cat:"skill",weapon:"Boomerang",jp:"メタルウィング",en:"Metalicker",target:"A",at:[8,5],ev:1,blk:1,el:0,metal:1},
{id:73,cat:"skill",weapon:"Fisticuffs",jp:"石つぶて",en:"Stone's Throw",target:"G",at:[8,8],ev:1,blk:1,el:9,metal:0,dmg:{s:7,b:17}},
{id:74,cat:"skill",weapon:"Fisticuffs",jp:"かまいたち",en:"Wind Sickles",target:"G",at:[8,5],ev:1,blk:1,el:0,metal:0},
{id:75,cat:"skill",weapon:"Gladiator",jp:"もろば斬り",en:"Double-Edged Slash",target:"S",at:[8,0],miss:0,ev:1,blk:1,el:0,metal:0,mul:1.5},
{id:34,cat:"skill",weapon:"Gladiator",jp:"無心こうげき",en:"Blind Man's Biff",target:"RS",at:[8,1],ev:1,blk:1,el:0,metal:0,fh:2,mul:1.5},
{id:41,cat:"skill",weapon:"Luminary",jp:"バックダンサー呼び",en:"Disco Stew",target:"A",at:[8,1],ev:1,blk:1,el:0,metal:0,dmg:{s:25,b:210}},
{id:14,cat:"spell",jp:"メラ",en:"Frizz",target:"S",at:[8,0],ev:0,blk:1,el:5,metal:0,cls:[2],dmg:{s:2,b:14,m:99,st:"might",lo:50,hi:999}},
{id:76,cat:"spell",jp:"メラミ",en:"Frizzle",target:"S",at:[8,0],ev:0,blk:1,el:5,metal:0,cls:[2],dmg:{s:10,b:80,m:199,st:"might",lo:100,hi:999}},
{id:77,cat:"spell",jp:"ヒャド",en:"Crack",target:"S",at:[8,0],ev:0,blk:1,el:6,metal:0,cls:[2,5],dmg:{s:5,b:30,m:119,st:"might",lo:50,hi:999}},
{id:32,cat:"spell",jp:"ヒャダルコ",en:"Crackle",target:"G",at:[8,8],ev:0,blk:1,el:6,metal:0,cls:[2,5],dmg:{s:8,b:50,m:150,st:"might",lo:100,hi:999}},
{id:78,cat:"spell",jp:"ドルマ",en:"Zam",target:"S",at:[8,0],ev:0,blk:0,el:10,metal:0,cls:[10],dmg:{s:8,b:24,m:139,st:"might",lo:62,hi:999}},
{id:79,cat:"spell",jp:"ドルクマ",en:"Zammle",target:"S",at:[8,0],ev:0,blk:0,el:10,metal:0,cls:[10],dmg:{s:15,b:65,m:228,st:"might",lo:125,hi:999}},
{id:80,cat:"item",jp:"はじゃのつるぎ",en:"Cautery Sword",target:"A",at:[8,1],ev:1,blk:0,el:5,metal:0,dmg:{s:2,b:8}},
{id:81,cat:"item",jp:"ひかりのつるぎ",en:"Aurora Blade",target:"A",at:[8,1],ev:1,blk:0,el:5,metal:0,dmg:{s:2,b:8}},
{id:82,cat:"item",jp:"ほのおのつるぎ",en:"Fire Blade",target:"A",at:[8,1],ev:1,blk:0,el:5,metal:0,dmg:{s:5,b:28}},
{id:83,cat:"item",jp:"インフェルノソード",en:"Inferno Blade",target:"A",at:[8,1],ev:1,blk:0,el:5,metal:0,dmg:{s:5,b:28}},
{id:84,cat:"item",jp:"こおりのやいば",en:"Icicle Dirk",target:"G",at:[8,8],ev:0,blk:0,el:6,metal:0,dmg:{s:5,b:30}},
{id:85,cat:"item",jp:"フェンリルのキバ",en:"Fenrir Fang",target:"G",at:[8,8],ev:0,blk:0,el:6,metal:0,dmg:{s:5,b:30}},
{id:86,cat:"item",jp:"まどうしの杖",en:"Wizard's Staff",target:"S",at:[8,0],ev:0,blk:1,el:5,metal:0,dmg:{s:2,b:14}},
{id:87,cat:"item",jp:"ドラゴンの杖",en:"Wyrmwand",target:"A",at:[8,1],ev:1,blk:0,el:5,metal:0,dmg:{s:5,b:28}},
{id:88,cat:"item",jp:"ほのおのツメ",en:"Fire Claws",target:"A",at:[8,1],ev:1,blk:0,el:5,metal:0,dmg:{s:5,b:28}},
{id:89,cat:"item",jp:"しゃくねつのツメ",en:"Combusticlaws",target:"A",at:[8,1],ev:1,blk:0,el:5,metal:0,dmg:{s:5,b:28}},
{id:17,cat:"skill",weapon:"Staff",jp:"なぎはらい",en:"Party Pooper",target:"G",at:[6,6],ev:1,blk:1,el:0,metal:0},
{id:19,cat:"skill",weapon:"Ranger",jp:"みのがす",en:"Mercy",target:"A",at:[0,0],miss:0,ev:0,blk:0,el:12,metal:0},
{id:18,cat:"spell",jp:"ザラキーマ",en:"Kathwack",target:"A",at:[0,0],ev:0,blk:0,el:12,metal:0,cls:[1]},
{id:90,cat:"skill",weapon:"Armamentalist",jp:"ファイアフォース",en:"Fire Fource",target:"P",at:[0,0],ev:0,blk:0,el:0,metal:0,addsEl:[5]},
{id:91,cat:"skill",weapon:"Armamentalist",jp:"アイスフォース",en:"Frost Fource",target:"P",at:[0,0],ev:0,blk:0,el:0,metal:0,addsEl:[6]},
{id:92,cat:"skill",weapon:"Armamentalist",jp:"ストームフォース",en:"Gale Fource",target:"P",at:[0,0],ev:0,blk:0,el:0,metal:0,addsEl:[7,8]},
{id:93,cat:"skill",weapon:"Armamentalist",jp:"ダークフォース",en:"Funereal Fource",target:"P",at:[0,0],ev:0,blk:0,el:0,metal:0,addsEl:[9,10]},
{id:94,cat:"skill",weapon:"Armamentalist",jp:"ライトフォース",en:"Life Fource",target:"P",at:[0,0],ev:0,blk:0,el:0,metal:0,addsEl:[11]},
{id:20,cat:"skill",weapon:"Other",jp:"おうえん",en:"Egg On",target:"O",at:[0,0],miss:0,ev:0,blk:0,el:0,metal:0,hiden:1},
{id:95,cat:"skill",weapon:"Other",jp:"ためる",en:"Psyche Up",target:"U",at:[0,0],miss:0,ev:0,blk:0,el:0,metal:0}
];
const GROTTO_BATTLE={
1:{
1:{x:3,m:[[1,3,0,4,10,2,10],[1,3,0,4,12,2,12],[1,3,0,4,10,2,10],[1,2,0,4,11,1,11],[1,3,0,4,11,2,11]]},
2:{x:3,m:[[1,3,0,4,11,2,11],[1,3,0,4,11,2,11],[1,2,0,4,10,2,10],[1,2,0,4,11,2,11],[1,1,0,4,11,1,11]]},
3:{x:4,m:[[1,3,0,4,10,1,10],[1,3,0,4,12,2,12],[1,2,0,4,11,2,11],[1,2,0,4,11,2,11],[1,2,0,4,11,2,11]]},
4:{x:4,m:[[1,3,0,4,11,2,11],[1,3,0,4,11,2,11],[1,2,0,4,12,2,12],[1,1,0,4,12,2,12],[1,2,0,4,11,1,11]]},
5:{x:4,m:[[1,2,0,4,11,1,11],[1,3,0,4,11,2,11],[1,2,0,4,12,2,12],[1,2,0,4,12,2,12],[1,1,0,4,11,1,11]]},
6:{x:4,m:[[1,3,0,4,11,2,11],[1,2,0,4,11,1,11],[1,3,0,4,12,2,12],[1,1,0,4,12,2,12],[1,2,0,4,12,2,12]]},
7:{x:4,m:[[1,1,0,4,10,0,1],[1,2,0,4,12,2,12],[1,2,0,4,12,2,12],[1,1,0,4,12,2,12],[1,2,0,4,11,1,11]]},
8:{x:3,m:[[1,3,0,4,6,2,6],[1,2,0,4,12,2,12],[1,1,0,4,11,2,11],[1,1,0,4,12,2,12],[1,1,0,4,12,2,12]]},
9:{x:3,m:[[1,2,0,4,11,2,11],[1,1,0,4,11,1,11],[1,1,0,4,11,1,11],[1,1,0,4,11,1,11],[1,1,0,4,11,1,11]]},
10:{x:3,m:[[1,2,0,4,11,1,11],[1,2,0,4,11,1,11],[1,1,0,4,11,1,11],[1,1,1,0,1,0,1],[1,1,0,4,11,1,11]]},
11:{x:3,m:[[1,2,0,4,11,2,11],[1,1,0,4,12,1,12],[1,1,0,4,11,1,11],[1,2,0,4,11,1,11],[1,1,1,0,1,0,1]]},
12:{x:3,m:[[1,1,0,4,11,1,11],[1,1,0,4,12,1,12],[1,1,0,4,11,1,11],[1,1,0,4,11,1,11],[1,1,0,4,12,1,12]]},
},
2:{
1:{x:3,m:[[1,3,0,4,10,2,10],[1,2,1,0,1,0,1],[1,3,0,4,10,2,10],[1,2,0,4,11,1,11],[1,2,0,4,11,2,11]]},
2:{x:3,m:[[1,3,0,4,12,2,12],[1,2,0,4,11,2,11],[1,1,0,4,10,2,10],[1,3,0,4,11,2,11],[1,1,1,4,11,1,11]]},
3:{x:4,m:[[1,4,1,0,1,0,1],[1,2,0,4,12,2,12],[1,2,0,4,11,1,11],[1,2,0,4,12,2,12]]},
4:{x:4,m:[[1,3,0,4,11,2,11],[1,3,0,4,11,2,11],[1,3,0,4,11,2,11],[1,3,0,4,12,2,12],[1,1,0,4,11,1,11]]},
5:{x:4,m:[[1,3,0,4,11,2,11],[1,2,0,4,12,2,12],[1,2,0,4,11,1,11],[1,2,0,4,12,2,12],[1,1,0,4,11,1,11]]},
6:{x:4,m:[[1,3,0,4,12,2,12],[1,1,0,4,12,2,12],[1,2,0,4,12,2,12],[1,2,0,4,11,1,11],[1,2,0,4,12,2,12]]},
7:{x:4,m:[[1,3,0,4,12,2,12],[1,1,0,4,12,2,12],[1,1,0,4,12,2,12],[1,2,0,4,12,2,12],[1,1,0,4,11,1,11]]},
8:{x:3,m:[[1,2,0,4,11,2,11],[1,2,0,4,12,2,12],[1,2,0,4,12,2,12],[1,2,0,4,12,2,12],[1,2,0,4,12,2,12]]},
9:{x:3,m:[[1,2,0,4,11,2,11],[1,2,0,4,11,1,11],[1,2,0,4,11,1,11],[1,2,0,4,11,1,11],[1,3,0,4,11,1,11]]},
10:{x:3,m:[[1,2,0,4,11,1,11],[1,2,0,4,11,1,11],[1,2,0,4,11,1,11],[1,2,0,4,11,1,11],[1,1,0,4,12,1,12]]},
11:{x:3,m:[[1,1,0,4,12,1,12],[1,1,1,0,1,0,1],[1,2,0,4,11,1,11],[1,2,0,4,11,1,11],[1,1,0,4,12,1,12]]},
12:{x:3,m:[[1,1,1,0,1,0,1],[1,1,1,0,1,0,1],[1,1,1,0,1,0,1],[1,1,0,4,12,1,12],[1,1,0,4,11,1,11]]},
},
3:{
1:{x:3,m:[[1,3,0,4,10,2,10],[1,3,0,4,10,2,10],[1,2,0,4,11,1,11],[1,3,0,4,11,2,11]]},
2:{x:3,m:[[1,3,0,4,11,2,11],[1,3,0,4,12,2,12],[1,2,0,4,11,2,11],[1,3,0,4,11,2,11],[1,2,0,4,11,1,11]]},
3:{x:4,m:[[1,3,0,4,11,2,11],[1,3,0,4,10,2,10],[1,1,0,4,11,1,11],[1,4,0,4,11,2,11],[1,2,0,4,11,2,11]]},
4:{x:4,m:[[1,2,0,4,12,2,12],[1,3,1,0,1,0,1],[1,2,0,4,12,2,12],[1,1,0,4,12,2,12],[1,1,0,4,10,1,10]]},
5:{x:4,m:[[1,3,0,4,10,2,10],[1,1,0,4,12,2,12],[1,2,0,4,11,1,11],[1,1,0,4,12,2,12],[1,2,0,4,12,2,12]]},
6:{x:4,m:[[1,2,0,4,12,2,12],[1,1,0,4,12,2,12],[1,2,0,4,12,2,12],[1,3,0,4,12,2,12],[1,2,0,4,12,2,12]]},
7:{x:4,m:[[1,3,0,4,11,2,11],[1,1,0,4,12,2,12],[1,2,0,4,12,2,12],[1,2,0,4,12,2,12],[1,3,0,4,12,2,12]]},
8:{x:3,m:[[1,3,0,4,11,2,11],[1,2,0,4,12,2,12],[1,1,0,4,12,2,12],[1,2,0,4,12,2,12],[1,2,0,4,12,2,12]]},
9:{x:3,m:[[1,2,0,4,11,1,11],[1,2,0,4,11,1,11],[1,2,0,4,11,1,11],[1,2,0,4,11,1,11],[1,2,0,4,11,1,11]]},
10:{x:3,m:[[1,1,0,4,11,1,11],[1,2,0,4,11,1,11],[1,2,0,4,11,1,11],[1,2,0,4,11,1,11]]},
11:{x:3,m:[[1,1,0,4,12,1,12],[1,2,0,4,11,1,11],[1,2,0,4,11,1,11],[1,1,0,4,11,1,11]]},
12:{x:3,m:[[1,2,0,4,12,1,12],[1,1,0,4,11,1,11],[1,2,0,4,9,1,9],[1,1,0,4,12,1,12]]},
},
4:{
1:{x:3,m:[[1,3,0,4,13,2,13],[1,3,0,4,10,2,10],[1,3,0,4,11,2,11],[1,2,0,4,12,2,12],[1,2,0,4,12,1,12]]},
2:{x:3,m:[[1,2,0,4,11,2,11],[1,2,0,4,13,2,13],[1,3,0,4,13,2,13],[1,2,0,4,11,2,11],[1,2,0,4,10,1,10]]},
3:{x:4,m:[[1,2,0,4,13,2,13],[1,3,0,4,12,2,12],[1,3,0,4,13,2,13],[1,2,0,4,9,1,9],[1,2,0,4,10,2,10]]},
4:{x:4,m:[[1,3,0,4,11,2,11],[1,2,0,4,12,2,12],[1,3,0,4,13,2,13],[1,2,0,4,12,2,12],[1,1,0,4,12,1,12]]},
5:{x:4,m:[[1,3,0,4,12,2,12],[1,3,0,4,12,2,12],[1,2,0,4,13,2,13],[1,3,0,4,13,2,13],[1,1,0,4,11,1,11]]},
6:{x:4,m:[[1,2,0,4,12,2,12],[1,1,0,4,12,2,12],[1,1,0,4,11,2,11],[1,2,0,4,13,2,13],[1,2,0,4,12,1,12]]},
7:{x:4,m:[[1,3,0,4,6,2,6],[1,1,0,4,12,1,12],[1,1,0,4,12,2,12],[1,1,0,4,13,2,13],[1,1,0,4,12,2,12]]},
8:{x:3,m:[[1,2,0,4,13,2,13],[1,1,0,4,12,2,12],[1,2,0,4,13,2,13],[1,1,0,4,12,2,12],[1,1,0,4,12,2,12]]},
9:{x:3,m:[[1,2,0,4,11,1,11],[1,2,0,4,11,1,11],[1,1,0,4,12,1,12],[1,2,0,4,9,1,9],[1,1,0,4,12,1,12]]},
10:{x:3,m:[[1,2,0,4,12,1,12],[1,2,0,4,9,1,9],[2,3,0,4,10,1,10],[1,1,0,4,12,1,12],[1,1,0,4,11,1,11]]},
11:{x:3,m:[[1,1,0,4,12,1,12],[1,2,0,4,9,1,9],[2,3,0,4,12,1,12],[1,2,0,4,11,1,11],[1,1,0,4,12,1,12]]},
12:{x:3,m:[[1,1,0,4,12,1,12],[1,2,0,4,12,1,12],[1,1,0,4,12,1,12],[1,1,0,4,11,1,11],[1,1,1,0,1,0,1]]},
},
5:{
1:{x:3,m:[[1,3,0,4,10,1,10],[1,3,0,4,12,2,12],[1,3,0,4,11,2,11],[1,3,0,4,12,2,12],[1,1,0,4,11,2,11]]},
2:{x:3,m:[[1,3,0,4,11,1,11],[1,2,0,4,11,2,11],[1,3,0,4,11,2,11],[1,2,0,4,12,2,12],[1,3,0,4,11,2,11]]},
3:{x:4,m:[[1,4,0,4,11,2,11],[1,3,0,4,11,2,11],[1,3,1,0,1,0,1],[1,3,0,4,10,2,10],[1,2,0,4,11,1,11]]},
4:{x:4,m:[[1,3,0,4,12,2,12],[1,4,1,0,1,0,1],[1,3,1,0,1,0,1],[1,1,0,4,11,1,11],[1,2,0,4,11,2,11]]},
5:{x:4,m:[[1,2,0,4,11,2,11],[1,2,0,4,12,2,12],[1,3,0,4,11,2,11],[1,2,0,4,12,2,12],[1,2,0,4,11,1,11]]},
6:{x:4,m:[[1,3,0,4,11,2,11],[1,3,0,4,12,2,12],[1,2,0,4,12,2,12],[1,2,0,4,10,1,10],[1,3,0,4,12,2,12]]},
7:{x:4,m:[[1,1,0,4,12,2,12],[1,3,0,4,10,2,10],[1,2,0,4,12,2,12],[1,2,0,4,11,1,11],[1,2,0,4,12,2,12]]},
8:{x:3,m:[[1,2,0,4,12,2,12],[1,2,0,4,12,2,12],[1,1,0,4,11,1,11],[1,1,0,4,12,2,12],[1,2,0,4,12,2,12]]},
9:{x:3,m:[[1,2,0,4,11,1,11],[1,1,0,4,11,1,11],[1,2,0,4,11,1,11],[1,2,0,4,11,1,11],[1,1,0,4,11,1,11]]},
10:{x:3,m:[[1,2,0,4,11,1,11],[1,2,0,4,11,1,11],[1,2,0,4,11,1,11],[1,1,0,4,11,1,11],[1,1,0,4,11,1,11]]},
11:{x:3,m:[[1,1,0,4,12,1,12],[1,2,0,4,11,1,11],[1,2,0,4,11,1,11],[1,1,0,4,11,1,11],[1,1,0,4,11,1,11]]},
12:{x:3,m:[[1,1,0,4,12,1,12],[1,2,0,4,11,1,11],[1,1,1,0,1,0,1],[1,1,0,4,11,1,11],[1,1,0,4,12,1,12]]},
},
};
if(Object.keys(GROTTO_BATTLE).length!==Object.keys(SPAWN_DB).length)throw Error('GROTTO_BATTLE: terrain count');
for(const[env,floors]of Object.entries(GROTTO_BATTLE)){
if(!SPAWN_DB[env]||Object.keys(floors).length!==Object.keys(SPAWN_DB[env]).length)throw Error('GROTTO_BATTLE: ranks for '+env);
for(const[mr,{m}]of Object.entries(floors)){
const ids=getSpawnList(env,mr).filter(row=>row.length>1).map(row=>row[0]).sort();
if(!ids.length||ids.length!==m.length||ids.some((id,i)=>!MONSTER_DB[id]||id===ids[i-1]||m[i].length!==7))
throw Error('GROTTO_BATTLE: invalid main monsters for '+env+'/'+mr);
for(let i=0;i<m.length;i++)m[i].unshift(ids[i]);
}
}
const GROTTO_SUPPORT={
1:{
1:[["00B",1,4,3,21],["00E",1,3,4,21],["022",1,4,3,21],["082",1,2,4,21],["08C",1,3,4,21,["100",1,3,3,21]]],
2:[["036",1,4,3,21],["03B",1,3,3,21],["063",1,2,4,21],["087",1,2,4,21],["0BD",1,1,4,21,["08A",1,2,3,21]]],
3:[["034",1,4,4,21],["083",1,2,4,21],["08B",1,2,3,21],["099",1,2,3,21],["101",1,3,3,21],["0BD",1,1,4,21]],
4:[["076",1,3,3,21],["07C",1,3,3,21],["080",1,2,4,21],["0AE",1,1,4,21],["0D9",1,1,4,21,["064",1,2,3,21]]],
5:[["052",1,3,4,21],["07D",1,3,3,21],["0B6",1,3,3,21],["0C5",1,3,3,21],["0DD",1,2,4,21],["0AE",1,1,4,21]],
6:[["02F",1,4,4,21],["089",1,2,4,21],["097",1,2,4,21],["0A9",1,2,3,21],["105",1,2,3,21],["0DF",1,1,3,21]],
7:[["04D",1,2,2,34],["089",1,2,6,34],["0B4",1,1,7,34],["0B7",1,2,6,34],["0D5",1,3,7,34],["0AA",1,2,6,34]],
8:[["037",1,3,3,33],["0C6",1,3,6,33],["0F5",1,1,5,33],["102",1,2,6,33],["109",1,1,7,33],["0AF",1,1,6,33]],
9:[["0AF",1,1,5,35],["0ED",1,1,7,35],["109",1,1,6,35],["14E",1,1,7,35],["0F5",1,1,5,35],["0C6",1,3,5,35]],
10:[["0B5",2,4,2,27],["0ED",1,2,6,27],["0F1",1,1,7,27],["14E",1,1,6,27],["141",1,2,6,27]],
11:[["035",1,4,3,33],["0D7",1,1,7,33],["0E2",1,1,7,33],["0ED",1,3,5,33],["0F1",1,1,6,33],["14E",1,1,5,33]],
12:[["0D7",1,1,6,31],["0E2",1,1,6,31],["0EB",1,1,7,31],["0F1",1,1,5,31],["149",1,1,7,31]]
},
2:{
1:[["053",1,2,3,16],["084",1,3,3,16],["096",1,2,4,16],["0BA",1,2,4,16],["0DC",1,1,2,16]],
2:[["02A",1,4,4,17],["09F",1,2,4,17],["0A4",1,1,3,17],["0C8",1,1,4,17],["0BC",1,2,2,17]],
3:[["04C",1,3,1,20],["0A3",1,2,6,20],["0B1",1,2,7,20,["032",1,3,6,20]]],
4:[["034",1,4,4,17],["062",1,4,4,17],["086",1,3,3,17],["08F",1,3,4,17],["0AC",1,1,2,17]],
5:[["062",1,4,4,20],["094",1,2,4,20],["0B2",1,2,4,20],["0CB",1,2,4,20],["0DD",1,1,2,20],["097",1,2,2,20]],
6:[["097",1,2,4,21],["0A6",1,1,3,21],["0BC",1,2,3,21],["0D5",1,2,3,21],["105",1,2,4,21],["0B2",1,2,4,21]],
7:[["01B",1,3,1,19],["0B8",1,1,4,19],["0DE",1,1,4,19],["105",1,2,3,19],["141",1,1,3,19],["0A6",1,1,4,19]],
8:[["035",1,3,3,31],["04D",1,2,2,31],["0A8",1,1,6,31],["0B8",1,2,7,31],["141",1,2,7,31],["0DE",1,1,6,31]],
9:[["035",1,2,5,31],["0B8",1,2,6,31],["0C2",1,2,7,31],["0EF",1,2,7,31],["141",1,2,6,31]],
10:[["04D",1,3,1,32],["0C2",1,2,6,32],["0EF",1,3,6,32],["0FE",1,2,7,32],["14A",1,1,7,32],["0FC",1,2,5,32]],
11:[["0B9",1,2,1,29],["0EF",1,3,7,29],["0FE",1,2,7,29],["14A",1,1,7,29],["0C2",1,2,7,29]],
12:[["0E4",1,1,7,27],["0E5",1,1,7,27],["0F2",1,2,1,27],["035",1,4,6,27],["0FE",1,2,6,27]]
},
3:{
1:[["008",1,4,3,18],["067",1,4,4,18],["06A",1,4,4,18],["06D",1,3,3,18],["05C",1,4,4,18]],
2:[["012",1,4,4,20],["05F",1,3,3,20],["065",1,2,3,20],["072",1,2,4,20],["0CA",1,2,3,20],["06A",1,4,3,20]],
3:[["068",1,4,4,23],["06D",1,3,3,23],["0A5",1,1,3,23],["0E8",1,4,4,23],["0E9",1,2,4,23],["054",1,2,5,23]],
4:[["056",1,2,3,18],["0A2",1,2,4,18],["0A5",1,1,5,18],["0D9",1,1,3,18],["0BE",1,1,3,18]],
5:[["031",1,4,3,21],["0BE",1,1,4,21],["0CC",1,2,3,21],["0D9",1,1,4,21],["103",1,2,4,21],["0AD",1,1,3,21]],
6:[["0B2",1,2,4,21],["0B7",1,1,3,21],["0C1",1,2,3,21],["0CC",1,2,4,21],["103",1,2,3,21],["0AD",1,1,4,21]],
7:[["02F",1,3,3,21],["0B7",1,1,4,21],["0C1",1,2,4,21],["0CE",1,3,4,21],["0DE",1,1,3,21],["05D",1,3,3,21]],
8:[["05D",1,4,6,36],["0C4",1,2,5,36],["0E0",1,2,5,36],["0F3",1,2,7,36],["143",1,1,7,36],["02F",1,4,6,36]],
9:[["0B8",1,2,6,36],["0E0",1,2,5,36],["0F7",1,2,7,36],["0FA",1,2,7,36],["143",1,2,6,36],["0C4",1,2,5,36]],
10:[["0B9",1,2,1,29],["0F6",1,2,7,29],["0F7",1,1,7,29],["0FA",1,2,7,29],["143",1,2,7,29]],
11:[["0EC",1,1,7,30],["0F6",1,2,6,30],["0FA",1,3,5,30],["145",1,1,7,30],["0F7",1,3,5,30]],
12:[["0EC",1,2,6,27],["0F4",1,1,7,27],["0F8",1,2,6,27],["145",1,1,7,27],["0F2",1,4,1,27]]
},
4:{
1:[["03D",1,4,3,21],["05E",1,3,4,21],["09D",1,2,4,21],["0CF",1,2,4,21],["104",1,2,3,21,["04B",1,2,3,21]]],
2:[["051",1,2,3,21],["095",1,2,4,21],["09E",1,2,4,21],["0B3",1,2,3,21],["0D4",1,2,3,21],["101",1,2,4,21]],
3:[["059",1,2,3,21],["06E",1,3,4,21],["0A2",1,2,4,21],["0CD",1,2,3,21],["104",1,2,4,21],["101",1,2,3,21]],
4:[["013",1,4,3,20],["05A",1,2,3,20],["0A0",1,2,4,20],["0FF",1,2,4,20],["106",1,1,4,20],["107",1,1,2,20]],
5:[["057",1,2,4,21],["060",1,3,3,21],["070",1,2,3,21],["0B4",1,2,3,21],["107",1,1,4,21],["0A9",1,2,4,21]],
6:[["057",1,2,3,21],["0A8",1,1,4,21],["0A9",1,2,3,21],["0B4",1,2,3,21],["102",1,2,4,21],["0CE",1,2,4,21]],
7:[["037",1,4,3,25],["0A8",1,1,4,25],["0AF",1,1,4,25],["0DA",1,1,5,25],["102",1,2,5,25],["0CE",1,2,4,25]],
8:[["0B5",1,4,2,33],["0DA",1,1,6,33],["0F3",1,2,5,33],["0F5",1,1,7,33],["14B",1,1,7,33],["037",1,4,6,33]],
9:[["0F0",1,2,7,31],["0F3",1,2,5,31],["0F5",1,1,6,31],["0F8",1,2,7,31],["14B",1,1,6,31]],
10:[["0F0",1,2,6,36],["0F8",1,2,6,36],["0FB",1,2,7,36],["10C",1,1,7,36],["14B",1,1,5,36],["0F5",1,1,5,36]],
11:[["0B0",1,1,7,36],["0F8",1,2,5,36],["0FB",1,2,6,36],["0FD",1,1,7,36],["10C",1,1,6,36],["0F0",1,2,5,36]],
12:[["0B0",1,1,7,29],["0FD",1,2,7,29],["108",1,1,7,29],["10C",1,1,7,29],["0B9",1,2,1,29]]
},
5:{
1:[["03E",1,4,4,21],["074",1,4,3,21],["07B",1,3,4,21],["07F",1,2,3,21],["0C8",1,1,4,21,["025",1,4,3,21]]],
2:[["086",1,3,3,21],["087",1,2,3,21],["08D",1,3,4,21],["0BB",1,2,4,21],["0D0",1,2,4,21],["02C",1,4,3,21]],
3:[["015",1,4,4,14],["02C",1,4,3,14],["08C",1,3,3,14],["0DC",1,1,4,14]],
4:[["01B",1,3,1,29],["0A7",1,2,7,29],["0B1",1,2,7,29],["088",1,2,7,29],["0DC",1,1,7,29]],
5:[["080",1,2,3,21],["088",1,2,4,21],["092",1,3,3,21],["0A7",1,2,3,21],["0C9",1,1,4,21],["02E",1,3,4,21]],
6:[["02E",1,4,5,24],["06B",1,4,3,24],["0B2",1,2,3,24],["0C0",1,2,4,24],["0DF",1,1,5,24],["0AA",1,1,4,24]],
7:[["0AA",1,1,3,21],["0C0",1,2,3,21],["0C3",1,2,4,21],["0C6",1,2,4,21],["0DF",1,2,3,21],["0D5",1,2,4,21]],
8:[["0C3",1,2,5,33],["0D5",1,3,5,33],["0D6",1,1,7,33],["0DA",1,1,6,33],["0FC",1,2,3,33],["0AF",1,1,7,33]],
9:[["0B5",2,3,2,34],["0D6",1,1,6,34],["0F9",1,2,7,34],["0FC",1,2,6,34],["109",1,1,7,34],["0AF",1,1,6,34]],
10:[["0C7",1,2,7,36],["0F9",1,2,6,36],["0FC",1,2,5,36],["109",1,1,6,36],["144",1,1,7,36],["0D6",1,1,5,36]],
11:[["0AB",1,1,7,36],["0C7",1,2,6,36],["0F9",1,2,5,36],["144",1,1,6,36],["14D",1,1,7,36],["109",1,1,5,36]],
12:[["0AB",1,1,6,29],["0C7",1,2,5,29],["0EE",1,1,7,29],["14D",1,1,6,29],["144",1,1,5,29]]
}
};
const SKILL_ID=Object.fromEntries(SKILL_DB.map(({jp,id})=>[jp,id]));
if(Object.keys(SKILL_ID).length!==SKILL_DB.length||new Set(Object.values(SKILL_ID)).size!==SKILL_DB.length)
throw Error('SKILL_DB: duplicate skill name or ID');
const METAL_MONSTERS=new Set(['01B','04C','04D','0B5','0B9','0F2']);
const METAL_PADDING_DB=[
[SKILL_ID.攻撃,'メタスラの剣'],
[SKILL_ID.攻撃,'風林火山'],
[SKILL_ID.しっぷうづき,'メタスラのやり'],
[SKILL_ID.はやぶさ斬り,'メタスラの剣'],
[SKILL_ID.メタル斬り,''],
[SKILL_ID.メタル斬り,'はやぶさの剣'],
[SKILL_ID.とうこん討ち,'メタスラの剣'],
[SKILL_ID.とうこん討ち,'風林火山'],
[SKILL_ID.無心こうげき,'メタスラの剣'],
[SKILL_ID.無心こうげき,'風林火山'],
[SKILL_ID.火ふき芸,'miss','💨'],
[SKILL_ID.ビッグバン,'miss','💨'],
[SKILL_ID.ドルマドン,'miss','💨'],
[SKILL_ID.メラガイアー,'miss','💨'],
[SKILL_ID.マグマの杖,'miss','💨'],
[SKILL_ID.おうえん,''],
];
const SOLVER_ENTRIES=[
{id:SKILL_ID.攻撃},
{id:SKILL_ID['攻撃(全体)']},
{id:SKILL_ID['攻撃(毒針)'],needle:true},
{id:SKILL_ID.とうこん討ち},
{id:SKILL_ID['とうこん討ち(毒針)'],needle:true},
{id:SKILL_ID.はやぶさ斬り},
{id:SKILL_ID.メタル斬り},
{id:SKILL_ID.しっぷうづき},
{id:SKILL_ID.火ふき芸},
{id:SKILL_ID.ビッグバン},
{id:SKILL_ID.ドルマドン},
{id:SKILL_ID.メラガイアー},
{id:SKILL_ID.メラゾーマ},
{id:SKILL_ID.メラ},
{id:SKILL_ID.森羅万象斬},
{id:SKILL_ID.さばきの杖},
{id:SKILL_ID.なぎはらい},
{id:SKILL_ID.ザラキーマ},
{id:SKILL_ID.みのがす},
{id:SKILL_ID.おうえん},
{id:SKILL_ID.ギガブレイク},
{id:SKILL_ID.ジゴスパーク},
{id:SKILL_ID.らせん打ち},
{id:SKILL_ID['双竜打ち (単体)'],jp:'双竜打ち'},
{id:SKILL_ID.地這い大蛇},
{id:SKILL_ID.ギガスロー},
{id:SKILL_ID.ランドインパクト},
{id:SKILL_ID.シャイニングボウ},
{id:SKILL_ID.グランドネビュラ},
{id:SKILL_ID.マヒャデドス},
{id:SKILL_ID.マヒャド},
{id:SKILL_ID.ヒャダルコ},
{id:SKILL_ID.イオグランデ},
{id:SKILL_ID.バギムーチョ},
{id:SKILL_ID.ドルモーア},
{id:SKILL_ID.無心こうげき},
{id:SKILL_ID.ドラゴン斬り},
{id:SKILL_ID.愛のムチ},
{id:SKILL_ID.ゴッドスマッシュ},
{id:SKILL_ID.波紋演舞},
{id:SKILL_ID.オノむそう},
{id:SKILL_ID.パワフルスロー},
{id:SKILL_ID.マグマの杖},
{id:SKILL_ID.バックダンサー呼び},
];
const WEAPON_CAT_META={
"Sword":{"skl_a":60,"wmul":{"1":1.1}},
"Spear":{"skl_a":60,"wmul":{"2":1.1}},
"Bow":{"skl_a":60,"wmul":{"3":1.1}},
"Axe":{"skl_a":60,"wmul":{"4":1.1}},
"Knife":{"skl_a":60,"wmul":{"5":1.1}},
"Claws":{"skl_a":60,"wmul":{"6":1.1}},
"Staff":{"skl_a":60,"wmul":{"7":1.1}},
"Wand":{"skl_a":0,"wmul":{"8":1.1}},
"Fan":{"skl_a":60,"wmul":{"10":1.1}},
"Hammer":{"skl_a":60,"wmul":{"11":1.1}},
"Whip":{"skl_a":60,"wmul":{"12":1.1}},
"Boomerang":{"skl_a":60}
};
const WEAPON_META={
"はやぶさの剣":{"cat":"Sword","en":"Falcon blade","falcon":true,"a":26,"note":"⚔"},
"メタスラの剣":{"cat":"Sword","en":"Metal slime sword","metal":1,"a":110,"note":"🗡"},
"メタスラのやり":{"cat":"Spear","en":"Metal slime spear","metal":1,"a":115,"note":"🗡"},
"風林火山":{"cat":"Fan","en":"Attribeauty","metal":1,"antiBlk":true,"pri":1,"a":123,"note":"🌀"},
"きしんのまそう":{"cat":"Spear","en":"Poker","antiBlk":true,"a":144,"note":"🔱"},
"キラーピアス":{"cat":"Knife","en":"Falcon knife earrings","falcon":true,"a":1,"note":"💍","needDeath0":true},
"どくばり":{"cat":"Knife","en":"Poison needle","fixedDmg":1,"hits":1,"note":"🪡","needDeath0":true},
"剣":{"cat":"Sword","generic":true,"a":180},
"ヤリ":{"cat":"Spear","generic":true,"a":176},
"弓":{"cat":"Bow","generic":true,"a":178},
"オノ":{"cat":"Axe","generic":true,"a":178},
"短剣":{"cat":"Knife","generic":true,"a":155},
"ツメ":{"cat":"Claws","generic":true,"a":173},
"棍":{"cat":"Staff","generic":true,"a":170},
"杖":{"cat":"Wand","generic":true,"a":98},
"扇":{"cat":"Fan","generic":true,"a":164},
"ハンマー":{"cat":"Hammer","generic":true,"a":174},
"ムチ":{"cat":"Whip","generic":true,"a":140},
"ブーメラン":{"a":138,"cat":"Boomerang","generic":true},
"ドラゴンキラー":{"a":73,"cat":"Sword","wmul":{"1":1.2}},
"ホーリーランス":{"a":39,"cat":"Spear","wmul":{"7":1.2}},
"バトルフォーク":{"a":47,"cat":"Spear","wmul":{"10":1.2}},
"聖なるナイフ":{"a":18,"cat":"Knife","wmul":{"7":1.2}},
"バタフライダガー":{"a":38,"cat":"Knife","wmul":{"5":1.2}},
"うみなりの杖":{"a":25,"cat":"Wand","wmul":{"10":1.2}},
"女王のムチ":{"a":80,"cat":"Whip","wmul":{"12":1.2}},
"しゅらのこん":{"a":142,"cat":"Staff","wmul":{"9":1.2}},
"まよけのツメ":{"a":43,"cat":"Claws","wmul":{"9":1.2}},
"ドリルナックル":{"a":61,"cat":"Claws","wmul":{"6":1.2}},
"まじゅうのツメ":{"a":114,"cat":"Claws","wmul":{"2":1.2}},
"竜王のツメ":{"a":143,"cat":"Claws","wmul":{"1":1.2}},
"たつじんのオノ":{"a":87,"cat":"Axe","wmul":{"4":1.2}},
"ふんさいのおおなた":{"a":134,"cat":"Axe","wmul":{"11":1.2}},
"きょだいスパナ":{"a":64,"cat":"Hammer","wmul":{"6":1.2}},
"きょじんのハンマー":{"a":109,"cat":"Hammer","wmul":{"11":1.2}},
"ペンタグラム":{"a":89,"cat":"Boomerang","wmul":{"8":1.2}},
"かりうどの弓":{"a":70,"cat":"Bow","wmul":{"3":1.2}},
"天使の弓":{"a":142,"cat":"Bow","wmul":{"8":1.2}},
"最小攻撃力":{"a":3}
};
const SOLVER_STAT_FIELDS=[
{key:'atk',label:'ATK',min:7,solverOnly:true},
{key:'str',dom:'str',label:'STR',preset:0,min:4},
{key:'might',dom:'might',label:L02,preset:1,min:0},
{key:'agi',dom:'agi',label:'AGI',preset:2,min:4,actor:true},
{key:'mending',dom:'mend',label:L04,preset:3,min:0},
{key:'deft',dom:'deft',label:'Deftness',preset:4,min:1},
];
const VOC_STATS=[
{jp:'戦士',en:'Warrior',s:[504,300,278,300,421]},
{jp:'僧侶',en:'Priest',s:[301,300,512,700,416]},
{jp:'魔法使い',en:'Mage',s:[196,700,601,300,514]},
{jp:'武闘家',en:'Martial Artist',s:[499,300,700,300,465]},
{jp:'盗賊',en:'Thief',s:[399,300,610,381,612]},
{jp:'旅芸人',en:'Minstrel',s:[346,461,559,495,514]},
{jp:'ﾊﾞﾄﾙﾏｽﾀｰ',en:'Gladiator',s:[600,300,224,300,466]},
{jp:'ﾊﾟﾗﾃﾞｨﾝ',en:'Paladin',s:[454,300,173,464,219]},
{jp:'魔法戦士',en:'Armamentalist',s:[451,582,273,300,320]},
{jp:'ﾚﾝｼﾞｬｰ',en:'Ranger',s:[405,300,364,500,710]},
{jp:'賢者',en:'Sage',s:[302,537,318,508,267]},
{jp:'ｽｰﾊﾟｰｽﾀｰ',en:'Luminary',s:[248,377,561,618,469]},
{jp:'種ﾄﾞｰﾋﾟﾝｸﾞ',en:'Boosted',s:[999,999,999,999,999]},
];
const DMG_STAT={
might:['might'],
str:['str'],
'str+might':['str','might'],
'str+deft':['str','deft'],
mending:['mending'],
};
function solverATForCount(first,diff,n){return first+diff*Math.max(n-1,0);}
function solverRound2RemovalCost(total){return Math.floor(total/2);}
function solverBatFits(run,bat,roundCost){return run.actualAT+(run.r1Removal?roundCost:0)===bat;}
const TENSION=[
{eggs:1,lv:5,mul:1.5},
{eggs:2,lv:20,mul:2.5},
{eggs:3,lv:50,mul:4.0},
];
function tensionFlat(mul,lv){return tensionStage(mul)*(Math.floor((lv>0?lv:99)/10)+1);}
function monHpMin(hp){return Math.floor(hp*0.8);}
const SOLVER_DEF_RATIOS=[2,1.75];
function calcPhysicalDamageRange(x,y,mul){
const ratio=x>0?y/x:999;
if(ratio>=SOLVER_DEF_RATIOS[0])return{min:0,max:1};
if(ratio>=SOLVER_DEF_RATIOS[1])return{min:0,max:Math.floor(x/16)};
const z=Math.floor(Math.max(Math.floor(x/2)-Math.floor(y/4),0)*(mul||1)),eps=Math.floor(z/16)+1;
return{min:Math.max(0,z-eps),max:z+eps};
}
const SOLVER_DECAY_RATES=[1,0.8,0.6,0.4,0.2].map(Math.fround);
function atkDecay(sk,r,n){
const on=(sk.target==='A'||sk.target==='G')&&!sk.dmg&&!sk.fixedDmg&&sk.el!==12&&sk.id!==SKILL_ID.パワフルスロー;
if(!r)return on;
if(!on||!(n>1))return r;
const k=SOLVER_DECAY_RATES[Math.min(n-1,4)];
return{min:Math.trunc(Math.fround(r.min*k)),max:Math.trunc(Math.fround(r.max*k))||1};
}
function applyElementAndFource(d,skill,hex,fEls){
if(skill.fixedDmg)return d;
const mon=MONSTER_DB[hex];
if(!mon)return d;
if(skill.el)return Math.floor(d*mon.s[skill.el]/100);
if(!fEls)return d;
let best=d;
for(const el of fEls){const v=Math.floor(Math.floor(d*mon.s[el]/100)*1.1);if(v>best)best=v;}
return best;
}
const SKILL_BY_ID=[];
const FOURCE_EL={};
const WEAPON_SKILLS={};
const SOLVER_WEAPON_INFO={};
const SOLVER_PRI_WEAPONS=[];
const METAL_ONLY_WEAPONS=new Set();
const SOLVER_KIND_WEAPONS={generic:[],antiBlk:[],metal:[]};
const SOLVER_TYPE_WEAPONS={};
{
const generic={};
for(const[eq,wm]of Object.entries(WEAPON_META)){
if(!WEAPON_SKILLS[wm.cat])WEAPON_SKILLS[wm.cat]=new Set();
const cat=WEAPON_CAT_META[wm.cat],info={cat:wm.cat,wmul:wm.wmul,types:Object.assign({},cat&&cat.wmul)};
for(const type in wm.wmul)info.types[type]=Math.max(info.types[type]||1,wm.wmul[type]);
for(const key of['antiBlk','falcon','fixedDmg','metal','pri','en'])info[key]=wm[key]===undefined&&cat?cat[key]:wm[key];
if(info.en===undefined&&wm.generic)info.en=wm.cat;
info.bonus=cat&&wm.a+cat.skl_a;
info.ready=!!wm.cat&&(info.fixedDmg?Number.isInteger(info.fixedDmg)&&info.fixedDmg>0&&Number.isInteger(wm.hits)&&wm.hits>0:!!cat&&Number.isInteger(wm.a)&&wm.a>=0&&Number.isInteger(cat.skl_a)&&cat.skl_a>=0&&info.bonus>=WEAPON_META['最小攻撃力'].a);
info.atkKey='atk@'+eq;
SOLVER_WEAPON_INFO[eq]=info;
if(info.pri)SOLVER_PRI_WEAPONS.push(eq);
else if(info.metal&&!info.falcon&&!info.antiBlk&&!info.fixedDmg&&!info.wmul)METAL_ONLY_WEAPONS.add(eq);
if(wm.generic){
SOLVER_KIND_WEAPONS.generic.push(eq);
if(cat)for(const type in cat.wmul)generic[type]=eq;
}
for(const key of['antiBlk','metal'])if(info[key])SOLVER_KIND_WEAPONS[key].push(eq);
for(const type in wm.wmul)if(wm.wmul[type])(SOLVER_TYPE_WEAPONS[type]||(SOLVER_TYPE_WEAPONS[type]=[])).push(eq);
}
for(const type in generic)SOLVER_TYPE_WEAPONS[type]=[generic[type],...(SOLVER_TYPE_WEAPONS[type]||[])];
}
for(const s of SKILL_DB){
SKILL_BY_ID[s.id]=s;
if(s.addsEl)FOURCE_EL[s.id]=s.addsEl;
if(s.cat!=='spell'&&s.cat!=='item'){
const isGlad=s.weapon==='Gladiator';
const isAtkS=s.id===SKILL_ID.攻撃&&s.target==='S';
for(const cat of Object.keys(WEAPON_SKILLS))if(s.weapon===cat||isGlad||isAtkS)WEAPON_SKILLS[cat].add(s.id);
}
}
function lookupSkill(id){return SKILL_BY_ID[id];}
function weaponMetaValue(eq,key){const w=SOLVER_WEAPON_INFO[eq];return w&&w[key];}
const isMetalHex=(hex)=>METAL_MONSTERS.has(hex);
function makeSolverAction({id,jp,en,at},hits=0){return{id,jp,en:en||jp,at:at?at[0]:0,equip:'',note:'',hits};}
const ACT_MERCY=makeSolverAction(lookupSkill(SKILL_ID.みのがす));
const ACT_EGG=makeSolverAction(lookupSkill(SKILL_ID.おうえん));
const ACT_ISSEN=makeSolverAction(lookupSkill(SKILL_ID.一閃づき),1);
function getTensionTier(eggs){return TENSION[Math.max(1,Math.min(eggs,TENSION.length))-1];}
function tensionStage(mul){for(let i=TENSION.length-1;i>=0;i--)if(i?mul>=TENSION[i].mul:mul>1)return TENSION[i].eggs;return 0;}
const isInlineFource=v=>v.at===0&&v.id&&FOURCE_EL[v.id];
function findInlineFource(combo){return combo.find(isInlineFource)||null;}
const _solverStatDomains=new Map();
for(const field of SOLVER_STAT_FIELDS)_solverStatDomains.set(field.key,field);
for(const weapon of['',...Object.keys(WEAPON_META)])_solverStatDomains.set('atk@'+weapon,{key:'atk@'+weapon,weapon,min:_solverStatDomains.get('atk').min,max:999});
const SOLVER_STAT_KEYS=SOLVER_STAT_FIELDS.filter(f=>!f.actor).map(f=>f.key);
const SOLVER_INPUT_FIELDS=SOLVER_STAT_FIELDS.filter(f=>!f.solverOnly);
const EXT_STATS=Object.fromEntries(SOLVER_STAT_KEYS.map(key=>[key,999]));
function maxCharLv(chars){return chars&&chars.length?Math.max(...chars.map(c=>c&&c.lv||99)):99;}
function actorAt(chars,assign,ci){return chars?chars[assign?assign[ci]:ci%chars.length]:undefined;}
function actorLv(chars,assign,ci){const c=actorAt(chars,assign,ci);return c&&c.lv?c.lv:maxCharLv(chars);}
for(const skill of SKILL_DB){
const d=skill.dmg,key=d&&d.st,reads=key&&key.includes('+')&&DMG_STAT[key];
if(d)d.rises=!d.m||d.m===d.b||(d.m>d.b&&d.hi>d.lo&&!!DMG_STAT[key]);
if(reads&&!_solverStatDomains.has(key))_solverStatDomains.set(key,{key,min:reads.reduce((n,field)=>n+_solverStatDomains.get(field).min,0),max:reads.length*999,sum:reads});
}
function getDamageStat(key,stats){
const fields=DMG_STAT[key];
if(!fields)return 0;
const value=stats[fields[0]]||0;
return fields.length===1?value:value+(stats[fields[1]]||0);
}
function solverDamageInput(sk,st){
const d=sk.dmg;
if(!d.m||d.b===d.m)return d.b;
const n=Math.max(d.lo,Math.min(getDamageStat(d.st,st),d.hi));
return d.b+Math.floor((n-d.lo)*(d.m-d.b)/(d.hi-d.lo));
}
function getEncounterSupportPool(env,mr){
const supportPool=[],seen=new Set(),byEnv=GROTTO_SUPPORT[env];
let denominator=0;
const add=e=>{
if(typeof e[0]!=='string'||seen.has(e[0]))return;
seen.add(e[0]);
denominator=denominator||e[4]||0;
supportPool.push({hex:e[0],min:e[1],max:e[2],weight:e[3]||0,index:supportPool.length});
};
for(const row of byEnv&&byEnv[mr]||[])if(Array.isArray(row)){
add(row);
for(const e of row)if(Array.isArray(e))add(e);
}
return{supportPool,denominator};
}
function getEncounterModel(env,mr,hex){
const byEnv=GROTTO_BATTLE[env],info=byEnv&&byEnv[mr],entry=info&&info.m.find(e=>e[0]===hex);
if(!entry)return null;
const isAlone=entry[3]===1,ratio=(a,b)=>!isAlone&&entry[b]>0?entry[a]/entry[b]:0,p1=ratio(4,5),p2=ratio(6,7);
const{supportPool,denominator}=isAlone?{supportPool:[],denominator:0}:getEncounterSupportPool(env,mr);
return{hex,isAlone,max:info.x,mainMin:entry[1],mainMax:entry[2],supportPool,denominator,branches:[Math.max(0,1-p1-p2),p1,p2],metal:isMetalHex(hex)||supportPool.some(p=>isMetalHex(p.hex))};
}
let _solverFieldHexes=null;
let solverFieldMetal=true;
let _solverGroupCounts=null;
let _solverFieldTotal=null;
let _solverUseStats=true;
let _solverSpare=false;
function solverApplyBuildContext(spec,run){
if(!spec)return{groupCounts:_solverGroupCounts?_solverGroupCounts.slice():null,fieldTotal:_solverFieldTotal,fieldHexes:_solverFieldHexes,useStats:_solverUseStats,fieldMetal:solverFieldMetal,spare:_solverSpare};
const prev=run&&solverApplyBuildContext();
_solverGroupCounts=spec.groupCounts?spec.groupCounts.slice():null;
_solverFieldTotal=spec.fieldTotal;
_solverUseStats=spec.useStats!==false;
_solverSpare=!!spec.spare;
_solverFieldHexes=spec.fieldHexes||null;
solverFieldMetal=spec.fieldMetal!==undefined?spec.fieldMetal:!_solverFieldHexes||_solverFieldHexes.some(isMetalHex);
if(run)try{return run();}finally{solverApplyBuildContext(prev);}
}
function solverFieldBlock(field,groups=false){let block=0;for(const t of field){const b=MONSTER_DB[groups?t.hex:t].s[4];if(b>block)block=b;}return block;}
function buildSimInstances(targets,details=false,fieldMetal=solverFieldMetal){
const uniqueHexes=details&&[...new Set(targets.map(t=>t.hex))];
if(details==='hexes')return uniqueHexes;
const instances=[];
targets.forEach((t,groupIdx)=>{
const{s}=MONSTER_DB[t.hex],hp=s[0],hpLow=monHpMin(hp),killFloor=hp-hpLow+1,death=t.death!==undefined?t.death:s[12];
const metal=fieldMetal&&isMetalHex(t.hex);
for(let k=0;k<t.count;k++)instances.push({hex:t.hex,hp,hpLow,killFloor,alive:true,death,groupIdx,metal});
});
return details?{instances,uniqueHexes}:instances;
}
let getFourceEls,solverSkillHitRange,metalChipPerHit,actionPlus1;
function calcSkillDamage(skill,stats,monId,fourceEls,plus1Eff,equip,n){
if(fourceEls)fourceEls=getFourceEls(skill,fourceEls,true);
return solverSkillHitRange(skill,stats,monId,fourceEls,plus1Eff,equip,n);
}
function skillDamagePerHit(sk,equip,hex,stats,fourceEls,n,metal=solverFieldMetal&&isMetalHex(hex)){
if(metal)return metalChipPerHit(sk,equip);
return calcSkillDamage(sk,stats,hex,fourceEls||null,actionPlus1(sk,equip),equip,n)||{min:0,max:0,none:true};
}
function solverActionDamage(sk,hex,fEls,r,hits,mul,lv){
const min=r.min*hits,max=r.max*hits,head=(hits-1)*Math.floor(r.max*mul);
const metal=solverFieldMetal&&isMetalHex(hex);
if(!(mul>1)&&(metal||hits===1||!r.pre))return{min,max,head};
const flat=metal||!(mul>1)?0:tensionFlat(mul,lv);
if(!metal&&r.pre){
const pre=r.pre,eff=r.plus1Eff||0;
const damage=(base,n)=>applyElementAndFource(Math.floor(base*n*mul)+flat,sk,hex,fEls)+eff*n;
return{min:damage(pre.min,hits),max:damage(pre.max,hits),head:hits>1?damage(pre.max,hits-1):0};
}
return{min:min>0?Math.floor(min*mul)+flat:min,max:max>0?Math.floor(max*mul)+flat:max,head:head+flat};
}
function solverRoundStart(index){return index-index%4;}
function solverMapEntry(store,key,make){let value=store.get(key);if(value===undefined)store.set(key,value=make?make():new Map());return value;}
function solverKeep(list,ok){let next=0;for(const v of list)if(ok(v))list[next++]=v;list.length=next;}
function solverIndicesOf(list,pred){const out=[];list.forEach((v,i)=>{if(pred(v,i))out.push(i);});return out;}
function finisherLastOrder(arr,fi){
if(fi==null||fi<0||fi>=arr.length-1)return arr;
const out=arr.slice();
out.copyWithin(fi,fi+1);out[out.length-1]=arr[fi];
return out;
}
function solverInsertMercy(c,k){
const n=c.length,trial=new Array(n+1);
k=Math.min(k,n);
for(let i=0;i<k;i++)trial[i]=c[i];
trial[k]=ACT_MERCY;
for(let i=k;i<n;i++)trial[i+1]=c[i];
return trial;
}
function binarySearchTrue(lo,hi,pred,mode){
if(mode==='min'){while(lo<hi){const m=(lo+hi)>>1;if(pred(m))hi=m;else lo=m+1;}return lo;}
let cap=lo-1;
while(lo<=hi){const m=(lo+hi)>>1;if(pred(m)){cap=m;lo=m+1;}else hi=m-1;}
return cap;
}
function solverRiseSearch(lo,hi,value){
if(lo>hi)return-1;
let high=value(hi);
if(!(high>=0))return-1;
if(lo===hi)return lo;
let low=value(lo);
if(low>=0)return lo;
for(let guess=true;hi-lo>1;guess=!guess){
const mid=guess?Math.min(hi-1,Math.max(lo+1,Math.ceil(lo-(hi-lo)*low/(high-low)))):(lo+hi)>>1,v=value(mid);
if(v>=0){hi=mid;high=v;}else{lo=mid;low=v;}
}
return hi;
}
function solverFlag(id){const el=byId(id);return!!(el&&el.checked);}
function solverUseStatsEnabled(){return solverFlag('si_useStats');}
function solverMultiPlayerEnabled(){return solverFlag('si_multiPlayer');}
function solverBlockRuleEnabled(){return!solverFlag('si_blockFallback');}
function solverWeaponCompatible(sk,eq){
const w=SOLVER_WEAPON_INFO[eq];
if(!w||!w.ready)return false;
if(sk.equip)return eq===sk.equip;
const skills=WEAPON_SKILLS[w.cat];
return!w.fixedDmg&&!!skills&&skills.has(sk.id);
}
actionPlus1=(sk,eq)=>{
if(sk.dmg)return 0;
else if(sk.metal)return 1;
else return weaponMetaValue(eq,'metal')?1:0;
};
function isHitBased({target:t}){return t==='S'||t==='RS'||t==='RG'||t==='RA';}
function getHits(skill,hasDoubling){
if(!isHitBased(skill))return 1;
const doubled=skill.fh||skill.kph,range=skill.hitRange,fixed=range&&range.normalMin===range.max?range.max:0;
return hasDoubling&&!fixed&&doubled?doubled:skill.hit||fixed||(doubled?doubled/2:1);
}
function getEquipHitCount(sk,eq){
const w=SOLVER_WEAPON_INFO[eq];
return w&&w.fixedDmg?WEAPON_META[eq].hits:getHits(sk,!!(w&&w.falcon&&solverWeaponCompatible(sk,eq)));
}
function isSolverRandomTargetSkill(sk){return sk.target!=='S'&&isHitBased(sk);}
const METAL_PADDING=METAL_PADDING_DB.map(([id,eq,note])=>{const sk=lookupSkill(id);return[sk.jp,sk.en,eq==='miss'?sk.miss:solverATForCount(sk.at[0],sk.at[1],getEquipHitCount(sk,eq)),eq,WEAPON_META[eq]?WEAPON_META[eq].note:(note||''),id];});
const METAL_ACTION_KEYS=new Set(METAL_PADDING.filter(row=>row[2]>0).map(row=>row[5]+'\x1f'+row[2]+'\x1f'+row[3]));
function isMetalExecutionAction(action){return action.id===SKILL_ID.一閃づき;}
function isMetalActionSkill(action){
if(action.supTarget||!(action.at>0))return false;
if(isMetalExecutionAction(action))return action.at===ACT_ISSEN.at;
return METAL_ACTION_KEYS.has(action.id+'\x1f'+action.at+'\x1f'+(action.equip||''));
}
function isSolverNonDamageRemoval(action,metal=solverFieldMetal,allowMercy){return action.id===SKILL_ID.ザラキーマ||!allowMercy&&action.id===SKILL_ID.みのがす||metal&&isMetalExecutionAction(action);}
function solverNeedleTargetOK(hex){return MONSTER_DB[hex].s[12]===0;}
const SOLVER_ELEMENT_MISS={min:0,max:0};
metalChipPerHit=(sk,equip)=>{
if(sk.el>0)return SOLVER_ELEMENT_MISS;
else if(actionPlus1(sk,equip))return{min:1,max:2};
else return{min:0,max:!sk.dmg?1:0};
};
function battleATBudgets(context,target){
const u=context.firstUnused;
return{d1:target-u[0],d2:target-u[1],d4:target-u[2]};
}
function battleATBudgetsForRun(context,runStart,runEnd){
const last=Math.max(runStart,runEnd);
const pick=(k)=>Math.min(Math.max(context.firstUnused[k],runStart),last)-context.firstUnused[k];
return{d1:pick(0),d2:pick(1),d4:pick(2)};
}
const battleATForCount=(budget,count)=>count===1?budget.d1:count<=3?budget.d2:budget.d4;
function solverRoundCost(combo,total,r1Removal){return r1Removal&&combo.length>4?solverRound2RemovalCost(total):0;}
function solverRoundSpaces(bat,round2Cost,canRound2,stage,space,mercy=false){
const out=[],reserve=+mercy;
if(stage!=='r2')out.push(space('r1',bat,1,1,4-reserve));
if(stage!=='r1'&&canRound2){
const max=8-reserve;
if(!mercy)out.push(space('r2a',bat,2,5,max));
if(round2Cost>0)out.push(space('r2b',bat-round2Cost,2-reserve,5-reserve,max));
if(mercy)out.push(space('r2a',bat,2,5,max));
}
return out;
}
function buildSolverExactHitVariants(base,firstAT,diffAT,maxHits,minEarlyHits){
const H=Math.max(1,Math.floor(maxHits||1)),out=[{...base,at:solverATForCount(firstAT,diffAT,H),hits:H}];
for(let h=Math.max(1,Math.floor(minEarlyHits||1));h<H;h++)out.push({...base,at:solverATForCount(firstAT,diffAT,h),hits:h,earlyKill:true,note:(base.note||'')+'⚡'+h+'hit'});
return out;
}
function isMultiTargetOnly(combo,assign){
const rounds=Math.ceil(combo.length/4);
for(let ci=0;ci<combo.length;ci++){
const id=combo[ci].id,sk=lookupSkill(id);
if(!sk.hiden)continue;
const loose=id!==SKILL_ID.おうえん&&assign===undefined,start=solverRoundStart(ci);
let c=1;
for(let cj=0;cj<ci;cj++){
if(combo[cj].id!==id)continue;
if(assign&&assign[cj]!==assign[ci])return true;
if(loose||solverRoundStart(cj)===start)c++;
}
if(c>(loose?rounds:1))return true;
}
return false;
}
function solverActionAntiBlock(action,sk=lookupSkill(action.id)){
return sk.blk===0||!!action.equip&&!!weaponMetaValue(action.equip,'antiBlk')&&sk.antiBlk!==false;
}
getFourceEls=(source,fallback,damage)=>{
if(damage)return source.el?null:fallback;
const s=Array.isArray(source)?findInlineFource(source):source;
return(s&&FOURCE_EL[s.id])||fallback||null;
};
function pickBestFource(hexId){
const mon=MONSTER_DB[hexId];
let best=null,bestMod=0;
for(const id in FOURCE_EL)for(const el of FOURCE_EL[id]){const mod=mon.s[el];if(mod>bestMod){best=+id;bestMod=mod;}}
if(bestMod<=100)return null;
const{jp,en}=lookupSkill(best);
return{id:best,jp,en:en||jp};
}
function solverTargetImmuneToElement(el,hex,whiff=false,fourceEls){
if(!el&&fourceEls&&fourceEls.length){
for(const e of fourceEls)if(!solverTargetImmuneToElement(e,hex,whiff))return false;
return true;
}
const m=el>=5&&el<=11&&MONSTER_DB[hex];
return!!m&&(solverFieldMetal&&isMetalHex(hex)?whiff:m.s[el]===0);
}
const SKILL_EQUIP=[];
for(const sk of SKILL_DB){
let result=sk.equip||'';
if(!result&&sk.at[0]!==0&&(WEAPON_CAT_META[sk.weapon]||!sk.dmg&&sk.el!==12)){
const fit=Object.keys(WEAPON_META).filter(eq=>solverWeaponCompatible(sk,eq));
result=fit.find(eq=>WEAPON_META[eq].generic)||fit[0]||'';
}
SKILL_EQUIP[sk.id]=result;
}
function solverDefaultEquip(sk){return SKILL_EQUIP[sk.id];}
const solverWeaponAddsPlus1=(sk,eq)=>!!actionPlus1(sk,eq)&&!actionPlus1(sk,'');
const solverRaceMulFree=combo=>_solverUseStats&&combo.length<=4;
function solverRaceMulIndex(combo,check=false){
let found=-1;
for(let i=0;i<combo.length;i++){
if(!weaponMetaValue(combo[i].equip,'wmul'))continue;
if(!check)return i;
if(found>=0||!solverRaceMulFree(combo)&&i!==combo.length-1&&combo[combo.length-1].id!==SKILL_ID.みのがす)return null;
found=i;
}
return found;
}
const _actionPri=v=>lookupSkill(v.id).pri||(v.equip&&weaponMetaValue(v.equip,'pri'))||0;
function priOrderOK(combo){
let prev;
for(let i=0;i<combo.length;i++){const pri=_actionPri(combo[i]);if(i%4&&pri>prev)return false;prev=pri;}
return true;
}
function getRankOrderValue(r){return r==='gold'?2:r==='orange'?1:0;}
function solverFinalActionIndex(combo,damageOnly=false,numeric=false){
if(damageOnly){for(let ci=combo.length-1;ci>=0;ci--)if(combo[ci].at>0&&(!numeric||!isSolverNonDamageRemoval(combo[ci])))return ci;return undefined;}
const ci=combo.length-1,v=combo[ci];
return v.at>0||v.id===SKILL_ID.みのがす?ci:undefined;
}
function solverChipActionIndex(combo,results,finish){
let start=0;
while(start<finish&&_actionPri(combo[start])>0)start++;
if(results===null){
for(let i=start;i<finish;i++){
const v=combo[i];
if(v.at>0&&v.equip!=='miss'&&!isSolverNonDamageRemoval(v))return i;
}
return-1;
}
for(const r of results||[]){
if(r.ci>=finish)break;
if(r.ci<start||r.kind!=='damage'||r.hitCount===0||r.miss==='all'||isSolverNonDamageRemoval(combo[r.ci]))continue;
if(r.targets.length&&r.targets.every(t=>t.outcome==='alive'))return r.ci;
}
return-1;
}
function sortComboByPriority(combo){
if(priOrderOK(combo))return combo;
const pri=combo.map(_actionPri);
const sorted=combo.map((_,i)=>i).sort((a,b)=>solverRoundStart(a)-solverRoundStart(b)||pri[b]-pri[a]||a-b).map(i=>combo[i]);
if(combo.finishRank!==undefined)sorted.finishRank=combo.finishRank;
return sorted;
}
function makeFinisherGate(combo){
const pri=combo.map(_actionPri),minPri=Math.min(...pri),early=combo.filter(v=>v.earlyKill).length,fin=solverRaceMulIndex(combo);
return fi=>pri[fi]===minPri&&early===(combo[fi].earlyKill?1:0)&&(fin<0||fi===fin);
}
function solverOutrunsLater(assign,ci,chars){
const end=Math.min(assign.length,solverRoundStart(ci)+4);
for(let i=ci+1;i<end;i++)if(chars[assign[i]].agi>chars[assign[ci]].agi)return true;
return false;
}
function solverConditionPartyDomainOK(party){
const statsOn=solverUseStatsEnabled(),inRange=(v,lo)=>Number.isInteger(v)&&v>=lo&&v<=999;
return party.every(c=>c.stats&&SOLVER_STAT_FIELDS.every(f=>f.solverOnly&&statsOn?c.stats[f.key]===undefined:inRange(f.actor?c[f.key]:c.stats[f.key],f.min))&&(c.stats.atkOverride===undefined||inRange(c.stats.atkOverride,0)));
}
function getSkillClassLock(action){const sk=action.cat?action:lookupSkill(action.id);return sk.cat==='spell'&&Array.isArray(sk.cls)?sk.cls:null;}
const solverSlotRules=(job,lock)=>Array.isArray(job)
?lock?job.filter(c=>solverSlotRules(c.job,lock)):job
:job===12||lock.includes(job);
function solverActorSlotOK(job,locks,k,actor,pri,state){
const lock=locks&&locks[k];
if(lock&&!solverSlotRules(job,lock))return-1;
const sameRound=k%4,used=sameRound?state&15:0,bit=1<<actor;
if(used&bit||sameRound&&pri[k]===pri[k-1]&&actor<(state>>4&3))return-1;
let history=state&~63;
if(lock&&job===12){
const shift=6+actor*3;
if(k<4)history|=(k+1)<<shift;
else{
const previous=(state>>shift&7)-1;
if(previous>=0&&!locks[previous].some(job=>lock.includes(job)))return-1;
}
}
return history|actor<<4|used|bit;
}
function solverMercyCanRemove(inst,casterLv){
const mon=inst.alive&&!(inst.death<=0)&&MONSTER_DB[inst.hex];
return!!mon&&!(mon.s[12]<=0)&&!(mon.s[13]+7>casterLv);
}
function solverMercyChipPrefixOK(actionResults){
const mercy=actionResults.find(r=>r.kind==='mercy');
return!!mercy&&mercy.targets.length>0&&mercy.remaining.length>0&&actionResults.every(r=>r.ci>=mercy.ci||r.targets.every(t=>t.outcome==='alive'));
}
function solverMercyIndex(combo,alternativesFor){
if(alternativesFor&&(alternativesFor.planType!=='mercy_first'||combo.some(v=>v.metalFirst)))return-1;
return combo.findIndex(v=>v.id===SKILL_ID.みのがす);
}
const SOLVER_BASIC_SKILLS=[SKILL_ID.攻撃,SKILL_ID.とうこん討ち];
const SOLVER_AREA_SKILLS=[SKILL_ID.ランドインパクト,SKILL_ID.シャイニングボウ,SKILL_ID.マヒャド,SKILL_ID.イオグランデ];
const SOLVER_BASIC_AT=[];
for(const id of SOLVER_BASIC_SKILLS){
const sk=lookupSkill(id);
SOLVER_BASIC_AT[sk.at[0]]=id;
for(const eq in WEAPON_META)if(weaponMetaValue(eq,'falcon')&&solverWeaponCompatible(sk,eq))
SOLVER_BASIC_AT[solverATForCount(sk.at[0],sk.at[1],getEquipHitCount(sk,eq))]=id;
}
function solverBasicSkillForAT(at){return SOLVER_BASIC_AT[at]||null;}
function solverPlainForm(a){return a.at>0&&!a.needle&&!a.earlyKill&&a.equip!=='miss'&&!(solverFieldMetal&&isMetalExecutionAction(a));}
function solverBasicSkillOf(action,role){
if(!solverPlainForm(action)||SOLVER_BASIC_SKILLS.includes(action.id))return null;
const sk=lookupSkill(action.id);
if(sk.dmg)return null;
if(role==='tmul'&&!sk.tmul)return null;
if((sk.target==='A'||sk.target==='G')&&action.aoeK!==1&&
!(action.aoeK===undefined&&sk.at[1]>0&&action.at===sk.at[0]&&action.at!==sk.miss))return null;
return solverBasicSkillForAT(action.at);
}
function makeEggOnPrefix(n,combo,mercyAt,limit,multiPlayer=solverMultiPlayerEnabled()){
if(n===null){
const tiers=[];
for(const tier of TENSION){
if(combo.length+tier.eggs>limit||!multiPlayer&&tier.eggs>1&&(tier.eggs>2||combo.length<4))break;
tiers.push(tier);
}
return tiers;
}
const eggs=Array(n).fill(ACT_EGG);
if(!combo)return eggs;
const together=multiPlayer||n<2,secondOnly=n>0&&combo.length>4&&combo[0].metalFirst&&mercyAt<0;
const out=!secondOnly&&together?[[...eggs,...combo]]:[];
if(out.length&&mercyAt>=0&&mercyAt<combo.length-1)out.push([...combo.slice(0,mercyAt+1),...eggs,...combo.slice(mercyAt+1)]);
if(together&&n>0&&combo.length>4&&mercyAt!==3)out.push([...combo.slice(0,4),...eggs,...combo.slice(4)]);
if(!secondOnly&&n===2&&combo.length>=4){
const m=mercyAt+1,cuts=[[0,3]];
if(m>0&&m<combo.length&&m!==3)cuts.push(m<3?[m,3]:[0,m]);
for(const[a,b]of cuts)out.push([...combo.slice(0,a),ACT_EGG,...combo.slice(a,b),ACT_EGG,...combo.slice(b)]);
}
return out;
}
function solverEggDamageAction(action,sk=action.at>0&&lookupSkill(action.id)){return!!sk&&!(solverFieldMetal&&isMetalExecutionAction(action))&&sk.el!==12&&!weaponMetaValue(action.equip,'fixedDmg');}
function solverEggSource(v){return v.id===SKILL_ID.おうえん||v.id===SKILL_ID.ためる;}
function solverEggPass(v){return solverEggSource(v)||v.id===SKILL_ID.ザラキーマ||isInlineFource(v);}
function solverEggCanReach(combo,eggCI,targetCI,assign,chars){
const egg=combo[eggCI];
if(targetCI<=eggCI||!solverEggDamageAction(combo[targetCI]))return false;
if(!chars)return true;
const who=actorAt(chars,assign,targetCI);
if((who===actorAt(chars,assign,eggCI))!==(egg.id===SKILL_ID.ためる))return false;
for(let ci=eggCI+1;ci<targetCI;ci++)if(actorAt(chars,assign,ci)===who&&!solverEggPass(combo[ci]))return false;
return true;
}
function solverEarlyStopStructureOK(combo){const i=combo.findIndex(v=>v.earlyKill);return i<0||i===combo.length-1;}
function solverRandomLast(v){return v.at>0&&!isSolverNonDamageRemoval(v)&&isSolverRandomTargetSkill(lookupSkill(v.id));}
function solverMetalExecutionsLast(combo,slots){
if(slots){let before=0;for(let i=0;i<slots.length;i++)if(!isMetalExecutionAction(combo[slots[i]]))before|=1<<i;return before;}
return[...combo.filter(v=>!isMetalExecutionAction(v)),...combo.filter(isMetalExecutionAction)];
}
function solverMetalCompanionCount(hexes=_solverFieldHexes,counts=_solverGroupCounts){
let n=0;
if(hexes&&counts)for(let i=1;i<hexes.length;i++)if(counts[i]>0&&isMetalHex(hexes[i]))n+=counts[i];
return n;
}
function solverMetalSupOK(combo,metals){
let n=0;
for(const v of combo)if(isMetalExecutionAction(v))n++;
return n===metals;
}
function metalExecuteInst(inst){
inst.hp=0;
if('hpLow'in inst)inst.hpLow=0;
inst.alive=false;
return inst.groupIdx===0;
}
const solverFalse=()=>false,solverTrue=()=>true,solverNone=()=>null,solverNoop=()=>{};
const solverFirst=a=>a,solverSecond=(a,b)=>b,solverFourth=(a,b,c,d)=>d;
const solverRunSecond=(a,read)=>read();
function solverStatMin(key,equip,prio){
if(key.startsWith('atk@'))return solverStatMin('atk',key.slice(4),prio);
const domain=_solverStatDomains.get(key),w=key==='atk'&&WEAPON_META[equip],str=key==='atk'&&(prio?solverStatMin('str',0,prio):_solverStatDomains.get('str').min);
let floor=domain.min;
if(prio){
floor=domain.sum?domain.sum.reduce((n,k)=>n+solverStatMin(k,0,true),0):key==='atk'?domain.min+str-_solverStatDomains.get('str').min:Math.min(...VOC_STATS.slice(0,12).map(v=>v.s[domain.preset]));
}
return w&&!w.generic&&w.a>=0?Math.max(floor,Math.min(999,str+w.a)):floor;
}
for(const eq in SOLVER_WEAPON_INFO)SOLVER_WEAPON_INFO[eq].low=solverStatMin('atk',eq);
function NEUTRAL_PARTY(){const agi=solverStatMin('agi');return[0,1,2,3].map(i=>({stats:{...EXT_STATS},agi:agi+3-i,lv:99,job:12,slot:i+1}));}
const MIN_STATS=Object.fromEntries(SOLVER_STAT_KEYS.map(key=>[key,solverStatMin(key)]));
function solverTypeMul(sk,equip,mon,weaponOnly,weapon){
const tmul=(sk.tmul&&sk.tmul[mon.t])||1;
const w=!sk.dmg&&SOLVER_WEAPON_INFO[equip||WEAPON_SKILLS[sk.weapon]&&(weapon||solverDefaultEquip(sk))];
const wmul=(w&&w.types[mon.t])||1;
return wmul>tmul?wmul:weaponOnly?1:tmul;
}
function solverConditionStatKeys(sk,atkOnly,combo,assign,ci,useStats=_solverUseStats){
const equip=combo&&combo[ci].equip;
if(equip&&weaponMetaValue(equip,'fixedDmg')||atkOnly&&(sk.dmg||sk.el===12||solverFieldMetal&&isMetalExecutionAction(sk)||sk.at[0]===0))return[];
if(sk.dmg)return DMG_STAT[sk.dmg.st]||[];
if(combo&&assign&&!useStats&&combo.length>4){
const u=combo[assign.indexOf(assign[ci],ci<4?4:0)];
const o=u&&u!==combo[ci]&&u.at>0&&!isSolverNonDamageRemoval(u)&&lookupSkill(u.id);
if(o&&!o.dmg&&!METAL_ONLY_WEAPONS.has(u.equip)){
const w=u.equip||solverDefaultEquip(o),own=equip||solverDefaultEquip(sk);
if(w!==own&&!weaponMetaValue(w,'fixedDmg')){
return['atk@'+own];
}
}
}
return['atk'];
}
function deriveSolverAtk(str,equip,override,skill){
const w=SOLVER_WEAPON_INFO[equip];
if(override!==undefined&&(!skill||solverConditionStatKeys(skill,true).includes('atk')))return override;
return Number.isInteger(str)&&str>=_solverStatDomains.get('str').min&&str<=999?Math.min(999,str+w.bonus):null;
}
function solverPlanHeadTier(e,hexId){
const mon=MONSTER_DB[hexId];
return(e.combo.some(solverBasicSkillOf)?2:0)+(e.combo.some(v=>solverTypeMul(lookupSkill(v.id),v.equip,mon,true)>1)?1:0);
}
function solverPlanEffort(e){
let sum=0,count=0;
for(const b of e.conditionProof&&e.conditionProof.statBounds||[])if(b.lo>b.legal||b.hi<(b.ceiling||999)){sum+=b.lo;count++;}
return sum*16+count;
}
function solverConditionStatUsage(combo,proof,targets,visit,useStats=_solverUseStats){
const actions=visit?null:[],{assign,actionResults:results,statBounds,pathSig}=proof||{};
if(!assign)return actions;
const metal=solverFieldMetal,pathRows=pathSig&&pathSig.split(';'),nonMetal=targets&&targets.some(g=>!metal||!isMetalHex(g.hex));
combo.forEach((action,ci)=>{
const index=assign[ci];
if(index===undefined||visit&&!(action.at>0))return;
const sk=lookupSkill(action.id),result=results&&results.find(r=>r.ci===ci);
const path=pathRows&&pathRows.find(v=>v.startsWith(ci+':d:'));
const silent=!(action.at>0)||metal&&isMetalExecutionAction(action)
||sk.el&&action.at===sk.miss&&sk.miss!==sk.at[0]
||!(path?(path.match(/\b[0-9A-F]{3}\b/g)||[]).some(hex=>!metal||!isMetalHex(hex)):nonMetal)
||result&&Array.isArray(result.targets)&&!result.targets.some(t=>!metal||!isMetalHex(t.hex));
const stats=silent?[]:solverConditionStatKeys(sk,false,combo,assign,ci,useStats);
if(visit)return stats.length&&visit(ci,stats,sk);
const combined=stats.length&&sk.dmg&&statBounds&&statBounds.find(b=>b.index===index&&b.keys&&b.key===sk.dmg.st);
const offset=ci*3,equip=action.equip||solverDefaultEquip(sk);
actions[offset]=equip;
actions[offset+1]=combined?combined.key:stats.length===1?stats[0]:stats.length?stats:null;
if(useStats&&stats[0]==='atk'){
const actor=proof.party[index].stats;
actions[offset+2]=deriveSolverAtk(actor.str,equip,actor.atkOverride);
}
});
return actions;
}
solverSkillHitRange=(skill,stats,monId,fourceEls,plus1Eff,equip,n)=>{
const mon=MONSTER_DB[monId],d=skill.dmg,weapon=equip||!d&&solverDefaultEquip(skill),w=weapon&&SOLVER_WEAPON_INFO[weapon];
if(!d&&!w)return null;
if((skill.el||fourceEls)&&!(w&&w.fixedDmg)&&solverTargetImmuneToElement(skill.el,monId,false,fourceEls))return SOLVER_ELEMENT_MISS;
let lo,hi;
if(d){lo=solverDamageInput(skill,stats);hi=lo+d.s;lo-=d.s;}
else if(w.fixedDmg)return{min:w.fixedDmg,max:w.fixedDmg,pre:null,plus1Eff:0};
else{
const own=stats&&stats[w.atkKey],given=own!==undefined?own:stats&&stats.atk;
const atk=given!==undefined?(Number.isInteger(given)&&given>=w.low&&given<=999?given:null):deriveSolverAtk(stats&&stats.str,weapon,stats&&stats.atkOverride,skill);
if(atk===null)return null;
const r=atkDecay(skill,calcPhysicalDamageRange(atk,mon.s[2],skill.mul),n);lo=r.min;hi=r.max;
}
const typeMul=solverTypeMul(skill,equip,mon,false,weapon);
if(typeMul!==1){lo=Math.floor(lo*typeMul);hi=Math.floor(hi*typeMul);}
const pre={min:lo,max:hi};
lo=applyElementAndFource(lo,skill,monId,fourceEls);hi=applyElementAndFource(hi,skill,monId,fourceEls);
if(lo>0&&METAL_ONLY_WEAPONS.has(equip)&&!(solverFieldMetal&&isMetalHex(monId)))return null;
return{min:lo+plus1Eff,max:hi+plus1Eff,pre,plus1Eff:plus1Eff||0};
};
function solverEquivalentTarget(a,b,positional){
return positional!==true&&(a.groupIdx===b.groupIdx||!positional&&a.groupIdx>0&&b.groupIdx>0)&&
a.hex===b.hex&&a.death===b.death&&a.hist===b.hist&&a.top===b.top&&a.hp===b.hp&&a.hpLow===b.hpLow&&a.killFloor===b.killFloor;
}
let solverKillerSkip=solverFalse;
function solverKillerComparison(action,hex,stats,sk,rep,statsOn){
const repSk=lookupSkill(rep),equip=action.equip||solverDefaultEquip(sk);
const ok=st=>skillDamagePerHit(sk,action.equip,hex,st,null).min>skillDamagePerHit(repSk,equip,hex,st,null).min;
if(statsOn||solverFieldMetal&&isMetalHex(hex))return ok(statsOn?stats:MIN_STATS);
if(solverKillerSkip(action,hex,sk,equip,repSk))return false;
const st={...MIN_STATS,atk:999};
if(ok(st))return true;
for(let m=solverStatMin('atk',action.equip);m<999;m++){st.atk=m;if(ok(st))return true;}
return false;
}
function solverActorMayUse(v,c,lock,anyone){return(!lock||solverSlotRules(c.job,lock))&&(anyone||!v.repRoles||!!(v.repRoles.all>>(c.slot-1)&1));}
function solverKillerFormOK(action,hex,stats){
if(action.repRoles)return!!action.repRoles[hex];
const sk=lookupSkill(action.id),rep=isHitBased(sk)&&solverBasicSkillOf(action);
if(!rep)return true;
const statsOn=solverUseStatsEnabled();
if(statsOn&&!stats)return true;
return solverKillerComparison(action,hex,stats,sk,rep,statsOn);
}
function solverBattleSummary(groups,monId,mercyLv,forceKillAll,metal=true){
const T=groupTotal(groups),mainGroup=groups[0],nonMetalSups=[];
mercyLv=mercyLv>0?mercyLv:99;
const effectiveDeath=(g,lv=mercyLv)=>solverMercyCanRemove({hex:g.hex,death:g.death,alive:true},lv)?g.death:0;
const mainMetal=metal&&isMetalHex(monId);
let metalFallback=false,stay=0,leave=0,mixed=false;
for(const g of groups){
if(g.isMain)continue;
const d=effectiveDeath(g),isMetal=metal&&isMetalHex(g.hex);
if(g.count>0&&g.hex&&!isMetal){
nonMetalSups.push(g);
if(mainMetal&&d===0)metalFallback=true;
}
if(d===0){stay+=g.count;if(g.count>0&&isMetal!==mainMetal)mixed=true;}
else if(d>0)leave+=g.count;
}
let planType='kill_all',postAlive=T;
if(T>1&&mainGroup){
const main=effectiveDeath(mainGroup);
if(main===0&&leave>0){
planType=mixed?'kill_mercy_clear':'mercy_first';
postAlive=mainGroup.count+stay-(mixed?1:0);
}
else if(main>0&&(mainGroup.count>=2||leave>0)){planType='kill_mercy_clear';postAlive=stay;}
}
const naturalPlanType=planType;
if(forceKillAll){planType='kill_all';postAlive=0;}
const effMon=planType==='kill_all'?T:planType==='kill_mercy_clear'?1+postAlive:postAlive;
return{T,nonMetalSups,metalFallback,planType,naturalPlanType,postAlive,effMon,effectiveDeath,mercyLv};
}
function solverMetalCompanionGated(groups,monId,chars,summary){
if(!isMetalHex(monId))return solverMetalCompanionCount(groups.map(g=>g.hex),groups.map(g=>g.count))>0;
return(summary||solverBattleSummary(groups,monId,maxCharLv(chars))).metalFallback;
}
function solverLocksGroup(sk,bySpecies=false){return sk.target==='G'||(bySpecies?!!sk.aimGroup:sk.target==='S'&&!sk.aimGroup);}
function solverMayHit(action,sk,g,i,anti=true,least,most=least){
const{tgtGroup}=action;
if((!anti&&MONSTER_DB[g.hex].s[4])||(tgtGroup!==undefined&&tgtGroup!==i&&solverLocksGroup(sk)))return false;
if(sk.tmul&&solverBasicSkillOf(action,'tmul')){
const bonus=t=>sk.tmul[MONSTER_DB[t.hex||t].t]>1;
if(Array.isArray(g)?!g.some(bonus):!bonus(g))return false;
}
if(least===undefined)return true;
least=Math.max(1,least);
if(!sk.aimGroup)return least<=most;
for(let n=least;n<=most;n++)if(sk.aimGroup(n))return true;
return false;
}
const SolverActionGate=Object.freeze({
ally:['U','P','O'],
hits(action){return action.hits>0?Math.floor(action.hits):1;},
representatives(variants,hexes,party,spare){
const groups=new Map(),lesser=[],chars=party&&party();
let filtered=false;
for(const action of variants){
if(!(action.hits>1)||action.equip||action.earlyKill)continue;
const id=solverBasicSkillOf(action);
if(!id)continue;
const sk=lookupSkill(action.id),rep=lookupSkill(id);
if(sk.target!=='S'||sk.el!==rep.el||sk.metal!==rep.metal||sk.blk!==rep.blk)continue;
solverMapEntry(groups,id+'|'+action.at+'|'+action.hits,()=>[variants.filter(v=>v.id===id&&v.at===action.at&&v.hits===action.hits&&!v.earlyKill&&weaponMetaValue(v.equip,'falcon')),[]])[1].push(action);
}
for(const[reps,own]of groups.values()){
if(!reps.length)continue;
const forms=reps.concat(own),count=reps.length;
const masks=forms.map(()=>({all:0})),lower=forms.map(()=>({all:0}));
for(const hex of hexes){
if(solverFieldMetal&&isMetalHex(hex)||masks[0][hex]!==undefined)continue;
const death0=solverNeedleTargetOK(hex);
for(const roles of masks.concat(lower))roles[hex]=0;
for(let i=0;i<(chars?chars.length:1);i++){
const actor=chars&&chars[i],bit=actor?1<<(actor.slot-1):15;
const hits=forms.map(v=>v.needDeath0&&!death0?null:skillDamagePerHit(lookupSkill(v.id),v.equip,hex,actor?actor.stats:EXT_STATS,null));
const top=Math.max(-1,...hits.slice(0,count).map(hit=>hit?hit.min:-1)),best=Math.max(top,...hits.slice(count).map(hit=>hit.min));
const wins=hits.map((hit,j)=>hit&&(j<count?hit.min===best:hit.min>top));
hits.forEach((hit,j)=>{
const roles=wins[j]?masks[j]:hit&&hits.every((h,k)=>!wins[k]||hit.max<h.max)?lower[j]:null;
if(roles){roles[hex]|=bit;roles.all|=bit;}
});
}
}
if(!masks.some(roles=>roles.all))continue;
forms.forEach((v,j)=>{
if(spare&&lower[j].all)lesser.push({...v,spare:true,repRoles:lower[j]});
if(spare||j>=count||hexes.some(hex=>masks[j][hex]!==15))v.repRoles=masks[j];
if(!masks[j].all)filtered=true;
});
}
return filtered||lesser.length?lesser.concat(variants.filter(v=>!v.repRoles||v.repRoles.all)):variants;
},
atError(v,sk,n,misses,check){
if(misses===undefined&&v.at===sk.miss)return null;
if(misses&&misses===n?!Number.isFinite(sk.miss)||v.at!==sk.miss:
v.at!==solverATForCount(sk.at[0],sk.at[1],isHitBased(sk)?this.hits(v):n-(misses||0)))return'at_mismatch';
return check&&v.aoeK!==undefined&&v.aoeK!==n-misses?'aoeK':null;
},
fall(mask,take,main){return!take||(mask&main)!==main||!!(take&main);},
targetKind(sk){
const t=sk.target;
if(isHitBased(sk)||t==='A'||t==='G'||this.ally.includes(t))return t;
throw new Error('Unknown skill target kind: '+t);
},
targets(alive,action,{sk,tgt,random,metalAction,execute,actor},positional='group'){
if(random&&(alive.length!==1||action.tgtGroup!==undefined||sk.aimGroup||action.supTarget))return{targets:[],reason:'randomTarget'};
if(this.ally.includes(tgt))return{targets:[],reason:'noTarget'};
const mainMetalAlive=solverFieldMetal&&alive.some(x=>x.groupIdx===0&&isMetalHex(x.hex));
if(action.supTarget&&(!mainMetalAlive||tgt!=='S'||!(action.tgtGroup>0)||action.at===sk.miss||!METAL_ACTION_KEYS.has(sk.id+'\x1f'+sk.miss+'\x1fmiss')))return{targets:[],reason:'retarget'};
const finish=(targets)=>{
if(!targets.length)return{targets:[],reason:'tgtdead'};
if(action.needDeath0&&targets.some(t=>!solverNeedleTargetOK(t.hex)))
return{targets:[],reason:'death_not_zero'};
if(!solverFieldMetal)return{targets,reason:null};
let hitsMetal=false,hitsNonMetal=false;
for(const t of targets){if(isMetalHex(t.hex))hitsMetal=true;else hitsNonMetal=true;}
if(hitsMetal&&!hitsNonMetal&&!metalAction)
return{targets:[],reason:'metalRule'};
if(action.supTarget&&hitsMetal)return{targets:[],reason:'retarget'};
if(mainMetalAlive&&hitsNonMetal&&!metalAction&&!action.supTarget&&!(tgt==='A'&&hitsMetal))
return{targets:[],reason:'metalAim'};
return{targets,reason:null};
};
if(random||tgt==='A')return finish(sk.tmul&&alive.some(t=>!solverMayHit(action,sk,t,t.groupIdx))?[]:alive);
const group=tgt==='G',metals=metalAction&&alive.filter(x=>isMetalHex(x.hex));
let candidates=metals&&metals.length?metals:alive,aim=solverLocksGroup(sk)?action.tgtGroup:undefined;
if(!group&&mainMetalAlive&&execute&&metals&&metals.length)candidates=metals.filter(x=>x.groupIdx===0);
if(group?aim===undefined:!!sk.aimGroup){
const counts=[];
for(const t of group?candidates:alive)counts[t.groupIdx]=(counts[t.groupIdx]||0)+1;
if(group){
aim=-1;
for(let g=0;g<counts.length;g++)if(counts[g]>(counts[aim]||0))aim=g;
}else{
candidates=candidates.filter(t=>solverMayHit(action,sk,t,t.groupIdx,true,counts[t.groupIdx]));
if(!candidates.length)return{targets:[],reason:'soloGroup'};
}
}
if(aim!==undefined)candidates=candidates.filter(t=>t.groupIdx===aim);
if(sk.tmul)candidates=candidates.filter(t=>solverMayHit(action,sk,t,t.groupIdx));
if(group&&positional==='aim')return candidates;
if(action.repRoles)candidates=candidates.filter(t=>action.repRoles[t.hex]&(actor?1<<(actor.slot-1):15));
if(group||candidates.length<2)return finish(candidates);
const options=[],check=solverFieldMetal||action.needDeath0;let failed=null;
pick:for(let i=0;i<candidates.length;i++){
const candidate=candidates[i];
if(positional!==true)for(let j=i-1;j>=0;j--){
if(positional&&candidates[j].groupIdx!==candidate.groupIdx)break;
if(solverEquivalentTarget(candidates[j],candidate,positional))continue pick;
}
const one=[candidate];
if(check){const r=finish(one);if(r.reason){if(!failed)failed=r;continue;}}
options.push(one);
}
if(!options.length)return failed||finish([]);
return{targets:options[0],options,reason:null};
},
mercyPhaseOK(phase,partial){
if(phase==='main')return!partial;
else if(phase==='partial')return!!partial;
else return true;
},
survivesBeforeHit(hits,head,hpLow){hits=Math.max(1,Math.floor(hits||1));return hits<=1||Math.floor(head||0)<hpLow;},
step(target,hits,dMin,dMax,head){
const hp=target.hp-Math.floor(dMin||0);
const hpLow=target.hpLow-Math.floor(dMax||0);
return{hp,hpLow,fullHits:this.survivesBeforeHit(hits,head,target.hpLow),uncertain:hpLow<=0&&hp>0,dead:hp<=0};
},
hitRejectReason(target,damage,action,sd,step,mainKilled){
if(step){
if(!step.fullHits||action.earlyKill&&!step.dead||sd.random&&!step.dead&&!step.uncertain)return'at_hit_count';
if((step.dead||step.uncertain)&&target.metal)return'metal_chip';
if(action.supTarget&&(step.dead||step.uncertain))return'retarget_kill';
if(!step.dead)return null;
}
if((!action||(step&&sd.numeric))&&damage<target.killFloor)return'kill_damage';
return action&&target.groupIdx!==0&&!mainKilled?'main_first':null;
},
commit(target,step){target.hp=step.hp;target.hpLow=step.hpLow;if(step.dead)target.alive=false;}
});
SKILL_DB.forEach(s=>SolverActionGate.targetKind(s));
function solverEggCanBenefit(action,targets,damage,fource,mainOnly){
const sk=action.at>0&&lookupSkill(action.id);
if(!solverEggDamageAction(action,sk)||fource&&sk.el)return false;
return targets.some((t,i)=>{
if(!t||t.count===0||mainOnly&&t.groupIdx!==0)return false;
const hex=t.hex||t;
return!(solverFieldMetal&&isMetalHex(hex))&&solverMayHit(action,sk,t,t.groupIdx===undefined?i:t.groupIdx)&&(!damage||!!damage[hex]&&damage[hex].min>0);
});
}
function solverEquipChoices(id,hexId,block){
const sk=lookupSkill(id),opts=[],field=_solverFieldHexes&&_solverFieldHexes[0]===hexId?_solverFieldHexes:[hexId,...(_solverFieldHexes||[])],add=(equip,note=WEAPON_META[equip].note)=>opts.push({equip,note});
if(!sk.dmg)for(const hex of field){
const mon=!(solverFieldMetal&&isMetalHex(hex))&&MONSTER_DB[hex];
if(!mon||mon.s[4]>0&&block)continue;
for(const eq of SOLVER_TYPE_WEAPONS[mon.t]||[])if(solverWeaponCompatible(sk,eq)&&solverTypeMul(sk,eq,mon,true)>1)add(eq,'('+eq+')');
}
if(sk.blk===1&&sk.antiBlk!==false&&solverFieldBlock(field)>0)for(const eq of SOLVER_KIND_WEAPONS.antiBlk)if(solverWeaponCompatible(sk,eq))add(eq);
if(sk.blk===1&&solverFieldMetal&&field.some(isMetalHex)&&SOLVER_KIND_WEAPONS.metal.some(eq=>solverWeaponAddsPlus1(sk,eq))){
if(SolverActionGate.targetKind(sk)!=='S'){
for(const eq of SOLVER_KIND_WEAPONS.metal)if(!(METAL_ONLY_WEAPONS.has(eq)&&opts.some(o=>METAL_ONLY_WEAPONS.has(o.equip)))&&solverWeaponCompatible(sk,eq))add(eq);
}else if(!isMetalHex(hexId))for(const row of METAL_PADDING)if(row[5]===sk.id&&weaponMetaValue(row[3],'metal'))add(row[3]);
}
if(!opts.length)return opts;
const seen=new Set();
return opts.filter(o=>{if(seen.has(o.equip))return false;seen.add(o.equip);const w=WEAPON_META[o.equip];return!(w.generic&&w.cat===sk.weapon);});
}
function actionAtUnstable(action,minDmg,maxDmg){
if(minDmg!==0||maxDmg!==0)return action.at>0&&!(minDmg>0)&&maxDmg>0;
const sk=lookupSkill(action.id);
if(isSolverNonDamageRemoval(action)||SolverActionGate.ally.includes(SolverActionGate.targetKind(sk)))return false;
return!Number.isFinite(sk.miss)||sk.miss!==action.at;
}
let solverRankOnce=solverRunSecond;
const solverOrder={
numberDesc:(a,b)=>b-a,
at:(a,b)=>b.at-a.at,
length:(a,b)=>a.length-b.length,
index:(a,b)=>a.index-b.index,
low:(a,b)=>a.lo-b.lo,
agi:(a,b)=>b.agi-a.agi,
prioritySwap:(a,b)=>b.rep-a.rep||b.mul-a.mul,
encounter:(a,b)=>{
const x=a.supports,y=b.supports;
return x.length-y.length||x.length&&(x[0].index-y[0].index||x.length>1&&x[1].index-y[1].index)||0;
},
egg:(fin,slots)=>{
const chips=x=>Object.keys(x).filter(ci=>+ci!==fin).length;
return(a,b)=>{
const diff=chips(a)-chips(b);
if(diff||!slots)return diff||(b[fin]||1)-(a[fin]||1);
for(let i=slots.length-1;i>=0;i--){
const ci=slots[i],mul=(b[ci]||1)-(a[ci]||1);
if(mul)return mul;
}
return 0;
};
},
slots:facts=>(a,b)=>facts.get(a).slots.length-facts.get(b).slots.length,
swap:(a,b)=>a.genericSwap.parts.length-b.genericSwap.parts.length,
layer:(entry,planType,metalFallback)=>{
const{combo,battleProof}=entry;
if(entry.fallbackKind||window._solverFallback||planType!=='kill_all'&&solverMercyIndex(combo)<0||metalFallback)entry.fallback=true;
const rank=getRankOrderValue((battleProof||entry.conditionProof).rating);
return(2-rank)*81+solverOrder.moves(combo);
},
moves:combo=>{
let moves=0;
for(const v of combo)if(v.at>0||isSolverNonDamageRemoval(v))moves++;
return moves*9+combo.length;
},
rank:(v,hexId,chars,vetoed,multi,chip=false)=>{
if(!v||!(v.at>0)||isSolverNonDamageRemoval(v))return 5242879;
const sk=lookupSkill(v.id),eff=actionPlus1(sk,v.equip);
let stats=EXT_STATS,best=0;
if(!chars&&vetoed){
const w=WEAPON_META[v.equip];
stats={};
for(const key of SOLVER_STAT_KEYS)stats[key]=Math.max(_solverStatDomains.get(key).min,solverStatMin(key,0,true)-1);
if(w&&!w.generic&&w.a>=0)stats.atk=Math.min(999,stats.str+w.a);
}
for(let i=0,n=chars?chars.length:1;i<n;i++){
const d=calcSkillDamage(sk,chars?chars[i].stats:stats,hexId,null,eff,v.equip);
const top=d?solverActionDamage(sk,hexId,null,d,SolverActionGate.hits(v),1).max:0;
if(top>best)best=top;
}
const damage=Math.min(1048575,best);
if(chip)return damage;
const id=sk.baseSkillId!==undefined&&weaponMetaValue(v.equip||sk.equip,'fixedDmg')?sk.baseSkillId:v.id;
return(SOLVER_BASIC_SKILLS.includes(id)||solverBasicSkillOf(v)?0:sk.target==='S'?1:multi&&sk.target==='A'?2:3)*1048576+1048575-damage;
},
proof:rows=>(a,b)=>rows[a].buffCount-rows[b].buffCount||solverOrder.swap(rows[a],rows[b])||b-a,
axis:first=>(a,b)=>first[a]-first[b]
};
function solverMetalPadForms(excl,allowEgg){
const out=[];
for(const[jp,en,at,eq,note,id]of METAL_PADDING){
if(!allowEgg&&id===SKILL_ID.おうえん||excl&&excl.has(id))continue;
const sk=lookupSkill(id),hits=getEquipHitCount(sk,eq),mdmg=eq==='miss'?0:metalChipPerHit(sk,eq).max*hits;
const p={id:sk.id,jp,en,at,equip:eq,note,hits,mdmg};
if(!solverRandomLast(p)&&(eq==='miss'||at===0||mdmg>0))out.push(p);
}
return out.sort(solverOrder.at);
}
function solverMetalSupportPads(monGroups,nonMetalSups,chars){
const[first,next]=nonMetalSups;
const supPads=[];supPads.soft=[];
if(nonMetalSups.length===2&&first.hex===next.hex&&first.death===next.death&&METAL_PADDING.every(row=>{
const sk=lookupSkill(row[5]);
return!solverLocksGroup(sk,true)&&!atkDecay(sk);
})){
nonMetalSups=[first];
if(first.count!==next.count)supPads.padOffset=first.count;
}
const reaches=(sk,hex,eq,all)=>{const hits=getEquipHitCount(sk,eq),eff=actionPlus1(sk,eq),need=monHpMin(MONSTER_DB[hex].s[0]),hit=c=>{const r=calcSkillDamage(sk,c.stats,hex,null,eff,eq);return!!r&&solverActionDamage(sk,hex,null,r,hits,1).max>=need;};return need<=0||(all?solverUseStatsEnabled()?chars.every(hit):hit({stats:MIN_STATS}):chars.some(hit));};
const solverMetalPadBounds=all=>{
const set=new Set(),seen=new Set();
for(const row of METAL_PADDING){
const id=row[5];
if(seen.has(id))continue;
seen.add(id);
const sk=lookupSkill(id);
if(sk.target==='S'||sk.target==='G')continue;
if(nonMetalSups.some(g=>reaches(sk,g.hex,row[3],all)))set.add(id);
}
return set;
};
const excludedPads=solverMetalPadBounds(false);
excludedPads.soft=solverMetalPadBounds(true);
const live=nonMetalSups.map(g=>monGroups.indexOf(g));
for(const row of METAL_PADDING){
const sk=lookupSkill(row[5]);
if(row[3]!=='miss'||sk.target!=='S'||sk.ev!==0||!(sk.el>0)||!(sk.at[0]>0)||sk.at[0]===sk.miss)continue;
for(const gi of live){
const hex=monGroups[gi].hex;
if(solverTargetImmuneToElement(sk.el,hex)||reaches(sk,hex,'',true))continue;
(reaches(sk,hex,'')?supPads.soft:supPads).push({id:sk.id,jp:row[0],en:row[1],at:sk.at[0],equip:'',note:'👉',hits:1,mdmg:0,tgtGroup:gi,supTarget:true});
}
}
supPads.sort(solverOrder.at);supPads.soft.sort(solverOrder.at);
return{excludedPads,supPads};
}
function solverResultOrder(hexId,chars){
const rank=e=>solverRankOnce(e,()=>{
const ci=solverChipActionIndex(e.combo,(e.battleProof||e.conditionProof).actionResults,e.finish);
return ci>=0?solverOrder.rank(e.combo[ci],hexId,chars,e.floorDead,false,true):-1;
});
return(a,b)=>rank(a)-rank(b);
}
function readCharStatsFromDom(){
if(!solverUseStatsEnabled())return NEUTRAL_PARTY();
const v=id=>{const el=byId(id);return el?(el.validity&&el.validity.badInput?'NaN':el.value):undefined;};
const chars=[1,2,3,4].map(i=>{
const{agi,...stats}=Object.fromEntries(SOLVER_INPUT_FIELDS.map(f=>[f.key,+v('si_'+f.dom+i)]));
const atk=v('si_atk'+i),job=v('si_job'+i);
if(atk!==undefined&&atk.trim()!=='')stats.atkOverride=+atk;
return{stats,agi,lv:parseInt(v('si_t'+i))||99,job:job===undefined||job===''?null:parseInt(job),slot:i};
});
if(!solverConditionPartyDomainOK(chars))throw new RangeError(T('Invalid character stats.','角色能力不合法。','能力値が不正です。'));
return chars.sort(solverOrder.agi);
}
function solverKathwackRates(shown,chars){
const might=Math.max(...chars.map(c=>c.stats.might||0)),baseAcc=Math.min(100,75+Math.max(0,might-200)*25/599);
const multi=shown.length>1||(shown[0]&&shown[0].count>1);
let wipe=1,anyRes=false;
for(const g of shown){
const res=MONSTER_DB[g.hex].s[12],eff=Math.min(100,baseAcc*res/100);
wipe*=Math.pow(eff/100,g.count||1);
if(res<100)anyRes=true;
g.res=res;g.eff=eff;
}
return{might,full:799,baseAcc,multi,wipe,anyRes};
}
let _solverSearchIncomplete=false,_solverSearchLimited=false;
let _solverGoldState=null,_solverVerdictMode=false,_solverResume=null;
let raceMulKills=null;
let solverShared=solverNone;
const SOLVER_STOP={};
let solverWork=0,solverWorkEnd=Infinity,solverTurnEnd=Infinity,solverListEnd=Infinity,solverRankEnd=Infinity,solverShowEnd=Infinity;
let solverSpend=n=>{if((solverWork+=n)>solverWorkEnd)throw SOLVER_STOP;};
let solverRowMax=60e6;
let solverTurnOver=()=>{
solverWorkEnd=Math.min(240e6,solverWork+solverRowMax);
return solverWork>=solverTurnEnd;
};
const solverLimitHit=()=>_solverSearchIncomplete=_solverSearchLimited=true;
let solverListed=[],solverListedRoot=[],solverListFull=false;
let solverListLast=Infinity;
let solverListOver=()=>(solverWork+=3)>solverListEnd&&solverLimitHit();
let solverListKeep=c=>{
solverWork+=35;
const n=c.length,all=solverListed[n]=(solverListed[n]||0)+1,own=solverListedRoot[n]=(solverListedRoot[n]||0)+1;
return all<=1e5||own<=30||!solverLimitHit();
};
let solverListStart=()=>{
solverListed=[];solverListedRoot=[];solverListFull=false;
solverListEnd=solverWork+Math.min(20e6,(240e6-solverWork)/2);
solverListLast=solverListEnd+10e6;
};
let solverListRoot=n=>{
solverListedRoot=[];solverListFull=false;
solverListEnd=Math.max(solverListEnd,Math.min(solverListLast,solverWork+10e6/n));
};
let solverListGuard=(visit,stop)=>[(combo,...rest)=>{if(solverListKeep(combo))visit(combo,...rest);else solverListFull=true;},(pair,held)=>solverListFull||solverListOver()||stop(pair,held)];
solverKillerSkip=(action,hex,sk,eq,repSk)=>{
const mon=MONSTER_DB[hex],weapon=SOLVER_WEAPON_INFO[eq];
const elem=sk.el?mon.s[sk.el]:100,repElem=repSk.el?mon.s[repSk.el]:100;
return weapon&&!repSk.dmg&&!METAL_ONLY_WEAPONS.has(eq)&&
(sk.mul||1)<=(repSk.mul||1)&&solverTypeMul(sk,action.equip,mon)<=solverTypeMul(repSk,eq,mon)&&
elem>=0&&elem<=repElem&&actionPlus1(sk,action.equip)<=actionPlus1(repSk,eq);
};
function buildSolverDamageOrders(action,sk,hits,actor,hexes,last,fEls){
const orders=[],eff=fEls&&actionPlus1(sk,action.equip);
for(let n=1;n<=last;n++){
const dmg={},dmgF=fEls?{}:null;
for(const hex of hexes){
const metal=solverFieldMetal&&isMetalHex(hex);
const hit=skillDamagePerHit(sk,action.equip,hex,actor.stats,null,n,metal);
const row=dmg[hex]=solverActionDamage(sk,hex,null,hit,hits,1);
if(!hit.none)row.hit=hit;
if(!fEls)continue;
if(metal)dmgF[hex]=dmg[hex];
else{
const lit=calcSkillDamage(sk,actor.stats,hex,fEls,eff,action.equip,n);
if(lit)(dmgF[hex]=solverActionDamage(sk,hex,fEls,lit,hits,1)).hit=lit;
else dmgF[hex]=row;
}
}
orders.push({dmg,dmgF});
}
return orders;
}
function trimGroups(groups,max){
const out=groups.slice();
let total=out.reduce((s,v)=>s+v,0),changed=true;
while(total>max&&changed){
changed=false;
for(let g=0;g<out.length&&total>max;g++){
const excess=total-max,remove=Math.min(excess>=12?4:excess>=9?3:excess>=6?2:1,out[g]-(g===0?1:0));
if(remove>0){out[g]-=remove;total-=remove;changed=true;}
}
}
return out;
}
function enumerateEncounterOutcomes(model){
if(!model)return[];
const{hex,max,mainMin,mainMax,supportPool,denominator,branches}=model;
const outcomes=new Map(),pMain=1/(mainMax-mainMin+1);
const add=(mainRaw,supports,counts,probability)=>{
if(!(probability>0))return;
const[M,...remaining]=trimGroups([mainRaw,...counts],max);
const survivors=supports.map((s,i)=>({...s,count:remaining[i]})).filter(s=>s.count>0).sort(solverOrder.index);
const kind=['A','B','C'][survivors.length];
const key=kind==='A'?'A_'+M:kind==='B'?'B_'+survivors[0].hex+'_'+M+'_'+survivors[0].count:'C_'+survivors[0].hex+'_'+survivors[0].count+'_'+survivors[1].hex+'_'+survivors[1].count+'_'+M;
const existing=outcomes.get(key);
if(existing){existing.probability+=probability;return;}
const group=(id,count,isMain)=>({hex:id,count,death:MONSTER_DB[id].s[12],isMain});
const monGroups=[group(hex,M,true),...survivors.map(s=>group(s.hex,s.count,false))];
outcomes.set(key,{supports:survivors,monGroups,total:groupTotal(monGroups),probability});
};
for(let m=mainMin;m<=mainMax;m++){
add(m,[],[],pMain*branches[0]);
if(!(denominator>0))continue;
if(branches[1]>0)for(const a of supportPool){
const p=pMain*branches[1]*a.weight/denominator/(a.max-a.min+1);
for(let n=a.min;n<=a.max;n++)add(m,[a],[n],p);
}
if(branches[2]>0)for(const a of supportPool)for(const b of supportPool){
const p=pMain*branches[2]*(a.weight/denominator)*(b.weight/denominator)/((a.max-a.min+1)*(b.max-b.min+1));
for(let na=a.min;na<=a.max;na++)for(let nb=b.min;nb<=b.max;nb++)add(m,[a,b],[na,nb],p);
}
}
return[...outcomes.values()].sort(solverOrder.encounter);
}
const solverGoldFound=()=>{const g=_solverGoldState;return!!(g&&g.gold);};
const solverOrangeOpen=()=>!_solverGoldState||(!!_solverGoldState.orange&&!_solverGoldState.gold);
function solverVerdictGold(stop,proof){return!!(stop&&proof&&proof.rating==='gold');}
function solverResultVerdict(result){
if(!result||result.renderError||result.needsKillAll||result.needsBlockFallback)return null;
const s=result.solvable;
return s===true?true:s===null&&result.limited?'limit':s===false&&!result.incomplete?false:null;
}
function solverBatShift(prev,next,costs,high,mixed,single){
for(const at of costs){
const offset=at>>>5,bits=at&31,end=Math.min(high,next.length-offset);
const mark=mixed&&!single.has(at);
for(let w=0;w<end;w++){
const v=prev[w];
if(!v)continue;
const i=w+offset,lo=v<<bits;
next[i]|=lo;
if(mark)mixed[i]|=lo;
if(bits&&i+1<next.length){
const hi=v>>>(32-bits);
next[i+1]|=hi;
if(mark)mixed[i+1]|=hi;
}
}
}
}
function solverBatUniqueCosts(table,sum){
if(sum>=table.size)return false;
const costs=table.ats||table.singles,picked=[];
let only=null,multiple=false;
const visit=(start,slots,left)=>{
if(!slots){
if(left===0){if(only)multiple=true;else only=picked.slice();}
return;
}
if(start>=costs.length||left<slots*costs[costs.length-1])return;
for(let i=start;i<costs.length&&!multiple;i++){
const at=costs[i];
if(at*slots<left)break;
if(at>left)continue;
picked.push(at);visit(i,slots-1,left-at);picked.pop();
}
};
visit(0,table.slots,sum);
return multiple||table.ats&&only&&only.some(at=>!table.singles.includes(at))?null:only||false;
}
const solverBatDamageRow=(at,table,monsters)=>{
const row=[];
for(const hex of monsters){
const first=monsters.indexOf(hex);
if(first<row.length){row.push(row[first]);continue;}
let upper=0;
for(const f of table.forms.get(at)){
if(f.miss)continue;
const sk=f.sk,d=sk.dmg,scale=MONSTER_DB[hex].s[sk.el];
if(!d||!d.rises||!sk.el||!(scale>=0)||sk.at[1]||sk.hitRange||getHits(sk,true)!==1)return null;
const hit=skillDamagePerHit(sk,'',hex,EXT_STATS,null,1,false);
if(hit.none||!Number.isFinite(hit.max))return null;
upper=Math.max(upper,hit.max);
}
row.push(upper);
}
row.max=Math.max(...row);
return row;
};
function solverBatDamageFits(costs,table,monsters){
const remaining=monsters.map(hex=>monHpMin(MONSTER_DB[hex].s[0]));
if(!remaining.every((hp,i)=>Number.isFinite(MONSTER_DB[monsters[i]].s[0])&&hp>0))return true;
const actions=[];
let total=0;
for(const at of costs){
const row=solverBatDamageRow(at,table,monsters);
if(!row)return true;
total+=row.max;
actions.push(row);
}
if(total<remaining.reduce((sum,h)=>sum+h,0))return false;
actions.sort((a,b)=>b.max-a.max);
const allocate=(slot,left)=>{
if(!left)return true;
if(actions.length-slot<left)return false;
const row=actions[slot];
let useful=false;
for(let i=0;i<remaining.length;i++)if(remaining[i]>0&&row[i]>0){
useful=true;
const hpBefore=remaining[i];
remaining[i]-=row[i];
if(allocate(slot+1,left-(remaining[i]<=0)))return true;
remaining[i]=hpBefore;
}
return!useful&&allocate(slot+1,left);
};
return allocate(0,remaining.length);
}
function solverBatStructureFeasible(table,sum,monsters,chars){
const points=chars&&chars.map(c=>c.stats);
const reach=(sk,hex)=>{
const r={zero:false,hit:false};
const stat=solverConditionStatKeys(sk)[0];
const ends=!points&&sk.dmg&&sk.dmg.rises&&(!sk.el||MONSTER_DB[hex]&&MONSTER_DB[hex].s[sk.el]>=0);
for(let v=points||!stat?0:solverStatMin(stat),last=!stat?0:points?points.length-1:999;v<=last&&!(r.zero&&r.hit);v++){
const d=skillDamagePerHit(sk,'',hex,!stat?null:points?points[v]:{...EXT_STATS,[stat]:v},null);
if(d.none||!Number.isFinite(d.min)||!Number.isFinite(d.max))r.zero=r.hit=true;
else if(d.max===0)r.zero=true;
else if(d.min>0)r.hit=true;
if(ends&&d.max>=0&&v<last)v=last-1;
}
return r;
};
const hits=monsters.map(()=>[]),spare=[];
for(const at of table.singles){
let usable=false;
for(let m=0;m<monsters.length;m++){
let hit=false;
for(const f of table.forms.get(at)){
const r=reach(f.sk,monsters[m]);
if(f.miss?r.zero:r.hit){usable=true;if(!f.miss){hit=true;break;}}
}
if(hit)hits[m].push(at);
}
if(usable)spare.push(at);
}
const words=(table.size+31)>>>5;
let prev=new Uint32Array(words),next=new Uint32Array(words),high=0;
prev[0]=1;
for(let slot=0;slot<table.slots;slot++){
const costs=slot<hits.length?hits[slot]:spare;
next.fill(0);
solverBatShift(prev,next,costs,(high>>>5)+1);
[prev,next]=[next,prev];
if(!costs.length)break;
high+=costs[0];
}
if(monsters.length>table.slots||!(prev[sum>>>5]&(1<<(sum&31))))return false;
if(solverFieldMetal||!spare.length)return true;
const costs=solverBatUniqueCosts(table,sum);
return!costs||solverBatDamageFits(costs,table,monsters);
}
const solverBatElements=[...new Set(SKILL_DB.filter(sk=>sk.dmg&&sk.el&&sk.miss>0).map(sk=>sk.el))];
function solverHexImmune(hex){
let immune=0;
for(let i=0;i<solverBatElements.length;i++)if(solverTargetImmuneToElement(solverBatElements[i],hex))immune|=1<<i;
return immune;
}
function solverFieldATBudget(table,groups,metal){
let count=0,total=0,largest=0,hit=0,zero=0;
for(const g of groups){
const n=g.count;
total+=n;largest=Math.max(largest,n);
if(metal&&isMetalHex(g.hex)){count+=n;continue;}
const immune=solverHexImmune(g.hex);
hit|=~immune;zero|=immune;
}
if(count>table.slots)return new Uint32Array(0);
if(count)zero=-1;
const costs=[];
if(count===total){
for(const v of solverMetalPadForms(null,false))if(v.at>0&&!costs.includes(v.at))costs.push(v.at);
}else for(const[at,forms]of table.forms)if(at>0&&forms.some(f=>{
if(!f.miss&&f.sk.target==='G'&&f.sk.at[1]>0&&at>solverATForCount(f.sk.at[0],f.sk.at[1],largest))return false;
const i=f.sk.dmg&&f.sk.miss>0?solverBatElements.indexOf(f.sk.el):-1;
return i<0||(1<<i)&(f.miss?zero:hit);
}))costs.push(at);
const words=(table.size+31)>>>5,start=count*ACT_ISSEN.at;
let reach=new Uint32Array(words);
reach[start>>>5]=1<<(start&31);
for(let slot=count;slot<table.slots;slot++){
const next=reach.slice();
solverBatShift(reach,next,costs,words);
reach=next;
}
return reach;
}
function expandSolverCombos(monCount,fieldShape){
const{groupCounts=_solverGroupCounts,fieldTotal=_solverFieldTotal,maxMonCount=monCount}=fieldShape||{};
const fieldHexes=_solverFieldHexes||[],activeHexes=fieldHexes.filter((hex,gi)=>!groupCounts||groupCounts[gi]>0),eligible=[],late=[];
let forms=solverShared()&&monCount+'|'+maxMonCount+'|'+fieldTotal+'|';
if(forms)for(let gi=0;gi<fieldHexes.length;gi++)forms+=fieldHexes[gi].repeat(groupCounts?groupCounts[gi]:1);
const ready=forms&&solverShared(forms);
for(const entry of SOLVER_ENTRIES){
const sk=lookupSkill(entry.id);
if(ready&&!solverLocksGroup(sk,true)){
const moves=solverShared(forms+'|'+sk.id);
if(moves)(monCount>1&&isSolverRandomTargetSkill(sk)?late:eligible).push(...moves);
continue;
}
const source=sk.baseSkillId===undefined?sk:lookupSkill(sk.baseSkillId);
const first=source.at[0],diff=source.at[1],en=sk.en;
const groups=sk.target==='G'&&groupCounts;
let available=fieldTotal>0?fieldTotal:monCount;
if(!groups&&sk.el&&sk.miss!==first){
let immune=0;
for(let gi=0;gi<fieldHexes.length;gi++)if(solverTargetImmuneToElement(sk.el,fieldHexes[gi]))immune+=groupCounts?groupCounts[gi]:1;
if(immune){
if(sk.miss>0)eligible.push({...makeSolverAction(sk,isHitBased(sk)?1:0),at:sk.miss});
if(immune===(groupCounts?available:fieldHexes.length))continue;
if(groupCounts)available-=immune;
}
}
const out=monCount>1&&isSolverRandomTargetSkill(sk)?late:eligible;
if(sk.id===SKILL_ID['攻撃(全体)']&&maxMonCount<=1)continue;
if(sk.target==='A'||sk.target==='G'){
for(let gi=0;gi<(groups?groups.length:1);gi++){
if(groups&&!(groups[gi]>0))continue;
if(groups&&sk.el&&solverTargetImmuneToElement(sk.el,fieldHexes[gi])){
if(sk.miss>0)eligible.push({...makeSolverAction(sk),at:sk.miss,tgtGroup:gi});
continue;
}
const start=!groups&&diff!==0&&sk.id===SKILL_ID['攻撃(全体)']?2:1;
const end=diff===0?1:groups?groups[gi]:available;
for(let count=start;count<=end;count++){
const action={id:sk.id,jp:entry.jp||sk.jp,en,at:diff===0?first:solverATForCount(first,diff,count),equip:'',note:'',hits:0};
if(diff!==0)action.aoeK=count;
if(groups)action.tgtGroup=gi;
eligible.push(action);
}
}
continue;
}
const hitBased=isHitBased(source),hits=hitBased?getEquipHitCount(source,sk.equip):(source.hit||1);
const base={id:sk.id,jp:entry.jp||sk.jp,en,equip:entry.needle?sk.equip:'',note:entry.needle?WEAPON_META[sk.equip].note:'',needle:entry.needle,needDeath0:entry.needle&&WEAPON_META[sk.equip].needDeath0};
if(hitBased)out.push(...buildSolverExactHitVariants(base,first,diff,hits));
else eligible.push(Object.assign({},base,{at:solverATForCount(first,diff,hits),hits:0}));
if(hitBased&&!sk.equip)for(const equip in WEAPON_META){
if(!weaponMetaValue(equip,'falcon')||!solverWeaponCompatible(sk,equip))continue;
const extraHits=getEquipHitCount(sk,equip);
if(extraHits<=hits)continue;
out.push(...buildSolverExactHitVariants({id:sk.id,jp:entry.jp||sk.jp,en,equip,note:WEAPON_META[equip].note,...(WEAPON_META[equip].needDeath0?{needDeath0:true}:{})},first,diff,extraHits,hits+1));
}
}
if(forms&&!ready){
const made=new Map();
for(const list of[eligible,late]){
for(const v of list)if(!solverLocksGroup(lookupSkill(v.id),true))solverMapEntry(made,v.id,Array).push(v);
}
for(const[id,moves]of made)solverShared(forms+'|'+id,moves);
solverShared(forms,true);
}
if(solverFieldMetal&&!isMetalHex(fieldHexes[0])&&solverMetalCompanionCount()>0)eligible.unshift(ACT_ISSEN);
if(late.length)eligible.push(...late);
solverKeep(eligible,v=>!(v.earlyKill&&solverBasicSkillForAT(v.at))&&
solverMayHit(v,lookupSkill(v.id),v.tgtGroup===undefined?activeHexes:fieldHexes[v.tgtGroup],v.tgtGroup));
return SolverActionGate.representatives(eligible,activeHexes,_solverUseStats&&readCharStatsFromDom,_solverSpare);
}
function solverResumeFirst(pending,floor){
for(const job of pending){
if(floor&&floor(job.combo)>=1)continue;
const proof=job.resume();
if(proof)return{combo:job.combo,best:proof};
}
return null;
}
function solverBatTable(T,round2,after,table){
if(!table){
const forms=new Map(),add=(at,sk,miss)=>solverMapEntry(forms,at,Array).push({sk,miss});
for(const sk of SKILL_DB){
let count;if(!isHitBased(sk))count=T;else if(isSolverRandomTargetSkill(sk)&&sk.hitRange)count=sk.hitRange.max;else count=Math.max(getHits(sk,false),getHits(sk,true),sk.hitRange?sk.hitRange.max:1,sk.hit||1);
for(let n=1;n<=count;n++)add(solverATForCount(sk.at[0],sk.at[1],n),sk,false);
if(Number.isFinite(sk.miss))add(sk.miss,sk,true);
}
const slots=round2?8:4,ats=[...forms.keys()].filter(at=>at>0).sort(solverOrder.numberDesc);
const singles=ats.filter(at=>forms.get(at).every(f=>SolverActionGate.targetKind(f.sk)==='S'&&f.sk.dmg&&solverConditionStatKeys(f.sk).length<=1));
table={forms,slots,ats,singles,size:ats[0]*slots+1};
}
const{ats,slots,size}=table,max=ats[0];
if(after>max*(slots-1))return table;
const single=new Set(table.singles),words=(size+31)>>>5;
const free=new Uint32Array(words),mixed=new Uint32Array(words);
let sums=new Uint32Array(words),next=new Uint32Array(words);
sums[0]=1;
for(let k=0;k<slots;k++){
const high=(k*max>>>5)+1;
for(let w=0;w<high;w++)free[w]|=sums[w];
next.fill(0);
solverBatShift(sums,next,ats,high,k+1===slots?mixed:null,single);
const tmp=sums;sums=next;next=tmp;
}
const open=new Uint8Array(size),full=new Uint8Array(size);
for(let v=0;v<size;v++){
const word=v>>>5,shift=v&31;
open[v]=((free[word]|mixed[word])>>>shift)&1;
full[v]=(sums[word]>>>shift)&1;
}
table.ats=null;table.open=open;table.full=full;
return table;
}
function solverLongBat(T,bat){
if(!Number.isInteger(T)||T<=1)return false;
const{open,full}=solverBatTable(T,false);
return!open[bat]&&!full[bat];
}
function solverBatUnreachable(render,chars){
const{bat,monGroups:groups}=render;
if(!(bat>0))return false;
const total=groupTotal(groups),round=+render.canRound2,monsters=groups.flatMap(g=>Array(g.count).fill(g.hex));
const after=round?bat-solverRound2RemovalCost(total):bat;
const table=solverBatTable(total,round,after);
if(after>=table.size)return true;
if(!table.full){
const first=solverBatUniqueCosts(table,bat),second=after!==bat&&solverBatUniqueCosts(table,after);
if(first===false&&second===false)return true;
if(first!==null&&second!==null&&!chars&&render.metal===false&&
(!first||!solverBatDamageFits(first,table,monsters))&&(!second||!solverBatDamageFits(second,table,monsters)))return true;
solverBatTable(total,round,undefined,table);
}
const open=table.open[bat]||table.open[after];
if(!open&&!table.full[bat]&&!table.full[after])return true;
const metal=render.metal!==false,reach=solverFieldATBudget(table,groups,metal);
if(!(reach[bat>>>5]&(1<<(bat&31))||after>=0&&reach[after>>>5]&(1<<(after&31))))return true;
if(open)return false;
const previous=solverFieldMetal;
solverFieldMetal=metal;
try{
return!(table.full[bat]&&solverBatStructureFeasible(table,bat,monsters,chars)||after!==bat&&table.full[after]&&solverBatStructureFeasible(table,after,monsters,chars));
}finally{solverFieldMetal=previous;}
}
function solverReceiveBatch(progress,batch){
const{remaining,required,parts,reports}=progress;
reports.push(batch.report);
for(const[id,chunk]of batch.chunks){
if(remaining[id]<0)continue;
solverMapEntry(parts,id,Array).push(chunk);
const room=remaining[id];
remaining[id]-=chunk.length;
if(required[id]&&room>0&&remaining[id]<=0)progress.open--;
}
return!progress.open;
}
function solverMemo(store,key,make){return make();}
let solverRemember=solverNoop;
function solverOnceId(v){return lookupSkill(v.id).hiden?v.id:undefined;}
let solverReachedOf=solverNone;
function solverOnceMap(variants){
if(solverMultiPlayerEnabled())return null;
const once=solverReachedOf();
for(const v of variants){
const id=solverOnceId(v);
if(id===undefined)continue;
if(!once)return variants;
solverRemember(once,v,id);
}
return once&&once.size?once:null;
}
let solverOnceOf=solverOnceId;
function solverOnceClash(once,v,list){
if(!once)return 0;
const id=solverOnceOf(v,once);
let n=0;
if(id!==undefined)for(const u of list)if(solverOnceOf(u,once)===id)n++;
return n;
}
const SOLVER_STEP_FATES=[{fullHits:true},{fullHits:true,uncertain:true},{fullHits:true,dead:true,damage:Infinity},{fullHits:true,dead:true,damage:-Infinity},{}];
function solverVariantId(v,intern,equip){
const weapon=equip===undefined?v.equip||'':equip,aim=(v.aoeK===undefined?'':v.aoeK)+'\x1f'+(v.tgtGroup===undefined?'':v.tgtGroup);
return v.id+'\x1f'+(v.at||0)+'\x1f'+weapon+'\x1f'+SolverActionGate.hits(v)+(v.earlyKill?'\x1f1\x1f':'\x1f0\x1f')+aim+
(v.needle?'\x1f1':'\x1f0')+(v.needDeath0?'\x1f1':'\x1f0')+(v.supTarget?'\x1f1':'\x1f0')+(v.metalFirst?'\x1f1':'\x1f0')+(v.priSwap?'\x1f1':'\x1f0')+(v.spare?'\x1f1':'');
}
function solverComboActionSignature(combo,intern=false,parts=false){
if(parts)return combo.map(v=>solverVariantId(v,intern));
let sig='';
for(let i=0;i<combo.length;i++){
if(i)sig+='\x1e';
sig+=solverVariantId(combo[i],intern);
}
return sig;
}
function solverComboFacts(combo,forms,withSlots=true){
if(forms==='plain')return!combo.some(v=>isSolverNonDamageRemoval(v,false,true));
if(typeof forms==='string'){
let n=0;
for(const v of combo)n+=forms==='eggs'?solverEggSource(v):forms==='at'?v.at:v.at||0;
return n;
}
const facts=forms?solverMemo(forms,combo,()=>({sig:solverComboActionSignature(combo,true)})):{};
if(withSlots&&!facts.slots)facts.slots=solverIndicesOf(combo,v=>{const w=WEAPON_META[v.equip];return!!w&&!w.generic;});
return facts;
}
function solverComboSig(combo,forms){return forms?solverComboFacts(combo,forms,false).sig:solverComboActionSignature(combo,true);}
function solverRoundFall(combo,total,bat){return solverRoundCost(combo,total,true)>0?bat>solverComboFacts(combo,'at'):undefined;}
function solverGenericChoices(sk){return['',...SOLVER_KIND_WEAPONS.generic.filter(eq=>solverWeaponCompatible(sk,eq))];}
function solverGenericIds(v){return solverGenericChoices(lookupSkill(v.id)).map(eq=>solverVariantId(v,true,eq));}
const solverSortedSignature=s=>s.split('\x1e').sort().join('\x1e');
function solverGenericCounterpartKeys(combo,sig,slots,results,goldOnly,visit){
let start=0,ci=0;
for(const slot of slots){
const v=combo[slot];
if(results&&weaponMetaValue(v.equip,'pri'))continue;
const ids=solverGenericIds(v);
for(;ci<slot;ci++)start=sig.indexOf('\x1e',start)+1;
const end=sig.indexOf('\x1e',start),prefix=sig.slice(0,start),suffix=end<0?'':sig.slice(end);
for(const id of ids){
const key=prefix+id+suffix;
if(visit){if(visit(key))return true;}
else{
const row=results.get(key);
const before=typeof row==='number'?row%16-1:row&&(!row.best||goldOnly&&row.best.rating==='orange')?row.last:Infinity;
if(before<slot)return before;
}
}
}
return Infinity;
}
function solverGenericSwapSome({combo,parts,forms,single},test){
return solverGenericCounterpartKeys(combo,solverComboSig(combo,forms),parts,null,false,key=>test(single?solverSortedSignature(key):key))===true;
}
function solverGenericSwapSig({combo,forms,single}){
const sig=solverComboSig(combo,forms);
return single?solverSortedSignature(sig):sig;
}
function solverGenericSwapKey({assignmentSearch,T,genericSwapOf},combo,checkHits){
const swap=solverMemo(genericSwapOf,combo,()=>{
const origin=combo.swapOrigin||combo,{forms}=assignmentSearch;
return{parts:solverComboFacts(origin,forms).slots,combo:origin,forms,single:T===1};
});
if(checkHits&&swap.parts.length&&swap.fixedHits===undefined){
swap.fixedHits=swap.parts.every(i=>{
const v=swap.combo[i];
return weaponMetaValue(v.equip,'falcon')&&v.hits>getHits(lookupSkill(v.id),false);
});
}
return swap;
}
function solverGenericSwapBase({combo,single}){
const ids=combo.map(v=>solverVariantId(v,true,'*'));
return(single?ids.sort():ids).join('\x1e');
}
function solverGenericSwapRank(swap,ranks,rank,best){
if(best===undefined){
best=swap.parts.length?0:-1;
if(best===0&&ranks.size&&ranks.has(solverGenericSwapBase(swap)))solverGenericSwapSome(swap,key=>(best=Math.max(best,ranks.get(key)||0))===2);
}
if(rank!==undefined&&(best>0||rank>0)){
const key=solverGenericSwapSig(swap);
ranks.set(key,Math.max(ranks.get(key)||0,best,rank));
ranks.set(solverGenericSwapBase(swap),0);
}
return best;
}
function buildSolverEggAssignments(combo,options={},accept){
const{assign,chars,forcedAssign,eggTargets,eggCIs=solverIndicesOf(combo,solverEggSource)}=options;
if(!eggCIs.length)return accept?accept(forcedAssign||null):[{eggAssign:forcedAssign||null,eggTargets:{}}];
const dmgCIs=options.dmgCIs||(combo.some(v=>v.metalFirst)?[combo.length-1]:solverIndicesOf(combo,v=>solverEggDamageAction(v)));
const forced=forcedAssign!==undefined,keys=forced&&forcedAssign&&Object.keys(forcedAssign);
if(forced&&(!keys||keys.some(ci=>!dmgCIs.includes(+ci)||!TENSION.some(t=>t.mul===forcedAssign[ci]))))return accept?false:[];
const reach=eggCIs.map(egg=>dmgCIs.filter(ci=>(!eggTargets||eggTargets[egg]===undefined||eggTargets[egg]===ci)&&solverEggCanReach(combo,egg,ci,assign,chars)));
const results=[],counts={},targets={};
const recurse=idx=>{
if(idx===eggCIs.length){
const eggAssign={};
for(const ci in counts)eggAssign[ci]=getTensionTier(counts[ci]).mul;
if(forced&&(keys.length!==Object.keys(eggAssign).length||keys.some(ci=>eggAssign[ci]!==forcedAssign[ci])))return false;
if(accept)return accept(eggAssign);
if(eggCIs.length>1&&results.some(row=>dmgCIs.every(ci=>eggCIs.reduce((n,i)=>n+(row.eggTargets[i]===ci),0)===(counts[ci]||0))))return false;
results.push({eggAssign,eggTargets:{...targets}});
return forced;
}
const egg=eggCIs[idx];
for(const ci of reach[idx]){
const count=(counts[ci]||0)+1;
if(forced&&getTensionTier(count).mul>(forcedAssign[ci]||1))continue;
counts[ci]=count;targets[egg]=ci;
if(recurse(idx+1))return true;
if(--counts[ci]===0)delete counts[ci];
}
return false;
};
const found=recurse(0);
if(accept)return found;
if(results.length>1){
const compare=solverOrder.egg(dmgCIs[dmgCIs.length-1],dmgCIs);
results.sort((a,b)=>compare(a.eggAssign,b.eggAssign));
}
return results;
}
const tableOf=(orders,i,on)=>{const row=orders[Math.min(i,orders.length-1)];return on&&row.dmgF||row.dmg;};
function solverWeaponPurposeOK(action,sk,targets,hit,assign,ci,chars,requirements,sd,on){
const eq=action.equip,basic=!eq||eq==='miss'||weaponMetaValue(eq,'falcon');
if(basic&&!(sk&&sk.metal)||weaponMetaValue(eq,'fixedDmg'))return true;
const effect=sk?actionPlus1(sk,eq):0;
if(basic&&!effect)return true;
const plusTerms=effect&&requirements?[]:null,seen=plusTerms&&new Set();
const only=METAL_ONLY_WEAPONS.has(eq);
let plusNeeded=false,metalNeeded=false,valid,requiresPlus=!!(effect&&sk.metal);
if(effect){
for(let i=0;i<targets.length;i++){
const t=targets[i];
if(solverFieldMetal&&isMetalHex(t.hex)){plusNeeded=metalNeeded=true;if(only)continue;break;}
const row=sd&&tableOf(sd.orders,i,on)[t.hex];
if(sd)hit=row&&row.hit;
if(only&&!hit){plusNeeded=false;break;}
if(!hit||!(hit.plus1Eff>0))continue;
if(hit.min>0&&hit.min<=hit.plus1Eff)plusNeeded=true;
if(requirements&&!seen.has(row)){seen.add(row);plusTerms.push({hex:t.hex,order:i+1,part:'hitmin',op:'le',rhs:hit.plus1Eff});}
else if(!requirements&&plusNeeded&&!only)break;
}
if(requiresPlus&&!plusNeeded)return false;
}
if(only){
valid=plusNeeded;
requiresPlus=true;
}
else if(basic)valid=true;
else{
if(action.priSwap||weaponMetaValue(eq,'pri')&&!(sk&&sk.pri)){
const moved=!!assign&&solverUseStatsEnabled()&&!(_solverFieldHexes&&solverFieldMetal)&&solverOutrunsLater(assign,ci,chars);
if(action.priSwap||moved)valid=moved;
}
if(valid===undefined){
if(sk.blk!==0&&solverActionAntiBlock(action)&&targets.some(t=>MONSTER_DB[t.hex].s[4]>0))valid=true;
else if(targets.some(t=>!(solverFieldMetal&&isMetalHex(t.hex))&&solverTypeMul(sk,eq,MONSTER_DB[t.hex],true)>1))valid=true;
else{valid=solverWeaponAddsPlus1(sk,eq)&&!(solverFieldMetal&&isMetalExecutionAction(action))&&plusNeeded;requiresPlus=true;}
}
}
const terms=valid&&requiresPlus&&!metalNeeded&&plusTerms;
if(terms)requirements.push(terms);
return valid;
}
var solverDamageOrders=buildSolverDamageOrders;
function solverActionDamageOrders(action,sk,hits,actor,hexes,total,fEls){
if(fEls)fEls=weaponMetaValue(action.equip,'fixedDmg')?null:getFourceEls(sk,fEls,true);
const last=atkDecay(sk)?Math.min(total,5):1;
return solverDamageOrders(action,sk,hits,actor,hexes,last,fEls);
}
function solverReplayOrders(skillDmg,combo,uniqueHexes,total,fEls,evaluation,assign){
const{field}=evaluation;
let positional=total===uniqueHexes.length;
if(!positional&&evaluation.runs){
const shared=combo.length>4&&!solverFieldMetal&&!fEls&&_solverGoldState&&_solverGoldState.mode==='main'&&
_solverGoldState.walk&&!_solverGoldState.walk.longBat&&combo[combo.length-1].id===SKILL_ID.みのがす&&
skillDmg.every((sd,i)=>combo[i].id===SKILL_ID.みのがす||sd.tgt==='S'&&!sd.random&&!solverLocksGroup(sd.sk,true)&&combo[i].tgtGroup===undefined);
if(!shared)positional='group';
}
for(let ci=skillDmg.length-1;ci>=0;ci--){
const sd=skillDmg[ci];
if(field)sd.orders=field.path[ci][assign[ci]].orders;
if(!positional&&(combo[ci].tgtGroup!==undefined||solverLocksGroup(sd.sk,true)))positional='group';
sd.positional=positional;sd.decay=!!atkDecay(sd.sk);
if(sd.decay)positional=true;
}
return(ci,sd=skillDmg[ci])=>sd.orders||(sd.orders=solverActionDamageOrders(combo[ci],sd.sk,sd.hits,sd.actor,uniqueHexes,total,fEls));
}
function solverReplayDamage(sd,hex,row,els,mul,lv){
if(row&&mul===1)return row;
return solverActionDamage(sd.sk,hex,els,row&&row.hit||{min:0,max:0},sd.hits,mul,lv);
}
function solverReplaySignature(run,combo,instances,inlineFource,skillDmg){
const keys=[],ends=[],tape=run.tape,top=[],bottom=[];
for(let ci=0,p=0;ci<combo.length;ci++){
const v=combo[ci],egg=solverEggSource(v),mercy=v.id===SKILL_ID.みのがす;
if(egg||inlineFource&&v.id===inlineFource.id){
const code=ci+(egg?':e':':f');
keys.push(code);ends.push(code);continue;
}
const start=tape[p++]+(mercy?':m:':':d:'),n=tape[p++],a=[],b=[];
for(let j=0;j<n;j++){
const k=tape[p++],t=instances[k],prefix=(t.groupIdx===0?'M':'S')+':'+t.hex+':'+t.death+':';
const hp=top[k]===undefined?t.hp:top[k],low=bottom[k]===undefined?t.hpLow:bottom[k];
a.push(prefix+hp+':'+low);b.push(prefix+low+':'+low);
top[k]=tape[p++];bottom[k]=tape[p++];p++;
}
if(n>1&&!skillDmg[ci].decay){a.sort();b.sort();}
keys.push(start+a.join(','));ends.push(start+b.join(','));
}
return keys.join(';')+'>'+ends.join(';');
}
function solverReplayPlan(phase,combo,skillDmg,lastCI,mercyFinal,killTargets,total,hasFource,evaluation){
const route=_solverUseStats&&phase==='kill'&&evaluation.field&&lastCI>=4&&!mercyFinal?evaluation.field:null;
const off=!_solverUseStats&&!solverFieldMetal&&!(raceMulKills&&raceMulKills.c===combo);
const removal=off&&evaluation.runs&&total>1&&
(phase==='main'&&mercyFinal&&_solverGoldState.walk&&!_solverGoldState.walk.longBat||phase==='kill'&&killTargets.some(t=>t.death===0))&&
Number.isInteger(evaluation.bat)?solverRoundFall(combo,total,evaluation.bat):undefined;
const leaveAll=mercyFinal&&phase==='main'&&!hasFource&&off&&killTargets[0].count===1;
const fin=skillDmg[lastCI],barrel=!_solverUseStats&&total>1&&!!fin&&fin.numeric&&!fin.random&&(fin.tgt==='A'||fin.tgt==='G');
return{route,leaveAll,barrel,removal};
}
function solverReplayAlive(s,ci,lastCI,sd){
const alive=s.allAlive?s.sim:s.sim.filter(i=>i.alive);
return _solverUseStats&&ci===lastCI&&alive.length>1&&sd.tgt==='S'?null:alive;
}
function solverReplayState(instances,eggAssign,inlineFource,hasFource,describe,inspect,traced){
return{sim:instances.map((inst,index)=>({index,hex:inst.hex,groupIdx:inst.groupIdx,death:inst.death,hp:inst.hp,hpLow:inst.hpLow,killFloor:inst.killFloor,alive:true,hist:0,top:inst.hp})),numericKills:eggAssign||inlineFource?[]:null,eggBenefited:eggAssign?[]:null,fourceBenefited:inlineFource?[]:null,tape:describe||inspect?[]:null,trace:traced?[]:null,r1Removal:false,actualAT:0,fourceOn:!inlineFource&&hasFource,
mainKilled:false,lastMainKill:-1,weakKill:-1,companionKilled:false,allAlive:true,fallbackKind:undefined};
}
let solverRejectAtOnce=solverNone;
function solverForkPush(forks,ci,k,fork,picked,s,branch){
forks.push({ci,option:k,prior:fork});
return branch;
}
function solverReplayChoices(combo,skillDmg,blockRule,assign,chars,stepOf,stepReason,lastCI,ordersOf,barrel,lit){
const fin=skillDmg[lastCI];
const rejectedAtOnce=solverRejectAtOnce(combo,blockRule,assign,chars,stepOf,stepReason,lastCI);
const lean=(picked,alive,sd,ci,on,mul,lv)=>{
const options=picked.options;
for(const o of options){const step=stepOf(o[0],sd,ci,0,on,mul,lv);if(step.dead||step.uncertain)return picked;}
const hit=fin.tgt==='G'?SolverActionGate.targets(alive,combo[lastCI],fin,'aim'):alive;
ordersOf(lastCI,fin);
const need=options.map(o=>{
const t=o[0],pos=hit.indexOf(t);
if(pos<0)return null;
const row=tableOf(fin.orders,pos,lit)[t.hex];
return{top:t.top,d:row?row.min:0};
});
const order=options.map((o,i)=>i).sort((i,j)=>{
const a=need[i],b=need[j];
if(!a||!b)return a?-1:b?1:i-j;
return(a.d>0&&b.d>0?b.top*a.d-a.top*b.d:(a.d>0)-(b.d>0))||i-j;
});
if(!order[0])return picked;
const list=order.map(i=>options[i]);
return{targets:list[0],options:list,reason:null};
};
return(picked,ci,sd,on,mul,lv,alive,s,forks,fork)=>{
const trace=s.trace;
if(barrel&&ci<lastCI&&sd.numeric)picked=lean(picked,alive,sd,ci,on,mul,lv);
if(fork&&ci<=fork.ci){
while(fork&&fork.ci>ci)fork=fork.prior;
if(fork&&fork.ci===ci)picked.targets=picked.options[fork.option];
return picked;
}
let branch;
let first=0;
if(rejectedAtOnce&&_solverUseStats&&!trace&&ci<lastCI){
while(first+1<picked.options.length&&rejectedAtOnce(picked.options[first],ci,sd,on,mul,lv,s.mainKilled))first++;
if(first){if(s.lastMainKill>=0)forks.kills.push(s.lastMainKill);picked.targets=picked.options[first];}
}
for(let k=picked.options.length-1;k>first;k--){
if(rejectedAtOnce&&!trace&&rejectedAtOnce(picked.options[k],ci,sd,on,mul,lv,s.mainKilled)){if(s.lastMainKill>=0)forks.kills.push(s.lastMainKill);continue;}
branch=solverForkPush(forks,ci,k,fork,picked,s,branch);
}
return picked;
};
}
function solverReplayFates(fates,ci,index,ahead,target,mainKilled,stepReason){
return SOLVER_STEP_FATES.map(fate=>!!stepReason(ci,target,fate,mainKilled,ahead));
}
let solverRepeatSkip=solverFalse;
function solverReplayRuns(minRuns,assigns,play,repeats){
return i=>{
if(minRuns[i])return minRuns[i];
const{eggAssign}=assigns[i];
const pending=[];pending.kills=[];
if(repeats)pending.chips=new Set();
const list=[play(eggAssign,null,pending)];
list.kills=pending.kills;
list.more=()=>{
while(pending.length){
const fork=pending.pop();
if(repeats&&solverRepeatSkip(repeats,pending,fork.ci,fork.targets[0],fork.st,false,eggAssign&&eggAssign[fork.ci]))continue;
const run=play(eggAssign,fork,pending);
if(run){list.push(run);return true;}
}
return false;
};
return minRuns[i]=list;
};
}
function solverPreferredEggs(lows,assigns,i,k){
const cmp=solverOrder.egg(k),preferred=[],a=assigns[i].eggAssign;
for(let j=i+1;j<assigns.length;j++)if(assigns[j].eggAssign&&cmp(assigns[j].eggAssign,a)<0)preferred.push(j);
return preferred.sort((x,y)=>cmp(assigns[x].eggAssign,assigns[y].eggAssign));
}
function solverEquivalentSlots(combo,bases,prev,slots,metal,pri){
let lead=0,first=0;
for(let i=0,n=slots?slots.length:combo.length;i<n;i++){
const s=slots?slots[i]:i,v=combo[s];
const base=bases[i]=metal?v.id+'|'+(v.equip||'')+'|'+(v.hits||0)+'|'+v.at+'|'+(v.tgtGroup!==undefined?v.tgtGroup:''):
solverVariantId(v);
let at=i-1;
while(at>=0&&bases[at]!==base)at--;
prev[i]=!slots?at:at<0?0:prev[at]|1<<at;
if(pri&&pri[s]){lead|=1<<i;if(pri[s]===2)first|=1<<i;}
}
if(slots){prev.lead=lead;prev.first=first;}
return prev;
}
function solverSwapKey(c,ordered,raw){
const moves=[],fixed=[];
for(const v of c){
const id=solverVariantId(raw&&v.needDeath0?{...v,needDeath0:undefined}:v,true,raw?'':undefined);
if(ordered||v.at>0)moves.push(id);
if(!ordered)fixed.push(v.at>0?'':id);
}
if(!ordered)moves.sort().push(...fixed);
return moves.join('\x1d');
}
function solverSwapIndex(context,ordered){
const{combos,whole,swapped}=context,seen=swapped||{listed:new Map(),raws:whole&&new Map()};
const index=(list,store)=>{for(const c of list)if(c.some(v=>v.priSwap||v.id===SKILL_ID.しっぷうづき))store(c);};
if(whole&&!swapped){
const keep=solverRawKeep(context);
index(whole.filter(c=>(context.multiPlayer||!isMultiTargetOnly(c))&&(!keep||keep(c))),c=>solverMapEntry(seen.raws,solverSwapKey(c,ordered,true),Array).push(c));
}
index(combos,c=>seen.listed.set(solverSwapKey(c,ordered),null));
return seen;
}
function solverSwapListed({listed,raws},c,ordered,hexId){
const key=solverSwapKey(c,ordered),known=listed.get(key);
if(known!==undefined||!raws)return{key,known};
const same=raws.get(solverSwapKey(c,ordered,true));
return{key,known:same&&expandComboEquipVariants(same,hexId).some(x=>solverSwapKey(x,ordered)===key)?null:undefined};
}
function solverEquipOptions(id,hexId,kind){
const result=solverEquipChoices(id,hexId,solverBlockRuleEnabled());
if(!kind)return result;
return result.filter(o=>!!weaponMetaValue(o.equip,'wmul')===(kind==='multiplier'));
}
function solverFormLow(sk,hexId,equip,points,position){
const eff=actionPlus1(sk,equip);
if(!equip&&!sk.dmg&&WEAPON_CAT_META[sk.weapon])equip=solverDefaultEquip(sk);
let value=Infinity;
for(const st of points(equip)){
const d=calcSkillDamage(sk,st,hexId,null,eff,equip,position);
if(!d||!Number.isFinite(d.min)||!Number.isFinite(d.max)||d.max<=0)return 0;
if(d.max<value)value=d.max;
}
return Number.isFinite(value)?value:0;
}
function solverGroupCanonical(combo,groups,stage){
if(!combo){
let species='';
let repeated=false;
for(const group of groups){
const{count}=group;
if(count>1||species.includes('|'+group.hex+':'))repeated=true;
species+=('|'+group.hex+':'+group.death).repeat(count);
}
return repeated?species:null;
}
if(stage){
for(const action of combo){
if(solverLocksGroup(lookupSkill(action.id),true))return null;
if(action.tgtGroup!==undefined)return null;
}
if(stage==='at')return stage+'|'+solverComboActionSignature(combo,true);
const g=_solverGoldState;
return stage+'|'+groups[0].count+'|'+g.mode+'|'+g.walk.planType+'|'+
(+!!g.gold)+(+!!g.below)+(+!!g.orange)+(+_solverSearchLimited)+(+_solverSearchIncomplete)+'|'+solverComboActionSignature(combo,true);
}
const a=groups[1],b=groups[2];
if(!b||a.hex!==b.hex||a.count!==b.count||a.death!==b.death)return true;
const sig=['','',''];
for(const v of combo){
const sk=lookupSkill(v.id);
if(sk.target==='A'?atkDecay(sk):sk.target==='G'&&v.tgtGroup===undefined)return true;
if(v.tgtGroup>0)sig[v.tgtGroup]+=[v.id,v.equip||'',v.at,v.hits||0,v.aoeK].join('|')+'\x1e';
}
if(sig[1]===sig[2])return true;
return solverSortedSignature(sig[1])>=solverSortedSignature(sig[2]);
}
function solverElementWhiffCount(el,targets,grouped,fourceEls){
if(!el&&!fourceEls)return 0;
let count=0;
for(const t of targets)if(solverTargetImmuneToElement(el,t.hex,true,fourceEls))count+=t.count||1;
return count;
}
let solverStructureGroupsOf=groups=>{
const metalGroup=[],groupMax=[],groupBlocks=[];
let room=0,peak=0,openOther=0,openMetal=0,guardedOther=0,guardedMetal=0,largest=0,metalAlive=0;
for(const t of groups){
const stats=MONSTER_DB[t.hex].s,metal=solverFieldMetal&&isMetalHex(t.hex),blocked=stats[4]>0,count=t.count||0;
const hp=monHpMin(stats[0]);
room+=count*(hp-1);
peak=Math.max(peak,hp);
metalGroup.push(metal);groupMax.push(count);groupBlocks.push(blocked&&!metal);
if(metal)metalAlive+=count;
if(count<=0)continue;
largest=Math.max(largest,count);
if(blocked){if(metal)guardedMetal+=count;else guardedOther+=count;}
else if(metal)openMetal+=count;else openOther+=count;
}
return{metalGroup,groupMax,groupBlocks,metalAlive,openOther,openMetal,guardedOther,guardedMetal,largest,room,peak};
};
function solverEdgeLimits({damage,can,hit,random},targets,actors){
let must=0,end=can;
for(let i=0;i<targets.length;i++){
const d=damage[i];
if(!d)continue;
const t=targets[i];
if(d.head>=t.hpLow)return{damage,can,hit,random,must:-1,end,sure:0};
if(d.chip>=t.hpLow)must|=1<<i;
if(SolverActionGate.hitRejectReason(t,d.min))end&=~(1<<i);
}
let sure=end;
if(actors)for(let bits=end;bits;bits&=bits-1){
const i=31-Math.clz32(bits&-bits);
if(SolverActionGate.hitRejectReason(targets[i],damage[i].kill))sure&=~(1<<i);
}
return{damage,can:actors?end:can,hit,random,must,end,sure};
}
function solverEdgeNext(must,sure,mask,main,closed){
let next=0;
if(must<0||closed||must&~sure)return next;
for(let take=sure;;take=(take-1)&sure){
if(take!==mask&&(take&must)===must&&SolverActionGate.fall(mask,take,main))next|=1<<(mask^take);
if(!take)break;
}
return next;
}
let solverRoom=new Int32Array(262144),solverRoomUsed=0;
let solverRangeSpace=size=>{
if(solverRoomUsed+size>solverRoom.length){solverRoom=new Int32Array(2*(solverRoomUsed+size));solverRoomUsed=0;}
return solverRoom.subarray(solverRoomUsed,solverRoomUsed+=size);
};
const solverRangeCopy=({full,width,range})=>{
const copy=solverRangeSpace(range.length),end=(full+1)*width;
for(let i=full*width;i<end;i++)copy[i]=range[i];
return copy;
};
function solverStructureBounds(s,v,field,move,bounds,estimate){
if(!field){
const{targets:all,full,span,lowOffset}=s;
const width=s.width=span?span*8+1:(lowOffset?3:2)*all.length;
s.range=solverRangeSpace(((s.last||8)+1)*(full+1)*width);
s.range.fill(0,full*width,(full+1)*width);
for(let i=0;i<all.length;i++){
s.range[full*width+2*i]=all[i].hp;
s.range[full*width+2*i+1]=all[i].hpLow;
if(lowOffset)s.range[full*width+lowOffset+i]=all[i].hpLow;
}
return;
}
if(typeof v==='number'){
let next=0;
if(bounds&&bounds.last){
const{full,width,last,gold}=bounds,stride=(full+1)*width;
const range=estimate?bounds.estimate:bounds.range,source=estimate&&v===bounds.fixed+1?bounds.range:range;
if(!field.edges&&v===last)return field.ends&s;
const{span}=bounds;
for(let m=s,offset=0;m;){
const bit=m&-m,mask=31-Math.clz32(bit),start=(v-1)*stride+width*mask+offset;
if(span&&field.edges&&offset<source[start-offset+width-1])offset+=span;
else{m^=bit;offset=0;}
if(!field.edges){
for(let to=field.step[mask];to;to&=to-1){
const left=31-Math.clz32(to&-to),dst=v*stride+width*left;
for(let i=0;i<width;i++)range[dst+i]=source[start+i];
next|=1<<left;
}
continue;
}
if(v===last?!(field.ends&bit):!field.step[mask])continue;
edges:for(const edge of field.edges[mask]){
let can=edge.can,must=0,uncertain=0;
const after=edge.next[mask];
if(v===last?can!==mask:!after)continue;
for(let bits=edge.hit;bits;bits&=bits-1){
const i=31-Math.clz32(bits&-bits),d=edge.damage[i],p=start+2*i;
if(d.head>=source[p+1])continue edges;
if(d.kill<source[p]){
if(v===last&&(gold||uncertain++||bounds.lowOffset&&d.min<source[start+bounds.lowOffset+i]))continue edges;
can&=~(1<<i);
}
if(d.chip>=source[p+1])must|=1<<i;
}
if(v===last)return 1;
if(must&~can)continue;
for(let to=can===must?after&1<<(mask^must):after;to;to&=to-1){
const left=31-Math.clz32(to&-to);
if(left&must||(mask^left)&~can)continue;
let dst=v*stride+left*width,merge=next&1<<left;
if(span){
const k=dst+width-1;
if(!merge)range[k]=0;
else if(range[k]+span<width-1){range[k]+=span;merge=0;}
dst+=range[k];
}
for(let bits=left;bits;bits&=bits-1){
const i=31-Math.clz32(bits&-bits),d=edge.damage[i],p=start+2*i,q=dst+2*i;
const hp=source[p]-(d?d.kill:0),low=source[p+1]-(d?d.chip:0);
if(!merge||hp<range[q])range[q]=hp;
if(!merge||low>range[q+1])range[q+1]=low;
if(bounds.lowOffset){
const k=bounds.lowOffset+i,min=source[start+k]-(d?d.min:0);
if(!merge||min<range[dst+k])range[dst+k]=min;
}
}
next|=1<<left;
}
}
}
}else for(let m=s;m;m&=m-1)next|=field.step[31-Math.clz32(m&-m)];
if(v===4&&!(bounds&&bounds.tail)){const start=1<<(field.step.length-1);next&=move?start:~start;}
return next;
}
if(!move&&s.route)return s.route;
const{full,targets,main}=field,row=move||(s.route={step:new Uint32Array(full+1),ends:0}),step=row.step;
for(let mask=1;mask<=full;mask++){
for(const edge of s[mask]){
const limits=solverEdgeLimits(edge,targets,field.actors),next=solverEdgeNext(limits.must,limits.sure,mask,main,limits.random||v.earlyKill);
if(limits.must>=0&&limits.end===mask)row.ends|=1<<mask;
step[mask]|=next;
if(field.tail)(edge.next||(edge.next=[]))[mask]=next;
}
}
return row;
}
function solverStructureStep(s,v,gate){
if(gate&&(s.countOnly||solverFinishMove(gate,v).impossible)){
if(gate.early)return false;
s.countOnly=true;
}
if(!v||v===true){
const groups=s.killTargets||s,field=solverStructureGroupsOf(groups,v);
if(v&&!field.masks){
const targets=field.targets=buildSimInstances(groups),full=field.full=(1<<targets.length)-1,list=field.masks=[];
for(let mask=1;mask<=full;mask++)list[mask]=mask===full?targets:targets.filter((t,i)=>mask>>i&1);
}
if(groups===s)return field;
const{metalGroup,groupMax,metalAlive,largest,room,peak}=field,other=s.T-metalAlive;
return{walk:s,room,peak,metalGroup,groupMax,metalAlive,largest:Math.max(1,largest),metalSups:solverFieldMetal?solverMetalCompanionCount():0,execs:0,otherMax:other,otherMin:other,hitCap:0};
}
const{killTargets,planType,mercyCertain}=s.walk,{metalGroup,metalAlive}=s;
if(v.id===SKILL_ID.みのがす){
const groupMax=s.groupMax=s.groupMax.slice();
for(let gi=planType==='kill_mercy_clear'?0:1;gi<killTargets.length;gi++){
const g=killTargets[gi],killed=gi===0?1:0,drop=(mercyCertain?mercyCertain[gi]:g.death>0)?g.count:killed;
s.otherMin-=g.death>0?g.count:killed;s.otherMax-=drop;groupMax[gi]=Math.max(0,groupMax[gi]-drop);
}
return true;
}
if(!(v.at>0)){
if(FOURCE_EL[v.id])s.fourceEls=FOURCE_EL[v.id];
return true;
}
if(s.metalSups&&isMetalExecutionAction(v))return++s.execs<=metalAlive;
const sk=lookupSkill(v.id),g=v.tgtGroup,tgt=sk.target,groupMax=s.groupMax,hitCap=s.hitCap;
if(g!==undefined&&metalGroup[g]&&!isMetalActionSkill(v))return false;
const aliveMax=s.otherMax+metalAlive,aliveLow=Math.max(1,Math.max(0,s.otherMin-hitCap)+metalAlive);
if(aliveMax<1||g!==undefined&&(groupMax[g]||0)<1)return false;
if(sk.aimGroup&&!groupMax.some((n,gi)=>solverMayHit(v,sk,killTargets[gi],gi,true,metalGroup[gi]?n:n-hitCap,n)))return false;
if(v.aoeK!==undefined){
if(g!==undefined){const n=groupMax[g];if(metalGroup[g]?v.aoeK!==n:v.aoeK>n||v.aoeK<Math.max(1,n-hitCap))return false;}
else if(v.aoeK>aliveMax)return false;
else if(v.aoeK<aliveLow&&v.aoeK<aliveLow-solverElementWhiffCount(sk.el,killTargets,true,s.fourceEls))return false;
}else if(isSolverRandomTargetSkill(sk)&&aliveLow>1)return false;
s.hitCap+=v.aoeK!==undefined?v.aoeK:tgt==='A'?s.otherMax:tgt==='G'||tgt==='RG'?(g!==undefined?groupMax[g]:Math.max(...groupMax)):tgt==='RA'||tgt==='RS'?Math.max(v.hits||0,1):1;
return true;
}
function solverStepPossible(state,fource){
const loose=[undefined,fource&&FOURCE_EL[fource.id]];
return v=>loose.some(fourceEls=>solverStructureStep({...state,hitCap:Infinity,fourceEls},v));
}
function solverActionReach(action,K,largest){
const sk=lookupSkill(action.id),tgt=sk.target;
return tgt==='A'?K:(tgt==='G'||tgt==='RG')?largest:(tgt==='RA'||tgt==='RS')?Math.max(action.hits||0,(sk.hitRange&&sk.hitRange.max)||1):1;
}
function solverSearchFlags(r){if(!arguments.length)return{incomplete:_solverSearchIncomplete,limited:_solverSearchLimited};if(r&&r.incomplete)_solverSearchIncomplete=true;if(r&&r.limited)_solverSearchLimited=true;}
let solverFormsIndex=solverFirst;
function solverATTable(costs,target,maxSlots){
const late=costs.length,index=new Map();
for(let i=0;i<late;i++){
const at=costs[i];
if(!(at>0))continue;
const list=index.get(at);
if(list)list.push(i);else index.set(at,[i]);
}
const words=(target>>>5)+1,rows=new Array(late+1),single=new Uint32Array(words);
rows[late]=new Uint32Array(Math.max(0,maxSlots-1)*words);
for(let i=late-1;i>=0;i--){
const at=costs[i],suffix=rows[i+1];
const offset=at>>>5,bits=at&31,bit=1<<bits;
if(maxSlots<2||!(at>0)||at>target||single[offset]&bit){rows[i]=suffix;continue;}
single[offset]|=bit;
const row=rows[i]=suffix.slice();
for(let slots=2;slots<=maxSlots;slots++){
const source=slots===2?single:row,previous=Math.max(0,slots-3)*words,current=(slots-2)*words;
for(let word=offset;word<words;word++){
const from=previous+word-offset;
row[current+word]|=source[from]<<bits;
if(bits&&word>offset)row[current+word]|=source[from-1]>>>(32-bits);
}
}
}
return{index,words,rows,target,maxSlots};
}
function buildSolverATSearch(order,target,maxSlots,table){
const{variants,late,sequence}=order;
if(!table){
const costs=Array(late);
for(let i=0;i<late;i++)costs[i]=variants[i].at;
table=solverATTable(costs,target,maxSlots);
}
const{index,words,rows}=table;
const canReach=(start,slots,at)=>{
if(slots===0)return at===0;
if(at<=0||at>table.target)return false;
if(slots===1){const hits=index.get(at);return!!hits&&hits[hits.length-1]>=start;}
return!!(rows[start][(slots-2)*words+(at>>>5)]&(1<<(at&31)));
};
const reachesDepth=(start,at,min,max,withFinisher=false,plain=true)=>{
for(let slots=min;slots<=max;slots++){
if(plain&&canReach(start,slots,at))return true;
if(withFinisher&&slots>0)for(let i=late;i<variants.length;i++){
const cost=variants[i].at;
if(cost>0&&canReach(start,slots-1,at-cost))return true;
}
}
return false;
};
return{variants,late,sequence,canReach,reachesDepth,index,table};
}
let solverNoteOpening=solverNoop;
function solverOpeningReach(T,bat,canRound2,round2Cost,planType,metalCount,mercyBuffs){
if(metalCount)return planType==='kill_all';
const variants=expandSolverCombos(T),search=buildSolverATSearch({variants,late:variants.length},bat,canRound2?8:4);
const spaces=solverRoundSpaces(bat,round2Cost,canRound2,null,(key,target,round,min,max)=>{
if(key==='r2b'&&planType!=='kill_all')min-=1+mercyBuffs;
return{target,round,min,max};
}).filter(s=>search.reachesDepth(0,s.target,s.min,s.max));
if(!spaces.length)return null;
const onlySecond=spaces.every(s=>s.round===2);
const killOnly=planType==='kill_all'||onlySecond&&spaces.every(s=>!search.reachesDepth(0,s.target,s.min,s.max-1));
solverNoteOpening(T,onlySecond);
return killOnly;
}
let solverPartyOpts=solverFourth;
let solverReachList=solverNone;
function walkSolverATCombos(search,target,depth,visit,stop,rootIdx,opts={},plain,split,party){
[visit,stop]=solverListGuard(visit,stop);
opts=solverPartyOpts(search,target,depth,opts,party);
const{variants,late,sequence,canReach,index,once}=search,{removal,chips,needs,structure,before,within}=opts,combo=[],later=[],canon=plain!==true&&opts.canon;
const lastMercy=before&&(_solverUseStats?depth:Math.min(opts.round*4-1,depth-(plain===true?0:1)));
const joined=canon&&solverShared();
const finishGate=opts.finishGate;
let reserved=0;
const emit=(c,state,pair,shared)=>{
if(!shared&&canon&&!solverGroupCanonical(c,canon))return;
if(finishGate&&plain!==true&&state.countOnly){if(pair)reserved++;return;}
if(pair&&!split)later.push([shared?c:c.slice(),state]);
else visit(c,state,pair,shared);
};
const held=()=>plain===true?0:later.length+reserved;
const field=chips&&chips.field,finalHit=chips&&chips.finalHit;
const blocked=(removed,sum,largest)=>removal&&removed>removal.capacity||chips&&sum-(chips.all||chips.last&&removed===removal.capacity&&largest<chips.limit?0:largest)>=chips.limit;
const levels=needs&&new Map();
const short=(sums,i,slots,rest)=>{
if(needs)for(let k=0;k<needs.length;k++){
const c=needs[k],sum=sums[k];
if(c.maxOnly?sum>c.need:c.exact&&sum>c.need||sum+(c.upper?c.upper[i*c.span+slots*c.width+rest]:slots*c.most[i])<c.need)return true;
}
return false;
};
const walk=(start,remaining,slots,removed,chipSum,chipMax,sums,state,pair,fieldSum,fieldMax)=>{
if(stop()||pair&&stop(true,held()))return;
if(slots===0){emit(combo,state,pair);return;}
const at=slots===1?index.get(remaining):null,list=at||solverReachList(search,remaining,slots),n=list?list.length:late;
let prefix;
const reached=needs&&solverMapEntry(levels,slots,Array);
const past=within&&within.past(combo);
let k=0;
if(list)while(k<n&&list[k]<start)k++;
else if(!sequence)k=start;
const first=opts.turns&&!combo.length;
for(;k<n;k++){
if(first)solverListRoot(n);
if(stop())return;
const i=list?list[k]:sequence?sequence[k]:k;
if(i<start||before&&combo.length>=lastMercy&&before[i]||past&&past(i))continue;
const v=variants[i],rest=remaining-v.at;
if(!(v.at>0)||rest<0||(slots===1?rest!==0:!canReach(i,slots-1,rest)))continue;
const clash=solverOnceClash(once,v,combo);
if(clash>1||clash&&stop(true,held()))continue;
const r=removed+(removal?removal.values[i]||0:0),c=chips?chips.values[i]||0:0,sum=chipSum+c,largest=finalHit?(r>removed?finalHit[i]:removed?chipMax:Math.max(chipMax,finalHit[i])):Math.max(chipMax,c);
if(blocked(r,sum,largest))continue;
let spent=0,peak=0;
if(field){const f=field.values[i];spent=fieldSum+f;peak=Math.max(fieldMax,f);if(spent-(chips.all?0:peak)>=field.limit)continue;}
if(needs)for(let j=0;j<needs.length;j++)reached[j]=sums[j]+needs[j].values[i];
if(short(reached,i,slots-1,rest))continue;
const next=state&&{...state};
if(next&&!solverStructureStep(next,v,finishGate))continue;
if(at&&joined&&prefix===undefined)prefix=solverGroupCanonical(combo,canon,'at');
if(prefix!=null&&v.tgtGroup===undefined&&!solverLocksGroup(lookupSkill(v.id),true)){
if(stop()||(pair||clash)&&stop(true,held()))continue;
const key=prefix+'\x1e'+solverVariantId(v);
const selected=solverShared(key)||solverShared(key,combo.concat(v));
emit(selected,next,pair||clash,true);
continue;
}
combo.push(v);
if(!within||within(combo,combo.length))walk(i,rest,slots-1,r,sum,largest,reached,next,pair||clash,spent,peak);
combo.pop();
}
};
if(plain!=='late'){
if(rootIdx===undefined){
const sums=needs&&needs.map(()=>0);
if(canReach(0,depth,target)&&!short(sums,0,depth,target))walk(0,target,depth,0,0,0,sums,structure,false,0,0);
}else{
const root=variants[rootIdx];
if(root&&rootIdx<late&&root.at>0&&depth>0&&canReach(rootIdx,depth-1,target-root.at)){
const r=removal?removal.values[rootIdx]||0:0,chip=chips?chips.values[rootIdx]||0:0,sums=needs&&needs.map(c=>c.values[rootIdx]);
const startState=structure&&{...structure};
if(!short(sums,rootIdx,depth-1,target-root.at)&&!blocked(r,chip,chip)&&(!startState||solverStructureStep(startState,root))){
combo.push(root);
walk(rootIdx,target-root.at,depth-1,r,chip,chip,sums,startState,false,field?field.values[rootIdx]:0,field?field.values[rootIdx]:0);
}
}
}
}
if(plain!==true&&depth>1){
for(let k=late;k<variants.length;k++){
if(stop())break;
const i=sequence?sequence[k]:k,tail=variants[i];
if(!(tail.at>0)||before&&before[i])continue;
const take=(c,at,pair)=>{
const clash=solverOnceClash(once,tail,c);
if(clash>1||(pair||clash)&&stop(true,held()))return;
const next=at&&{...at};
if(!next||solverStructureStep(next,tail,finishGate))emit([...c,tail],next,pair||clash);
};
const inner=needs?{...opts,needs:needs.map(c=>({...c,need:c.need-c.values[i]}))}:removal?{...opts}:opts;
if(chips&&(before||chips.last&&chips.values[i]===chips.limit))inner.chips={...chips,all:true};
if(removal&&removal.values[i]){
if(removal.values[i]>removal.capacity)continue;
inner.removal={values:removal.values,capacity:removal.capacity-removal.values[i]};
}
walkSolverATCombos(search,target-tail.at,depth-1,take,stop,rootIdx,inner,true);
}
}
for(const[c,state]of later){if(stop(true))return;visit(c,state,true);}
}
function solverSlotsOf(combo){return{combo,locks:combo.map(getSkillClassLock),pri:combo.map(_actionPri)};}
function solverActorReach(field,k,i,alive,n){
if(!field||k<field.fixed)return alive;
const move=field.path[k][i];
let reach=k+1===n&&!field.last?alive&move.ends:solverStructureBounds(alive,k+1,move,!field.removed,field);
if(k<field.stay)reach&=1<<field.full;
if(!reach){field.cut=true;return false;}
return reach;
}
function forEachSolverAssignment(combo,chars,visitor,field){
const N=chars.length,n=combo.length,{locks,pri}=solverSlotsOf(combo),swap=combo.findIndex(v=>v.priSwap);
const fixed=!combo.some(solverEggSource),lead=combo.some(v=>v.priSwap||weaponMetaValue(v.equip,'pri')),pick=[];
const solo=!solverMultiPlayerEnabled();
if(solo&&isMultiTargetOnly(combo,null))return false;
const tie=combo.map((v,k)=>{const id=solo?solverOnceId(v):undefined;return id===undefined?-1:combo.findIndex((u,j)=>j<k&&u.id===id);});
let limit=0;
for(let i=n-1,hi=N;i>=0;i--){
hi=i+1<n&&(i+1)%4&&pri[i]===pri[i+1]?hi-1:N;
limit=limit<<3|hi;
}
let stopped=false,cut=n;
const walk=(state,alive)=>{
solverSpend(20);
const k=pick.length;
if(swap>=0&&k===Math.min(n,solverRoundStart(swap)+4)&&!solverWeaponPurposeOK(combo[swap],null,[],null,pick,swap,chars))return;
if(k===n){
const last=visitor(pick.slice());
if(last===true)stopped=true;
else cut=!fixed||!Number.isInteger(last)||last<0?n:lead?solverRoundStart(last)+3:last;
return;
}
const first=k%4&&pri[k]===pri[k-1]?pick[k-1]+1:0;
for(let i=first,upper=limit>>(3*k)&7;i<upper&&!stopped;i++){
if(combo[k].repRoles&&!(combo[k].repRoles.all&(1<<(chars[i].slot-1))))continue;
const next=tie[k]>=0&&i!==pick[tie[k]]?-1:solverActorSlotOK(chars[i].job,locks,k,i,pri,state);
if(next<0)continue;
const reach=solverActorReach(field,k,i,alive,n);
if(reach===false)continue;
pick.push(i);walk(next,reach);pick.pop();
if(cut<k)break;
cut=n;
}
};
walk(0,field&&field.start);
return stopped;
}
function solverNoAssignment(){return{rating:null,assign:null,eggAssign:null};}
let solverPartyCannotClear=solverFalse,solverSoloStep=solverNone;
function solverTurnsShort(rows,need,actors,rounds){
const ahead=[0];
let least=0;
for(let i=rows.length-1;i>=0;i--){
let high=-1,low=Infinity;
for(const x of rows[i])if(x>=0){if(x>high)high=x;if(x<low)low=x;}
if(high<0)return true;
ahead.unshift(ahead[0]+high);least+=low;
}
if(least>=need)return false;
if(ahead[0]<need)return true;
solverSpend(110);
const base=rounds+1,size=base**actors;
let best=new Float64Array(size).fill(-1),next=new Float64Array(size);
best[0]=0;
for(let i=0;i<rows.length;i++){
const row=rows[i];
let open=false;
next.fill(-1);
for(let state=0;state<size;state++){
const sum=best[state];
if(sum<0||sum+ahead[i]<need)continue;
for(let a=0,step=1,rest=state;a<actors;a++,step*=base,rest=(rest-rest%base)/base)
if(row[a]>=0&&rest%base<rounds&&next[state+step]<sum+row[a]){next[state+step]=sum+row[a];open=true;}
}
if(!open)return true;
[best,next]=[next,best];
}
return best.every(sum=>sum<need);
}
const solverDamageMismatch=(combo,{chars,targets},tensionMul,lit,orders,{instances:all,uniqueHexes:hexes})=>{
const gold=solverGoldFound(),{planType}=_solverGoldState.walk;
let enough=true,mercy=false,eggs=0;
const tail=planType==='kill_mercy_clear'&&combo[combo.length-1].id===SKILL_ID.みのがす;
for(const v of combo){
if(solverEggSource(v))eggs++;
if(!isSolverNonDamageRemoval(v,false))continue;
if(v.id!==SKILL_ID.みのがす||planType!=='mercy_first')enough=false;
mercy=true;
}
if(!enough&&solverFieldMetal)return false;
const must=enough?all.filter(t=>!t.metal&&!(mercy&&t.death)):[],stay=tail?hexes.map(hex=>all.find(t=>t.hex===hex)).filter(t=>t.death>0).map(t=>({t,sum:0})):[];
if(solverFieldMetal&&!must.length)return false;
const kinds=solverFieldMetal?hexes.filter(hex=>must.some(t=>t.hex===hex)):hexes;
const tiers=[],gains=kinds.map(()=>0).concat(0);
if(must.length)for(let n=1;n<=eggs;n++)tiers.push({n,mul:getTensionTier(n).mul});
if(must.length&&!eggs&&tensionMul>1)tiers.push({n:1,mul:tensionMul});
const main=combo.length>4&&!solverFieldMetal&&_solverGoldState.walk.onlyMain&&!targets[0].death&&solverMercyIndex(combo,_solverGoldState.walk)>=0?kinds.indexOf(targets[0].hex):-1;
let chips=0,chipTop=0;
const tables=kinds.map(()=>[]),total=[],strikes=[],parts=[],rounds=Math.ceil(combo.length/4),place=must.map(t=>kinds.indexOf(t.hex)),kindOf=solverFieldMetal?[]:all.map(t=>kinds.indexOf(t.hex));
for(let slot=0;slot<combo.length;slot++){
const v=combo[slot],twin=combo.indexOf(v);
if(twin<slot){
orders[slot]=orders[twin];
for(const rows of tables)rows.push(rows[twin]);
total.push(total[twin]);
if(parts[twin]){
const{hits,all,chip}=parts[slot]=parts[twin];
strikes.push(...hits);chips+=chip;
if(all)for(const x of stay)x.sum+=all[kinds.indexOf(x.t.hex)];
}
continue;
}
const sk=lookupSkill(v.id),lock=getSkillClassLock(sk),free=chars.map(c=>solverActorMayUse(v,c,lock)?0:-1);
if(!(v.at>0)||isSolverNonDamageRemoval(v)){
for(const rows of tables)rows.push(free);
total.push(free);
continue;
}
solverSpend(18*chars.length);
const known=orders[slot]||(orders[slot]=[]),swings=SolverActionGate.hits(v),kind=SolverActionGate.targetKind(sk),sums=must.length>1&&free.slice(),least=[];
const raised=tiers.length>0&&solverEggDamageAction(v,sk)&&tiers.map(()=>kinds.map(()=>free.slice()));
for(let a=0;a<chars.length;a++)if(!free[a]&&!known[a])known[a]=solverActionDamageOrders(v,sk,swings,chars[a],hexes,all.length,lit);
for(let k=0;k<kinds.length;k++){
const hex=kinds[k],row=free.slice();
let low=Infinity;
for(let a=0;a<chars.length;a++)if(!free[a]){
const{dmg,dmgF}=known[a][0],end=known[a][known[a].length-1];
row[a]=gold?dmg[hex].min:dmg[hex].max;low=Math.min(low,end.dmg[hex].max);
if(dmgF){row[a]=Math.max(row[a],gold?dmgF[hex].min:dmgF[hex].max);low=Math.min(low,end.dmgF[hex].max);}
if(raised)for(const x of[dmg[hex],dmgF&&dmgF[hex]])if(x&&x.hit)for(let i=0;i<tiers.length;i++){
const w=solverActionDamage(sk,hex,x===dmg[hex]?null:lit,x.hit,swings,tiers[i].mul,actorLv(chars,null,a));
raised[i][k][a]=Math.max(raised[i][k][a],gold?w.min:w.max);
}
}
if(raised)raised.forEach((rows,i)=>rows[k].forEach((x,a)=>{gains[k]=Math.max(gains[k],(x-row[a])/tiers[i].n);}));
tables[k].push(row);least[k]=low;
}
const wholeOf=rows=>{
let sum=0,top=0;
for(const k of place){const x=rows[k];sum+=x;if(x>top)top=x;}
return kind==='S'?top:v.aoeK===undefined?sum:Math.min(sum,top*v.aoeK);
};
if(sums)for(let a=0;a<chars.length;a++)if(!free[a]){
sums[a]=wholeOf(tables.map(rows=>rows[slot][a]));
if(raised)raised.forEach((rows,i)=>{gains[kinds.length]=Math.max(gains[kinds.length],(wholeOf(rows.map(row=>row[a]))-sums[a])/tiers[i].n);});
}
total.push(sums);
if(solverFieldMetal)continue;
const count=kind==='S'||v.aoeK===undefined?1:v.aoeK,hits=count===1?[Math.min(...least)]:kindOf.map(k=>least[k]).sort((a,b)=>a-b).slice(0,count);
strikes.push(...hits);
let chip=0;
if(main>=0&&kind==='A'){
chip=Infinity;
for(let a=0;a<chars.length;a++)if(!free[a]){const{dmg,dmgF}=known[a][0];chip=Math.min(chip,dmg[kinds[main]].max,dmgF?dmgF[kinds[main]].max:Infinity);}
chips+=chip;chipTop=Math.max(chipTop,chip);
}
parts[slot]={hits,all:kind==='A'&&least,chip};
if(kind==='A')for(const x of stay)x.sum+=least[kinds.indexOf(x.t.hex)];
}
if(!solverFieldMetal){
if(tail&&stay.every(({t,sum})=>sum>=t.hpLow)||main>=0&&chips-chipTop>=all[0].hpLow)return true;
strikes.sort((a,b)=>b-a);
let room=0;
for(const t of all)room+=t.hpLow;
for(let i=all.length-tail;i<strikes.length;i++)room-=strikes[i];
if(room<=0)return true;
}
if(!must.length)return false;
return kinds.some((hex,k)=>{const t=must.find(t=>t.hex===hex);return t&&solverTurnsShort(tables[k],(gold?t.hp:t.hpLow)-gains[k]*(eggs||1),chars.length,rounds);})||must.length>1&&solverTurnsShort(total,solverNeedOf(must,gold)-gains[kinds.length]*(eggs||1),chars.length,rounds);
};
let solverUselessAction=(combo,{targets})=>{
const block=solverBlockRuleEnabled();
for(let slot=0;slot<combo.length;slot++){
const v=combo[slot];
if(!(v.at>0)||slot&&combo[slot-1]===v||isSolverNonDamageRemoval(v))continue;
const sk=lookupSkill(v.id),kind=SolverActionGate.targetKind(sk),guard=block&&!solverActionAntiBlock(v,sk),strike=!solverFieldMetal||isMetalActionSkill(v);
const aim=kind!=='A'&&v.tgtGroup!==undefined&&solverLocksGroup(sk)?v.tgtGroup:-1;
let most=0,plain=false;
for(let g=0;g<targets.length;g++){
const{hex,count}=targets[g];
if(aim>=0&&aim!==g||guard&&MONSTER_DB[hex].s[4]>0||v.needDeath0&&!solverNeedleTargetOK(hex))continue;
const metal=solverFieldMetal&&isMetalHex(hex);
if(v.at!==sk.miss&&!(metal?metalChipPerHit(sk,v.equip).max:!sk.el||weaponMetaValue(v.equip,'fixedDmg')||!solverTargetImmuneToElement(sk.el,hex,false)))continue;
if(kind==='A')most+=count;else if(count>most)most=count;
if(strike||!metal)plain=true;
}
if(!plain)return true;
if(kind==='S'||isSolverRandomTargetSkill(sk)||v.at===sk.miss)continue;
let fit=false;
for(let n=most;n>0&&!fit;n--)fit=!SolverActionGate.atError(v,sk,n,0,true);
if(!fit)return true;
}
return false;
};
function solverAliveSteps(v,sk,all,main,least,top){
const full=(1<<all.length)-1,step=new Uint32Array(full+1),kind=SolverActionGate.targetKind(sk),guard=solverBlockRuleEnabled()&&!solverActionAntiBlock(v,sk);
const execute=solverFieldMetal&&isMetalExecutionAction(v),strike=solverFieldMetal&&isMetalActionSkill(v),random=isSolverRandomTargetSkill(sk),lone=kind==='S'||random;
let ends=0,metal=0,open=0,must=0,sure=0,can=0,counts=0;
for(let i=0;i<all.length;i++){
const t=all[i],bit=1<<i;
if(solverFieldMetal&&isMetalHex(t.hex))metal|=bit;
if(!(guard&&MONSTER_DB[t.hex].s[4]>0)&&!(v.needDeath0&&!solverNeedleTargetOK(t.hex)))open|=bit;
if(least[i]>=t.hpLow)must|=bit;
if(least[i]>0)sure|=bit;
if(top[i]>0)can|=bit;
}
if(!lone)for(let n=1;n<=all.length;n++)if(!SolverActionGate.atError(v,sk,n,0,true))counts|=1<<n;
const groups=kind==='G'&&!random?solverOrderMasks(all,[]):[full];
const aim=kind!=='A'&&solverLocksGroup(sk)?v.tgtGroup:undefined;
for(let m=1;m<=full;m++){
const lead=metal&main&m;
if(execute){
for(let bits=lead||metal&m;bits;bits&=bits-1){const left=m&~(bits&-bits);if(left)step[m]|=1<<left;else ends|=1<<m;}
continue;
}
if(lone){
if(random&&m&m-1)continue;
let pick=m&open;
if(strike&&m&metal)pick&=metal;
else{pick&=~metal;if(lead&&!strike&&!v.supTarget)pick=0;}
for(;pick;pick&=pick-1){
const bit=pick&-pick,i=31-Math.clz32(bit);
if(aim!==undefined&&all[i].groupIdx!==aim)continue;
if(m===bit){ends|=1<<m;if(!random&&!(must&bit)&&!v.earlyKill)step[m]|=1<<m;continue;}
if(v.earlyKill)continue;
if(!(must&bit))step[m]|=1<<m;
if(can&bit&&SolverActionGate.fall(m,bit,main))step[m]|=1<<(m^bit);
}
continue;
}
for(const group of groups){
const hit=m&group;
if(!hit||hit&~open||aim!==undefined&&all[31-Math.clz32(hit)].groupIdx!==aim)continue;
if(!(hit&~metal)&&!strike||lead&&!strike&&!(hit&metal))continue;
let low=0,high=0;
for(let bits=hit;bits;bits&=bits-1){const bit=bits&-bits;if(sure&bit)low++;if(can&bit)high++;}
if(low&&!(counts&((2<<high)-1)&~((1<<low)-1)))continue;
const force=hit&must,free=hit&can;
if(free===m)ends|=1<<m;
step[m]|=solverEdgeNext(force,free,m,main,v.earlyKill);
}
}
return{step,ends};
}
const solverAliveMismatch=(combo,search,lit,orders,{instances:all,uniqueHexes:hexes})=>{
const{chars,targets}=search;
if(combo.some(v=>v.id===SKILL_ID.ザラキーマ))return false;
const full=(1<<all.length)-1,main=(1<<targets[0].count)-1;
let hold=solverMercyIndex(combo,_solverGoldState.walk);
if(combo.length>4&&solverComboFacts(combo,'at')===search.bat)hold=Math.max(hold,4);
if(combo.length===7)hold=Math.min(hold,4);
const moves=[],pauses=[];
let kept=0;
for(let slot=0;slot<combo.length;slot++){
const v=combo[slot],twin=combo.indexOf(v);
if(v.id===SKILL_ID.みのがす){
const row=pauses[moves.length]={step:new Uint32Array(full+1),ends:0};
for(let a=0;a<chars.length;a++)solverZeroATStates(v,full,main,0,row,all,actorLv(chars,null,a));
continue;
}
if(!(v.at>0))continue;
if(slot<hold)kept++;
if(twin<slot){moves.push(moves.find(move=>move.v===v));continue;}
const sk=lookupSkill(v.id),lock=getSkillClassLock(sk),hits=SolverActionGate.hits(v),least=all.map(()=>Infinity),top=all.map(()=>0);
solverSpend(20);
if(!(solverFieldMetal&&isMetalExecutionAction(v))){
const known=orders[slot]||(orders[slot]=[]);
for(let a=0;a<chars.length;a++){
if(!solverActorMayUse(v,chars[a],lock))continue;
const table=known[a]||(known[a]=solverActionDamageOrders(v,sk,hits,chars[a],hexes,all.length,lit)),first=table[0],last=table[table.length-1];
for(let i=0;i<all.length;i++){
const{hex}=all[i];
least[i]=Math.min(least[i],last.dmg[hex].max,last.dmgF?last.dmgF[hex].max:Infinity);
top[i]=Math.max(top[i],first.dmg[hex].max,first.dmgF?first.dmgF[hex].max:0);
}
}
}
const row=solverAliveSteps(v,sk,all,main,least,top);
if(!row.ends&&!row.step.some(Boolean))return true;
row.v=v;
moves.push(row);
}
solverSpend(10*moves.length);
const count=moves.length,whole=(1<<count)-1,reach=new Uint32Array(whole+1);
reach[0]=1<<full;
for(let used=0;used<whole;used++){
let states=reach[used],n=0;
if(!states)continue;
for(let bits=used;bits;bits&=bits-1)n++;
if(pauses[n]&&!(states=solverStructureBounds(states,0,pauses[n])))continue;
for(let i=0;i<count;i++){
if(used>>i&1)continue;
let same=false;
for(let j=0;j<i;j++)if(moves[j]===moves[i]&&!(used>>j&1)){same=true;break;}
if(same)continue;
if(n+1===count&&!pauses[count]){if(moves[i].ends&states)return false;continue;}
let next=solverStructureBounds(states,0,moves[i]);
if(n<kept)next&=1<<full;
if(n+1===count){if(pauses[count].ends&next)return false;continue;}
reach[used|1<<i]|=next;
}
}
return true;
};
const solverRouteReach=(field,v,alive,next,end)=>{
const states=field.choices.get(v),move=solverStructureBounds(states,v,field);
if(field.tail){move.edges=states;return solverStructureBounds(alive,next,move,true,field);}
return next===end?move.ends&alive:solverStructureBounds(alive,next,move,!field.removed);
};
const solverShiftKnown=field=>!!field&&field.shift>=0;
function solverDamageKey(sk,st,equip){
if(!st||equip&&weaponMetaValue(equip,'fixedDmg'))return 0;
if(sk.dmg)return sk.dmg.st?solverDamageInput(sk,st):0;
const own=st[weaponMetaValue(equip||solverDefaultEquip(sk),'atkKey')];
if(own!==undefined)return own;
return st.atk!==undefined?st.atk:(st.str||0)+'|'+(st.atkOverride===undefined?'':st.atkOverride);
}
let solverFieldOf=({targets},lit,eggs,mul)=>{
const{masks,full,targets:all}=solverStructureStep(targets,true);
return{full,masks,targets:all,main:(1<<targets[0].count)-1,lit,eggs,mul,actors:[],path:[],hexes:buildSimInstances(targets,'hexes')};
};
let solverFieldRange=(field,span,search)=>{
field.estimate=null;
field.span=span;
if(search.opening)field.lowOffset=2*field.targets.length;
solverStructureBounds(field);
};
const solverJointChip=(joint,full)=>{
let low=Infinity;
if(joint.edges)for(let mask=full;mask;mask=mask===1?0:1)for(const edge of joint.edges[mask])
if(edge.next[mask]&1<<mask)low=Math.min(low,edge.damage[0]?edge.damage[0].chip:0);
return low;
};
function solverMercyMaskOK(alive,main,eligible){
return(alive&eligible)!==0&&(!(eligible&main)||(alive&main)!==main);
}
let solverSlotMoves=(field,v,search,need,known)=>{
const{masks,full,targets:all,lit,eggs,mul}=field,{chars}=search;
const sk=lookupSkill(v.id),hits=SolverActionGate.hits(v),lock=getSkillClassLock(sk),mercy=v.id===SKILL_ID.みのがす;
const info={sk,tgt:SolverActionGate.targetKind(sk),random:isSolverRandomTargetSkill(sk)};
if(solverFieldMetal){info.execute=isMetalExecutionAction(v);info.metalAction=isMetalActionSkill(v);}
const block=solverBlockRuleEnabled()&&!solverActionAntiBlock(v,sk),boost=v.at>0&&solverEggDamageAction(v,sk)?eggs||+(mul>1):0;
const joint=need.joint&&!search.opening&&{step:new Uint32Array(full+1),ends:0},inputs=[],moves=[];
const picks=[],groups=[];
if(info.execute||v.at>0&&!mercy){
const place=new Int32Array(full+1).fill(-1);
for(let m=1;m<=full;m++){
const pick=SolverActionGate.targets(masks[m],v,info,true),list=picks[m]=[];
if(!pick.reason)for(const group of pick.options||[pick.targets]){
let hit=0;
for(const t of group)hit|=1<<all.indexOf(t);
if(place[hit]<0)place[hit]=groups.push({group,hit})-1;
list.push(place[hit]);
}
}
}
for(let a=0;a<chars.length;a++){
const c=chars[a];
if(!solverActorMayUse(v,c,lock,search.anyone))continue;
const lv=boost||mercy?actorLv(chars,null,a):0,input=lv+'|'+(v.at>0?solverDamageKey(sk,c.stats,v.equip):''),twin=inputs.indexOf(input);
if(twin>=0){moves[a]=moves[twin];continue;}
inputs[a]=input;
solverSpend(5*full);
const move=moves[a]={step:new Uint32Array(full+1),ends:0};
if(info.execute){
for(let m=1;m<=full;m++){
for(const k of picks[m]){
const target=groups[k].group[0];
if(!target.metal)continue;
const left=m&~(1<<all.indexOf(target));
if(left)move.step[m]|=1<<left;else move.ends|=1<<m;
}
}
}else if(mercy||!v.at){
solverZeroATStates(v,full,field.main,0,move,all,lv);
}else{
const orders=known&&known[a]||solverActionDamageOrders(v,sk,hits,c,field.hexes,all.length,lit),states=need.edges&&[],bounds=new Map();
const purpose=(v.equip||sk.metal)&&!v.priSwap&&!weaponMetaValue(v.equip,'pri')&&{orders};
const rows=groups.map(({group,hit})=>{
const row=[];
for(let on=orders[0].dmgF?1:0;on>=0;on--){
if(purpose&&!solverWeaponPurposeOK(v,sk,group,null,null,0,null,null,purpose,on))continue;
const damage=[];
let misses=0,valid=true;
for(let p=0;p<group.length;p++){
const t=group[p],r=tableOf(orders,p,on)[t.hex];
if(block&&MONSTER_DB[t.hex].s[4]>0||r.max>0&&actionAtUnstable(v,r.min,r.max)){valid=false;break;}
if(!r.max)misses++;
let d=bounds.get(r);
if(!d){
d={min:r.max,kill:r.min,chip:r.max,head:r.head||0};
if(r.hit)for(let e=1;e<=boost;e++){
const w=solverActionDamage(sk,t.hex,on?lit:null,r.hit,hits,eggs?getTensionTier(e).mul:mul,lv);
d.min=Math.max(d.min,w.max);d.kill=Math.max(d.kill,w.min);d.chip=Math.min(d.chip,w.max);d.head=Math.min(d.head,w.head);
}
bounds.set(r,d);
}
damage[all.indexOf(t)]=d;
}
if(valid&&!SolverActionGate.atError(v,sk,group.length,misses,true))row.push(solverEdgeLimits({damage,can:hit,hit,random:info.random},all,true));
}
for(const edge of row)edge.next=new Array(full+1).fill(0);
return row;
});
for(let m=1;m<=full;m++){
const edges=states&&(states[m]=[]);
for(const k of picks[m])for(const row of rows[k]){
const next=row.next[m]=solverEdgeNext(row.must,row.sure,m,field.main,row.random||v.earlyKill);
if(row.must>=0&&row.end===m)move.ends|=1<<m;
move.step[m]|=next;
if(edges)edges.push(row);
}
}
if(states)move.edges=states;
if(!joint)continue;
move.orders=orders;
if(states){
if(!joint.edges)joint.edges=states.map(edges=>edges.slice());
else for(let m=1;m<=full;m++)for(const edge of states[m])joint.edges[m].push(edge);
}
}
if(!joint)continue;
joint.ends|=move.ends;
for(let m=1;m<=full;m++)joint.step[m]|=move.step[m];
}
moves.priority=_actionPri(v);
if(joint)moves.joint=joint;
return moves;
};
let solverFieldMoves=(field,v)=>{
const key=solverVariantId(v);
return field.actors[field.combo.findIndex(u=>u===v||solverVariantId(u)===key)];
};
let solverComboShut=(combo,search,tensionMul,fourceEls,orders,visit,tier)=>{
const field=buildSimInstances(search.targets,true),lit=getFourceEls(combo,fourceEls);
const idle=!visit&&solverAliveMismatch(combo,search,lit,orders,field);
if(idle&&(tier||solverMercyIndex(combo)<0)||solverDamageMismatch(combo,search,tensionMul,lit,orders,field))return true;
if(idle)return false;
};
let solverMoveOrders=(combo,{chars,targets},lit)=>{
const hexes=buildSimInstances(targets,'hexes'),out=[];
combo.forEach((v,slot)=>{
if(!(v.at>0)||isSolverNonDamageRemoval(v))return;
const twin=combo.indexOf(v),sk=lookupSkill(v.id),lock=getSkillClassLock(sk),hits=SolverActionGate.hits(v);
out[slot]=twin<slot?out[twin]:chars.map(c=>solverActorMayUse(v,c,lock)?solverActionDamageOrders(v,sk,hits,c,hexes,hexes.length,lit):undefined);
});
return out;
};
let solverTierField=(combo,search,tensionMul,fourceEls,base,known)=>{
const orders=combo.map(v=>known[base.indexOf(v)]),{mode,walk}=_solverGoldState,twoRounds=combo.length>4;
if(solverComboShut(combo,search,tensionMul,fourceEls,orders,null,true))return true;
const solo=twoRounds&&solverMercyIndex(combo,walk)>=0&&walk.onlyMain&&!search.targets[0].death;
const need={edges:twoRounds&&(mode==='kill'||walk.planType==='mercy_first'),joint:solo||combo.some(_actionPri)||combo.length%4>0};
const field=solverFieldOf(search,getFourceEls(combo,fourceEls),solverComboFacts(combo,'eggs'),tensionMul),moves=[];
combo.forEach((v,slot)=>{const twin=combo.indexOf(v);moves[slot]=twin<slot?moves[twin]:solverSlotMoves(field,v,search,need,orders[slot]);});
return{combo,moves,need};
};
function solverAssignmentField(combo,search,tensionMul,fourceEls,visit,metal,hasPriority,tier){
const mixed=solverFieldMetal&&!visit&&combo.length>4&&_solverGoldState.walk.planType==='kill_all'&&search.targets.some(t=>!isMetalHex(t.hex));
const shifted=visit&&search.chars&&!solverFieldMetal&&combo.length>4&&_solverGoldState.walk.planType==='mercy_first'&&(search.trackMercy||solverStructureStep(search.targets).guardedOther);
const orders=[];
if(!search.opening){
if((!metal||mixed)&&(!visit||shifted&&!search.trackMercy)&&!tier){
if(!visit&&solverUselessAction(combo,search)||solverPartyCannotClear(combo,search,tensionMul,fourceEls))return true;
const stop=solverComboShut(combo,search,tensionMul,fourceEls,orders,visit);
if(stop!==undefined)return stop;
}
if(!search.killTargets||!search.chars)return null;
}
const mercyAt=search.opening?-1:solverMercyIndex(combo,_solverGoldState.walk);
const execution=metal&&!visit&&combo.length>4&&_solverGoldState.mode==='metal'&&_solverGoldState.walk.planType==='kill_mercy_clear'&&combo.some(v=>v.metalFirst);
if(solverFieldMetal&&!mixed&&!execution&&!(combo.length>4&&(metal&&mercyAt>=0||!visit&&_solverGoldState.mode==='kill')))return null;
let sum=0,eggs=0,attacks=0;
for(const v of combo){
if(v.id===SKILL_ID.ザラキーマ){attacks=0;break;}
sum+=v.at;
if(solverEggSource(v))eggs++;
if(v.at>0&&(!metal||!isMetalExecutionAction(v)))attacks++;
}
if(attacks<2&&!search.opening&&visit!=='rank')return null;
const{targets}=search,lit=getFourceEls(combo,fourceEls),field=solverFieldOf(search,lit,eggs,tensionMul);
const{full,targets:all}=field;
field.combo=combo;
const trackHP=search.opening||execution||_solverGoldState.mode==='kill'||_solverGoldState.walk.planType==='mercy_first';
const kill=!solverFieldMetal&&!search.opening&&_solverGoldState.mode==='kill';
field.last=search.opening||(!visit||shifted)&&combo.length>4&&trackHP?combo.length:0;
if(field.last){
field.gold=solverGoldFound();
solverFieldRange(field,(!eggs&&(mixed&&metal&&combo[0].metalFirst||kill)||search.trackMercy)?2*all.length:0,search);
}
field.removed=sum!==search.bat;
field.stay=!field.removed&&combo.length>4?4:0;
field.fixed=!hasPriority?solverRoundStart(combo.length):0;
if(field.last&&field.fixed<combo.length&&!search.opening&&!field.estimate)field.estimate=solverRangeCopy(field);
field.start=1<<full;
field.mercy=mercyAt;
field.shift=visit?field.mercy:-1;
const solo=mercyAt>=0&&combo.length>4&&!solverFieldMetal&&_solverGoldState.walk.onlyMain&&!targets[0].death;
const need={edges:trackHP&&(field.last>0||solo),joint:!!visit||solo||field.fixed<combo.length,hp:trackHP};
const moved=tier&&!visit&&tier.need.edges===need.edges&&tier.need.joint===need.joint;
let chips=0,finish=Infinity;
for(let slot=0;slot<combo.length;slot++){
const v=combo[slot],twin=combo.indexOf(v),moves=field.actors[slot]=twin<slot?field.actors[twin]:moved?tier.moves[tier.combo.indexOf(v)]:solverSlotMoves(field,v,search,need,orders[slot]);
if(solo&&v.at>0){
const{joint}=moves,low=solverJointChip(joint,full);
finish=Math.min(finish+low,joint.ends&2?chips:Infinity);
chips+=low;
if(chips>=all[0].hpLow&&finish>=all[0].hpLow)return true;
}
}
if(solo&&finish>=all[0].hpLow)return true;
return field;
}
function solverActorFront(from,jobs,lockAt,priAt,p){
const to=[];
for(const code of from)for(let i=0;i<jobs.length;i++){
let next=solverActorSlotOK(jobs[i],lockAt,p,i,priAt,code);
if(next<0)continue;
if((p+1)%4===0)next&=~63;
if(!to.includes(next))to.push(next);
}
return to;
}
let solverFrontSteps;
let solverPermutePrefix=(combo,slots,cur,chars,pri,visit,metal,search,field)=>{
const locks=chars&&combo.map(getSkillClassLock);
const jobs=locks&&locks.some(Boolean)&&chars.some(c=>c.job!==12)&&chars.map(c=>c.job);
const lockAt=jobs&&locks.slice(),priAt=jobs&&pri.slice(),fronts=jobs&&[[0]];
const track=jobs&&(solverFrontSteps?solverFrontSteps(combo,search,locks,pri,jobs):solverActorFront);
const actors=field&&field.actors;
if(!actors&&!track)return null;
return alive=>{
const chosen=cur.length-1,start=chosen>=0?slots[chosen]:0;
for(let p=start,end=cur.length<slots.length?slots[cur.length]:combo.length;p<end;p++){
const source=p===start&&chosen>=0?cur[chosen]:p;
if(actors&&field.shift>=0){
const old=field.shift;
if(p===old)continue;
const q=p-(p>old),startMask=1<<field.full,slot=q<field.fixed?q-solverRoundStart(q):'joint';
const moves=actors[source];
let after=alive&~startMask;
if(alive&startMask&&q!==old&&solverRoundStart(q)===solverRoundStart(old)&&actors[old][slot])
after|=solverStructureBounds(startMask,q+1,actors[old][slot],!field.removed);
const moved=q+1<field.fixed?moves[q+1-solverRoundStart(q+1)]:moves.joint;
if(q+2===combo.length){if(!moved||!(after&moved.ends))return;}
else{
alive=alive&startMask&&moves[slot]?moves[slot].step[field.full]&startMask:0;
if(after&&moved)alive|=solverStructureBounds(after,q+2,moved,!field.removed);
if(!alive)return;
}
}else if(actors){
const moves=field.path[p]=actors[source],base=solverRoundStart(p);
const fixed=p<field.fixed||base+4<=combo.length&&!field.path[base].priority;
const move=fixed?moves[p-base]:moves.joint;
const stay=p<field.mercy||p<field.stay;
if(!move||stay&&!(move.step[field.full]&1<<field.full))return;
if(p+1===combo.length&&!(move.ends&alive))return;
if((p+1<combo.length||field.last)&&!(alive=solverStructureBounds(alive,p+1,move,!field.removed,field,p>=field.fixed)))return;
if(stay&&!(alive&=1<<field.full))return;
if(p+1===field.fixed)field.start=alive;
}
if(track){
if(p===start&&chosen>=0){lockAt[p]=locks[source];priAt[p]=pri[source];}
if(!(fronts[p+1]=track(fronts[p],jobs,lockAt,priAt,p,source)).length)return;
}
}
return alive;
};
};
function permuteComboSlots(combo,search,tensionMul,fourceEls,visit,metal,work,evaluate,tier){
solverSpend(30);
const metalCompanions=!metal&&solverFieldMetal&&solverMetalCompanionCount()>0;
const hasPriority=combo.some(_actionPri),singlePlayer=!solverMultiPlayerEnabled();
const prepared=tier===true||solverAssignmentField(combo,search,tensionMul,fourceEls,visit,metal,hasPriority,tier);
if(prepared===true)return{combo,impossible:true,best:solverNoAssignment()};
const idle=()=>raceMulKills&&raceMulKills.c===combo&&combo[combo.length-1].id===SKILL_ID.みのがす&&!work.originalOrder?null:{combo,best:solverNoAssignment()};
if(prepared===false)return idle();
const field=prepared||search.field,actors=field&&field.actors?field:null;
const fin=solverFinalActionIndex(combo,true),ends=visit&&search.endings;
const evalFn=(nc,prev)=>{
if(metal&&visit)return visit(nc,prepared)?{done:true}:prev;
if(ends&&!(ends>>combo.indexOf(nc[fin])&1)||hasPriority&&!solverShiftKnown(field)&&!priOrderOK(nc))return prev;
if(visit)return{done:visit(nc,field)};
if(singlePlayer&&isMultiTargetOnly(nc,null))return prev;
return evaluate(nc,prev,actors);
};
const slots=solverIndicesOf(combo,metal?v=>v.at>0&&!isMetalExecutionAction(v):v=>v.at>0);
let result=null;
if(slots.length>1){
const chars=visit?null:search.chars;
const free=visit&&!metal&&!search.chars&&search.targets?groupTotal(search.targets)-combo.some(v=>isSolverNonDamageRemoval(v)):-1;
const solo=solverSoloStep(combo,search,visit,chars);
const long=slots.length>5;
let before=metalCompanions&&solverMetalExecutionsLast(combo,slots);
if(!chars&&!field&&before===(1<<(slots.length-1))-1&&slots[slots.length-1]===combo.length-1){slots.pop();before=0;}
const cur=[],random=(long||chars)&&combo.map(solverRandomLast);
const finish=chars&&!solverRaceMulFree(combo)&&combo[combo.length-1].id!==SKILL_ID.みのがす?solverRaceMulIndex(combo):-1;
const pri=(long||chars)&&combo.map(_actionPri);
const duplicates=solverEquivalentSlots(combo,[],[],slots,metal,chars&&pri),{lead,first}=duplicates;
const late=solverRoundStart(combo.length-1),prefix=solverPermutePrefix(combo,slots,cur,chars,pri,visit,metal,search,field);
const route=!actors&&field&&(field.tail||slots.length===combo.length);
const walk=(rest,tails,moved,alive,chip=0,total=0)=>{
solverSpend(6);
if(prefix&&(alive=prefix(alive))===undefined)return;
if(!rest){
const nc=combo.slice();
for(let k=0;k<slots.length;k++)nc[slots[k]]=combo[cur[k]];
result=evalFn(nc,result);
return;
}
const pos=slots[cur.length],prev=slots[cur.length-1],next=pos+1;
let choices=moved===free?rest&-rest:rest;
if(lead&rest&&pos>=late)choices&=first&rest?first:lead;
if(moved===free&&tails>=choices)return;
for(let todo=rest&before?choices&before:choices;todo&&!(result&&result.done);){
const bit=todo&-todo,i=31-Math.clz32(bit),source=slots[i];
todo^=bit;
if(rest&duplicates[i]||random&&pos<combo.length-1&&(source===finish||random[source]||chars&&combo[source].earlyKill))continue;
if((long||chars)&&!solverShiftKnown(actors)){
if(pos%4&&pri[prev===pos-1?cur[cur.length-1]:pos-1]<pri[source])continue;
if(next<combo.length&&next%4&&slots[cur.length+1]!==next&&pri[next]>pri[source])continue;
}
let reach=actors?alive:0;
if(route&&!(reach=solverRouteReach(field,combo[source],alive,field.tail?cur.length+1:next,combo.length)))continue;
let spent=chip,damage=total;
if(solo){
const step=solo(source,pos,chip,total);
if(!step)continue;
if(step!==true){spent=step.spent;damage=step.damage;}
}
cur.push(source);
const higher=tails&-bit;
walk(rest^bit,free>=0?(tails^(higher&-higher))|bit:0,moved+(higher?1:0),reach,spent,damage);
cur.pop();
}
};
walk((1<<slots.length)-1,0,0,route||actors?field.tail||1<<field.full:0);
}
if(visit){
if(!metal&&!metalCompanions&&!result&&!search.field&&!search.chars)visit(combo);
}else if(!result&&prepared&&(!metal||prepared.mercy<0)&&!work.pending)return idle();
return result;
}
let solverFateTable=solverNone,solverRepeatScan=solverNone;
let solverForkStart,solverWritable=solverSecond;
function solverRunActions(run,actions,groups,swapA,swapB){
if(actions)return run.actionResults||(run.actionResults=actions(run));
const restore=hit=>{
const index=hit.index===swapA?swapB:hit.index===swapB?swapA:hit.index;
let groupIdx=0;
let end=groups[0].count;
while(index>=end)end+=groups[++groupIdx].count;
return{...hit,index,groupIdx};
};
return run.actionResults.map(row=>{
const targets=row.targets.map(restore);
const remaining=row.remaining.map(restore);
if(swapA!==undefined){targets.sort(solverOrder.index);remaining.sort(solverOrder.index);}
return{...row,targets,remaining};
});
}
function checkSolverDamage(combo,killTargets,tensionMul,fourceEls,outInfo,assign,forcedEggAssign,chars,evaluation){
solverSpend(240);
const phase=_solverGoldState&&_solverGoldState.mode;
if(phase==='partial'&&combo[combo.length-1].id!==SKILL_ID.みのがす||phase==='main'&&solverMercyIndex(combo)<0)return null;
if(!solverMultiPlayerEnabled()&&isMultiTargetOnly(combo,assign))return null;
const field=buildSimInstances(killTargets,true),{instances,uniqueHexes}=field,total=instances.length;
const metalMainBattle=instances[0].groupIdx===0&&instances[0].metal;
const fourceCI=combo.findIndex(isInlineFource),inlineFource=fourceCI<0?null:combo[fourceCI];
const effectiveFEls=getFourceEls(inlineFource,fourceEls),hasFource=effectiveFEls&&effectiveFEls.length>0;
const skillDmg=[],eggCIs=[];
let finIdx=-1;
for(let ci=0;ci<combo.length;ci++){
const action=combo[ci];
let sk=lookupSkill(action.id);
if(sk.baseSkillId!==undefined){
if(!solverWeaponCompatible(sk,action.equip))return null;
sk=lookupSkill(sk.baseSkillId);
}
const hits=SolverActionGate.hits(action),tgt=SolverActionGate.targetKind(sk);
const fullHits=isHitBased(sk)?sk.hitRange?sk.hitRange.normalMin:getEquipHitCount(sk,action.equip||solverDefaultEquip(sk)):1;
if(action.earlyKill?hits>=fullHits:hits!==fullHits)return null;
if(action.at>0)finIdx=ci;
if(solverEggSource(action))eggCIs.push(ci);
const actor=actorAt(chars,assign,ci),execute=solverFieldMetal&&isMetalExecutionAction(action);
skillDmg.push({sk,tgt,hits,actor,execute,numeric:!execute&&!isSolverNonDamageRemoval(action,false),random:isSolverRandomTargetSkill(sk),metalAction:solverFieldMetal&&isMetalActionSkill(action),antiBlock:solverActionAntiBlock(action,sk),orders:null,positional:false,decay:false});
}
const ordersOf=solverReplayOrders(skillDmg,combo,uniqueHexes,total,hasFource?effectiveFEls:null,evaluation,assign);
const raceMul=solverRaceMulIndex(combo,true);
if(raceMul===null)return null;
const blockRule=solverBlockRuleEnabled(),lastCI=skillDmg.length-1,mercyFinal=lastCI>=0&&combo[lastCI].id===SKILL_ID.みのがす;
const{route,leaveAll,barrel,removal}=solverReplayPlan(phase,combo,skillDmg,lastCI,mercyFinal,killTargets,total,hasFource,evaluation);
const eggEligibleCIs=eggCIs.length||tensionMul>1?solverIndicesOf(combo,(v,ci)=>v.at>0&&skillDmg[ci].numeric&&(!route||ci>=route.stay)&&(ci===lastCI||total>1)&&solverEggCanBenefit(v,instances,tableOf(ordersOf(ci),0,hasFource&&ci>fourceCI),null,ci!==lastCI)):[];
const externalAssign=!eggCIs.length&&tensionMul>1&&eggEligibleCIs.includes(lastCI)?{[lastCI]:tensionMul}:null;
const roundCost=solverRoundCost(combo,total,true);
const orangeStart=run=>run.reason==='uncertain'&&run.rejectAt===lastCI&&!mercyFinal&&!solverGoldFound();
const raceMulBars=(ci,kills,alone)=>!solverRaceMulFree(combo)&&mercyFinal&&raceMul>=0&&(kills?ci>raceMul:alone&&ci===raceMul);
const stepOf=(target,sd,ci,i,on,mul,lv,benefited,index,table)=>{
if(!table)table=tableOf(sd.orders,i,on);
const row=table[target.hex];
const t=solverReplayDamage(sd,target.hex,row,on?effectiveFEls:null,mul,lv);
const base=benefited&&inlineFource&&on&&tableOf(sd.orders,i,false);
if(base&&table!==base&&solverEggCanBenefit(combo[ci],[target],table,1)){
const off=solverReplayDamage(sd,target.hex,base[target.hex],null,mul,lv);
if(t.min>off.min||t.max>off.max)benefited.push(index);
}
const step=SolverActionGate.step(target,sd.hits,t.min,t.max,t.head);
step.damage=step.low=t.min;step.high=t.max;step.row=row;
return step;
};
const prefixEnd=_solverGoldState&&_solverGoldState.walk?solverMercyIndex(combo,_solverGoldState.walk):-1;
const stepReason=(ci,target,step,mainKilled,ahead)=>{
if((route&&ci<route.stay||removal===false&&ci<4)&&step&&step.dead)return'round_removal';
if(leaveAll&&target.groupIdx&&(!step||step.dead))return'mercy_chip';
if(ci<prefixEnd&&(!step||step.dead||step.uncertain))return'mercy_chip';
const reason=SolverActionGate.hitRejectReason(instances[target.index],step&&step.damage,combo[ci],skillDmg[ci],step,mainKilled);
if(reason)return reason;
if(step&&step.uncertain&&!(ahead&&orangeStart({reason:'uncertain',rejectAt:ci})))return'uncertain';
if(ahead&&raceMulBars(ci,!!step.dead&&target.groupIdx===0,ahead.solo))return'race_mul_kill';
if(ahead&&step.dead&&ahead.left===1&&ci<lastCI)return'earlyclear';
return null;
};
const describe=!evaluation.pairs&&!(outInfo.record&&!outInfo.record.open),{captureActions,trace:traced}=evaluation;
const shaky=evaluation.runs?skillDmg.map((sd,ci)=>sd.numeric&&actionAtUnstable(combo[ci],0,1)):null;
const fates=solverFateTable(shaky,evaluation,skillDmg);
let choices;
const inspect=!!evaluation.inspectActions;
const repeats=solverRepeatScan(combo,skillDmg,lastCI,inspect,total,eggCIs,tensionMul,hasFource);
const actions=run=>{
const tape=run.tape,rows=[],field=instances.map((t,index)=>({index,hex:t.hex,groupIdx:t.groupIdx,hp:t.hp,hpLow:t.hpLow,alive:true}));
for(let p=0;p<tape.length;){
const ci=tape[p++],count=tape[p++],targets=[],mercy=combo[ci].id===SKILL_ID.みのがす;
let misses=0;
for(let j=0;j<count;j++){
const index=tape[p++],hp=tape[p++],hpLow=tape[p++],miss=tape[p++],t=field[index];
const outcome=mercy?'removed':hp<=0?'ko':hpLow<=0?'possible':'alive';
const hit={index,groupIdx:t.groupIdx,hex:t.hex,outcome,hpBefore:t.hp,hpLowBefore:t.hpLow,hp:outcome==='ko'?0:hp,hpLow:outcome==='ko'?0:hpLow};
if(miss){hit.miss=true;misses++;}
targets.push(hit);
if(mercy||outcome==='ko')field[index]=null;
else if(hp!==t.hp||hpLow!==t.hpLow)field[index]={index,hex:t.hex,groupIdx:t.groupIdx,hp,hpLow,alive:true};
}
const row={ci,kind:mercy?'mercy':'damage',at:combo[ci].at,targets,remaining:field.filter(Boolean)};
if(!mercy)row.hitCount=count-misses;
if(misses)row.miss=count===misses?'all':'partial';
rows.push(row);
}
return rows;
};
const play=(eggAssign,fork,forks)=>{
solverSpend(50);
const resume=fork&&fork.st;
let ci=resume?fork.ci:0;
const s=resume?solverForkStart(fork):solverReplayState(instances,eggAssign,inlineFource,hasFource,describe,inspect,traced);
const{sim,numericKills,eggBenefited,fourceBenefited,trace}=s;
const tape=s.tape;
const done=(rejectAt,reason,allDead=false)=>{
const run={allDead,possible:!!s.possible,rejectAt,reason,tape,actualAT:s.actualAT,trace,r1Removal:s.r1Removal,lastMainKill:s.lastMainKill,fallbackKind:s.fallbackKind};
if(reason==='at_unknown')_solverSearchIncomplete=true;
return run;
};
for(;ci<skillDmg.length;ci++){
solverSpend(1);
const sd=skillDmg[ci],sk=sd.sk,action=combo[ci];
if(ci===4&&removal!==undefined&&s.r1Removal!==removal)return done(ci-1,'round_removal');
const alive=solverReplayAlive(s,ci,lastCI,sd);
if(!alive)return done(lastCI,'not_clear');
if(!alive.length)return done(ci,'earlyclear');
if(action.id===SKILL_ID.みのがす||SolverActionGate.ally.includes(sd.tgt)){
if(sk.at[1]!==0)return done(ci,'at_unknown');
if(action.at!==sk.at[0])return done(ci,'at_mismatch');
s.actualAT+=sk.at[0];
}
if(action.id===SKILL_ID.みのがす){
const casterLv=actorLv(chars,assign,ci),canMain=solverMercyCanRemove(instances[0],casterLv);
if(s.mainKilled?!canMain&&!solverFieldMetal:canMain)return done(ci,'mercymain');
let removed=0;
const pos=tape&&tape.length;
if(tape)tape.push(ci,0);
let companionRemoved=false;
for(const inst of alive){
if(!solverMercyCanRemove(inst,casterLv))continue;
removed++;
if(inst.groupIdx>0)companionRemoved=true;
if(tape)tape.push(inst.index,inst.hp,inst.hpLow,0);
solverWritable(s,inst).alive=false;
}
if(!removed)return done(ci,'mercy_lv');
s.allAlive=false;
if(ci===combo.length-1&&s.companionKilled&&companionRemoved)s.fallbackKind='partial-mercy';
if(ci<4)s.r1Removal=true;
if(tape)tape[pos+1]=removed;
continue;
}
if(solverEggSource(action))continue;
if(inlineFource&&action.id===inlineFource.id&&!s.fourceOn){
for(const t of alive){
if(!solverTargetImmuneToElement(0,t.hex,false,effectiveFEls))continue;
let removable=false;
for(let j=ci+1;j<=lastCI;j++){
const v=combo[j],{sk,hits}=skillDmg[j];
if(v.id===SKILL_ID.みのがす&&solverMercyCanRemove(t,actorLv(chars,assign,j))){removable=true;break;}
if(!(v.at>0)||!solverMayHit(v,sk,t,t.groupIdx,!blockRule||skillDmg[j].antiBlock))continue;
const fixed=weaponMetaValue(v.equip,'fixedDmg');
if(fixed?!SolverActionGate.hitRejectReason(t,fixed*hits):sk.el&&!solverTargetImmuneToElement(sk.el,t.hex)){removable=true;break;}
}
if(!removable)return done(ci,'fource_immune');
}
s.fourceOn=true;continue;
}
const on=s.fourceOn,mul=eggAssign&&eggAssign[ci]||1,lv=mul>1?actorLv(chars,assign,ci):99;
let picked=resume&&ci===fork.ci?fork:null;
if(!picked){
picked=SolverActionGate.targets(alive,action,sd,sd.positional);
if(picked.options&&picked.options.length>1){
ordersOf(ci,sd);
if(!choices)choices=solverReplayChoices(combo,skillDmg,blockRule,assign,chars,stepOf,stepReason,lastCI,ordersOf,barrel,barrel&&hasFource&&lastCI>fourceCI);
picked=choices(picked,ci,sd,on,mul,lv,alive,s,forks,fork);
}
}
if(picked.reason)return done(ci,picked.reason);
const targets=picked.targets;
let indices,mask=0;
if(trace||mul>1){
if(total<=8)for(const t of targets)mask|=1<<t.index;
indices=targets.map(t=>t.index);
}
if(metalMainBattle&&action.tgtGroup!==undefined&&sd.tgt==='S'&&!action.supTarget)return done(ci,'retarget');
if(blockRule&&!sd.antiBlock&&targets.some(t=>MONSTER_DB[t.hex].s[4]>0))return done(ci,sd.tgt==='A'?'blocked_at':'blocked_target');
if(!sd.orders)ordersOf(ci,sd);
if(trace&&shaky)trace.push({ci,fourceOn:on,targets:indices,steps:[],pre:shaky[ci]?2:1,head:mask?ci<<8|mask:ci+':'+indices.join(',')});
const weaponRequirements=trace?[]:null;
if(!solverWeaponPurposeOK(action,sk,targets,null,assign,ci,chars,weaponRequirements,sd,on))return done(ci,'weapon_idle');
const uniform=sd.numeric&&sd.orders.length===1&&tableOf(sd.orders,0,on);
let misses=0;
if(sd.numeric)for(let i=0;i<targets.length;i++){
const row=(uniform||tableOf(sd.orders,i,on))[targets[i].hex];
if(!row||!row.hit||!Number.isFinite(row.min)||!Number.isFinite(row.max)||row.min<0||row.max<row.min)return done(ci,'at_unknown');
if(row.min===0&&row.max===0)misses++;
else if(actionAtUnstable(action,row.min,row.max))return done(ci,'at_unstable');
}
const err=SolverActionGate.atError(action,sk,targets.length,misses,true);
if(err!=='at_mismatch')s.actualAT+=action.at;
if(err)return done(ci,err);
if(mul>1){
const benefited=indices.filter((index,i)=>solverEggCanBenefit(action,[sim[index]],uniform||tableOf(sd.orders,i,on)));
if(!benefited.length)return done(ci,'no_egg_damage');
eggBenefited.push(benefited);
}
if(tape)tape.push(ci,targets.length);
const traceRow=trace?{ci,fourceOn:on,targets:indices,steps:[]}:null;
if(traceRow&&weaponRequirements.length)traceRow.weaponRequirements=weaponRequirements;
const ahead=traceRow&&shaky&&{solo:targets.length===1,left:alive.length};
if(traceRow)trace.push(traceRow);
for(let i=0;i<targets.length;i++){
const index=indices?indices[i]:targets[i].index;
let target=sim[index],down;
if(sd.execute){
if(!isMetalHex(target.hex))return done(ci,'non_metal_issen');
if(tape)tape.push(index,0,0,0);
if(traceRow)traceRow.steps.push({index,execute:true});
const reason=stepReason(ci,target,null,s.mainKilled);
if(reason)return done(ci,reason);
target=solverWritable(s,target);
down=metalExecuteInst(target);
}else{
const step=stepOf(target,sd,ci,i,on,mul,lv,fourceBenefited,index,uniform);
if(tape)tape.push(index,step.hp,step.hpLow,+(sd.numeric&&step.damage===0&&step.row.max===0));
if(traceRow){
const damage=step.row,entry={index,dead:step.dead,live:!!(damage&&damage.hit&&damage.hit.min>0)};
if((step.dead||step.uncertain)&&sd.numeric)entry.killFloor=target.killFloor;
if(ahead)entry.fate=solverReplayFates(fates,ci,index,ahead,target,s.mainKilled,stepReason);
traceRow.steps.push(entry);
}
let reason=stepReason(ci,target,step,s.mainKilled);
if(reason==='uncertain'&&ci===lastCI&&!mercyFinal){
if(target.groupIdx===0)s.lastMainKill=ci;
if(alive.length!==targets.length||s.possible)return done(ci,'not_clear');
if(solverOrangeOpen()){
s.possible=true;
step.dead=true;step.uncertain=false;step.damage=step.high;step.hp=step.hpLow;
reason=stepReason(ci,target,step,s.mainKilled);
}else if(!solverGoldFound()){
for(let j=i+1;j<targets.length;j++){
const h=stepOf(targets[j],sd,ci,j,on,mul,lv);
if(!h.dead)return done(ci,'not_clear');
if(tape)tape.push(indices?indices[j]:targets[j].index,h.hp,h.hpLow,+(sd.numeric&&h.damage===0&&h.row.max===0));
}
}
}
if(reason)return done(ci,reason);
if(step.dead&&target.groupIdx===0&&s.weakKill<0&&!solverKillerFormOK(action,target.hex,sd.actor&&sd.actor.stats))s.weakKill=ci;
target=solverWritable(s,target);
SolverActionGate.commit(target,step);target.top-=step.low;target.hist|=(1+Math.min(i,sd.orders.length-1))<<(3*ci);
if(numericKills&&step.dead&&sd.numeric)numericKills.push(index);
down=step.dead&&target.groupIdx===0;
}
if(!target.alive){if(ci<4)s.r1Removal=true;s.allAlive=false;if(target.groupIdx>0)s.companionKilled=true;}
if(down){if(raceMulBars(ci,true))return done(ci,'race_mul_kill');s.mainKilled=true;s.lastMainKill=ci;}
}
if(repeats&&solverRepeatSkip(repeats,forks,ci,targets[0],s,true,mul))return null;
if(s.lastMainKill!==ci){
if(mul>1&&ci!==lastCI)return done(ci,'egg_chip');
if(raceMulBars(ci,false,true))return done(ci,'race_mul_kill');
}
}
if(s.weakKill>=0)return done(s.weakKill,'weak_killer');
if(eggBenefited)for(const list of eggBenefited)if(!list.some(t=>numericKills.includes(t)))return done(combo.length-1,'no_egg_damage_goal');
if(inlineFource&&!fourceBenefited.some(t=>numericKills.includes(t)))return done(combo.length-1,'no_fource_damage_goal');
return done(-1,null,sim.every(i=>!i.alive));
};
const{runs,trace}=evaluation;
if(runs)runs.shaky=shaky;
const assigns=buildSolverEggAssignments(combo,{dmgCIs:eggEligibleCIs,assign,chars,eggCIs,forcedAssign:eggCIs.length||forcedEggAssign!==undefined?forcedEggAssign:externalAssign,eggTargets:evaluation.eggTargets});
const fits=run=>(!mercyFinal||SolverActionGate.mercyPhaseOK(phase,run.fallbackKind))&&
solverBatFits(run,evaluation.bat,roundCost)&&(!evaluation.accept||evaluation.accept(run,actions));
const minRuns=[],minOf=solverReplayRuns(minRuns,assigns,play,repeats);
const orange=solverOrangeOpen();
let best=null;
goldSearch:for(let i=0;i<assigns.length;i++){
const lows=minOf(i),compareEggs=mercyFinal&&assigns[i].eggAssign&&i+1<assigns.length;
for(let a=0;a<lows.length||lows.more();a++){
const r=lows[a];
if(!r.allDead||r.rejectAt>=0)continue;
if(r.possible){
if(orange&&!best&&fits(r))best={rating:'orange',index:i,low:r};
if(best&&outInfo.orangeOnly)break goldSearch;
continue;
}
if(outInfo.orangeOnly)continue;
const k=r.lastMainKill;
if(compareEggs&&k>=0){
const preferred=solverPreferredEggs(lows,assigns,i,k);
if(preferred)for(const index of preferred){
const others=minOf(index);
for(let b=0;b<others.length||others.more();b++){
const low=others[b];
if(low.allDead&&low.rejectAt<0&&low.lastMainKill===k&&fits(low)){best={rating:'gold',index,low};break goldSearch;}
}
}
}
if(fits(r)){best={rating:'gold',index:i,low:r};break goldSearch;}
}
}
if(raceMulKills&&raceMulKills.c===combo){
for(const list of minRuns)if(list)for(const r of list)if(r.lastMainKill>=0)raceMulKills.k.add(r.lastMainKill);
for(const list of minRuns)if(list)for(const k of list.kills)raceMulKills.k.add(k);
}
const rejected=!best&&minRuns[0]&&minRuns[0][0];
if(best&&evaluation.pairs)for(let i=0;i<assigns.length;i++){
const lows=minOf(i);
while(lows.more());
for(const low of lows)if(low.allDead&&low.rejectAt<0&&low.possible===best.low.possible&&fits(low))evaluation.pairs.push(low.trace.filter(row=>!row.pre));
}
if(runs){
minRuns.forEach((list,alloc)=>{
for(const r of list)runs.push({egg:assigns[alloc].eggAssign,trace:r.trace,rejectAt:r.rejectAt,fource:r.reason==='no_fource_damage_goal',open:orangeStart(r)&&fits(r)});
});
}
if(trace){
trace.length=0;
const run=best?best.low:rejected;
if(run&&run.trace)for(const row of run.trace)if(!row.pre)trace.push(row);
}
if(best){
const{eggAssign,eggTargets}=assigns[best.index];
if(eggAssign)outInfo.eggAssign=eggAssign;
outInfo.eggTargets=eggTargets;
}
const record=outInfo.record;
if(record){
if(best&&record.open){
record.tape=best.low.tape;
if(!record.actions){record.actions=actions;record.signature=run=>solverReplaySignature(run,combo,instances,inlineFource,skillDmg);}
if(best.low.actionResults)outInfo.actionResults=best.low.actionResults;
}
}else{
outInfo.pathSig=best&&describe?solverReplaySignature(best.low,combo,instances,inlineFource,skillDmg):'';
if(captureActions)outInfo.actionResults=best?(best.low.actionResults||actions(best.low)):[];
}
outInfo.r1Removal=best?best.low.r1Removal:false;
outInfo.actualAT=best?best.low.actualAT:rejected?rejected.actualAT:undefined;
outInfo.fallbackKind=best&&best.rating==='gold'?best.low.fallbackKind:undefined;
outInfo.finIdx=finIdx;
if(best)outInfo.rejectLast=outInfo.reachLast=Infinity;
else{
let last=-1,reach=-1;
for(const list of minRuns)for(const{rejectAt,reason}of list){
const at=rejectAt<0?Infinity:rejectAt;
last=Math.max(last,at);reach=Math.max(reach,reason==='earlyclear'?at-1:at);
}
outInfo.rejectLast=last;outInfo.reachLast=reach;
}
if(!best&&!mercyFinal&&!orange&&!solverGoldFound())outInfo.maybeOrange=minRuns.some(list=>list.some(r=>orangeStart(r)&&fits(r)));
return best?best.rating:null;
}
function solverDeferredAssignments(state,entry,eligible){
if(!entry){state.assignments=null;return;}
if(eligible){
(state.assignments||(state.assignments=new WeakMap())).set(entry,eligible);
return;
}
const jobs=state.assignments,list=jobs&&jobs.get(entry);
if(!list||!solverOrangeOpen())return null;
jobs.delete(entry);
return list;
}
const solverNoteGold=rating=>{if(rating==='gold'&&_solverGoldState&&!_solverGoldState.gold){_solverGoldState.gold=true;solverDeferredAssignments(_solverGoldState);}};
function verifySolverConditionParty(combo,targets,bat,party,assign,tensionMul,fourceEls,forcedEggAssign,captureActions,out,evaluatedRating,eggTargets){
if(!priOrderOK(combo)||!solverMultiPlayerEnabled()&&isMultiTargetOnly(combo,assign))return null;
if(!solverConditionPartyDomainOK(party))return null;
const{locks,pri}=solverSlotsOf(combo);
let state=0;
for(let ci=0;ci<combo.length;ci++){
const actor=assign[ci];
state=solverActorSlotOK(party[actor].job,locks,ci,actor,pri,state);
if(state<0)return null;
}
if(!solverEarlyStopStructureOK(combo))return null;
if(solverFinalActionIndex(combo)===undefined)return null;
const total=groupTotal(targets);
const trace=out.trace||(out.runs?[]:null);
const rating=evaluatedRating===undefined?checkSolverDamage(combo,targets,
tensionMul,fourceEls,out,assign,forcedEggAssign,party,
{captureActions:captureActions||!!out.accept,inspectActions:!!out.accept,eggTargets,bat,runs:out.runs,trace,pairs:out.pairs,fates:out.fates,
accept:(run,actions)=>(!out.accept||out.accept(solverRunActions(run,actions)))&&(!('kind'in out)||run.fallbackKind===out.kind)}):evaluatedRating;
if(!rating)return null;
const cost=solverRoundCost(combo,total,out.r1Removal);
if(!Number.isInteger(out.actualAT))return null;
if(evaluatedRating!==undefined)solverNoteGold(rating);
return{rating,party,assign:assign.slice(),eggAssign:out.eggAssign||forcedEggAssign||null,eggTargets:out.eggTargets||eggTargets||{},
finIdx:out.finIdx,actualAT:out.actualAT,roundCost:cost,pathSig:out.pathSig||'',
...(out.fallbackKind?{fallbackKind:out.fallbackKind}:{}),
...(out.actionResults?{actionResults:out.actionResults}:{}),...(out.trace?{trace}:{})};
}
let solverAssignVisitor=solverFirst;
function searchSolverAssignments(search,combo,tensionMul,fourceEls,accept,field){
const state=_solverGoldState;
const key=solverShared()&&state&&state.walk&&!accept&&solverGroupCanonical(combo,search.targets,
'assign|'+tensionMul+'|'+(fourceEls||'')+'|'+!!field);
const incomplete=_solverSearchIncomplete;
if(key){
const known=solverShared(key);
if(known){
if(!known.best)return known;
const proof=known.best.battleProof;
solverNoteGold(proof.rating);
return{...known,best:{...known.best,battleProof:{...proof,actionResults:solverRunActions(proof,null,search.targets)}}};
}
}
const entry={best:null,last:-1,kills:accept?null:new Set()};
{
const{targets,chars,bat}=search;
let eligible,proved;
if(field)field.cut=false;
const score=(assign,note)=>{
const out=accept?{accept}:{},seen=!note&&entry.kills||new Set(),previous=raceMulKills;
raceMulKills={c:combo,k:seen};
let result;
try{
result=accept?verifySolverConditionParty(combo,targets,bat,chars,assign,tensionMul,fourceEls,undefined,true,out)
:checkSolverDamage(combo,targets,tensionMul,fourceEls,out,assign,undefined,chars,{bat,captureActions:true,field});
}finally{raceMulKills=previous;}
if(note){note(out.rejectLast,seen);if(entry.kills)for(const i of seen)entry.kills.add(i);}
let last=out.rejectLast;
if(out.maybeOrange){
let actors=0;
for(let ci=0;ci<assign.length;ci++)actors|=assign[ci]<<(2*ci);
(eligible||(eligible=[])).push(actors);
if(!accept)last=Infinity;
}else if(result){
const rating=accept?result.rating:result;
if(accept)solverNoteGold(rating);
if(!entry.best||getRankOrderValue(rating)>getRankOrderValue(entry.best.rating)){
entry.best={rating,assign:accept?result.assign:assign,eggAssign:out.eggAssign||null,battleProof:accept?result:null};
proved=out;
}
}
entry.last=Math.max(entry.last,last==null?Infinity:last);
return entry.best&&entry.best.rating==='gold'||last;
};
forEachSolverAssignment(combo,chars,solverAssignVisitor(score,search,combo,tensionMul,fourceEls,field,entry),field);
if(field&&field.cut)entry.last=Infinity;
if(proved&&!accept){
const best=entry.best;
best.battleProof=verifySolverConditionParty(combo,targets,bat,chars,best.assign,tensionMul,fourceEls,proved.eggAssign,true,proved,best.rating);
}
if(!eligible||solverGoldFound()||accept&&entry.best){
if(key&&incomplete===_solverSearchIncomplete)solverShared(key,entry);
return entry;
}
solverDeferredAssignments(state,entry,eligible);
}
entry.resume=()=>{
const list=solverDeferredAssignments(state,entry);
if(list){
for(const actors of list){
const assign=combo.map((v,i)=>actors>>(i*2)&3),out={accept,orangeOnly:true};
const battleProof=verifySolverConditionParty(combo,search.targets,search.bat,search.chars,assign,tensionMul,fourceEls,undefined,true,out);
if(battleProof){
entry.best={rating:battleProof.rating,assign:battleProof.assign,eggAssign:battleProof.eggAssign,battleProof};
break;
}
}
}
return entry.best;
};
return entry;
}
function solverMercyRouteCut(field,trial){
if(!field||!field.actors)return false;
let alive=1<<field.full;
for(let p=0;p<trial.length;p++){
const moves=field.path[p]=solverFieldMoves(field,trial[p]);
const move=p<field.fixed?moves[p-solverRoundStart(p)]:moves.joint;
if(!move){alive=0;break;}
alive=p+1===trial.length&&!field.last?alive&move.ends:solverStructureBounds(alive,p+1,move,!field.removed,field);
if(!alive)break;
if(p+1===field.fixed)field.start=alive;
}
return!alive;
}
let solverMinStatStep;
let solverFinisherScreen=solverNone;
function solverResumeAssignment(combo,base,ordered,mercy){
return()=>{
const best=base.resume&&base.resume();
return best?{combo,best}:ordered&&ordered()||mercy&&mercy();
};
}
function applySolverOrder(entry,order){
if(!order)return;
const{combo,best,resume}=order;
if(best){
entry.combo=combo;entry.kill=best.rating;entry.eggAssign=best.eggAssign||null;
entry.assign=best.assign;entry.battleProof=best.battleProof;
return entry;
}else if(resume){
const previous=entry.resume;
entry.resume=()=>{
if(previous)previous();
if(!entry.battleProof)applySolverOrder(entry,resume());
delete entry.resume;
};
}
}
function solverPlanIdentityKey(combo,band,entry){
const plan=[],ids=entry&&[];
let fixedForm=false;
for(const v of combo){
if(!(v.at>0))continue;
const sk=lookupSkill(v.id),fixed=weaponMetaValue(v.equip,'fixedDmg');
const baseSkillId=fixed&&sk.baseSkillId!==undefined?sk.baseSkillId:sk.id,baseSkill=fixed&&lookupSkill(baseSkillId);
if(ids)ids.push(baseSkillId);
if(fixed)fixedForm=true;
const representative=solverBasicSkillOf(baseSkill?{...v,id:baseSkillId,jp:baseSkill.jp,needle:false}:v)||baseSkillId;
const key=representative+'|'+v.at;
plan.push(band?key:key+'|'+SolverActionGate.hits(v)+'|'+(v.earlyKill?1:0)+'|'+(!fixed&&v.needle?1:0));
}
const key=plan.sort().join('+');
if(entry){
entry.planKey=key+'|'+(entry.fallbackKind||'');
entry.skillKey=ids.sort().join('+');entry.fixedForm=fixedForm;
}
return key;
}
function mergeSolverPlanVariants(byKey,hexId){
const rating=e=>e.kill||e.conditionProof&&e.conditionProof.rating;
return Array.from(byKey.values(),group=>{
let head=group[0],tier;
const rank=rating(head);
for(let i=1;i<group.length;i++){
const e=group[i];
if(e===head||rating(e)!==rank)continue;
const bare=e.fixedForm!==head.fixedForm?+e.fixedForm-+head.fixedForm:rank==='gold'&&e.buffCount!==undefined&&head.buffCount!==undefined?+(e.buffCount>0)-+(head.buffCount>0):0;
if(bare<0){head=e;tier=null;}
else if(!bare){
if(tier==null)tier=solverPlanHeadTier(head,hexId);
if(!tier)continue;
const t=solverPlanHeadTier(e,hexId);
if(t<tier){head=e;tier=t;}
}
}
if(group.length>1)head.planVariants=group.filter(e=>e!==head);
return head;
});
}
const solverBuffCount=combo=>combo.reduce((n,v)=>n+(v.at===0&&!isSolverNonDamageRemoval(v)),0);
function mergeSolverAreaPlans(heads,hexId){
const first=SOLVER_AREA_SKILLS[0],isArea=v=>SOLVER_AREA_SKILLS.includes(v.id),byPlan=new Map();
for(const e of heads)if(e.combo.some(isArea))
solverMapEntry(byPlan,solverPlanIdentityKey(e.combo.map(v=>isArea(v)?{...v,id:first}:v))+'|'+(e.fallbackKind||''),Array).push(e);
const places=new Map();
for(const group of byPlan.values()){
if(group.length<2)continue;
const rows=group.map(e=>[e,...e.planVariants||[]]);
let head,buffs,effort;
for(const e of[...group,...rows.flatMap(list=>list.slice(1).filter(e=>!e.fixedForm===!list[0].fixedForm&&solverPlanHeadTier(e,hexId)===solverPlanHeadTier(list[0],hexId)))]){
const n=solverBuffCount(e.combo),need=solverPlanEffort(e);
if(!head||n<buffs||n===buffs&&need<effort){head=e;buffs=n;effort=need;}
}
rows.unshift(...rows.splice(rows.findIndex(list=>list.includes(head)),1));
for(const e of group)places.set(e,null);
places.set(rows[0][0],head);
head.planVariants=rows.flat().filter(e=>e!==head);
}
return places.size?heads.map(e=>places.has(e)?places.get(e):e).filter(Boolean):heads;
}
function solverDescendingGroups(groups){return[...groups.keys()].sort((a,b)=>b-a).map(k=>groups.get(k));}
function solverFinisherLevels(rows,hexId,chars,multi){
if(rows.length<2)return rows.length?[rows]:[];
const levels=new Map();
for(const e of rows){
const ci=e.finish=solverFinalActionIndex(e.combo,true,true);
const score=solverOrder.rank(e.combo[ci],hexId,chars,e.floorDead,multi);
solverMapEntry(levels,score,Array).push(e);
}
return solverDescendingGroups(levels);
}
function solverResultLayers(entries,planType,metalFallback){
const seen=new Set(),layers=new Map();
for(const entry of entries){
const{combo,battleProof}=entry;
entry.actionSig=solverComboActionSignature(combo);
const sig=JSON.stringify(battleProof?[combo.some(v=>v.tgtGroup!==undefined||v.priSwap)
?solverComboActionSignature(combo.map(v=>v.tgtGroup===undefined&&!v.priSwap?v:{...v,tgtGroup:undefined,priSwap:undefined})):entry.actionSig,battleProof]
:[entry.actionSig,entry.eggAssign||{},entry.fallbackKind||'']);
if(seen.has(sig))continue;
seen.add(sig);
solverMapEntry(layers,solverOrder.layer(entry,planType,metalFallback),Array).push(entry);
}
return solverDescendingGroups(layers);
}
function solverMainKillRivals(combo,bat,total,onlyMain,visit,singleMain,proof){
const at=typeof visit==='number';
let first=0,end=combo.length;
if(at){first=visit;end=first+1;}
else if(!visit&&onlyMain){
const mercy=solverMercyIndex(combo),last=solverFinalActionIndex(combo,true,true);
if(mercy>=0&&last>mercy)first=last;
}
const fall=at||visit||first?undefined:solverRoundFall(combo,total,bat);
if(fall===false)first=4;
else if(fall&&singleMain&&combo.every(v=>v.at>0&&!isSolverNonDamageRemoval(v)))end=4;
for(let ci=first;ci<end;ci++){
if(proof&&proof.actionResults&&!proof.actionResults.some(r=>r.ci===ci&&r.kind==='damage'&&r.targets.some(t=>t.groupIdx===0&&t.outcome==='ko')))continue;
if(at)return true;
const action=combo[ci];
if(!solverPlainForm(action)||weaponMetaValue(action.equip,'fixedDmg'))continue;
const basic=SOLVER_BASIC_SKILLS.includes(action.id),base=basic?action.id:solverBasicSkillOf(action),sk=base&&lookupSkill(action.id);
const byType=!basic&&base&&solverBasicSkillOf(action,'tmul');
if(!sk||!byType&&(!isHitBased(sk)||action.tgtGroup>0&&solverLocksGroup(sk)))continue;
if(visit&&visit!==true)visit(ci,basic,base,sk,byType);
else if(!basic)return true;
}
return false;
}
function solverRivalIndex(rows,useStats,bat,total,onlyMain,singleMain){
const slots=new Map();
for(const e of rows){
const proof=useStats?e.battleProof:e.conditionProof;
let parts,context;
solverMainKillRivals(e.combo,bat,total,onlyMain,(ci,basic,base,sk,byType)=>{
if(!parts){
parts=e.actionSig.split('\x1e');
context=JSON.stringify([proof.rating,proof.assign,proof.eggAssign,proof.fallbackKind])+'\x1d';
}
const own=parts[ci];
parts[ci]=base;
const key=context+parts.join('\x1e');
parts[ci]=own;
const list=solverMapEntry(slots,key,Array);
list.push({e,ci,basic,sk,byType});
if(byType)list.byType=true;
},singleMain);
}
for(const list of slots.values()){
if(list.length<2||!list.some(x=>x.sk.id!==list[0].sk.id))continue;
for(const{e,basic}of list)if(!basic)(e.rivals||(e.rivals=[])).push(list);
}
}
function solverRivalQueue(rows,pending,selected,full){
solverKeep(rows,e=>!e.replaced&&(!full||selected.has(e.planKey)));
const rivals=[];
for(const e of rows)if(e.rivals){
for(const list of e.rivals)if(!list.queued){
list.queued=true;
rivals.push(list);
for(const{e:peer}of list)if(!peer.lazyBounds&&peer.conditionState&&!peer.ordered){
peer.ordered=true;
pending.push(peer);
}
}
e.rivals=null;
}
return rivals;
}
function solverOrderingBounds(rows,selected,pending,useStats,multi){
const keys=new Set(selected);
for(const e of rows)keys.add(e.planKey);
if(keys.size>30){
rows.ranked=true;
if(!useStats&&multi)for(const e of rows)if(e.finish>0&&e.conditionState&&!e.ordered){
if(solverChipActionIndex(e.combo,null,e.finish)<0)continue;
e.ordered=true;
pending.push(e);
}
return pending.length>0;
}
return false;
}
let solverFinalizeProofStep;
let solverFinalizeEntry=(e,targets,hexId,bat,forOrder)=>{
const end=forOrder?solverRankEnd:solverShowEnd;
if(solverWork<end)try{
solverWorkEnd=Math.min(end,solverWork+60e6);
return solverFinalizeProofStep(e,targets,hexId,bat,forOrder);
}catch(stop){if(stop!==SOLVER_STOP)throw stop;}
finally{solverWorkEnd=Infinity;}
solverLimitHit();
if(!forOrder)e.conditionProof=null;
};
function orderSolverEntries(args){
const{useStats,metalFallback,planType,filtered,stop,bat,hexId,_offTargets:targets}=args;
if(!args.layers){
args.layers=solverResultLayers(filtered,planType,metalFallback);
args.selected=new Set(args.prior);
args.kept=[];
args.pending=[];
args.total=groupTotal(targets);args.multi=args.total>1;
args.compare=solverResultOrder(hexId,useStats?args.chars:null);
filtered.length=0;
solverRankEnd=Math.max(solverWork+10e6,120e6);solverShowEnd=Math.max(solverRankEnd+30e6,240e6);
if(!args.shown&&args.layers.length)window._solverFallback=args.layers.every(rows=>rows.every(e=>e.fallback));
if(stop&&stop.on&&args.layers.length)return true;
}
const{layers,selected,kept,pending,multi}=args,mon=MONSTER_DB[hexId];
while(layers.length||args.levels){
if(!args.levels){
const rows=layers.pop(),full=selected.size===30;
let alternatives=false;
for(const e of rows){
solverPlanIdentityKey(e.combo,false,e);
if(!alternatives&&(!full||selected.has(e.planKey))&&e.combo.some(solverBasicSkillOf))alternatives=true;
}
if(rows.length>1&&alternatives&&!(solverFieldMetal&&isMetalHex(hexId)))solverRivalIndex(rows,useStats,bat,args.total,args.onlyMain,!useStats&&!solverFieldMetal&&targets[0].count===1);
if(full)solverKeep(rows,e=>selected.has(e.planKey));
args.levels=solverFinisherLevels(rows,hexId,useStats?args.chars:null,multi);
}
while(args.levels.length){
const rows=args.levels[args.levels.length-1],full=selected.size===30;
if(!args.rivals)args.rivals=solverRivalQueue(rows,pending,selected,full);
if(pending.length){
solverKeep(pending,e=>solverFinalizeEntry(e,targets,hexId,bat,true));
if(pending.length)return true;
}
for(const list of args.rivals){
const preferred=new Map();
for(const x of list){
const{e,ci,basic,sk}=x,proof=useStats?e.battleProof:e.conditionProof;
if(!proof.actionResults)continue;
const main=solverMainKillRivals(e.combo,bat,args.total,args.onlyMain,ci,false,proof);
if(!main&&!x.byType&&!(basic&&list.byType))continue;
const key=x.key=JSON.stringify([proof.eggTargets,proof.roundCost,proof.actionResults.map(row=>[row.ci,row.targets.map(t=>main?t.index:[t.index,t.outcome])])]);
const mul=basic?Infinity:(sk.el?mon.s[sk.el]:100)*solverTypeMul(sk,e.combo[ci].equip,mon),prior=preferred.get(key);
if(!prior||mul>prior.mul||mul===prior.mul&&sk.id<prior.id)preferred.set(key,{id:sk.id,mul});
}
for(const x of list)if(x.key&&!x.basic&&preferred.get(x.key).id!==x.sk.id)x.e.replaced=true;
list.length=0;
}
if(args.rivals.length){
args.rivals.length=0;
solverKeep(rows,e=>!e.replaced);
}
if(!full&&!rows.ranked&&rows.length+selected.size>30&&solverOrderingBounds(rows,selected,pending,useStats,multi))continue;
if(rows.ranked)rows.sort(args.compare);
solverKeep(rows,e=>{
if(selected.size===30)return selected.has(e.planKey);
selected.add(e.planKey);
return true;
});
if(rows.length)kept.push(rows);
args.rivals=null;
args.levels.pop();
}
args.levels=null;
}
if(!args.shown){
if(!useStats)for(const rows of kept)for(const e of rows)if(e.conditionState)pending.push(e);
args.shown=true;
}
if(pending.length){
solverKeep(pending,e=>solverFinalizeEntry(e,targets,hexId,bat));
if(pending.length)return true;
for(const rows of kept)solverKeep(rows,e=>e.conditionProof);
}
const groups=new Map();
for(const rows of kept){
if(rows.length>1&&!rows.ranked)rows.sort(args.compare);
if(solverFieldMetal&&_solverGoldState&&_solverGoldState.padOffset){
const start=targets[0].count;
for(let i=rows.length-1,end=rows.length;i>=0;i--){
const e=rows[i],ci=e.combo.findIndex(v=>v.supTarget);
if(ci<0){end=i;continue;}
if(i+1<end){
const next=rows[i+1];
if(args.compare(e,next)||solverOrder.swap(e,next)||
!next.combo.some(v=>v.supTarget&&v.id===e.combo[ci].id))end=i+1;
}
const combo=e.combo.slice();
combo[ci]={...combo[ci],tgtGroup:combo[ci].tgtGroup+1};
const proof=useStats?e.battleProof:e.conditionProof;
const actionResults=solverRunActions(proof,null,targets,start,start+_solverGoldState.padOffset);
rows.splice(end,0,{...e,combo,actionSig:solverComboActionSignature(combo),[useStats?'battleProof':'conditionProof']:{...proof,actionResults}});
}
}
for(const e of rows)solverMapEntry(groups,e.planKey,Array).push(e);
}
for(const head of mergeSolverPlanVariants(groups,hexId))filtered.push(head);
return false;
}
function deriveSolverBattlePlan(monGroups,monId,mercyLv,forceKillAll,mercyLevels,metal=true){
const summary=solverBattleSummary(monGroups,monId,mercyLv,forceKillAll,metal);
const{T,nonMetalSups,metalFallback,planType,naturalPlanType,postAlive,effMon,effectiveDeath}=summary;
mercyLv=summary.mercyLv;
let maxPostAlive=postAlive,mercyCertain=null,firstLv=0;
if(planType!=='kill_all'){
const afterMain=planType==='kill_mercy_clear'?1:0,left=(g,i)=>g.count-(i===0?afterMain:0);
let minLv=mercyLv;
for(const lv of mercyLevels||[])if(lv<minLv&&monGroups.some((g,i)=>left(g,i)>0&&effectiveDeath(g,lv)>0)){
if(afterMain&&!effectiveDeath(monGroups[0],lv)&&(!metal||!monGroups.some(g=>isMetalHex(g.hex))))firstLv=Math.max(firstLv,lv);
else minLv=lv;
}
mercyCertain=monGroups.map(g=>effectiveDeath(g,minLv)>0);
maxPostAlive=monGroups.reduce((sum,g,i)=>sum+(mercyCertain[i]?0:left(g,i)),0);
}
return{T,firstLv,onlyMain:planType==='mercy_first'&&maxPostAlive===1,round2Cost:solverRound2RemovalCost(T),hexId:monId,isMetal:metal&&isMetalHex(monId),nonMetalSups,metalFallback,planType,naturalPlanType,postAlive,effMon,maxPostAlive,mercyCertain,targets:()=>(monGroups||[]).map(g=>({hex:g.hex,count:g.count,death:effectiveDeath(g)}))};
}
function solverKmcHead(spec,search){spec.head=search;}
function solverKmcReach(spec,forms,sSkills){
const{spaces,maxPostAlive,postAlive,order,bat}=spec;
const headSlots=Math.max(1,...spaces.map(sp=>sp.hiLen-1)),tail=maxPostAlive>0;
const search=tail?buildSolverATSearch({variants:forms,late:forms.length},bat,headSlots-1):buildSolverATSearch(order,bat,headSlots);
const random=postAlive>1?forms.filter(v=>isSolverRandomTargetSkill(lookupSkill(v.id))).map(v=>v.at):[];
for(const sp of spaces){
if(!tail&&sp.key==='r1')sp.short=true;
sp.minDamage=Math.max(1,sp.loLen-1-spec.walk.mercyBuffs);
sp.roots=sSkills.map((v,i)=>search.reachesDepth(tail?0:i,sp.target-v.at,sp.minDamage-1,sp.hiLen-2));
sp.random=sp.hiLen>=4&&random.length>0&&sSkills.some((v,i)=>sp.roots[i]&&random.some(at=>search.reachesDepth(0,sp.target-v.at-at,Math.max(1,sp.minDamage-2),sp.hiLen-3)));
}
if(tail){
const state=solverStructureStep(spec.walk);
solverStructureStep(state,ACT_MERCY);
spec.tailShape={maxMonCount:maxPostAlive,hex:spec.hexId,groupCounts:state.groupMax,fieldTotal:state.otherMax+state.metalAlive};
if(spec.gated){spec.tailShape.stay=state;spec.tailShape.fource=spec.kmcFourceAction;}
}
solverKmcHead(spec,search);
}
let solverKillAllOptions=solverNoop;
let solverKillLayers=()=>1;
let solverSpareWithin=solverTrue;
let solverSpaceFull=()=>solverListOver;
function solverKmcTailOf(spec){return spec.tailShape;}
let solverBuffsKnown=solverFalse;
let solverMercyLimitsOf=solverNone,solverMercyPlaceCut=solverFalse;
function solverSecureProof(context,entry,found){entry.pendingProof=found;}
let solverDeferBoost=solverFalse;
function solverNoteSwap(orderedCombo,combo){if(orderedCombo&&orderedCombo!==combo)orderedCombo.swapOrigin=combo.swapOrigin||combo;}
function solverRawGroups(context,raw){return{raw,grouped:false};}
let solverQueueSplit=solverFalse;
let solverDropFields=solverNoop;
function solverReleaseCandidates(context,p){
if(p||context.dispatched){
solverDropFields(context);
if(context.dispatched)return;
if(context._offProofs)context._offProofs.clear();
p.rounds.length=0;
p.context=null;
return;
}
const{raceMulQueue}=context;
context.queues=context.combos=context.whole=context.swapped=raceMulQueue.queue=null;
}
function solverPruneGenericSwaps(filtered,context){
const ranks=new Map(context.genericSwapRanks),drop=new Set();
for(const e of filtered)e.genericSwap=solverGenericSwapKey(context,e.combo);
for(const e of filtered.slice().sort(solverOrder.swap)){
const rank=getRankOrderValue(e.kill),cp=solverGenericSwapRank(e.genericSwap,ranks,rank);
if(rank<=cp)drop.add(e);
}
solverKeep(filtered,e=>!drop.has(e));
}
let solverQueueOf=solverSecond,solverHoldQueue=solverTurnOver,solverAfterCandidate=solverNoop;
let solverQueueDone=solverFalse,solverMergeQueues=solverNoop;
let solverCarryProof=solverNoop;
function solverPlanBuild(prepared,meta){
const{isMetal,T,hexId,round2Cost}=meta;
const{monGroups,killTargets,chars,useStats,blockRule,bat,canRound2,deferKillAll,_metalHPs,_metalCount}=prepared;
const{planType,postAlive,maxPostAlive,mercyCertain,effMon,nonMetalSups}=meta;
const{excludedPads,supPads}=isMetal&&planType==='mercy_first'&&nonMetalSups.length?solverMetalSupportPads(monGroups,nonMetalSups,chars):{};
const phaseBCounts=isMetal&&killTargets?killTargets.map((t,i)=>isMetalHex(t.hex)||planType!=='kill_all'&&mercyCertain&&mercyCertain[i]?0:t.count||0):null;
const guardedAfter=!useStats&&blockRule&&!!mercyCertain&&killTargets.every((g,i)=>mercyCertain[i]||MONSTER_DB[g.hex].s[4]>0);
const longBat=!useStats&&canRound2&&solverLongBat(T,bat);
const walk={isMetal,killTargets,T,planType,postAlive,effMon,mercyCertain,guardedAfter,onlyMain:meta.onlyMain,longBat,phaseBCounts};
if(phaseBCounts&&(planType==='kill_all'||postAlive===maxPostAlive))walk.after=killTargets.map((t,i)=>({hex:t.hex,count:phaseBCounts[i]}));
return{partial:prepared.partial,bat,canRound2,deferKillAll,round2Cost,hexId,maxPostAlive,excludedPads,supPads,walk,_metalHPs,_metalCount};
}
let solverMercyATList=solverNone,solverLayerBandOf=solverFalse,solverLayerDone=solverNoop;
let solverResetCache=solverNoop,solverPlanSetup=solverNoop;
function solverRunSteps(steps){
let next=steps.next();
while(!next.done)next=steps.next();
return next;
}
let solverPauseAt=solverNone;
function solverFinisherMask(context,c,loose,read){
const hexId=context.hexId,cap=monHpMin(context.mon.s[0])-1;
let spent=0,spread=0,forced=0,eggs=false;
for(let i=0;i<c.length;i++){
const v=c[i];
if(!(v.at>0)){if(solverEggSource(v))eggs=true;else return;continue;}
if(isSolverNonDamageRemoval(v))return;
const row=read(v);
if(!row)return;
spent+=row.cost;spread+=row.gap;
if(row.last){if(forced)return 0;forced=1<<i;}
}
let mask=0;
const gold=solverGoldFound()&&!eggs&&(!loose||c.length===8||c.some(_actionPri));
for(let i=0;i<c.length;i++){
const v=c[i];
if(!(v.at>0)||forced&&forced!==(1<<i))continue;
const row=read(v),room=cap-spent+row.cost;
if(room<row.head||eggs&&!solverEggDamageAction(v))continue;
if(gold){
const need=context.mon.s[0]-cap+spread-row.gap;
if(row.peak<need||row.hits>1&&Math.floor(room/(row.hits-1))-row.gap<need)continue;
}
if(loose)return 1;
if(solverKillerFormOK(v,hexId,null))mask|=1<<i;
}
return mask;
}
let solverTrialsOf=solverNone,solverEndingsGiven=solverFalse,solverNoteTrial=solverNoop;
let solverKeepOrders=solverNoop;
function solverPriorityFloor(combo,hp,chip){
let sum=0,top=0;
for(const v of combo)if(v.at>0||isSolverNonDamageRemoval(v)){const p=chip(v);sum+=p;if(p>top)top=p;}
return sum-top<hp;
}
let solverProofStart=solverNoop;
let solverProofBounds=(args,context,orange)=>{
const{show}=context;
if(orange||args.below){
solverRowMax=60e6;
return null;
}
const{filtered,heavy}=args,sigOf=i=>solverGenericSwapSig(filtered[i].genericSwap),keys=heavy&&new Set(heavy.map(sigOf));
const waits=swap=>heavy&&swap.parts.length&&solverGenericSwapSome(swap,key=>keys.has(key));
return{
skip({combo,genericSwap},next,order){
if(waits(genericSwap)){
heavy.push(order[next]);
keys.add(sigOf(order[next]));
}else if(!solverShowDefer(context,combo,args,order[next]))return false;
args.next=next+1;
return true;
},
note(e,found,proof){solverShowPlan(context,show,found.combo,proof);},
finish(){
const{late}=args;
if(!context.done)return;
solverRowMax=60e6;
if(args.heavy){
for(const i of args.heavy)args.order.push(i);
args.heavy=null;args.retry=true;
return null;
}
if(!late)return;
args.late=null;
for(const i of solverShowKeep(context,late,i=>context.filtered[i].combo))args.order.push(i);
return null;
}
};
};
let solverProofPaused=solverTurnOver,solverProofRemote=solverFalse;
let solverProofWait=solverFalse;
let solverSwapShort=solverFalse;
function solverPriForm(v,eq){return{...v,equip:eq,note:WEAPON_META[eq].note,priSwap:true};}
function solverSpearForm(v){
const fast=lookupSkill(SKILL_ID.しっぷうづき);
return{id:fast.id,jp:fast.jp,en:fast.en,at:v.at,equip:'',note:'',hits:1,...(v.tgtGroup!==undefined?{tgtGroup:v.tgtGroup}:{})};
}
function solverPriSwapCombos(combo,hexId,ordered,emitted,context){
const mon=MONSTER_DB[hexId];
if(solverFieldMetal&&(isMetalHex(hexId)||_solverFieldHexes&&_solverFieldHexes.some(isMetalHex)))return[];
const fast=lookupSkill(SKILL_ID.しっぷうづき),fan=[],spear=[],out=[];
combo.forEach((v,i)=>{
const sk=lookupSkill(v.id);
if(!(v.at>0)||v.equip||v.needle||v.earlyKill||_actionPri(v))return;
const rep=SOLVER_BASIC_SKILLS.includes(v.id)?1:0;
for(const eq of SOLVER_PRI_WEAPONS)if(solverWeaponCompatible(sk,eq)&&!solverSwapShort(combo,i,eq,solverPriForm))fan.push({i,a:solverPriForm(v,eq),rep,mul:(sk.mul||1)*solverTypeMul(sk,eq,mon)});
if(v.at===fast.at[0]&&v.id!==fast.id&&!solverSwapShort(combo,i,fast.id,solverSpearForm))spear.push({i,a:solverSpearForm(v)});
});
fan.sort(solverOrder.prioritySwap);fan.push(...spear);
fan.forEach(({i,a},turn)=>{
const list=combo.slice();list[i]=a;
const c=sortComboByPriority(list);
const{key,known}=solverSwapListed(emitted,c,ordered,hexId),original=combo[i];
if(known===undefined||known&&solverShowEarlier(context,known,combo,original,turn+1)){
const swap={from:combo,original,rows:[],prior:known?known.rows.concat(known.prior):[],queue:context&&context.qi,at:context&&context.ci-1,taken:context&&context.taken};
emitted.listed.set(key,swap);
out.push({combo:c,swapped:a,original,turn:turn+1,swap});
}
});
return out;
}
function solverGenericForm(v){return!v.needle&&(!v.equip||WEAPON_META[v.equip]&&WEAPON_META[v.equip].generic);}
function getSkillEquipOpts(id,hexId,kind,base,plain){
if(!base)return solverEquipOptions(id,hexId,kind);
const forms=[base];
if(solverGenericForm(base)){
if(plain)for(const o of solverEquipOptions(id,hexId,'plain'))forms.push({...base,...o});
for(const o of solverEquipOptions(id,hexId,kind==='screen'?undefined:kind))forms.push({...base,...o});
if(kind==='screen'&&!base.equip)for(const o of solverPriSwapCombos([base],hexId,false,{listed:new Map()}))forms.push(o.swapped);
}
return forms;
}
function solverDamageLow(action,sk,hexId,chars,fource,priority,position){
if(!sk.el&&fource!==null){
if(fource===undefined){
for(const id in FOURCE_EL)if(solverTargetImmuneToElement(0,hexId,false,FOURCE_EL[id]))return 0;
}else if(solverTargetImmuneToElement(0,hexId,false,fource))return 0;
}
const mon=MONSTER_DB[hexId];
const party=chars&&chars.map(c=>c.stats);
const points=equip=>{
if(sk.dmg&&!sk.dmg.st)return[null];
if(chars)return party;
if(sk.dmg)return[priority?SOLVER_STAT_KEYS.reduce((st,key)=>{st[key]=solverStatMin(key,0,true);return st;},{}):MIN_STATS];
const lo=solverStatMin('atk',equip,priority),def=mon.s[2];
return[...new Set([lo,...SOLVER_DEF_RATIOS.map(r=>Math.floor(def/r)+1)].map(atk=>Math.max(lo,Math.min(999,atk))))].map(atk=>({...MIN_STATS,atk}));
};
let low=solverFormLow(sk,hexId,action.equip,points,position);
if(low&&!sk.dmg&&priority===undefined&&!action.equip&&!action.needle)for(const o of getSkillEquipOpts(action.id,hexId)){
low=Math.min(low,solverFormLow(sk,hexId,o.equip,points,position));
if(!low)break;
}
return low;
}
function solverMinimumDamageBound(action,hexId,chars,fource,priority,withSpread=false,position){
const sk=lookupSkill(action.id),dm=sk.dmg;
if(!(action.at>0)||action.equip==='miss'||isSolverNonDamageRemoval(action)||dm&&!dm.rises)return{chip:0,head:0,removal:0,spread:0};
const mon=MONSTER_DB[hexId],hp=mon.s[0],limit=monHpMin(hp);
const fixed=weaponMetaValue(action.equip,'fixedDmg'),low=fixed||solverDamageLow(action,sk,hexId,chars,fource,priority,position);
const hits=SolverActionGate.hits(action),chip=low*hits,head=low*Math.max(0,hits-1);
let spread=0;
const equip=withSpread&&(action.equip||solverDefaultEquip(sk));
if(withSpread&&!fixed&&!METAL_ONLY_WEAPONS.has(equip)&&!isSolverRandomTargetSkill(sk)){
if(dm)spread=2*dm.s;
else if(priority){
const lowest=solverStatMin('atk',equip,true),r=calcPhysicalDamageRange(lowest,mon.s[2],sk.mul);
if(r.min>0)spread=r.max-r.min;
}
const cut=n=>Math.max(0,Math.floor(n-1e-6)),type=solverTypeMul(sk,action.equip,mon);
if(type!==1)spread=cut(spread*type);
if(sk.el)spread=Math.floor(spread*mon.s[sk.el]/100);
else if(fource)spread=fource.reduce((lo,el)=>Math.min(lo,cut(Math.floor(spread*mon.s[el]/100)*1.1)),spread);
spread*=hits;
}
return Object.freeze({chip,head,spread,removal:head>=limit?2:chip>=limit?1:0});
}
function solverCertainEarlyClear(combo,targets,start,priority,party,costs){
if(targets.length!==1)return-1;
const{hex:hexId,count=1}=targets[0],mon=MONSTER_DB[hexId];
if(count>1){
if(!costs&&(!priority||solverFieldMetal||combo.length>4||combo[combo.length-1].id!==SKILL_ID.みのがす))return-1;
let left=count,last=0,limit=count;
for(let i=start;i<combo.length;i++){
const v=combo[i];
if(!(v.at>0))continue;
const sk=lookupSkill(v.id);
if(!costs&&sk.target!=='S')continue;
if(costs&&atkDecay(sk))continue;
if(v.aoeK&&v.aoeK<limit)limit=v.aoeK;
const cost=solverMemo(costs,v,()=>{
if(costs&&!sk.dmg)return 0;
const removal=solverMinimumDamageBound(v,hexId,null,null,priority).removal;
if(!costs||!removal)return removal;
return sk.target==='S'?1:sk.target==='A'||sk.target==='G'?-(v.aoeK||1):0;
});
if(!costs&&cost>1)return i;
if(cost<0){if(last)return i;last=-cost;}
else left-=cost;
if(left<(costs?last:1)||last>limit)return i;
}
return-1;
}
if(solverFieldMetal&&isMetalHex(hexId))return-1;
const fource=getFourceEls(combo),chars=solverUseStatsEnabled()?party||readCharStatsFromDom():null,limit=monHpMin(mon.s[0]),fin=solverFinalActionIndex(combo,true);
let chip=0;
for(let ci=start;ci<fin;ci++){
chip+=solverMinimumDamageBound(combo[ci],hexId,chars,fource,priority).chip;
if(chip>=limit)return ci;
}
return-1;
}
function solverCandidateStructureOK(rawCombo,walk,out={}){
const{isMetal,killTargets,T,effMon:K,targets,start,priority,chars}=walk;
if(killTargets&&!solverGroupCanonical(rawCombo,killTargets))return false;
if(start)return solverCertainEarlyClear(rawCombo,targets,start,priority,chars)<0;
if(targets){
const random=rawCombo.findIndex((v,ci)=>ci<rawCombo.length-1&&solverRandomLast(v));
if(random>=0){out.rejectLast=random+1;return false;}
if(solverBlockRuleEnabled()&&!solverBlockCoverage(rawCombo,targets,out))return false;
const early=solverCertainEarlyClear(rawCombo,targets,0,undefined,chars);
if(early>=0){out.rejectLast=early;return false;}
if(solverRaceMulIndex(rawCombo,true)===null){out.rejectLast=Infinity;return false;}
if(priority)out.priority=solverCertainEarlyClear(rawCombo,targets,0,true,chars)>=0;
}
if(isMetal||!killTargets||T<=1)return true;
const state=solverStructureStep(walk);
if(walk.planType==='kill_mercy_clear'&&solverMercyIndex(rawCombo)>1)state.hitCap=T-1;
let reach=0;
for(const v of rawCombo){
if(!solverStructureStep(state,v))return false;
if(v.at>0)reach+=solverActionReach(v,K,state.largest);
}
return reach>=K;
}
function solverMercyOpenings(c,walk,round){
const{killTargets:groups,mercyCertain,T}=walk,fource=getFourceEls(c),base=(round-1)*4,out=[];
const stay=groups.reduce((n,t,i)=>mercyCertain[i]?n-t.count:n,T);
const early=[],late=[],free=[];
for(const v of c){
const g=v.tgtGroup,aoe=v.at>0&&v.aoeK!==undefined;
const before=!aoe||v.aoeK>=(g!==undefined?groups[g].count:T-solverElementWhiffCount(lookupSkill(v.id).el,groups,true,fource));
const after=!aoe||v.aoeK<=(g!==undefined?mercyCertain[g]?0:groups[g].count:stay);
if(!before&&!after)return out;
(before?after?free:early:late).push(v);
}
late.sort((a,b)=>b.aoeK-a.aoeK);
const rest=c.filter(v=>!early.includes(v)),eggs=early.length?rest.findIndex(v=>v.at>0):0;
for(const lead of eggs>0?[0,eggs]:[0]){
const slot=Math.max(lead+early.length,base);
if(slot>=Math.min(c.length,base+4)||slot+late.length>c.length)continue;
for(const tail of[rest,free.concat(late)]){
const trial=solverInsertMercy([...tail.slice(0,lead),...early,...tail.slice(lead)],slot);
if(!priOrderOK(trial)||!solverCandidateStructureOK(trial,walk))continue;
out.push(trial);
break;
}
}
return out;
}
function solverMercyPlacements(combo,walk,round,one){
const initial=round!==undefined,targets=!initial&&walk&&walk.killTargets;
if(!initial&&(!walk||walk.postAlive<=0||targets&&targets[0]&&targets[0].death>0))return[];
const old=solverMercyIndex(combo,initial?null:walk);
if(!initial&&old<0)return[];
if(initial&&old<0&&!solverFieldMetal&&walk.mercyCertain){const opened=solverMercyOpenings(combo,walk,round);if(opened.length)return opened;}
const c=initial?combo:combo.filter(v=>v.id!==SKILL_ID.みのがす);
if(!initial)round=old<4?1:2;
const metalFirst=initial&&c.some(v=>v.metalFirst);
let canonical=round===2?4:c[0]&&c[0].supTarget?1:0;
if(metalFirst){canonical=0;while(canonical<c.length&&isMetalExecutionAction(c[canonical]))canonical++;}
const out=[];
if(c.length<8&&(!initial||old<0)){
const execution=c.findIndex(v=>solverFieldMetal&&isMetalExecutionAction(v)||v.id===SKILL_ID.ザラキーマ);
let lo=round===2&&!metalFirst?4:0;
if(targets)for(let i=0;i<c.length;i++){
const group=c[i].tgtGroup;
if(group===undefined)continue;
if(!targets[group])return out;
if(walk.mercyCertain&&walk.mercyCertain[group])lo=Math.max(lo,i+1);
}
const hi=Math.min(c.length-1,round===2||metalFirst?7:3,!metalFirst&&execution>=0?execution:c.length-1);
for(let i=lo-1;i<=(metalFirst?lo-1:hi);i++){
const slot=i<lo?canonical:i;
if(i>=lo&&slot===canonical||slot<lo||slot>hi||!initial&&slot===old)continue;
const trial=solverInsertMercy(c,slot);
if(!priOrderOK(trial)||targets&&!solverCandidateStructureOK(trial,walk))continue;
out.push(trial);
if(initial||one)break;
}
}
if(!initial)return out;
if(!out.length)out.push(solverInsertMercy(c,canonical));
return solverCandidateStructureOK(out[0],walk)?out:solverMercyPlacements(out[0],walk,undefined,true);
}
function solverRaceMulAdd(c,{T,hexId,assignmentSearch,raceMulQueue},kills){
if(solverRaceMulIndex(c)>=0)return;
const gate=T===1&&makeFinisherGate(c);
const slots=gate||solverRaceMulFree(c)?c.keys():c[c.length-1].id===SKILL_ID.みのがす?kills||c.keys():[solverFinalActionIndex(c,true)];
for(const i of slots){
const v=c[i];
if(!v||!(v.at>0)||gate&&!gate(i)||solverFieldMetal&&isMetalExecutionAction(v)||!solverGenericForm(v))continue;
if(solverRaceMulFree(c)&&c.some((x,j)=>j>i&&solverVariantId(x)===solverVariantId(v)))continue;
for(const o of getSkillEquipOpts(v.id,hexId,'multiplier')){
const n=c.slice();n[i]={...v,...o};
const k=solverComboSig(n,assignmentSearch.forms);
if(!raceMulQueue.seen.has(k)){raceMulQueue.seen.add(k);raceMulQueue.queue.push(n);}
}
}
}
function expandComboEquipVariants(combos,hexId,checkOnly=false){
const metal=solverFieldMetal&&isMetalHex(hexId),result=[];
const targets=(_solverFieldHexes||[hexId]).map((hex,gi)=>({hex,count:_solverGroupCounts?_solverGroupCounts[gi]:1}));
const guarded=solverBlockRuleEnabled()&&targets.every(t=>MONSTER_DB[t.hex].s[4]>0);
const blocked=action=>guarded&&action.at>0&&!solverActionAntiBlock(action);
const prepare=(action,shut=blocked(action),one)=>{
const plain=shut?[]:[{action,kind:0}];
const opts=action.at===0||action.equip||action.needle||solverFieldMetal&&isMetalExecutionAction(action)?[]:getSkillEquipOpts(action.id,hexId,'plain');
const hasGeneric=opts.some(option=>WEAPON_META[option.equip].generic),all=hasGeneric?[]:plain;
for(const option of opts){
const equipped={...action,...option};
if(shut&&blocked(equipped))continue;
if(action.tgtGroup!==undefined&&!action.supTarget&&targets[action.tgtGroup]&&!weaponMetaValue(option.equip,'pri')){
const sk=lookupSkill(action.id);
if(!actionPlus1(sk,option.equip)&&!solverWeaponPurposeOK(equipped,sk,[targets[action.tgtGroup]],null,null,0))continue;
}
const generic=!!WEAPON_META[option.equip].generic,choice={action:equipped,kind:generic?2:1};
if(!generic)plain.push(choice);
if(hasGeneric)all.push(choice);
if(one&&all.length)break;
}
return{shut,plain,all,free:hasGeneric&&!shut?all.concat(plain[0]):all,modes:hasGeneric?2:plain.length>(shut?0:1)?1:0};
};
if(checkOnly)return!guarded?combos:combos.filter(action=>!blocked(action)||prepare(action,true,true).all.length>0);
const formsOf=solverFormsIndex(prepare);
const forms=[],bases=[],prev=[],slots=[],at=[],picked=[];
for(const combo of combos){
let bare=true,modes=0;
for(let i=0;i<combo.length;i++){
const form=forms[i]=formsOf(combo[i]);
if(form.shut)bare=false;
if(form.modes>modes)modes=form.modes;
}
solverSpend(220);
if(bare)result.push(combo);
if(!modes)continue;
picked.length=combo.length;
solverEquivalentSlots(combo,bases,prev);
for(let mode=1;mode<=modes;mode++){
let last=-1;
for(let i=0;i<combo.length;i++){
const choices=slots[i]=mode===2?solverRaceMulFree(combo)?forms[i].free:forms[i].all:forms[i].plain;
if(!choices.length){last=-1;break;}
for(const choice of choices)if(choice.kind>=mode){last=i;break;}
}
if(last<0)continue;
const enumerate=(slot,matched)=>{
if(slot===combo.length){
const sorted=sortComboByPriority(picked);
if(sorted!==picked&&(metal||solverFieldMetal&&picked.some(isMetalExecutionAction)))return;
const c=sorted===picked?picked.slice():sorted;
if(combo.finishRank!==undefined)c.finishRank=combo.finishRank;
if(combo.sourceIndex!==undefined)c.sourceIndex=combo.sourceIndex;
result.push(c);
return;
}
for(let k=prev[slot]<0?0:at[prev[slot]];k<slots[slot].length;k++){
const choice=slots[slot][k],hasMatch=matched||choice.kind>=mode;
if(!hasMatch&&slot>=last)continue;
picked[slot]=choice.action;at[slot]=k;
enumerate(slot+1,hasMatch);
}
};
enumerate(0,false);
}
}
return result;
}
function solverATOrder(forms,bat,split,hexId,open=false){
const variants=open?forms:expandComboEquipVariants(forms,hexId,true);
let late=variants.length;
while(split&&late>0&&isSolverRandomTargetSkill(lookupSkill(variants[late-1].id)))late--;
if(variants.some(v=>v.at>=bat))return{variants,late};
const sequence=variants.map((_,i)=>i).sort((a,b)=>(a>=late)-(b>=late)||solverOrder.at(variants[a],variants[b])||a-b);
return{variants,late,sequence};
}
function solverSingleHitBounds(v,hexId,chars,hexes,lit,mul,screen,low,two){
const forms=!screen?[v]:mul>1?getSkillEquipOpts(v.id,hexId,undefined,v).filter(u=>!_actionPri(u)):getSkillEquipOpts(v.id,hexId,'screen',v);
const row=!low&&chars.map(()=>null);
let chip=Infinity,head=Infinity;
for(const u of forms){
if(!chars){
const b=solverMinimumDamageBound(u,hexId,null,lit,true);
chip=Math.min(chip,b.chip);head=Math.min(head,b.head);
if(!chip)break;
continue;
}
const sk=lookupSkill(u.id),lock=getSkillClassLock(sk),hits=SolverActionGate.hits(u),boost=!low&&mul>1&&solverEggDamageAction(u,sk),closing=u.earlyKill||solverRandomLast(u)||two&&weaponMetaValue(u.equip,'wmul');
for(let a=0;a<chars.length;a++){
const c=chars[a];
if(lock&&!solverSlotRules(c.job,lock))continue;
const orders=solverActionDamageOrders(u,sk,hits,c,hexes,1,lit);
for(let on=orders[0].dmgF?1:0;on>=0;on--){
const r=tableOf(orders,0,on)[hexId];
if(!r.hit||actionAtUnstable(u,r.min,r.max))continue;
const before=r.head;
if(low){chip=Math.min(chip,r.max);head=Math.min(head,before);continue;}
const p=row[a]||(row[a]={top:0,floor:0,weak:1e9,head:Infinity,most:0,raise:0,gap:-1e9});
const t=boost?solverActionDamage(sk,hexId,on?lit:null,r.hit,hits,mul,actorLv(chars,null,a)):r;
p.head=Math.min(p.head,before);p.most=Math.max(p.most,r.max,t.max);p.raise=Math.max(p.raise,r.min,t.min);
if(closing)continue;
p.top=Math.max(p.top,r.max);p.floor=Math.max(p.floor,r.min);p.weak=Math.min(p.weak,r.max);p.gap=Math.max(p.gap,r.min-r.max);
}
}
}
if(low)return{chip:Math.min(low,chip),head:Math.min(low,head),removal:head>=low?2:chip>=low||forms.every(u=>u.earlyKill||solverRandomLast(u))?1:0};
row.priority=forms.some(_actionPri);
return row;
}
function solverSingleRemovalCapacity({variants,reachesDepth},hexId,bat,depths,floor){
if(solverFieldMetal&&isMetalHex(hexId))return null;
const hp=MONSTER_DB[hexId].s[0];
const chars=solverUseStatsEnabled()?readCharStatsFromDom():null;
const limit=monHpMin(hp),hexes=[hexId],removal=[],values=[],last=[];
for(let i=0;i<variants.length;i++){
const v=variants[i];
if(!(v.at>0)||isSolverNonDamageRemoval(v)||v.at>bat||!reachesDepth(0,bat-v.at,depths[0]-1,depths[depths.length-1]-1)){removal[i]=values[i]=last[i]=0;continue;}
const b=chars||floor?solverSingleHitBounds(v,hexId,chars,hexes,null,1,true,limit):solverMinimumDamageBound(v,hexId,null);
removal[i]=b.removal||+(v.earlyKill||solverRandomLast(v));
values[i]=b.chip;
last[i]=b.chip-b.head;
}
return{removal:{capacity:1,values:removal},chips:{limit,values,finalHit:last}};
}
function solverMaskHits(combo,ci,boost,fEls,field,masks,mixedMetal,priority,party,live){
solverSpend(110);
const v=combo[ci],sk=lookupSkill(v.id),random=isSolverRandomTargetSkill(sk),info={sk,tgt:SolverActionGate.targetKind(sk),random,metalAction:solverFieldMetal&&isMetalActionSkill(v)};
const byTarget=field.map(()=>[]),eq=v.equip,fixed=eq&&weaponMetaValue(eq,'fixedDmg'),soft={};
const bypass=solverActionAntiBlock(v,sk),block=!bypass&&solverBlockRuleEnabled(),anti=sk.blk!==0&&bypass,plus=eq&&!fixed?actionPlus1(sk,eq):0;
const idle=!!eq&&eq!=='miss'&&!solverUseStatsEnabled()&&!weaponMetaValue(eq,'falcon')&&!fixed&&!METAL_ONLY_WEAPONS.has(eq)&&!(plus&&sk.metal);
const metalHit=mixedMetal&&!field[0].metal&&metalChipPerHit(sk,eq);
return masks.map((alive,mask)=>{
if(party&&mask!==masks.length-1&&mask&~live)return;
const pick=SolverActionGate.targets(alive,v,info,true),row=[];
for(const group of pick.reason?[]:pick.options||[pick.targets]){
if(!mixedMetal||!group.some(t=>t.metal)){
const misses=solverElementWhiffCount(sk.el,group,false,!sk.el&&fEls&&(v.aoeK!==undefined&&v.aoeK!==group.length||v.at===sk.miss)?fEls:null);
if(SolverActionGate.atError(v,sk,group.length,misses,true))continue;
}else if(metalHit){
if(metalHit.max&&actionAtUnstable(v,metalHit.min,metalHit.max))continue;
let metals=0;
for(const target of group)if(target.metal)metals++;
let misses=metalHit.max?0:metals;
const limit=misses+group.length-metals;
for(;misses<=limit;misses++)if(!SolverActionGate.atError(v,sk,group.length,misses,true))break;
if(misses>limit)continue;
}
if(block&&group.some(t=>MONSTER_DB[t.hex].s[4]>0))continue;
if(idle&&(v.priSwap||!group.some(t=>{
if(anti&&MONSTER_DB[t.hex].s[4]>0)return true;
if(t.metal)return!!plus;
if(solverTypeMul(sk,eq,MONSTER_DB[t.hex],true)>1)return true;
if(plus&&!(t.hex in soft))soft[t.hex]=(fEls?[null,fEls]:[null]).some(force=>{const d=calcSkillDamage(sk,{...MIN_STATS,atk:solverStatMin('atk',eq,!!priority)},t.hex,force,plus,eq);return!d||!(d.min>d.plus1Eff);});
return!!plus&&soft[t.hex];
})))continue;
const damage=[];let hit=0,can=0;
for(let pos=0;pos<group.length;pos++){
const target=group[pos];
if(mixedMetal&&target.metal)continue;
const t=field.indexOf(target),hits=byTarget[t];
let d=hits[pos];
if(d===undefined&&party)d=hits[pos]=solverMinimumDamageBound(v,target.hex,party,null,false,false,pos+1);
if(d===undefined){
const bound=solverPaperDamageUpperBound(combo,target.hex,boost,fEls,ci,pos+1,priority!==undefined&&(sk.metal||mixedMetal&&plus));
if(bound.lastAtk!==undefined&&bound.lastAtk<solverStatMin('atk',v.equip,priority))d=null;
else{
const low=pos&&atkDecay(sk)?null:solverMinimumDamageBound(v,target.hex,null,fEls,!!priority,priority!==undefined);
d={min:bound.min,kill:bound.min,max:bound.max,chip:low?low.chip:0,head:low&&priority!==undefined?low.head:0,spread:low?low.spread:0,
killer:!SolverActionGate.hitRejectReason(target,bound.max)&&(priority===undefined||target.groupIdx||solverKillerFormOK(v,target.hex,null))};
}
hits[pos]=d;
}
if(!d)break;
hit|=1<<t;damage[t]=d;if(d.killer)can|=1<<t;
}
if(hit||mixedMetal)row.push({hit,can,damage,random});
}
return row;
});
}
function solverNeedOf(variants,need,exact,value){
if(!value){
const gold=need,mercy=exact;
let total=0,slack=0;
for(const t of variants)if(!t.metal&&(!mercy||!t.death)){
total+=t.hp;
if(!gold)slack=Math.max(slack,t.hp-t.hpLow);
}
return total-slack;
}
const n=variants.length,values=new Int32Array(n),most=new Int32Array(n+1);
if(need<0)most[n]=need;
for(let i=n-1;i>=0;i--){most[i]=most[i+1];if(variants[i].at>0){values[i]=value(variants[i],i);most[i]=Math.max(most[i],values[i]);}}
return{values,most,need,exact};
}
const solverSpareNeed=variants=>solverNeedOf(variants,1,false,v=>+!!v.spare);
function solverWalkPruning(variants,walk,ordered,round,priority,limits){
if(walk.isMetal||!walk.killTargets||walk.T<=1)return{};
const state=solverStructureStep(walk),metals=!walk.tail&&state.metalSups,K=walk.effMon;
const need=(need,exact,value)=>solverNeedOf(variants,need,exact,value);
let before,removal,chips,after,spent;
if(!ordered&&round&&!solverFieldMetal&&walk.planType==='mercy_first'){
solverStructureStep(state,ACT_MERCY);
state.hitCap=walk.T;
const capacity=state.otherMax,chars=solverUseStatsEnabled()?readCharStatsFromDom():null,values=new Uint8Array(variants.length);
const targets=walk.killTargets,main=targets[0],initial=solverStructureStep(walk);
if(round===2)after={maxOnly:true,need:3,values:new Uint8Array(variants.length)};
let masks,full,all,live=0,peak=0;
if(chars){
({masks,full,targets:all}=solverStructureStep(targets,true));
for(let i=0;i<all.length;i++){
const t=all[i];
if(!walk.mercyCertain||!walk.mercyCertain[t.groupIdx]){live|=1<<i;peak=Math.max(peak,t.hpLow);}
}
chips={limit:peak,values:new Int32Array(variants.length)};
spent={maxOnly:true,need:state.room+capacity*peak,values:new Int32Array(variants.length)};
}else if(capacity===1){
chips={limit:monHpMin(MONSTER_DB[main.hex].s[0]),values:new Int32Array(variants.length),field:{limit:state.room+1,values:new Int32Array(variants.length)}};
}
before=variants.map((v,i)=>{
if(!(v.at>0))return false;
if(chars){
if(limits&&!limits.search.reachesDepth(0,limits.bat-v.at,0,limits.slots-1,true))return false;
const forms=getSkillEquipOpts(v.id,main.hex,'screen',v);
let pre=false,post=false,last=true,least=capacity+1,low=Infinity,charge=Infinity;
for(const u of forms){
const party=solverSlotRules(chars,getSkillClassLock(u));
if(!party.length)continue;
const edges=solverMaskHits([u],0,1,null,all,masks,false,false,party,live),stop=u.earlyKill||solverRandomLast(u);
for(let mask=full;mask;mask=mask===full&&live!==full?live:(mask-1)&live){
const early=mask===full;
if(early&&stop)continue;
rows:for(const edge of edges[mask]){
let removed=0,cost=0,single=0;
for(let bits=edge.hit;bits;bits&=bits-1){
const i=31-Math.clz32(bits&-bits),d=edge.damage[i];
if(d.head>=all[i].hpLow)continue rows;
if(d.chip>=all[i].hpLow){if(early)continue rows;removed++;cost+=peak;}
else cost+=d.chip;
if(!early&&edge.hit===mask&&masks[mask].length===1)single=d.chip;
}
if(early)pre=true;else post=true;
least=Math.min(least,removed);
charge=Math.min(charge,cost);
if(early||!stop&&removed<masks[mask].length){last=false;low=Math.min(low,single);}
}
}
}
values[i]=least;
if(after&&!pre)after.values[i]=1;
chips.values[i]=last?peak:low;
spent.values[i]=charge;
return!post;
}
const mustPrecede=!solverStructureStep(state,v),sk=lookupSkill(v.id);
initial.hitCap=0;
const finish=v.earlyKill||solverRandomLast(v);
let post=finish||!solverStructureStep(initial,v),floor=0,fieldFloor=Infinity;
if(finish)values[i]=1;
const magic=sk.dmg&&sk.dmg.rises;
if((magic||chips&&priority)&&!isSolverNonDamageRemoval(v)&&v.equip!=='miss'&&!atkDecay(sk)){
const forms=priority?getSkillEquipOpts(v.id,main.hex,undefined,v):[v];
let least=2;
for(let j=0;j<targets.length;j++){
const t=targets[j];
if(!solverMayHit(v,sk,t,j))continue;
let chip=Infinity,removes=2;
for(const form of forms){
const d=solverMinimumDamageBound(form,t.hex,null,undefined,!!priority);
chip=Math.min(chip,d.chip);removes=Math.min(removes,d.removal);
}
fieldFloor=Math.min(fieldFloor,chip);least=Math.min(least,removes);
if(!j)floor=chip;
if(sk.target==='A'&&removes)post=true;
}
if(least){
values[i]=magic?Math.max(1,v.aoeK||0):1;
if(mustPrecede||magic&&least>1)values[i]=capacity+1;
post=true;
}
}
if(mustPrecede&&post)values[i]=capacity+1;
if(after&&post)after.values[i]=1;
if(chips&&(post||sk.target==='A'||v.tgtGroup===0&&solverLocksGroup(sk))&&(!MONSTER_DB[main.hex].s[4]||solverActionAntiBlock(v,sk)))chips.values[i]=floor;
if(chips&&fieldFloor!==Infinity)chips.field.values[i]=post?floor:fieldFloor;
return mustPrecede;
});
removal={capacity,values};
}
if(ordered&&variants.length&&(walk.tail||!solverFieldMetal&&_solverUseStats)){
state.hitCap=walk.T;
const{T,killTargets:groups}=walk,all=walk.planType==='kill_all',hex=(walk.tail?groups.find(t=>t.count):groups[0]).hex;
const chars=_solverUseStats?readCharStatsFromDom():null,values=new Uint8Array(variants.length),low=all&&new Int32Array(variants.length);
const{room}=state;
let peak=0;
chips={limit:all?state.peak:room+1,values:new Int32Array(variants.length)};
if(all)chips.last=true;
for(let i=0;i<variants.length;i++){
const v=variants[i];
if(!(v.at>0)||round&&v.at>round)continue;
if(limits&&!limits.search.reachesDepth(0,round-v.at,0,limits.slots-1,true))continue;
const forms=v.equip||v.needle?[v]:getSkillEquipOpts(v.id,hex,'screen',v);
let least=T+1,chip=Infinity,width=T,final=all,single=all;
choices:for(const u of forms){
const sk=lookupSkill(u.id),lock=getSkillClassLock(sk);
const party=chars&&solverSlotRules(chars,lock);
if(lock&&party&&!party.length)continue;
if(!solverStructureStep(state,u))continue;
const anti=!walk.tail||!solverBlockRuleEnabled()||solverActionAntiBlock(u,sk);
const stop=u.earlyKill||solverRandomLast(u),decay=atkDecay(sk),n=u.aoeK||1;
if(!stop&&sk.target!=='A'&&(sk.target!=='G'||groups.length!==1))final=false;
if(!final||u.aoeK!==1)single=false;
width=Math.min(width,n);
for(let j=0;j<groups.length;j++){
const t=groups[j];
if(t.count===0||!solverMayHit(u,sk,t,j,anti)||u.needDeath0&&!solverNeedleTargetOK(t.hex))continue;
if(final&&decay&&n<T&&sk.el&&MONSTER_DB[t.hex].s[sk.el]<100)final=single=false;
const d=solverMinimumDamageBound(u,t.hex,party,null,!!priority);
if(d.removal>1)continue;
const last=decay&&n>1&&d.chip?solverMinimumDamageBound(u,t.hex,party,null,!!priority,false,n):d;
if(stop||d.removal&&last.removal)least=Math.min(least,n);
else{
least=0;chip=Math.min(chip,d.chip,last.chip);
if(!chip)break choices;
}
}
}
values[i]=least;
if(!all)chips.values[i]=least?0:chip;
else if(!least){
low[i]=chip*width;peak=Math.max(peak,chip);
if(single)chips.values[i]=chip;
}else if(final)chips.values[i]=chips.limit;
}
removal={capacity:T,values};
if(!all)return{removal,chips};
if(peak)after=need(-room-T*peak,false,(v,i)=>values[i]?-peak*values[i]:-low[i]);
}
let finish;
const blocked=ordered&&!priority&&!solverFieldMetal&&!_solverUseStats&&walk.planType==='kill_all'&&solverBlockRuleEnabled()&&solverStructureStep(walk.killTargets).guardedOther&&
(walk.splitKill||solverLongBat(walk.T,round));
const band=limits&&limits.band;
const raw=band&&limits.raw,boost=limits&&limits.boost;
if(band||blocked||(priority||walk.tail&&!_solverUseStats)&&ordered&&walk.planType==='kill_all'){
state.hitCap=walk.T;
const{killTargets:groups,T}=walk,{masks,full,targets}=solverStructureStep(groups,true),field={full,targets,main:walk.tail?full+1:(1<<groups[0].count)-1},hexId=targets[0].hex;
const slots=[],previous=new Uint8Array(8);
const reach=new Uint32Array(256),count=new Uint8Array(256);
for(let i=1;i<256;i++)count[i]=count[i>>1]+(i&1);
const goal=blocked&&new Float64Array(full*T+1);
if(blocked)for(let weak=0;weak<T;weak++)for(let set=full;set;set--)for(let t=0;t<T;t++)if(set>>t&1)goal[weak*full+set]+=weak===t?field.targets[t].hpLow:field.targets[t].hp;
finish={blocked,band,raw:walk.tail||raw,priority,boost,field,masks,T,full,hexId,mercyCertain:walk.mercyCertain,slots,previous,reach,count,goal};
}
if(band||boost)return finish;
return{removal,chips,finish,needs:[need(K,false,v=>solverActionReach(v,K,state.largest)),...(after?[after]:[]),...(spent?[spent,{maxOnly:true,need:round*4-1,values:before}]:[]),...(metals?[need(metals,true,v=>isMetalExecutionAction(v)?1:0)]:[]),...(walk.spare?[solverSpareNeed(variants)]:[])],structure:ordered&&!walk.tail&&(!_solverUseStats||solverFieldMetal)?state:null,canon:!walk.tail&&walk.killTargets,before,round};
}
let solverFinishMove=(state,v)=>{
const{blocked,band,raw,priority,boost,field,masks,T,full,hexId,mercyCertain}=state;
const row={step:new Uint32Array(full+1),ends:0,r:Infinity};
if(blocked)row.cover=new Float64Array(full*T+1);
if(band&&v.id===SKILL_ID.みのがす){
let left=full;
for(let i=0;i<T;i++)if(mercyCertain[field.targets[i].groupIdx])left&=~(1<<i);
row.step[full]=1<<left;
return row;
}
if(state.panel){
const panel=state.panel,forms=[v];
for(const form of getSkillEquipOpts(v.id,hexId,'screen',v)){
forms[0]=form;
const move=solverAssignmentField(forms,panel,1,null,'rank').actors[0].joint;
for(let m=1;m<=full;m++)row.step[m]|=move.step[m];
if(move.ends){row.ends|=move.ends;row.r=Math.min(row.r,solverOrder.rank(form,hexId,panel.chars,false,true));}
}
return row;
}
const forms=band||!v.equip?getSkillEquipOpts(v.id,hexId,'multiplier',v,!band||raw):[v];
for(const form of forms){
const states=solverMaskHits([form],0,boost||1,null,field.targets,masks,false,blocked||raw&&!priority?undefined:true);
if(blocked||raw&&!priority)for(let mask=1;mask<=full;mask++)for(const e of states[mask]){
if(e.can===mask)row.ends|=1<<mask;
if(!blocked)continue;
for(let weak=0;weak<T;weak++)for(let set=full;set;set--){
let total=0;
for(let t=0;t<T;t++)if(set>>t&1){
const d=e.damage[t],x=field.targets[t];
if(d)total+=weak===t?Math.min(x.hpLow,d.max):Math.min(x.hp,d.min);
}
const j=weak*full+set;
if(total>row.cover[j])row.cover[j]=total;
}
}
row.r=Math.min(row.r,solverOrder.rank(form,hexId,null,false,true));
solverStructureBounds(states,form,field,row);
}
if(blocked){
row.impossible=true;
for(let mask=full;mask;mask--)if((mask===full||(mask&field.main)!==field.main)&&(row.step[mask]||row.ends&1<<mask)){row.impossible=false;break;}
}
return row;
};
function solverFinishRank(state,c,same){
const{blocked,boost,T,full,slots,previous,reach,count,goal}=state;
if(blocked&&c.some(v=>isSolverNonDamageRemoval(v)))return;
let best=Infinity;
for(let i=0;i<c.length;i++){
const same=i?c.lastIndexOf(c[i],i-1):-1;
slots[i]=same<0?solverFinishMove(state,c[i]):slots[same];
if(slots[i].impossible)return Infinity;
previous[i]=same<0?0:1<<same;
}
if(blocked){
let hit=false;
branch:for(let weak=0;weak<T;weak++){
for(let set=full;set;set--){
const j=weak*full+set;
let left=goal[j];
for(const q of slots)left-=q.cover[j];
if(left>0)continue branch;
}
hit=true;break;
}
if(!hit)return Infinity;
}
const end=(1<<c.length)-1;
reach.fill(0,0,end);reach[0]=1<<full;
for(let used=0;used<end;used++){
const alive=reach[used];
if(!alive)continue;
for(let rest=end-used;rest;rest&=rest-1){
const bit=rest&-rest,i=31-Math.clz32(bit);
if(previous[i]&&!(used&previous[i]))continue;
const s=slots[i],dest=used|bit;
if(dest===end){if(alive&s.ends&&s.r<best)best=s.r;continue;}
reach[dest]|=solverStructureBounds(alive,boost?0:count[dest],s,same);
}
}
return blocked&&best!==Infinity?undefined:best;
}
let solverComboSearchOf=(limits,monCount,hexId,shape)=>{
const variants=expandSolverCombos(monCount,shape);
if(hexId&&monCount===1&&!solverNeedleTargetOK(hexId))solverKeep(variants,v=>!v.needDeath0);
if(shape.stay)solverKeep(variants,solverStepPossible(shape.stay,shape.fource));
const search=buildSolverATSearch(solverATOrder(variants,limits.bat,monCount>1,hexId||shape.hex),limits.bat,limits.slots);
search.once=solverOnceMap(search.variants);
if(shape.metals)search.needs=[solverNeedOf(search.variants,shape.metals,true,v=>+isMetalExecutionAction(v))];
return search;
};
let solverComboPruning=(search,shape,limits)=>solverWalkPruning(search.variants,shape.walk,!shape.keep,shape.round,limits.priority,limits);
function solveBattleCombo(bat,monCount,maxSlots,hexId,fieldShape){
if(bat<=0)return[];
const shape=fieldShape||{},at=shape.atLimits||{bat,slots:maxSlots},search=at.search=solverComboSearchOf(at,monCount,hexId,shape);
const depths=[];
for(let depth=shape.least||1;depth<=maxSlots;depth++){
if(search.reachesDepth(0,bat,depth,depth,!shape.plain&&depth>1,!shape.lateOnly))depths.push(depth);
}
if(!depths.length)return[];
let opts=hexId&&monCount<=1&&solverSingleRemovalCapacity(search,hexId,bat,depths,shape.floor);
if(!opts&&shape.tail&&shape.fieldTotal>1){
const T=shape.fieldTotal;
opts=solverWalkPruning(search.variants,{tail:true,T,effMon:T,planType:'kill_all',killTargets:shape.tail},true,bat,shape.floor,at);
}else if(!opts&&shape.walk)opts=solverComboPruning(search,shape,at);
if(!opts)opts={canon:shape.walk&&shape.walk.killTargets,needs:search.needs};
if(!opts.needs&&shape.walk&&shape.walk.spare)opts.needs=[solverSpareNeed(search.variants)];
const results=[];
if(shape.priority&&opts.chips&&opts.chips.finalHit){
const limit=opts.chips.limit;
const values=search.variants.map(v=>solverSingleHitBounds(v,hexId,null,null,undefined,1,true,limit).chip);
let live=false;
walkSolverATCombos(search,bat,maxSlots,()=>{live=true;},()=>live,undefined,{removal:opts.removal,chips:{values,limit}},undefined,true);
if(!live){shape.priority.deferred|=1<<maxSlots;return results;}
}
const single=!!shape.walk&&maxSlots+(shape.keep?1:0)<=4,limits=shape.walk?{...opts,turns:true}:opts;
const roots=shape.spare?solverIndicesOf(search.variants,v=>v.spare):[undefined];
for(const depth of depths){
const pairs=[];
if(shape.tail&&opts.finish)opts.finish.boost=getTensionTier(7-depth).mul;
for(const root of roots)walkSolverATCombos(search,bat,depth,(combo,state,pair,shared)=>{
if(shape.tail&&opts.finish&&solverFinishRank(opts.finish,combo,false)===Infinity)return;
const kept=shape.keep?shape.keep(combo):shared?combo:combo.slice();
if(kept)(pair?pairs:results).push(kept);
},pair=>pair&&single,root,limits,shape.lateOnly?'late':shape.plain||undefined,!!shape.walk||!shape.keep,shape.party);
for(const c of pairs)results.push(c);
}
if(shape.checkOrders&&results.length>search.variants.length){
const ids=new Set();
results.unique=search.variants.every((v,i)=>ids.add(solverVariantId(v)).size>i);
}
return results;
}
function solveMetalComboOrders(bat,monCount,maxSlots,metalCount,metalHPs,excludedPads,supPads,relaxPads,walk,minCount,least,onlyLead,priority){
const remaining=bat-ACT_ISSEN.at*metalCount,padSlots=maxSlots-metalCount,withSups=monCount>metalCount;
if(remaining<0||padSlots<0)return[];
let orders=[];
if(!onlyLead){
if(remaining===0)return metalCount>=least?[Array(metalCount).fill(ACT_ISSEN)]:[];
if(!padSlots)return[];
const tail=Array(metalCount).fill(ACT_ISSEN);
const bins=metalHPs.map(h=>monHpMin(h)-1),peak=Math.max(...bins);
const room=bins.reduce((s,b)=>s+Math.max(0,b),0);
const canMetalChipsKill=combo=>{
let sum=0;
for(const v of combo)if(v.mdmg>0&&(v.mdmg>peak||(sum+=v.mdmg)>room))return false;
return true;
};
const search=(at,head=[],needUnlocked,out=[])=>{
const rem=remaining-(head.length?head[0].at:0);
const minPads=Math.max(rem===0?0:1,least-metalCount-head.length),slots=rem===0?0:padSlots-head.length;
if(minPads>slots)return out;
for(let depth=minPads;depth<=slots;depth++)walkSolverATCombos(at,rem,depth,combo=>{
if((!needUnlocked||combo.some(p=>needUnlocked.has(p.id)))&&canMetalChipsKill(combo))out.push([...head,...combo,...tail]);
},()=>false);
return out;
};
const prepare=pool=>buildSolverATSearch({variants:pool,late:pool.length},remaining,padSlots);
const pads=prepare(solverMetalPadForms(excludedPads,withSups));
const unlocked=relaxPads&&excludedPads&&excludedPads.size?excludedPads:null,padsRelax=unlocked&&prepare(solverMetalPadForms(null,withSups));
const results=search(pads);
const relaxRes=padsRelax?search(padsRelax,[],unlocked):[];
const strict=relaxPads?null:excludedPads,soft=strict&&strict.soft,open=soft&&new Set([...strict].filter(id=>!soft.has(id)));
const softRes=open&&open.size?search(prepare(solverMetalPadForms(soft,withSups)),[],open):[];
const supRes=[],softSup=[];
if(supPads)for(const[list,out]of[[supPads,supRes],[supPads.soft||[],softSup]]){
for(const sp of list){
if(sp.at>remaining)continue;
search(padsRelax||pads,[sp],false,out);
}
out.sort(solverOrder.length);
}
if((supRes.length||softSup.length)&&supPads.padOffset&&_solverGoldState)_solverGoldState.padOffset=supPads.padOffset;
orders=results.concat(relaxRes,supRes,softRes,softSup);
}
if(withSups&&remaining>0&&padSlots>=1){
const head=Array(metalCount).fill({...ACT_ISSEN,metalFirst:true}),others=monCount-metalCount;
const groupCounts=walk.phaseBCounts,tail=others===minCount-metalCount&&walk.after;
if(tail&&priority)priority.deferred|=1<<maxSlots;
const single=tail&&others===1?_solverFieldHexes[groupCounts.indexOf(1)]:null;
for(const combo of solveBattleCombo(remaining,Math.max(1,minCount-metalCount),padSlots,single,{groupCounts,fieldTotal:others,maxMonCount:others,least:Math.max(1,least-metalCount),tail,floor:tail&&!!priority})){
if(combo.every(v=>!(_actionPri(v)>0)&&!isMetalExecutionAction(v)))orders.push([...head,...combo]);
}
}
return orders;
}
const solverMercyTrial=(assignmentSearch,trial,killTargets,field)=>{
if(!solverCandidateStructureOK(trial,{targets:killTargets}))return null;
if(solverMercyRouteCut(field,trial))return;
const result=searchSolverAssignments(assignmentSearch,trial,1,null,solverMercyChipPrefixOK,field);
return result.best||(result.resume?result:null);
};
function solverAssignmentRow(combo,search,tensionMul,fourceEls){
return solverCandidateStructureOK(combo,{targets:search.targets,chars:search.chars})&&searchSolverAssignments(search,combo,tensionMul,fourceEls);
}
function findBestAssignment(combo,search,tensionMul=1,fourceEls=null,field){
const goldOnly=solverGoldFound();
const row=solverAssignmentRow(combo,search,tensionMul,fourceEls,field,goldOnly);
if(!row)return solverNoAssignment();
if(raceMulKills&&raceMulKills.c===combo)for(const ci of row.kills)raceMulKills.k.add(ci);
if(row.best&&(!goldOnly||row.best.rating==='gold'))return row.best;
if(row.resume&&!goldOnly&&solverOrangeOpen()){
const best=row.resume();
if(best)return best;
}
const noProof=solverNoAssignment();
if(row.resume&&!goldOnly)noProof.resume=row.resume;
return noProof;
}
function findBestOrderedAssignment(combo,search,tensionMul=1,fourceEls=null,floor=null,visit=null,tier=null){
const metal=solverFieldMetal&&isMetalHex(search.hexId);
const work=!visit&&{},used=solverRoomUsed,room=solverRoom;
let result;
try{result=permuteComboSlots(combo,search,tensionMul,fourceEls,visit,metal,work,!visit&&((nc,prev,field)=>{
if(!metal&&!work.originalOrder&&nc.every((v,i)=>v===combo[i]))nc=work.originalOrder=combo;
const best=findBestAssignment(nc,search,metal?1:tensionMul,metal?null:fourceEls,field);
if(best.resume&&(!floor||floor(nc)<2))(work.pending||(work.pending=[])).push({combo:nc,resume:best.resume});
return!best.rating||floor&&getRankOrderValue(best.rating)<=floor(nc)||prev&&getRankOrderValue(best.rating)<=getRankOrderValue(prev.best.rating)?prev:{combo:nc,best,done:best.rating==='gold'};
}),tier);}finally{solverRoomUsed=solverRoom===room?used:0;}
if(visit||result&&(metal||result.impossible))return result;
if(result)return{combo:result.combo,best:result.best};
const best=metal?null:findBestAssignment(combo,search,tensionMul,fourceEls);
const pending=work.pending||best&&best.resume&&[{combo,resume:best.resume}];
if(!pending)return metal?null:{combo,best};
return{combo,best:best||{rating:null},pending,resume:()=>solverResumeFirst(pending,floor)};
}
function solverPriSwapOrders(out,ordered,assignmentSearch,baseRank,addOrder){
const plainRank=seq=>priOrderOK(seq)?getRankOrderValue(findBestAssignment(seq,assignmentSearch).rating):0;
for(const{combo:sw,swapped,original,turn,swap}of out){
const floor=ordered?nc=>plainRank(nc.map(v=>v===swapped?original:v)):()=>baseRank;
const o=findBestOrderedAssignment(sw,assignmentSearch,1,null,ordered?floor:null),b=o.best;
if(o.resume||b.rating&&getRankOrderValue(b.rating)>floor(o.combo)){
swap.rows.push(addOrder(o,turn));
for(const row of swap.prior)row.replaced=true;
}
}
}
function solverBoostCombos(combo,context,req,baseRank,add){
const{multiPlayer,hexId,isMetal,canFilter,monGroups,assignmentSearch,filtered,singleNonMetal,useStats,planType,fource,preferredFourceEls}=context;
const twoRounds=combo.length>4;
if(useStats&&solverUselessAction(combo,assignmentSearch))return;
if((!isMetal||combo.some(v=>v.metalFirst))&&(combo.length<4||twoRounds&&combo.length<8)&&!combo.some(v=>v.at>0&&_actionPri(v)>0)){
const withFource=!twoRounds&&(canFilter||singleNonMetal)&&fource&&combo.some(v=>solverEggCanBenefit(v,monGroups,null,1));
const eggOnly=(isMetal||planType!=='kill_mercy_clear')&&combo.some(v=>solverEggCanBenefit(v,monGroups));
const eggTiers=withFource||eggOnly?makeEggOnPrefix(null,combo,-1,twoRounds?8:4,multiPlayer):[];
for(const buff of withFource?[null,fource]:[null]){
if(!buff&&!eggOnly)continue;
const els=buff?preferredFourceEls:null;
const known=useStats&&!solverFieldMetal?solverMoveOrders(combo,assignmentSearch,getFourceEls(buff?[makeSolverAction(buff)]:combo,els)):null;
for(const tier of buff?[{eggs:0,mul:1},...eggTiers]:eggTiers){
if(buff&&combo.length+tier.eggs>=4)break;
if(combo.minEggs>tier.eggs&&solverGoldFound())continue;
let bare=combo;
if(!canFilter&&singleNonMetal){
const boostReq=solverMinStatStep(combo,hexId,tier.mul,buff);
if(!boostReq||!(boostReq.min<=999)||buff&&!tier.eggs&&req&&!req.fixedFinisher&&!(boostReq.min<req.min))continue;
bare=finisherLastOrder(combo,boostReq.finIdx);
}
const orders=(buff?[[...makeEggOnPrefix(tier.eggs),makeSolverAction(buff),...bare]]:makeEggOnPrefix(tier.eggs,bare,isMetal?solverMercyIndex(bare):-1)).map(sortComboByPriority);
const field=known&&orders.length?solverTierField(orders[0],assignmentSearch,tier.mul,els,combo,known):null;
for(const boosted of orders){
if(useStats){
let order=findBestOrderedAssignment(boosted,assignmentSearch,tier.mul,els,null,null,field);
if(!order){
const best=findBestAssignment(boosted,assignmentSearch);
order={combo:boosted,best,...(best.resume?{resume:solverResumeAssignment(boosted,best)}:{})};
}
const best=order.best;
if(order.resume||getRankOrderValue(best.rating)>=Math.max(1,baseRank))
add({combo:order.combo,kill:best.rating,
eggAssign:best.eggAssign,assign:best.assign,battleProof:best.battleProof},order.resume,order.pending);
}else{
filtered.push({combo:boosted,kill:null});
}
}
}
}
}
}
function solverRecoverMercy({walk,assignmentSearch},combo,walkOrders,prove){
if(solverMercyIndex(combo,walk)<0)return null;
const{killTargets}=walk;
const seen=new Set();let best=null,pending;
const visit=(order,field)=>{
for(const trial of solverMercyPlacements(order,walk)){
const key=solverComboActionSignature(trial,true);
if(seen.has(key))continue;seen.add(key);
if(prove){if(prove(trial,solverMercyChipPrefixOK))return true;continue;}
const found=solverMercyTrial(assignmentSearch,trial,killTargets,field);
if(found&&found.resume){
(pending||(pending=[])).push({combo:trial,resume:found.resume});
continue;
}
if(found&&(found.rating==='gold'||!solverGoldFound())&&(!best||getRankOrderValue(found.rating)>getRankOrderValue(best.best.rating)))best={combo:trial,best:found};
if(best&&best.best.rating==='gold')return true;
}
return false;
};
if(!visit(combo)){
if(walkOrders)walkOrders(visit);
else findBestOrderedAssignment(combo,assignmentSearch,1,null,null,visit);
}
if(best||!pending)return best;
return{resume:()=>solverResumeFirst(pending)};
}
function planAFinisher(combo,search,maxSlots,peek){
const{killTargets}=search;
if(!killTargets||killTargets.length<2||peek&&combo.length>=maxSlots||!combo.some(v=>lookupSkill(v.id).target==='A')||!combo.every(v=>v.at>0))return null;
const chips=[],freeCI=[];
let fin;
for(const v of combo){
const sk=lookupSkill(v.id);
if(sk.target==='A'){
if(fin||SolverActionGate.hits(v)>1)return null;
fin=v;
continue;
}
if(sk.target==='S'&&!sk.aimGroup&&v.tgtGroup===undefined)freeCI.push(chips.length);
else if(sk.target!=='G'||v.tgtGroup===undefined)return null;
chips.push(v);
}
const multiPlayer=solverMultiPlayerEnabled();
if(!multiPlayer&&isMultiTargetOnly(combo))return null;
const tiers=peek?[]:[{eggs:0,mul:1}];
if(solverEggCanBenefit(fin,killTargets))tiers.push(...makeEggOnPrefix(null,combo,-1,maxSlots,multiPlayer));
if(!tiers.length)return null;
const nG=killTargets.length,screen=solverFinisherScreen(search,fin,chips,freeCI);
const idxs=Array(freeCI.length).fill(0),base=[...chips,fin];
for(const tier of tiers){
const fits=screen&&screen(tier);
if(screen&&!fits)continue;
for(;;){
if(!fits||fits(idxs)){
if(peek)return true;
for(let k=0;k<freeCI.length;k++){
const i=freeCI[k];
base[i]={...chips[i],tgtGroup:idxs[k]};
}
for(const planned of makeEggOnPrefix(tier.eggs,base)){
const best=findBestAssignment(planned,search);
if(best.rating==='gold')return{combo:planned,best};
}
}
let j=0;
while(j<idxs.length&&++idxs[j]>=nG){idxs[j]=0;j++;}
if(j>=idxs.length)break;
}
}
return null;
}
function improveSolverEntry(entry,context){
if(entry.kill==='gold')return;
const{T,assignmentSearch,killTargets}=context;
let damageMoves=0;
for(const v of entry.combo)if(v.at>0&&++damageMoves>1)break;
if(!damageMoves||damageMoves===1&&(!killTargets||killTargets.length<2))return;
if(T>1&&!(solverFieldMetal&&solverMetalCompanionCount())){
const pending=entry.pendingOrders,n=pending?pending.length:0;
for(let i=0;i<=n;i++){
const combo=(i<n?pending[i]:entry).combo;
const slots=combo.length<=4?4:8;
const plan=planAFinisher(combo,assignmentSearch,slots);
if(plan)return applySolverOrder(entry,plan);
}
}
if(getRankOrderValue(entry.kill))return;
applySolverOrder(entry,solverRecoverMercy(context,entry.combo));
}
function improveSolverEntries(context){
const{canFilter,filtered,stop}=context;
if(!canFilter)return false;
while(context.improveIndex<filtered.length){
if(solverTurnOver())return true;
const entry=filtered[context.improveIndex++];
improveSolverEntry(entry,context);
if(stop&&stop.on&&entry.kill==='gold'&&solverVerdictGold(stop,entry.battleProof)){stop.gold=true;return true;}
}
return false;
}
function solverRoundOptions({bat,round2Cost,canRound2,hexId,maxPostAlive,walk},stage){
const{T,postAlive,planType}=walk,kmc=planType==='kill_mercy_clear';
const forms=expandSolverCombos(T);
if((_solverUseStats||kmc&&!maxPostAlive&&stage==='r1')&&!walk.killTargets.some(t=>solverNeedleTargetOK(t.hex)))solverKeep(forms,v=>!v.needDeath0);
const gated=kmc&&!walk.isMetal&&solverFieldMetal&&solverMetalCompanionCount()>0;
const fource=kmc&&!walk.isMetal?pickBestFource(hexId):null;
const open=gated?solverStepPossible(solverStructureStep(walk),fource):solverTrue;
const eligible=kmc?forms.filter(v=>{
if(gated&&isMetalExecutionAction(v))return false;
const sk=lookupSkill(v.id);
if(!(v.at>0&&v.at<=bat)||!open(v))return false;
if(sk.target==='S')return true;
if(sk.target!=='A'&&sk.target!=='G'||v.at===bat&&v.tgtGroup>0)return false;
if(sk.el&&sk.dmg&&!atkDecay(sk)&&(!_solverUseStats||v.at!==lookupSkill(SKILL_ID.しっぷうづき).at[0]))
return walk.killTargets.some((t,i)=>t.death>0&&t.count>(i?0:1)&&(sk.target==='G'&&i!==v.tgtGroup||!solverMinimumDamageBound(v,t.hex).removal));
return true;
}):forms;
const order=solverATOrder(eligible,bat,!kmc&&T>1,hexId,!solverBlockRuleEnabled());
if(kmc){
const sSkills=order.variants;
const spaces=solverRoundSpaces(bat,round2Cost,canRound2,stage,(key,target,round,loLen,hiLen)=>({key,target,loLen,hiLen}));
const spec={bat,T,postAlive,maxPostAlive,round2Cost,canRound2:!!canRound2,hexId,kmc,order,walk,kmcFourceAction:fource?makeSolverAction(fource):null,gated,...solverApplyBuildContext(),spaces};
if(solverShared()&&!_solverSpare&&!maxPostAlive&&sSkills.every(v=>v.tgtGroup===0||!solverLocksGroup(lookupSkill(v.id),true)))spec.common=true;
solverKmcReach(spec,forms,sSkills);
if(_solverSpare){
const shape=spec.tailShape&&solverKmcTailOf(spec),at=shape&&(shape.atLimits||{bat,slots:8});
spec.spareAT=Math.min(...(at?(at.search=solverComboSearchOf(at,postAlive,null,shape)).variants:[]).map(v=>v.spare?v.at:Infinity));
}
return spec;
}
return solverKillAllOptions(order,bat,round2Cost,canRound2,stage,walk);
}
function buildKmcRootSpace(spec,space,rootIdx,headSearch){
const shared=spec.common&&solverShared()&&'mercy|'+space.key+'|'+spec.walk.killTargets[0].count+'|'+rootIdx;
const known=shared&&solverShared(shared);
if(known)return known;
const combos=[],finishers=[],sSkills=spec.order.variants,root=sSkills[rootIdx];
const late=_solverSpare&&!root.spare?spec.spareAT:0;
if(late===Infinity)return{combos,finishers,extra:[],pairs:[]};
const targets=spec.fieldHexes||(spec.hexId?[spec.hexId]:null),fource=spec.kmcFourceAction,multi=solverMultiPlayerEnabled(),
metals=!spec.walk.isMetal&&solverFieldMetal?solverMetalCompanionCount():0;
const full=solverSpaceFull(space),done=()=>full(combos)&&(!space.random||full(finishers)||metals>1);
const ok=c=>(!_solverSpare||c.some(v=>v.spare)&&solverSpareWithin(space,c))&&c.length>=space.loLen&&c.length<=space.hiLen&&(multi||!isMultiTargetOnly(c))&&solverCandidateStructureOK(c,spec.walk);
const extra=[],pairs=[];
const push=(out,c)=>{const dup=c.length>4&&solverOnceMap(c),to=dup&&c.some(v=>solverOnceClash(dup,v,c)>1)?pairs:out;if(!full(to)&&ok(c)&&solverListKeep(c))to.push(c);};
const check=action=>solverEggCanBenefit(action,targets)?fource&&solverEggCanBenefit(action,targets,null,1)?2:1:0;
const benefitOf=solverFormsIndex(check);
const bestBenefit=list=>{
let best=0;
for(const action of list){
const benefit=benefitOf(action);
if(benefit===2||benefit===1&&!fource)return benefit;
if(benefit>best)best=benefit;
}
return best;
};
const tailShape=spec.tailShape&&solverKmcTailOf(spec);
const append=(out,head,remaining,free,lateOnly,buffs)=>{
if(full(out)||metals&&remaining===0||lateOnly&&metals>1)return buffs;
const headMercy=[...head,ACT_MERCY],each=b=>{
const bare=b?headMercy.concat(b):headMercy;
push(out,bare);
if(bare.length<space.hiLen){
if(!solverBuffsKnown(buffs))buffs=bestBenefit(head);
const tail=b?bestBenefit(b):0,benefit=Math.max(buffs,tail);
const eggs=Math.max(1,space.loLen-bare.length);
const placed=benefit>0&&eggs<=spec.walk.mercyBuffs?makeEggOnPrefix(eggs,bare,tail>0?headMercy.length-1:-1):[];
if(placed.length)push(out,placed[0]);
if(tail>0&&placed.length)push(out,placed[1]);
if(benefit===2)push(out,[fource,...bare]);
if(tail===2)push(out,[...headMercy,fource,...b]);
for(let k=tail>0?2:1;k<placed.length;k++)if(ok(placed[k]))extra.push(placed[k]);
}
return full(out);
};
if(remaining===0)each(null);
else try{solveBattleCombo(remaining,spec.postAlive,free,null,{...tailShape,metals,plain:!lateOnly,lateOnly,spare:late,keep:c=>{if((!metals||solverMetalSupOK(c,metals))&&each(c))throw each;return null;}});}
catch(stop){if(stop!==each)throw stop;}
return buffs;
};
const{removal,chips}=headSearch.pruning||{},capacity=spec.T-1;
let depth=!spec.maxPostAlive&&space.hiLen>4&&Number.isFinite(space.cap)?space.minDamage:0;
const visit=(start,head,sum,spent,used,peak)=>{
if(spent>capacity||chips&&used-peak*(capacity-spent)>=chips.limit||done())return;
const remaining=space.target-sum,free=space.hiLen-head.length-1;
if((metals||late)&&!headSearch.reachesDepth(0,remaining-metals*ACT_ISSEN.at-late,0,free-metals-(late?1:0)))return;
if(depth?!headSearch.canReach(start,depth-head.length,remaining):
!headSearch.reachesDepth(spec.maxPostAlive>0?0:start,remaining,Math.max(0,space.minDamage-head.length),free))return;
const headOnly=spec.postAlive===0&&remaining===0;
if(headOnly||spec.maxPostAlive>0&&remaining>0&&free>=1){
const buffs=append(combos,head,remaining,free,false);
if(!headOnly&&space.random&&free>=2)append(finishers,head,remaining,free,true,buffs);
}
if(free<1||head.length===depth)return;
for(let k=spec.order.sequence?0:start;k<sSkills.length;k++){
const i=spec.order.sequence?spec.order.sequence[k]:k;
if(i<start||sum+sSkills[i].at>space.target||solverOnceClash(headSearch.once,sSkills[i],head)>(space.hiLen>4?1:0))continue;
const cost=chips?chips.values[i]:0;
head.push(sSkills[i]);
if(!_solverSpare||solverSpareWithin(space,head,depth))visit(i,head,sum+sSkills[i].at,spent+(removal?removal.values[i]:0),used+cost,Math.max(peak,cost));
head.pop();
if(done())return;
}
};
const cost=chips?chips.values[rootIdx]:0;
do{visit(rootIdx,[root],root.at,removal?removal.values[rootIdx]:0,cost,cost);}
while(depth&&++depth<space.hiLen&&!done());
const result={combos,finishers,extra,pairs};
if(shared)solverShared(shared,result);
return result;
}
function solverPlanPayload(options,killAll,stage){
if(killAll)return;
const spec=solverRoundOptions(options,stage);
const{variants,sequence}=spec.order,head=spec.head,result={};
head.once=solverOnceMap(variants);
if(spec.useStats&&!spec.maxPostAlive&&!spec.fieldMetal)head.pruning=solverWalkPruning(variants,spec.walk,true,spec.bat);
for(const space of spec.spaces){
const rows=result[space.key]=[],late=[],extra=[],pairs=[];
for(let k=0;k<variants.length;k++){
const i=sequence?sequence[k]:k;
if(!space.roots[i])continue;
solverListRoot(variants.length*spec.spaces.length);
const part=buildKmcRootSpace(spec,space,i,head);
for(const c of part.combos)rows.push(c);
for(const c of part.finishers)late.push(c);
for(const c of part.extra)extra.push(c);
for(const c of part.pairs)pairs.push(c);
}
for(const group of[late,extra,pairs])for(const c of group)rows.push(c);
}
return result;
}
function buildSolverPlanCombos(options){
const{bat,round2Cost,hexId,maxPostAlive,excludedPads,supPads,walk,_metalHPs,_metalCount,_round2}=options;
const{T,isMetal,planType,postAlive}=walk,depth=options.depth,stage=_round2?'r2':'r1';
const killAll=planType==='kill_all',mercy=planType==='mercy_first'||isMetal&&!killAll;
const lead=mercy?planType!=='mercy_first':isMetal&&T>_metalCount;
const prepared=mercy?null:solverPlanPayload(options,killAll,stage);
if(prepared===false)return null;
const rounds=solverRoundSpaces(bat,round2Cost,_round2,stage,(key,target,round,least,slots)=>{
if(!mercy&&(!killAll||prepared&&key in prepared))return prepared[key]||[];
if(depth&&(least>depth||!mercy&&slots<depth)||lead&&round===2&&target===bat&&round2Cost)return[];
const limits=mercy&&solverMercyLimitsOf(options,round,target,slots);
const buffs=mercy&&!isMetal&&depth===least?walk.mercyBuffs:0;
if(depth){slots=depth;least=depth-buffs;}
const more=[];
const place=c=>{
if(buffs&&c.length<depth)c=makeEggOnPrefix(depth-c.length).concat(c);
const whole=!isMetal&&solverInsertMercy(c,c.length);
if(whole&&solverMercyPlaceCut(whole,limits))return null;
const trials=solverMercyPlacements(c,walk,round).filter(t=>whole?(t.finishRank=whole.finishRank,true):!solverMercyPlaceCut(t,limits));
more.push(...trials.slice(1));
return trials[0];
};
if(!isMetal)return mercy?solveBattleCombo(target,postAlive,slots,null,{maxMonCount:maxPostAlive,hex:hexId,least,walk,keep:place,round,party:limits&&limits.search,atLimits:limits&&limits[round]}).concat(more):solveBattleCombo(target,T,slots,hexId,{walk,least,party:options.party,priority:options.priority,checkOrders:solverFieldMetal&&!prepared});
const orders=solveMetalComboOrders(target,mercy?maxPostAlive+lead:T,slots,_metalCount,_metalHPs,excludedPads,supPads,mercy&&round===1,walk,mercy?postAlive+lead:T,least,lead,options.priority);
if(!mercy)return orders;
return orders.filter(c=>!lead||c.some(v=>v.metalFirst)).map(place).filter(Boolean);
},mercy);
if(!rounds.some(r=>r.length))return[];
if(!solverFieldMetal||isMetal||!solverMetalCompanionCount())return(rounds.length===1?rounds[0]:rounds[0].concat(rounds[1])).map(sortComboByPriority);
const orders=[];
let seen;
for(const part of rounds)for(const c of part){
const nc=solverMetalExecutionsLast(c);
if(!part.unique){
if(!seen)seen=new Set();
const key=solverComboActionSignature(nc,true);
if(seen.has(key))continue;
seen.add(key);
}
orders.push(sortComboByPriority(nc));
}
return orders;
}
let solverQueueChunk=context=>{
let list=context.waiting;
if(!list){
if(context.combos.length<=1000)return;
list=context.combos.slice().sort(solverOrder.length);
solverShowSort(context.whole=list);
let roots,size=-1;
const turns=list.map((c,i)=>{
c.sourceIndex=i;
if(c.length!==size){size=c.length;roots=new Map();}
const root=c.find(v=>v.at>0),n=roots.get(root)||0;
roots.set(root,n+1);
return Math.floor(n/30);
});
const moves=list.map(solverOrder.moves);
list=list.slice().sort(({sourceIndex:a},{sourceIndex:b})=>moves[a]-moves[b]||list[a].length-list[b].length||turns[a]-turns[b]||a-b);
}
context.combos=list.slice(context.taken=context.taken||0,context.taken+=1000);
context.waiting=context.taken<list.length?list:null;
};
function solverSecureKey({useStats,isMetal,bat,T,assignmentSearch,multiPlayer},combo,witness,walk,hold,key){
const all=key!==undefined;
if(!witness||witness.rating!=='gold'||witness.fallbackKind||!multiPlayer&&isMultiTargetOnly(combo)||
!isMetal&&solverMainKillRivals(combo,bat,T,walk.onlyMain,all,false,!all&&assignmentSearch.multiMercy&&witness)||
useStats&&hold&&solverComboFacts(combo,assignmentSearch.forms).slots.length)return null;
return all?key:solverPlanIdentityKey(combo);
}
const solverShowRank=({hexId,useStats,chars,T},v,vetoed=false)=>solverOrder.rank(v,hexId,useStats?chars:null,vetoed,T>1);
const solverShowSpear=v=>v.at===lookupSkill(SKILL_ID.しっぷうづき).at[0]&&v.id!==SKILL_ID.しっぷうづき&&!v.equip&&!v.needle&&!v.earlyKill;
const solverShowForms=({hexId},v)=>{
if(!(v.at>0)||isSolverNonDamageRemoval(v))return[v];
const forms=getSkillEquipOpts(v.id,hexId,'multiplier',v);
if(!v.equip)for(const eq of SOLVER_PRI_WEAPONS)if(solverWeaponCompatible(lookupSkill(v.id),eq))forms.push(solverPriForm(v,eq));
if(solverShowSpear(v))forms.push(solverSpearForm(v));
return forms;
};
const solverShowOver=(context,{edge},combo)=>{
const rest=edge-solverOrder.moves(combo)*8388608;
return rest<0||rest<8388608&&combo.every(v=>solverShowForms(context,v).every(u=>solverShowRank(context,u)>rest));
};
const solverShowClass=(context,combo,witness)=>{
const{bat,T,walk,multiPlayer}=context,last=solverFinalActionIndex(combo,true,true),fin=combo[last];
if(!witness||witness.rating!=='gold'||witness.fallbackKind||!multiPlayer&&isMultiTargetOnly(combo)||combo.some(v=>weaponMetaValue(v.equip,'fixedDmg')))return null;
const special=({equip})=>WEAPON_META[equip]&&!WEAPON_META[equip].generic,plain=combo.map(v=>special(v)?{...v,equip:'',note:''}:v);
if([fin,plain[last]].some(v=>solverMainKillRivals([v],bat,T,walk.onlyMain,true)))return null;
const forms=special(fin)?[fin,...solverGenericChoices(lookupSkill(fin.id)).map(equip=>({...fin,equip}))]:[fin];
return{key:solverPlanIdentityKey(plain,true),score:solverOrder.moves(combo)*8388608+Math.max(...forms.map(v=>solverShowRank(context,v,true)))};
};
const solverShowKey=({useStats,singleNonMetal},combo)=>solverPlanIdentityKey(combo,useStats&&singleNonMetal);
const solverShowPlan=(context,show,combo,witness,score)=>{
const{plans,keys,top}=show;
let key=solverPlanIdentityKey(combo);
if(plans){
solverMapEntry(plans,solverShowKey(context,combo),Array).push(combo);
if(context.useStats&&context.singleNonMetal){
const known=solverOrder.moves(combo)*8388608<show.edge&&solverShowClass(context,combo,witness);
if(!known)return;
({key,score}=known);
}else{
if(!solverSecureKey(context,combo,witness,context.walk,true,key))return;
const last=solverFinalActionIndex(combo,true,true);
score=solverOrder.moves(combo)*8388608+solverShowRank(context,combo[last],context.singleNonMetal);
}
context=show;
}
const prior=keys.get(key),{band}=context;
if(prior<=score||plans&&prior===undefined&&score>=show.edge)return;
if(prior!==undefined){const at=top.indexOf(prior);if(at>=0)top.splice(at,1);}
keys.set(key,score);
let i=top.length;
while(i&&top[i-1]>score)i--;
if(i<band){top.splice(i,0,score);if(top.length>band)top.pop();if(top.length===band)context.edge=top[band-1];}
};
const solverSeatAt=({seats},combo,queue,at)=>seats&&seats.get(combo)||{queue,seq:(combo.sourceIndex||0)*1e8+at,from:null};
const solverSeatKeep=(context,combo,seat=solverSeatAt(context,combo,context.qi,context.ci-1))=>{(context.seats||(context.seats=new Map())).set(combo,seat);};
let solverShowSeat=(context,queue,at,end)=>{
const from=queue[at],seat=solverSeatAt(context,from,context.qi,at);
for(let k=end;k<queue.length;k++)solverSeatKeep(context,queue[k],{queue:seat.queue,seq:seat.seq+(k-end+1)/1024,from});
};
const solverSeatOf=(context,combo,{queue,seq,from}=solverSeatAt(context,combo,context.qi,context.ci-1))=>[queue,+!!from,context.taken?solverComboFacts(from||combo,context.assignmentSearch.forms).slots.length:0,seq];
const solverSeatOrder=(a,b)=>{
for(let i=0;i<a.length;i++)if(a[i]!==b[i])return a[i]-b[i];
return 0;
};
let solverShowEarlier=(context,{from,original,rows,queue,at,taken},combo,action,turn)=>{
if(from===combo||taken===context.taken&&!(context.seats&&context.seats.has(combo)))return false;
const seat=solverSeatOf(context,combo);
if(solverSeatOrder(seat,solverSeatOf(context,from,solverSeatAt(context,from,queue,at)))>=0)return false;
if(solverVariantId(original)!==solverVariantId(action))return true;
for(const row of rows)if(row.seat&&solverSeatOrder(seat,row.seat)<0)row.seat=[...seat,turn];
return false;
};
let solverShowNote=(context,from,combo)=>{
const{show,filtered,multiPlayer}=context;
if(!multiPlayer)for(let i=filtered.length;i-->from;)if(isMultiTargetOnly(filtered[i].combo))filtered.splice(i,1);
if(from===filtered.length)return;
const seat=solverSeatOf(context,combo);
for(let i=from;i<filtered.length;i++){
const{battleProof,pendingProof,turn=1000+i}=filtered[i];
filtered[i].seat=[...seat,turn];
solverShowPlan(context,show,pendingProof&&!battleProof?pendingProof.combo:filtered[i].combo,battleProof||pendingProof&&pendingProof.proof);
}
};
let solverShowDefer=(context,combo,queue=context,item=combo)=>{
if(queue.late===null||!solverShowOver(context,context.show,combo))return false;
if(queue===context)solverSeatKeep(context,combo);
(queue.late||(queue.late=[])).push(item);
return true;
};
const solverShowKeep=(context,list,comboOf)=>{
const{show}=context,shown=new Set();
for(const[key,combos]of show.plans)if(combos.some(c=>!solverShowOver(context,show,c)))shown.add(key);
return list.filter(x=>{
const combo=comboOf(x);
return shown.has(solverShowKey(context,combo))||combo.some((v,i)=>{
if(!solverShowSpear(v))return false;
const swapped=combo.slice();
swapped[i]=solverSpearForm(v);
return shown.has(solverShowKey(context,swapped));
});
});
};
function solverSortCount(list,count){
const groups=[];
for(const x of list){
const n=count(x);
(groups[n]||(groups[n]=[])).push(x);
}
let next=0;
for(const group of groups)if(group)for(const x of group)list[next++]=x;
}
let solverShowLate=context=>{
const{late}=context;
context.late=null;
return late&&solverShowKeep(context,late,c=>c);
};
let solverShowRestore=({filtered})=>{
solverKeep(filtered,row=>!row.replaced);
filtered.sort((a,b)=>solverSeatOrder(a.seat,b.seat));
};
let solverShowSort=(list,rows)=>solverSortCount(list,rows?i=>solverOrder.moves(rows[i].combo):solverOrder.moves);
function solverRawKeep({useStats,planType,walk,_offTargets}){
if(planType!=='kill_mercy_clear')return null;
if(useStats)return c=>c[c.length-1].id!==SKILL_ID.みのがす||solverEarlyStopStructureOK(c);
if(solverFieldMetal||!walk.longBat||_solverGoldState.mode!=='main'||_offTargets[0].count!==1||!_offTargets.every(t=>t.death>0))return null;
return c=>{
if(c[c.length-1].id!==SKILL_ID.みのがす)return true;
let forced=0;
for(const v of c){
if(!(v.at>0))continue;
const sk=lookupSkill(v.id);
if(sk.target==='S'&&sk.dmg&&sk.el>0&&_offTargets.every(t=>solverMinimumDamageBound(v,t.hex,null,null,false).removal)&&++forced>1)return false;
}
return true;
};
}
function solverCandidateQueues(context){
const{multiPlayer,useStats,hexId,assignmentSearch}=context;
solverQueueChunk(context);
let raw=context.clusters?null:multiPlayer?context.combos:context.combos.filter(c=>!isMultiTargetOnly(c));
const keep=raw&&solverRawKeep(context);
if(keep)solverKeep(raw,keep);
let grouped;
({raw,grouped}=solverRawGroups(context,raw));
const combos=context.combos=grouped?raw:expandComboEquipVariants(raw,hexId),facts=assignmentSearch.forms;
const noNeedle=!context._offTargets.some(t=>solverNeedleTargetOK(t.hex));
if(noNeedle||context.isMetal)solverKeep(combos,c=>!c.some(v=>noNeedle&&v.needDeath0||context.isMetal&&v.needle));
if(!grouped){
solverSortCount(combos,c=>solverComboFacts(c,facts).slots.length);
solverShowSort(combos);
}
if(!solverQueueSplit(context,combos,grouped)){
context.queues=useStats?[combos]:[[],[]];
if(!useStats)for(const combo of combos)context.queues[+combo.some(v=>v.at===0&&!isSolverNonDamageRemoval(v))].push(combo);
}
context.qi=0;context.ci=0;
}
function solverFinisherDamage(u,hexId,hp){
const sk=lookupSkill(u.id),hits=SolverActionGate.hits(u),eff=actionPlus1(sk,u.equip),equip=u.equip||solverDefaultEquip(sk);
const fixed=weaponMetaValue(u.equip,'fixedDmg'),bound=solverMinimumDamageBound(u,hexId,null,null,false,true);
let{chip:cost,head}=bound,gap=bound.spread,peak=Infinity;
if(sk.dmg||fixed){
if(!sk.dmg||sk.dmg.rises){
const d=calcSkillDamage(sk,fixed||sk.dmg&&!sk.dmg.st?null:EXT_STATS,hexId,null,eff,u.equip);
if(d)peak=solverActionDamage(sk,hexId,null,d,hits,1).min;
}
}else if(!eff&&actionAtUnstable(u,0,0)){
const st={atk:0},from=Math.max(solverStatMin('atk',equip),Math.floor(MONSTER_DB[hexId].s[2]/SOLVER_DEF_RATIOS[1])+1);
cost=hp;head=hp*(hits-1)/hits;
for(let x=from;x<=999;x++){
st.atk=x;
const d=calcSkillDamage(sk,st,hexId,null,eff,u.equip);
if(d&&d.min>0){({max:cost,head}=solverActionDamage(sk,hexId,null,d,hits,1));break;}
}
}
return{cost,gap,peak,hits,head,last:u.earlyKill||solverRandomLast(u)||weaponMetaValue(u.equip,'wmul')};
}
let solverTailField=(context,mercy)=>{
const field=mercy?{...solverStructureStep(context._offTargets,true),main:(1<<context._offTargets[0].count)-1}:solverStructureStep(context.walk.after,true);
field.tail=1<<field.full;
solverStructureBounds(field);
return field;
};
let solverTailStates=(field,v,boost,priority)=>solverMaskHits([v],0,boost,null,field.targets,field.masks,false,priority||undefined);
function solverProveOrders(context,e,prove,won,orders,endings,remaining){
const c=e.combo;
raceMulKills={c,k:new Set()};
let field,alive=true;
const mercy=!solverFieldMetal&&context.T<=5&&context.planType==='kill_mercy_clear'&&c[c.length-1].id===SKILL_ID.みのがす&&!c.some(v=>FOURCE_EL[v.id]);
if(mercy||context.walk.after&&solverGoldFound()&&c.some(v=>v.metalFirst)){
field=solverTailField(context,mercy);
const priority=!mercy&&!_solverGoldState.below,boost=solverOrderPower(c,null),choices=new Map();
field.choices=choices;field.gold=true;field.last=mercy?1:0;
for(const v of c)if(v.at>0&&!v.metalFirst)field.last++;
alive=field.tail;
let i=0;
for(const v of c)if(v.at>0&&!v.metalFirst){
if(!choices.has(v))choices.set(v,solverTailStates(field,v,boost,priority));
if(alive)alive=solverRouteReach(field,v,alive,++i);
}
}
if(alive&&(endings===undefined||endings>>(c.length-1)&1))prove(c,undefined,true);
const kills=raceMulKills.k;raceMulKills=null;
if(!won()){
const check=remaining();
if(check!=null)field=check;
if(field!==false){
if(!context.isMetal||context.T>1)findBestOrderedAssignment(c,{hexId:context.hexId,targets:context._offTargets,endings,field},1,null,null,c=>(orders&&orders.push(c),prove(c)));
if(orders&&!won())solverRecoverMercy(context,c,visit=>orders.some(visit),prove);
}
}
return kills;
}
let solverConditionProofStep;
function solverLocalOrders(context,e,key,below,endings,screen,orange=false,fit){
const{bat,hexId,_offTargets,singleNonMetal}=context;
const trials=solverTrialsOf(),orders=solverMercyIndex(e.combo,context.walk)>=0?[]:null;
const found={combo:e.combo,proof:null,state:{}};
if(singleNonMetal&&!solverEndingsGiven()&&e.combo.length>4){
const hp=monHpMin(context.mon.s[0]);
endings=solverFinisherMask(context,e.combo,false,v=>solverFinisherDamage(v,hexId,hp));
if(endings===0)return found;
}
const won=()=>!!found.proof&&(orange||found.proof.rating==='gold');
const verify=(c,acceptActions,state,neutral)=>{
const track=raceMulKills&&raceMulKills.c===c&&raceMulKills.k;
const share=solverShared()&&!state.seeds&&(!acceptActions||acceptActions===solverMercyChipPrefixOK)&&
solverGroupCanonical(c,_offTargets,'proof|'+!!track+'|'+!!acceptActions+'|'+!!orange+'|'+state.tailRank);
const saved=share&&solverShared(share);
let p;
if(saved){
if(track)for(const ci of saved.kills)track.add(ci);
Object.assign(state,saved.state);
if(state.raw){
state.raw={...state.raw};
if(state.raw.actionResults)state.raw.actionResults=solverRunActions(state.raw,null,_offTargets);
solverNoteGold(state.raw.rating);
}
p=saved.proved?state.raw:null;
}else{
const incomplete=_solverSearchIncomplete;
p=solverConditionProofStep(c,_offTargets,hexId,bat,acceptActions,!orange,state,neutral);
const routed=share&&state.raw&&state.fixed===false&&c.some(v=>lookupSkill(v.id).target==='S');
if(share&&!routed&&incomplete===_solverSearchIncomplete&&!state.cover&&!state.seeds)
solverShared(share,{proved:!!p,state:{...state},kills:track});
}
solverNoteTrial(trials,p,state,c,acceptActions,below,singleNonMetal);
if(p&&(!found.proof||getRankOrderValue(p.rating)>getRankOrderValue(found.proof.rating))){found.combo=c;found.proof=p;found.state=state;}
return p;
};
const valid=(c,acceptActions,initial)=>{
if(orders&&c[c.length-1].id===SKILL_ID.みのがす)return false;
if(!initial&&!acceptActions&&c.every((v,i)=>v===e.combo[i])||!solverMultiPlayerEnabled()&&isMultiTargetOnly(c,null))return false;
if(!acceptActions&&!initial&&(!solverEarlyStopStructureOK(c)||solverRaceMulIndex(c,true)===null))return false;
return true;
};
const route=screen&&screen(orders,trials,found,won,verify,valid);
const prove=route?route.prove:(c,acceptActions,initial=false)=>{
if(!valid(c,acceptActions,initial)||fit&&c[c.length-1].id!==SKILL_ID.みのがす&&fit(c,orders?solverMercyIndex(c):-1)<(solverGoldFound()?2:1))return false;
verify(c,acceptActions,initial?found.state:{},null);return won();
};
const kills=solverProveOrders(context,e,prove,won,orders,endings,route?route.remaining:solverNone);
found.kills=kills;
solverKeepOrders(context,key,below,e,won,found,trials);
return found;
}
function solverMaximumDamageBound(action,hexId,mul,fEls,position,checkPurpose,ci){
let best;
const sk=lookupSkill(action.id);
let high=0,lastAtk;
if(sk.dmg&&!sk.dmg.rises){best=high=Infinity;}
else{
best=0;
const hits=SolverActionGate.hits(action),boost=solverEggDamageAction(action,sk)?mul:1,eff=actionPlus1(sk,action.equip);
const equip=action.equip||!sk.dmg&&solverDefaultEquip(sk),fixed=weaponMetaValue(equip,'fixedDmg'),physical=!sk.dmg&&!fixed;
const def=MONSTER_DB[hexId].s[2],stats=[!fixed&&(!sk.dmg||sk.dmg.st)?EXT_STATS:null];
const purpose=checkPurpose&&physical&&(sk.target==='S'||isSolverRandomTargetSkill(sk))&&!(solverFieldMetal&&isMetalHex(hexId));
const lows=physical&&solverStatMin('atk',equip);
if(physical)for(const ratio of SOLVER_DEF_RATIOS){
const edge=Math.floor(def/ratio);
if(edge>=lows&&edge<999)stats.push({...EXT_STATS,atk:edge});
}
const forces=!fixed&&getFourceEls(sk,fEls,true)?[null,fEls]:[null];
if(purpose){
const ends=stats.map(st=>st.atk).sort((a,b)=>a-b);
stats.length=0;lastAtk=-1;
for(const els of forces){
let lo=lows;
const allowed=atk=>{
const hit=calcSkillDamage(sk,{atk},hexId,els,eff,action.equip,position);
return!!hit&&solverWeaponPurposeOK(action,sk,[{hex:hexId}],hit,null,ci);
};
for(const hi of ends){
if(lo<=hi&&allowed(lo)){
const atk=allowed(hi)?hi:binarySearchTrue(lo,hi,allowed,'max');
stats.push({atk});lastAtk=Math.max(lastAtk,atk);
}
lo=hi+1;
}
}
}
for(const st of stats)for(const els of forces){
const range=calcSkillDamage(sk,st,hexId,els,eff,action.equip,position);
if(!range||!Number.isFinite(range.min)||!Number.isFinite(range.max)){best=high=Infinity;break;}
const damage=solverActionDamage(sk,hexId,els,range,hits,boost,99);
best=Math.max(best,damage.min);high=Math.max(high,damage.max);
}
}
best=lastAtk===undefined?{min:best,max:high}:{min:best,max:high,lastAtk};
return best;
}
function solverPaperDamageUpperBound(combo,hexId,tensionMul,fEls,actionIndex=-1,position=1,checkPurpose=false){
const mul=tensionMul>1?tensionMul:1;
let total=0;
for(let ci=actionIndex<0?0:actionIndex,end=actionIndex<0?combo.length:actionIndex+1;ci<end;ci++){
const action=combo[ci];
if(isSolverNonDamageRemoval(action))return actionIndex<0?Infinity:{min:Infinity,max:Infinity};
if(!(action.at>0))continue;
const best=solverMaximumDamageBound(action,hexId,mul,fEls,position,checkPurpose,ci);
if(actionIndex>=0)return best;
total+=best.max;
}
return total;
}
function solverGroupWindow(combo,targets,mercyAt,power,c,grade){
const{fEls,boost}=power;
const windowRows=power.rows||(power.rows=targets.map((g,i)=>{
const mon=MONSTER_DB[g.hex],H=mon.s[0],single=g.count===1,row=new Map();
combo.forEach((v,ci)=>{
if(!(v.at>0)||row.has(v))return;
const sk=lookupSkill(v.id),kind=SolverActionGate.targetKind(sk);
if(SolverActionGate.ally.includes(kind)||!solverMayHit(v,sk,g,i))return;
const spread=solverMinimumDamageBound(v,g.hex,null,fEls,false,true).spread;
const aimed=v.tgtGroup===i&&solverLocksGroup(sk);
row.set(v,{spread,last:single&&aimed&&(kind==='G'||kind==='S'),must:kind==='A'||aimed&&(kind==='G'||single&&kind==='S'),min:solverPaperDamageUpperBound(combo,g.hex,boost,fEls,ci).min});
});
return{H,floor:H-monHpMin(H)+1,row,need:mercyAt<0||!(g.death>0)||!i};
}));
const extra=windowRows.extra||(windowRows.extra=[]);
if(c&&c.some(v=>v.at>0&&!combo.includes(v)))return true;
const actions=c||combo,last=actions.length-1;
const fits=(X,k)=>{
const K=X.row.get(actions[k]);
if(!K)return false;
let need=X.floor,sum=K.min,n=0;
for(let p=0;p<(c?k:actions.length);p++){
if(p===k)continue;
const v=X.row.get(actions[p]);
if(!v)continue;
if(c?v.must:v.last){need+=v.spread;sum+=v.min;}
else if(v.spread)extra[n++]=v;
else sum+=v.min;
}
if(K.min<need)return false;
if(sum>=X.H)return true;
for(let mask=(1<<n)-1;mask;mask--){
let total=sum,floor=need;
for(let bits=mask;bits;bits&=bits-1){
const v=extra[31-Math.clz32(bits&-bits)];
total+=v.min;floor+=v.spread;
}
if(total>=X.H&&K.min>=floor)return true;
}
return false;
};
let first=0,finish=!c||!(c[last].at>0),uncertain=0;
for(let i=0;i<windowRows.length;i++){
const X=windowRows[i];
if(!X.need)continue;
let k=first;
if(c)for(let p=last;p>k;p--){const v=X.row.get(c[p]);if(v&&v.last){k=p;break;}}
while(k<=last&&!fits(X,k))k++;
if(k>last){
if(!c&&grade===false&&!uncertain++)continue;
return false;
}
if(!i&&c)first=k;
if(!finish&&(k===last||fits(X,last)))finish=true;
}
return finish;
}
function solverOrderPower(combo,power={fEls:getFourceEls(combo)}){
const eggs=solverComboFacts(combo,'eggs'),boost=eggs?getTensionTier(eggs).mul:1;
if(!power)return boost;
power.ids=solverComboActionSignature(combo,true,true);
power.eggs=eggs;
power.boost=boost;
return power;
}
function solverOpeningGroup(context,c){
const power=solverOrderPower(c);
power.mercyAt=solverMercyIndex(c);
return solverGroupWindow(c,context._offTargets,power.mercyAt,power,null,solverGoldFound())&&power;
}
function solverOrderMasks(targets,groups,lv){
if(groups){
for(let i=0;i<targets.length;i++){
if(!i||targets[i].groupIdx!==targets[i-1].groupIdx)groups.push(0);
groups[groups.length-1]|=1<<i;
}
return groups;
}
let main=0,mercy=0;
for(let i=0;i<targets.length;i++){
const t=targets[i];
if(lv===undefined&&!t.groupIdx)main|=1<<i;
if(lv===undefined?t.death>0:solverMercyCanRemove(t,lv))mercy|=1<<i;
}
return lv===undefined?{main,mercy,targets}:mercy;
}
function solverZeroATStates(v,full,main,mercy,move,all,lv){
const states=move||[],isMercy=v.id===SKILL_ID.みのがす;
if(move&&isMercy)mercy=solverOrderMasks(all,null,lv);
for(let mask=1;mask<=full;mask++){
const take=isMercy?mask&mercy:0,ok=!isMercy||solverMercyMaskOK(mask,main,mercy);
if(!move)states[mask]=ok?[{take,can:take,hit:0}]:[];
else if(ok){
if(mask===take)move.ends|=1<<mask;
else move.step[mask]|=1<<(mask^take);
}
}
return states;
}
function covers(o,box,T,mask,a,b){
if(mask===undefined)return o.every((x,k)=>k<T||k>=2*T?x<=box[k]:x>=box[k]);
for(let t=0;t<T;t++,a++,b++)if(mask>>t&1&&(o[a]>box[b]||o[a+T]>box[b+T]||o[a+2*T]<box[b+2*T]||o[a+3*T]<box[b+3*T]))return false;
return true;
}
function solverOrderFit(state,edge,src,mask,may,must,last,gold,most){
const{targets,spent,ceil}=state,T=targets.length,dest=src+4*T;
let uncertain=0;
for(let t=0,bit=1;t<T;t++,bit<<=1){
if(!(mask&bit))continue;
const inst=targets[t],d=edge.hit&bit?edge.damage[t]:null,cap=inst.hpLow-1;
const hi=spent[src+t]+(d?d.max:0),lo=spent[src+T+t]+(d?d.min:0),prior=spent[src+2*T+t];
if((may&bit)&&d&&(!most&&hi<inst.hpLow||(!most&&lo<inst.hp||SolverActionGate.hitRejectReason(inst,d.min))&&(!last||gold||++uncertain>1))){
if(must&bit)return-1;
may&=~bit;
}
if(d&&d.head&&prior+d.head>=inst.hpLow)return-1;
if(last)continue;
const chip=prior+(d?d.chip:0),spread=spent[src+3*T+t]+(d?Math.max(d.spread,d.chip-d.min):0);
if(chip>cap){if(!(may&bit))return-1;must|=bit;}
spent[dest+t]=Math.min(hi,cap);
spent[dest+T+t]=ceil?Math.min(lo,cap-spread,ceil[t]):Math.min(lo,cap-spread);
spent[dest+2*T+t]=chip;spent[dest+3*T+t]=spread;
}
state.may=may;state.must=must;
return uncertain;
}
function solverOffProveStep(context,e,orange,peek,below,shield,screen,power){
const{T,isMetal,_offTargets,bat,walk}=context,combo=e.combo,n=combo.length;
if(isMetal||solverFieldMetal||T<2||T>5||n<=4||!power&&!solverComboFacts(combo,'plain'))return solverLocalOrders(context,e,null,below,undefined,null,orange);
const{masks,full,targets}=solverStructureStep(_offTargets,true),{fEls,boost,ids}=power||solverOrderPower(combo);
const gold=solverGoldFound(),mercyAt=power?power.mercyAt:solverMercyIndex(combo);
const removed=bat-solverComboFacts(combo,'at')===solverRoundCost(combo,T,true);
const state=solverOrderMasks(targets),{main,mercy}=state;
const priority=mercyAt<0||gold&&!below?gold&&!below:undefined,choices=new Map();
for(let ci=0;ci<n;ci++){
const v=combo[ci];
if(choices.has(v))continue;
const states=v.at>0?solverMaskHits(combo,ci,boost,fEls,targets,masks,false,priority):solverZeroATStates(v,full,main,mercy);
choices.set(v,states);
}
const width=T*4;
const fit=(c,end=-1)=>{
const order=c||combo,spent=state.spent=new Float64Array((n+1)*width),fronts=c?null:[],goal=gold?2:1;
const previous=order.map((v,i)=>{const j=c||!i?-1:ids.lastIndexOf(ids[i],i-1);return j<0?0:1<<j;});
const possible=(ci,mask,rest,chip)=>{
solverSpend(7);
const last=ci===n-1,src=ci*width,dest=src+width;
if(!c){
const key=rest*(full+1)+mask,front=fronts[key]||(fronts[key]=[]);
for(const row of front)if(covers(spent,row,T,mask,src,0))return 0;
front.push(spent.slice(src,dest));
}
let best=0;
for(let options=c?1<<ci:rest;options;options&=options-1){
const bit=options&-options,i=31-Math.clz32(bit),v=order[i];
if(previous[i]&rest||!last&&(v.earlyKill||mercyAt<0&&weaponMetaValue(v.equip,'wmul')))continue;
for(const edge of choices.get(v)[mask]){
if(!last&&edge.random)continue;
const keep=ci<end||ci<4&&!removed||!c&&mask===full&&walk.planType==='mercy_first'&&v.id!==SKILL_ID.みのがす;
const may=keep?0:edge.can,required=last?mask:edge.take||0;
if(required&~may||!may&&edge.hit<chip)continue;
const uncertain=solverOrderFit(state,edge,src,mask,may,required,last,gold,0);
if(uncertain<0)continue;
const{must}=state;
const open=state.may&~must,ordered=c&&c[ci+1]===v&&!(edge.hit&(edge.hit-1));
for(let extra=open;;extra=(extra-1)&open){
const take=must|extra,left=mask^take;
if(!take&&edge.hit<chip)break;
if((left===0)===last&&(edge.take!==undefined||SolverActionGate.fall(mask,take,main))&&(ci!==3||removed===(left!==full))&&
(c||!last||v.id!==SKILL_ID.みのがす||SolverActionGate.mercyPhaseOK(_solverGoldState.mode,!!((full^mask)&~main)&&!!(take&~main)))){
const rank=last?uncertain?1:2:possible(ci+1,left,rest^bit,!take&&ordered?edge.hit:0);
if(rank>=goal)return rank;
if(rank)best=rank;
}
if(!extra)break;
}
}
}
return best;
};
return possible(0,full,(1<<n)-1,0);
};
if(fit(null)<(gold?2:1))return{combo,proof:null,kills:new Set()};
return solverLocalOrders(context,e,null,below,undefined,null,orange,fit);
}
function solverOffProve(context,e,orange,peek){
const below=!!(_solverGoldState&&_solverGoldState.below);
const{walk,T,_offTargets}=context,c=e.combo,two=c.length>4;
const shield=two&&!context.isMetal&&T>1&&walk.planType==='kill_all'&&solverBlockRuleEnabled()&&solverStructureStep(_offTargets).guardedOther;
const early=two&&!solverFieldMetal&&(shield||walk.planType==='mercy_first'&&!below&&solverGoldFound()&&
_offTargets.some((g,i)=>i&&g.death===0)&&solverMercyIndex(c)>=0);
const power=early&&solverComboFacts(c,'plain')?solverOpeningGroup(context,c):null;
if(power===false)return{combo:c,proof:null,kills:new Set()};
const screen=context.remote&&!below&&two&&!context.isMetal&&T>1&&solverGoldFound()&&
(context.band?walk.planType==='mercy_first'&&!solverFieldMetal:walk.planType==='kill_all'&&(!shield||solverFieldMetal));
return solverOffProveStep(context,e,orange,peek,below,shield,screen,power);
}
function evaluateSolverCandidate(combo,context,boostOnly){
solverSpend(50);
const{hexId,isMetal,canFilter,genericSwapRanks,assignmentSearch,genericSwapOf,filtered,T,walk,combos,killTargets,singleNonMetal,useStats,stop}=context;
const genericSwap=canFilter?solverGenericSwapKey(context,combo):null,genericSwapBest=genericSwap?solverGenericSwapRank(genericSwap,genericSwapRanks):-1;
if(genericSwapBest===2){solverGenericSwapRank(genericSwap,genericSwapRanks,2,genericSwapBest);return;}
let req,entry,baseRank=0;
const add=(entry,resume,pending)=>{
if(pending&&canFilter)entry.pendingOrders=pending;
if(resume)applySolverOrder(entry,{resume});
filtered.push(entry);
return entry;
};
if(!boostOnly){
if(canFilter&&combo.minEggs&&solverGoldFound())solverRaceMulAdd(combo,context);
else if(canFilter){
raceMulKills={c:combo,k:new Set()};
const ordered=findBestOrderedAssignment(combo,assignmentSearch);
const orderedCombo=ordered.combo,kills=raceMulKills.k;raceMulKills=null;
const kill=ordered.best.rating;
baseRank=getRankOrderValue(kill);
solverNoteSwap(orderedCombo,combo);
solverGenericSwapRank(genericSwap,genericSwapRanks,baseRank,genericSwapBest);solverRemember(genericSwapOf,orderedCombo,genericSwap);
if(baseRank<2)solverRaceMulAdd(combo,context,kills);
const addOrder=(order,turn)=>add(applySolverOrder({turn},order),order.resume,order.pending);
if(kill||ordered.resume||!ordered.impossible&&solverMercyPlacements(orderedCombo,walk,undefined,true).length)addOrder(ordered,0);
if(killTargets||baseRank<2){
const emitted=combos.emitted||(combos.emitted=solverSwapIndex(context,!!killTargets));
if(context.whole)context.swapped=emitted;
solverPriSwapOrders(solverPriSwapCombos(combo,hexId,!!killTargets,emitted,context),!!killTargets,assignmentSearch,baseRank,addOrder);
}
}else if(singleNonMetal){
req=solverMinStatStep(combo,hexId);
solverRaceMulAdd(combo,context);
filtered.push({combo:finisherLastOrder(combo,req?req.finIdx:solverRaceMulIndex(combo)),kill:null});
}else{
let _mCombo=combo,_mBest=useStats&&isMetal?findBestAssignment(combo,assignmentSearch):null,_mercyRecovered=false,resumeEntry;
if(_mBest&&_mBest.rating!=='gold'&&killTargets&&killTargets.length&&T>1){
let _alt=findBestOrderedAssignment(combo,assignmentSearch,1,null,()=>getRankOrderValue(_mBest.rating));
const base=_mBest,ordered=_alt&&_alt.resume;
let mercy;
if((!_alt||ordered)&&!base.rating){
const recovered=solverRecoverMercy(context,combo);
if(recovered&&recovered.best){_alt=recovered;_mercyRecovered=true;}
else mercy=recovered&&recovered.resume;
}
if(_alt&&_alt.best&&_alt.best.rating){_mCombo=_alt.combo;_mBest=_alt.best;}
else if(base.resume||ordered||mercy)resumeEntry=solverResumeAssignment(combo,base,ordered,mercy);
else if(!base.rating)_mCombo=null;
}else if(_mBest&&_mBest.resume)resumeEntry=solverResumeAssignment(combo,_mBest);
if(_mCombo){
const _kill=_mBest&&_mBest.rating||(isMetal?'metal':null);
const _mAssign=_mBest&&_mBest.assign||undefined;
entry={combo:_mCombo,kill:_kill,
assign:_mAssign,battleProof:_mBest&&_mBest.battleProof,...(_mercyRecovered?{eggAssign:_mBest.eggAssign}:{})};
add(entry,resumeEntry);
let offFound;
if(!useStats){
const genericSwap=solverGenericSwapKey(context,_mCombo),cp=solverGenericSwapRank(genericSwap,genericSwapRanks);
baseRank=2;
if(cp<2){offFound=solverOffProve(context,entry);solverSecureProof(context,entry,offFound);const p=offFound.proof;baseRank=Math.max(cp,p?getRankOrderValue(p.rating):0);if(solverVerdictGold(stop,p))stop.gold=true;}
solverGenericSwapRank(genericSwap,genericSwapRanks,baseRank,cp);
}else baseRank=getRankOrderValue(_kill);
if(baseRank<2)solverRaceMulAdd(combo,context,useStats?new Set():offFound.kills);
}
}
}
if(baseRank<2&&!(context.solved&&context.solved.has(solverPlanIdentityKey(combo)))&&(boostOnly||!context.band||!solverDeferBoost(context,entry,combo)))solverBoostCombos(combo,context,req,baseRank,add);
}
function evaluateSolverCandidates(context){
const{useStats,multiPlayer,filtered,raceMulQueue,stop}=context;
if(context.done)return false;
for(;;){
if(!context.queues)solverCandidateQueues(context);
for(const queues=context.queues;context.qi<queues.length;context.qi++,context.ci=0){
let queue=queues[context.qi];
queue=solverQueueOf(context,queue);if(!queue)break;
raceMulQueue.queue=queue;
while(context.ci<queue.length){
if(solverHoldQueue(context,queue,stop))return true;
const before=filtered.length,at=context.ci++,c=queue[at],end=queue.length;
if(solverShowDefer(context,c))continue;
evaluateSolverCandidate(c,context);
if(queue.length>end)solverShowSeat(context,queue,at,end);
if(filtered.length>before)solverShowNote(context,before,c);
solverAfterCandidate(context,c,queue,end,before);
if(stop&&stop.on&&useStats)for(let i=before;i<filtered.length&&!stop.gold;i++){
const e=filtered[i];
if(e.kill!=='gold'||!multiPlayer&&isMultiTargetOnly(e.combo))continue;
if(solverVerdictGold(stop,e.battleProof))stop.gold=true;
}
if(stop&&stop.on&&stop.gold)return true;
}
if(solverQueueDone(context,useStats))return true;
context.ahead=0;
}
if(context.waiting)context.queues=null;
else{
const late=solverShowLate(context);
if(!late||!late.length)break;
context.queues=[late];context.qi=context.ci=0;
}
}
context.done=true;
solverMergeQueues(context);
let kept=context.kept||0;
for(let i=kept;i<filtered.length;i++){
const entry=filtered[i];
if(!multiPlayer&&isMultiTargetOnly(entry.combo))continue;
if(!useStats){
let count=0;
for(const action of entry.combo)if(action.at===0&&!isSolverNonDamageRemoval(action))count++;
entry.buffCount=count;
}
filtered[kept++]=entry;
}
filtered.length=context.kept=kept;
solverReleaseCandidates(context);
return false;
}
function solverProofFloors(args,context,fresh,start,hp){
const{filtered}=args,chip=v=>solverMinimumDamageBound(v,context.hexId,null,undefined,true).chip;
for(const i of fresh)filtered[i].floorDead=!solverPriorityFloor(filtered[i].combo,hp,chip);
}
function solverProofOrder(args,context){
const{singleNonMetal}=context,{filtered}=args;
if(!args.order){
args.ranks=new Map();args.selected=new Map();args.pending=[];args.next=0;args.order=[];args.seen=0;
if(singleNonMetal)solverProofStart(args,context);
}
if((args.seen<filtered.length||context.held&&context.held.length)&&context.done!==false){
const fresh=context.held||[],start=args.seen;
for(let i=start;i<filtered.length;i++){filtered[i].genericSwap=solverGenericSwapKey(context,filtered[i].combo);fresh.push(i);}
args.seen=filtered.length;context.held=null;
fresh.sort(solverOrder.proof(filtered));
solverShowSort(fresh,filtered);
if(singleNonMetal){
const hp=monHpMin(context.mon.s[0]);
solverProofFloors(args,context,fresh,start,hp);
}
if(!args.order.length)args.order=fresh;else for(const i of fresh)args.order.push(i);
}
}
function solverProofBatch(args,context,orange){
const{stop}=context,{filtered}=args;
const{ranks,selected}=args,bounds=solverProofBounds(args,context,orange);
for(;;){
const order=orange?args.pending:args.order;
for(let next=args.next;next<order.length;){
if(solverProofPaused())return true;
const i=order[next],e=filtered[i];
if(bounds&&bounds.skip(e,next,order)){next=args.next;continue;}
const cp=solverGenericSwapRank(e.genericSwap,ranks);
if(cp===2){args.next=++next;if(!orange)solverGenericSwapRank(e.genericSwap,ranks,2,cp);continue;}
if(!orange&&!args.below&&e.floorDead){args.next=++next;solverGenericSwapRank(e.genericSwap,ranks,0,cp);args.pending.push(i);continue;}
if(solverProofRemote(context,e,orange))return solverProofWait(context,args,orange,e,order,next);
args.next=++next;
const found=e.pendingProof||solverOffProve(context,e,orange),proof=found.proof,rank=proof?getRankOrderValue(proof.rating):0;
if(e.pendingProof)delete e.pendingProof;
solverGenericSwapRank(e.genericSwap,ranks,rank,cp);
if(proof&&rank>cp){
e.lazyBounds=context.singleNonMetal&&!e.combo.some(v=>isSolverNonDamageRemoval(v));
selected.set(e,found);
if(bounds)bounds.note(e,found,proof,rank);
}
if(orange){if(rank===2)break;}
else if(!proof)args.pending.push(i);
else if(rank>cp){
if(stop&&stop.on&&solverVerdictGold(stop,proof)){stop.gold=true;return true;}
}
}
if(bounds){const more=bounds.finish();if(more===null)continue;return more;}
break;
}
}
function proveSolverEntries(args,context){
const{useStats}=context,{filtered}=args;
if(!useStats){
solverProofOrder(args,context);
const{selected}=args;
let orange=args.orange;
for(;;){
const paused=solverProofBatch(args,context,orange);
if(paused!==undefined)return paused;
if(orange)break;
if(!args.below&&_solverGoldState.below){
args.below=true;args.next=args.ahead=0;
if(context.clustersB){for(const i of args.pending)filtered[i].ruleCluster.held.push(i);args.order=[];args.fill=false;args.cut=false;args.cutAt=undefined;context.below=true;context.cluster=0;context.done=false;context.queues=null;context.nextLB=context.clustersB.length?context.clustersB[0].lb:null;}
else args.order=args.pending;
args.pending=[];
continue;
}
if(args.hold)return false;
if(!solverOrangeOpen())break;
orange=args.orange=true;args.next=0;
}
solverKeep(filtered,e=>{
const found=selected.get(e);
if(!found)return false;
const proof=found.proof;
solverCarryProof(context,e,found);
e.combo=found.combo;
e.conditionProof=proof;
e.conditionState=found.state;
e.fallbackKind=proof.fallbackKind;
e.assign=proof.assign;e.eggAssign=proof.eggAssign;
e.kill=null;
return true;
});
}else{
if(args.hold)return false;
if(solverOrangeOpen())for(const entry of filtered){
const{resume}=entry;
if(!resume)continue;
if(solverTurnOver())return true;
delete entry.resume;
resume();
}
solverKeep(filtered,e=>{
const p=e.battleProof;
if(!p)return false;
e.kill=p.rating;e.eggAssign=p.eggAssign;
e.fallbackKind=p.fallbackKind;
delete e.resume;
delete e.pendingOrders;
solverNoteGold(p.rating);
return true;
});
solverPruneGenericSwaps(filtered,context);
}
return false;
}
function*solverLayerFull(e,proof,walk,secured){
const{useStats}=e;
if(useStats&&e.filtered.length+secured.size>=30){
proof.hold=false;
yield*solverFinishLayer({e,proof});
}
for(const row of useStats?e.filtered:proof.selected.values()){
const key=solverSecureKey(e,row.combo,useStats?row.battleProof:row.proof,walk,proof.hold);
if(key)secured.add(key);
if(secured.size>=30)return true;
}
return false;
}
const solverRowGolden=({e:{useStats,filtered},proof:{selected}})=>useStats?filtered.some(x=>x.battleProof&&x.battleProof.rating==='gold'):!!selected&&[...selected.values()].some(x=>x.proof.rating==='gold');
let solverRunLayer=function*({e,proof},quota){
const run=(step,...args)=>{
for(;;)try{
const first=step===proveSolverEntries&&!proof.retry&&!proof.below&&!proof.orange;
solverRowMax=first?20e6:60e6;
solverTurnOver();
return step(...args);
}catch(stop){
if(stop!==SOLVER_STOP)throw stop;
raceMulKills=null;
if(solverRowMax<60e6&&!proof.below&&!proof.orange&&solverWork<240e6){
(proof.heavy||(proof.heavy=[])).push(proof.order[proof.next-1]);
continue;
}
solverLimitHit();
let from=e.filtered.length;
while(from&&!e.filtered[from-1].seat)from--;
if(from<e.filtered.length)solverShowNote(e,from,e.queues[e.qi][e.ci-1]);
if(solverWork>=240e6)return true;
}finally{solverWorkEnd=Infinity;solverRowMax=60e6;}
};
const turn=()=>{solverTurnEnd=Math.min(240e6,solverWork+quota);};
turn();
let open=run(evaluateSolverCandidates,e);
if(open)turn();
open=run(improveSolverEntries,e)||open;
open=run(proveSolverEntries,proof,e)||open;
yield;
solverTurnEnd=Infinity;
return!open;
};
let solverStopLayer=({e,proof})=>{
solverLimitHit();
e.late=proof.late=proof.heavy=null;
if(!e.done){
e.queues=[];e.qi=0;e.waiting=null;
evaluateSolverCandidates(e);
}
e.improveIndex=e.filtered.length;
if(e.useStats)for(const entry of e.filtered)delete entry.resume;
else{
solverProofOrder(proof,e);
const rest=proof.order.splice(proof.next);
proof.pending=proof.hold?proof.pending.concat(rest):[];
}
if(!proof.hold)proveSolverEntries(proof,e);
solverWorkEnd=Infinity;
};
let solverFinishLayer=function*(row){
const start=solverWork,end=()=>solverGoldFound()?240e6:start+(240e6-start)/2;
while(solverWork<end())if(yield*solverRunLayer(row,Math.min(5e6,end()-solverWork)))return;
solverStopLayer(row);
};
function*solverRoundLayers(p,round,canPartial,prior){
const{canFilter,singleNonMetal,isMetal,useStats}=p.context;
const build=p.build,walk=build.walk,mercy=walk.planType!=='kill_all';
const kill=round&&!solverFieldMetal&&!mercy&&!singleNonMetal?solverKillLayers(canFilter,walk):0,split=kill===2;
const layered=round&&(isMetal||walk.planType==='mercy_first'||singleNonMetal&&(!useStats||p.rounds.length>0)||kill>0);
const last=layered?8-mercy:0;
const mercyAT=layered&&!isMetal&&mercy?solverMercyATList(useStats,p.context):null;
let open=false;
let secured,groups;
const show={keys:new Map(),plans:new Map(),top:[],band:30,edge:Infinity};
if(prior)p.rounds=[];
for(let depth=prior?0:layered?5-mercy:0;depth<=last;depth++){
if(prior&&!(p.deferred&(1<<depth))){
const row=prior.find(t=>t.depth===depth);
if(!row)continue;
p.rounds.push(row);
yield*solverFinishLayer(row);
if(depth!==last&&solverGoldFound()&&(yield*solverLayerFull(row.e,row.proof,walk,secured||(secured=new Set()))))break;
continue;
}
if(depth*9>Math.floor(show.edge/8388608))break;
let combos;
if(solverWork>=240e6){solverLimitHit();break;}
solverListStart();
if(p.mode==='partial')combos=build.partial[round]||[];
else if(split){
if(!groups||walk.nextDepth===depth){
const batch={...build,_round2:true};
if(groups)batch.layer=depth;
while(!(combos=buildSolverPlanCombos(batch)))yield;
groups=Array.from({length:last+1},()=>[]);
for(const c of combos)groups[c.length].push(c);
}
combos=groups[depth];
}else{
const layer=round?{...build,_round2:true,depth,mercyAT}:build;
if(round&&depth&&singleNonMetal&&useStats)layer.party=p.search;
if(!prior&&depth&&(singleNonMetal||isMetal)&&!useStats)layer.priority=p;
while(!(combos=buildSolverPlanCombos(layer)))yield;
if(canPartial&&p.mode==='main'&&walk.planType==='kill_mercy_clear')build.partial[round]=combos.filter(c=>c[c.length-1].id===SKILL_ID.みのがす);
}
solverListEnd=Infinity;
if(p.solved)combos=combos.filter(c=>c.some(v=>v.spare)&&!solverPlanSolved(p.solved,c));
if(!combos.length)continue;
window._solverSolvable=true;
const band=solverLayerBandOf(p.context,combos,walk,depth,secured);
const e={...p.context,combos,filtered:[],improveIndex:0,band,show},proof={filtered:e.filtered,hold:true};
const row={e,proof,depth,round,layered};
p.rounds.push(row);
const first=Math.max(round?0:solverWork+20e6,useStats?120e6:80e6);
do row.open=!(yield*solverRunLayer(row,Math.min(2.5e6,(240e6-solverWork)/8)));
while(row.open&&solverWork<first);
if(row.open){open=true;continue;}
solverLayerDone(e,layered,useStats);
if(depth===last||!solverGoldFound()||open)continue;
if(!secured)secured=new Set();
if(yield*solverLayerFull(e,proof,walk,secured))break;
}
}
const solverPlanSolved=(solved,combo)=>solved.get(solverPlanIdentityKey(combo))<=solverBuffCount(combo);
function solverPlanNote(solved,combo){if(!solverPlanSolved(solved,combo))solved.set(solverPlanIdentityKey(combo),solverBuffCount(combo));}
function solverSpareLarger(entry,{forms,context:{assignmentSearch:{targets,chars,bat}}}){
let changed=false;
entry.combo.forEach((v,ci)=>{
if(!v.spare)return;
const{rating,assign,eggTargets,actionResults}=entry.battleProof,actor=chars[assign[ci]],{hex}=actionResults.find(r=>r.ci===ci).targets[0];
const least=u=>skillDamagePerHit(lookupSkill(u.id),u.equip,hex,actor.stats,null).min,own=least(v);
for(const u of forms.filter(u=>u.at===v.at&&u.hits===v.hits&&u.repRoles[hex]&1<<(actor.slot-1)&&least(u)>own).sort((a,b)=>least(b)-least(a))){
const combo=entry.combo.slice();
combo[ci]=u;
const proof=verifySolverConditionParty(combo,targets,bat,chars,assign,1,null,undefined,true,{},undefined,eggTargets);
if(!proof||getRankOrderValue(proof.rating)<getRankOrderValue(rating))continue;
Object.assign(entry,{combo,battleProof:proof});
changed=true;
return;
}
});
return changed;
}
function solverSparePlan(p,solved,plan,select){
const q=plan(p.mode,p.fallback,p.firstLv,p);
q.solved=q.context.solved=solved;
select(q);
q.forms=expandSolverCombos(q.context.T).filter(v=>v.repRoles);
return q.forms.some(v=>v.spare)&&q;
}
function*solverSpareStages(stages,winners,plan,select,rounds,canPartial,g){
const seats=new Set();
if(winners)for(const p of winners)for(const{e}of p.rounds)for(const row of e.filtered){
const key=solverSecureKey(e,row.combo,row.battleProof,p.context.walk);
if(key)seats.add(key);
}
if(seats.size>=30)return winners;
const listed=()=>stages.some(group=>group.some(p=>p.mode!=='partial'&&[p,p.lesser].some(q=>q&&q.rounds.some(({e})=>e.filtered.length))));
for(const group of stages){
const solved=new Map(),spares=group.map(p=>p.lesser=solverSparePlan(p,solved,plan,select)).filter(Boolean);
for(let round=0;round<rounds;round++){
const rowsOf=list=>list.flatMap(p=>p.rounds.filter(row=>row.round===round));
const won=group===winners&&rowsOf(group).some(solverRowGolden);
for(const{e}of rowsOf(group))for(const{combo,kill}of e.filtered)if(kill==='gold')solverPlanNote(solved,combo);
for(const p of spares){
if(!round)p.pale=!winners&&p.mode!=='partial'&&!(p.fallback&&listed());
const found=g.gold;
if(!p.pale)g.gold=true;
select(p);
yield*solverRoundLayers(p,round,canPartial);
if(solverGoldFound())for(const row of p.rounds)if(row.round===round){
yield*solverFinishLayer(row);
solverKeep(row.e.filtered,e=>e.kill==='gold'&&!solverPlanSolved(solved,e.combo)&&(!solverSpareLarger(e,p)||!winners));
}
if(!p.pale)g.gold=found||rowsOf([p]).some(solverRowGolden);
}
if(won||rowsOf(spares).some(solverRowGolden)){
for(const p of group)p.rounds=p.rounds.filter(row=>row.round<=round);
return group.concat(spares);
}
}
}
}
let solverResumeStages=function*(stages,select,g,useStats,lower){
const steps=stages.flatMap(group=>[0,1].map(round=>({group,round}))),tried=new Set();
const rowsOf=({group,round})=>group.flatMap(p=>p.rounds.filter(row=>row.round===round).map(row=>({p,row})));
let last=steps.length,busy=true,lowered=null;
while(busy){
busy=false;
for(let i=0;i<Math.min(last+1,steps.length);i++){
const{group,round}=steps[i];
for(const{p,row}of rowsOf(steps[i]))if(row.open){
const end=useStats||solverGoldFound()?240e6:180e6;
if(solverWork>=end)continue;
select(p);
row.open=!(yield*solverRunLayer(row,Math.min(5e6,end-solverWork)));
busy=true;
}
if(rowsOf(steps[i]).some(({row})=>solverRowGolden(row))){
last=i;
for(const p of group){
p.rounds=p.rounds.filter(row=>row.round<=round);
const secured=new Set();
for(const row of p.rounds){
if(row.open)break;
if(row.round===round&&row.layered&&(yield*solverLayerFull(row.e,row.proof,p.context.walk,secured))){
p.rounds.length=p.rounds.indexOf(row)+1;
break;
}
}
}
break;
}
if(round&&!useStats&&!tried.has(group)&&group.every(p=>p.rounds.every(row=>!row.open))){
tried.add(group);
if(yield*lower(group)){
lowered=group;
last=i;
break;
}
}
}
}
for(const{group,round}of steps.slice(0,last+1))for(const{p,row}of rowsOf({group,round}))if(row.open){
select(p);
solverStopLayer(row);
row.open=false;
}
if(last<steps.length){
const{group}=steps[last];
g.below=group===lowered;
return group;
}
if(!useStats)for(const group of stages)if(!tried.has(group)&&(yield*lower(group))){g.below=true;return group;}
};
function*solverBattleStages(plan,select,g,natural,monGroups,targets,killOnly,canRound2,useStats,spare){
const{T,metalFallback}=natural;
const prior=[],canPartial=!killOnly&&!metalFallback&&natural.planType==='kill_mercy_clear'&&T-monGroups[0].count>=2&&targets.some((t,i)=>i>0&&t.death>0);
const stages=[];
let winners;
const lower=function*(group,first){
g.below=true;
for(const p of group){
select(p);
if(p.deferred){yield*solverRoundLayers(p,1,false,p.rounds);if(first)continue;}
for(const row of p.rounds)yield*solverFinishLayer(row);
}
if(first)return;
g.below=false;
return group.some(p=>p.rounds.some(solverRowGolden));
};
for(const fallback of[false,true]){
const group=[];
stages.push(group);
if(!fallback){
if(!metalFallback&&!window._solverFallback&&!(killOnly&&natural.naturalPlanType!=='kill_all')){
group.push(plan(killOnly?'kill':'main',false));
if(!killOnly&&natural.firstLv)group.push(plan('main',false,natural.firstLv));
}
}else{
if(killOnly&&prior.length)break;
if(canPartial&&prior.some(p=>p.build.partial&&p.build.partial.some(rows=>rows&&rows.length)))group.push(plan('partial',true));
if(metalFallback&&!killOnly)group.push(plan('metal',true));
group.push(plan('kill',true));
}
g.below=false;
for(let round=0;round<=(canRound2?1:0);round++){
for(const p of group){
select(p);
yield*solverRoundLayers(p,round,canPartial);
}
if(solverGoldFound())break;
}
if(!useStats&&!solverGoldFound()&&!group.some(p=>p.rounds.some(row=>row.open)))yield*lower(group,true);
if(solverGoldFound()){winners=group;break;}
prior.push(...group);
}
if(stages.some(group=>group.some(p=>p.rounds.some(row=>row.open)))){
if(winners)prior.push(...winners);
winners=yield*solverResumeStages(stages,select,g,useStats,lower);
}
if(spare)winners=yield*solverSpareStages(stages,winners,plan,select,canRound2?2:1,canPartial,g);
g.orange=!winners;
const filtered=[],solved=new Map();
const take=function*(p){
select(p);
for(const row of p.rounds){
const{e,proof}=row;
if(proof.hold){
proof.hold=false;
yield*solverFinishLayer(row);
}
solverShowRestore(e);
for(const row of e.filtered)if(winners?(useStats?row.kill:row.conditionProof.rating)==='gold':!p.spare||!solverPlanSolved(solved,row.combo)){
if(p.spare)row.spare=true;
if(p.spare&&!winners)solverSpareLarger(row,p);
if(p.fallback)row.fallback=true;
filtered.push(row);
}
}
solverReleaseCandidates(p.context,p);
};
for(const group of winners?[winners]:stages){
for(const p of group){
if(g.orange&&p.fallback&&filtered.length)break;
if(g.orange&&p.mode==='partial')continue;
yield*take(p);
}
if(winners||!spare)continue;
for(const{combo}of filtered)solverPlanNote(solved,combo);
if(solved.size<30)for(const p of group){
if(p.fallback&&filtered.length)break;
let q=p.mode!=='partial'&&p.lesser;
if(!q)continue;
if(!q.pale){
q=solverSparePlan(p,solved,plan,select);
g.orange=false;
for(let round=0;round<=(canRound2?1:0);round++)yield*solverRoundLayers(q,round,canPartial);
g.orange=true;
}
yield*take(q);
}
}
return filtered;
}
function solveSolverBattle(bat,monGroups,monId,canRound2,deferKillAll,fieldMetal,view){
_solverSearchIncomplete=false;_solverSearchLimited=false;window._solverRenderError=null;
solverWork=0;solverWorkEnd=solverTurnEnd=solverListEnd=Infinity;
const g=_solverGoldState={gold:false,orange:false};
try{
window._solverSolvable=null;
if(bat<0)return'';
const noResult=()=>{window._solverSolvable=_solverSearchIncomplete?null:false;return view.dash;};
const useStats=solverUseStatsEnabled(),multiPlayer=solverMultiPlayerEnabled(),chars=readCharStatsFromDom(),blockRule=solverBlockRuleEnabled();
_solverUseStats=useStats;
solverResetCache(useStats,chars,(monGroups[0]||{}).hex);
if(bat===0){
const casters=monGroups.every(g=>MONSTER_DB[g.hex].s[12]>0)?solverSlotRules(chars,useStats&&getSkillClassLock(lookupSkill(SKILL_ID.ザラキーマ))):[];
if(casters.length){window._solverSolvable=true;return view.kathwack(monId,monGroups,casters);}
window._solverSolvable=false;
return view.dash;
}
const mercyLv=maxCharLv(chars),levels=chars.map(c=>c.lv),
natural=deriveSolverBattlePlan(monGroups,monId,mercyLv,false,levels,fieldMetal),
{T,round2Cost,hexId,isMetal,metalFallback}=natural,mon=MONSTER_DB[hexId],
targets=natural.targets(),killTargets=T>1?targets:null;
solverApplyBuildContext({groupCounts:killTargets&&killTargets.map(t=>t.count),fieldTotal:killTargets?T:null,useStats,fieldHexes:monGroups.map(g=>g.hex),fieldMetal});
const _metalHPs=[];
if(solverFieldMetal)for(const g of monGroups)if(isMetalHex(g.hex)){
const h=MONSTER_DB[g.hex].s[0];
for(let i=0;i<g.count;i++)_metalHPs.push(h);
}
const _metalCount=_metalHPs.length||(isMetal?T:0);
const mercyBuffs=canRound2&&!_metalCount&&multiPlayer&&natural.planType!=='kill_all'?TENSION.length:1;
const killOnly=solverOpeningReach(T,bat,canRound2,round2Cost,natural.planType,_metalCount,mercyBuffs);
if(killOnly===null)return noResult();
const fource=isMetal?null:pickBestFource(hexId),preferredFourceEls=fource&&getFourceEls(fource,[]),
canFilter=!isMetal&&useStats,singleNonMetal=T===1&&!isMetal,
stop=_solverVerdictMode?{on:true,gold:false}:null;
const prepared={partial:[],monGroups,killTargets,chars,useStats,blockRule,bat,canRound2,deferKillAll,_metalHPs,_metalCount};
const spareParts={...prepared,partial:[],deferKillAll:false};
const plan=(mode,fallback,firstLv,source)=>{
const meta=firstLv||mode==='kill'&&natural.planType!=='kill_all'?deriveSolverBattlePlan(monGroups,monId,firstLv||mercyLv,mode==='kill',levels,fieldMetal):natural;
const{planType}=meta,parts=source?spareParts:prepared,build=solverPlanBuild(firstLv?{...parts,killTargets:meta.targets()}:parts,meta);
const{walk}=build;
if(source){walk.spare=true;build.source=source.build.walk;}
if(planType!=='kill_all')walk.mercyBuffs=mercyBuffs;
const assignmentSearch=source?source.search:{hexId,killTargets,targets,chars,bat,mercyLv};
const context={bat,chars,monGroups,useStats,multiPlayer,T,hexId,isMetal,mon,planType,killTargets,walk,assignmentSearch,fource,preferredFourceEls,canFilter,singleNonMetal,metalFallback,_offTargets:targets,stop};
context.genericSwapRanks=new Map();context.raceMulQueue={queue:null,seen:new Set()};
solverPlanSetup(context,mode);
return{mode,fallback,firstLv,spare:!!source,search:assignmentSearch,build,context,rounds:[]};
};
let current;
const select=p=>{current=p;g.mode=p.mode;g.walk=p.context.walk;window._solverFallback=p.fallback;solverApplyBuildContext({...solverApplyBuildContext(),spare:p.spare});};
function*search(){
const filtered=yield*solverBattleStages(plan,select,g,natural,monGroups,targets,killOnly,canRound2,useStats,useStats&&!isMetal);
if(!filtered.length)return noResult();
window._solverSolvable=true;
window._solverFallback=filtered.every(e=>e.fallback);
const ordering={filtered,useStats,planType:natural.planType,onlyMain:natural.onlyMain,metalFallback,stop,bat,hexId,_offTargets:targets,chars};
if(filtered.some(e=>e.spare)){
const own={...ordering,filtered:filtered.filter(e=>!e.spare).map(e=>({...e}))};
while(orderSolverEntries(own))yield;
ordering.prior=own.selected;
}
while(orderSolverEntries(ordering))yield;
if(!filtered.length)return noResult();
return view.rows({bat,useStats,targets:T?targets:null,isRound2:canRound2,filtered:mergeSolverAreaPlans(filtered,hexId),blockRule});
}
const steps=search();
const finish=()=>{
const next=solverRunSteps(steps);
if(next.done)return next.value;
return solverPauseAt(finish,stop,current,g);
};
return finish()||'';
}catch(e){return view.failed(e);}
finally{_solverGoldState=null;}
}
function solverBlockForm(action){
const sk=lookupSkill(action.id),kind=SolverActionGate.targetKind(sk),attack=action.at>0,anti=attack&&solverActionAntiBlock(action,sk);
const remove=isSolverNonDamageRemoval(action),execute=remove&&solverFieldMetal&&isMetalExecutionAction(action);
const at=kind==='A',group=action.tgtGroup,locked=solverLocksGroup(sk);
const cover=action.id===SKILL_ID.みのがす||!['S','G','RS','RG'].includes(kind)?Infinity:kind==='S'||kind==='RS'?1:0;
return{attack,anti,remove,execute,at,group,locked,cover};
}
function solverMercyBlocks(combo,at){
return combo.some((v,i)=>{const f=i>at&&solverBlockForm(v);return f&&f.attack&&!f.anti&&!f.remove;});
}
function solverBlockCoverage(rawCombo,targets,out){
const{openOther,openMetal,guardedOther,guardedMetal,largest,groupBlocks}=solverStructureStep(targets);
const checkCap=rawCombo[rawCombo.length-1].id!==SKILL_ID.みのがす;
let executed=0,cap=0,remover=false;
for(let ci=0;ci<rawCombo.length&&(openMetal||guardedMetal||guardedOther||!openOther);ci++){
if(!openMetal&&!guardedMetal&&remover&&cap>=guardedOther&&openOther)break;
const{attack,anti,at,group,locked,execute,remove,cover}=solverBlockForm(rawCombo[ci]);
const guarded=guardedOther+Math.max(0,guardedMetal-executed),covered=checkCap&&cap<guarded;
if(attack&&!anti&&(!openOther&&openMetal<=Math.max(0,executed-guardedMetal)||
covered&&!remove&&(at||locked&&groupBlocks[group]&&targets[group].count>cap))){
out.rejectLast=ci;return false;
}
if(execute){executed++;remover=remover||anti;continue;}
if(anti||remove){
remover=true;
if(covered)cap+=cover||(group!==undefined&&targets[group]?targets[group].count:largest);
}
}
if(!remover&&(guardedOther||guardedMetal&&!executed)){out.rejectLast=Infinity;return false;}
return true;
}
function solverReplayReject(combo,blockRule,assign,chars,stepOf,stepReason,lastCI){
return(targets,ci,sd,on,mul,lv,mainKilled)=>{
if(_solverUseStats&&blockRule&&!solverMayHit(combo[ci],sd.sk,targets[0],targets[0].groupIdx,sd.antiBlock))return true;
if(!solverWeaponPurposeOK(combo[ci],sd.sk,targets,null,assign,ci,chars,null,sd,on))return true;
const target=targets[0];
if(!sd.numeric)return false;
if(_solverUseStats&&ci<lastCI){
const step=stepOf(target,sd,ci,0,on,mul,lv);
return!!stepReason(ci,target,step,mainKilled)||mul>1&&!step.dead;
}
return!!stepReason(ci,target,null,mainKilled)&&stepOf(target,sd,ci,0,on,mul,lv).dead;
};
}
let solverProofReach=-1;
function solverVarReads(v,actor,keys){return v.index===actor&&(v.keys?v.keys.some(key=>keys.includes(key)):keys.includes(v.key));}
function solverSetStat(stats,key,value,prio=false){
const fields=_solverStatDomains.get(key).sum;
if(!fields)stats[key]=value;
else{
let extra=value-solverStatMin(key,0,prio);
for(const k of fields){const floor=solverStatMin(k,0,prio),share=Math.min(999-floor,extra);stats[k]=floor+share;extra-=share;}
}
return stats;
}
function cloneSolverConditionParty(party,vars,values,minimum=false){
const out=party.map(c=>({...c,stats:minimum?{...c.stats,...MIN_STATS}:{...c.stats}}));
if(vars)for(let i=0;i<vars.length;i++){
const v=vars[i];
solverSetStat(out[v.index].stats,v.key,values[i],v.floor>v.legal);
}
return out;
}
function solverNeutralLayouts(combo,party,seen,visit){
return forEachSolverAssignment(combo,party,assign=>{
const pattern=assign.map(a=>assign.indexOf(a)).join();
if(seen.has(pattern))return false;
seen.set(pattern,assign);
return!!visit(assign,pattern);
});
}
function calcSolverMinStat(combo,hexId,tensionMul,fource){
const mon=MONSTER_DB[hexId],mul=tensionMul||1;
const fEls=getFourceEls(fource);
const skills=combo.map(v=>lookupSkill(v.id));
const hp=mon.s[0],hpLow=monHpMin(hp),hits=combo.map(SolverActionGate.hits);
const reads=skills.map((sk,i)=>solverConditionStatKeys(sk,false,combo,null,i));
const sums=reads.map((keys,i)=>keys.length>1?skills[i].dmg.st:null);
const damageAt=(ci,key,value)=>{
const sk=skills[ci],action=combo[ci];
if(action.at===0||solverFieldMetal&&isMetalExecutionAction(action))return{min:0,max:0};
if(key&&!reads[ci].includes(key)&&sums[ci]!==key){key=null;value=0;}
let stats;
if(!reads[ci].length)stats=null;
else if(key&&sums[ci]===key)stats=solverSetStat({...MIN_STATS},key,value);
else{stats={...(reads[ci].length>1?MIN_STATS:EXT_STATS)};if(key)stats[key]=value;}
const range=calcSkillDamage(sk,stats,hexId,fEls,actionPlus1(sk,action.equip),action.equip);
return range?{...solverActionDamage(sk,hexId,fEls,range,hits[ci],1),hit:range}:{min:0,max:0};
};
const boosted=(damage,ci)=>solverActionDamage(skills[ci],hexId,fEls,damage.hit||{min:0,max:0},hits[ci],mul,99);
const add=(sum,list,key,value)=>{
for(const ci of list){const damage=damageAt(ci,key,value);sum.min+=damage.min;sum.max+=damage.max;}
return sum;
};
const gate=makeFinisherGate(combo);
let best=null;
for(let fi=0;fi<combo.length;fi++){
if(!gate(fi)||combo.indexOf(combo[fi])<fi)continue;
const key=sums[fi]||reads[fi][0]||null,ceiling=sums[fi]?_solverStatDomains.get(key).max:999;
let live,rest;
const total=value=>{
if(!live){
live=solverIndicesOf(combo,(v,ci)=>reads[ci].includes(key)||sums[ci]===key);
rest=add({min:0,max:0},solverIndicesOf(combo,(v,ci)=>!live.includes(ci)),null,0);
}
return add({...rest},live,key,value);
};
const finish=(saved,limit=ceiling)=>{
if(!key){
const damage=boosted(damageAt(fi,null,0),fi);
return damage.min>=hp&&SolverActionGate.survivesBeforeHit(hits[fi],damage.head,hpLow)?{minS:0,capS:999,fixed:true}:null;
}
const over=value=>{const fin=damageAt(fi,key,value);return total(value).min-fin.min+boosted(fin,fi).min-hp;};
const safe=value=>{const fin=damageAt(fi,key,value),chip=total(value).max-fin.max;return chip<hpLow&&SolverActionGate.survivesBeforeHit(hits[fi],boosted(fin,fi).head,hpLow-chip);};
if(!saved){
const minimum=solverRiseSearch(solverStatMin(key),Math.min(ceiling,limit),over);
if(minimum<0||!safe(minimum))return null;
saved={minS:minimum};
}
if(best&&saved.minS===best.minS)saved.capS=binarySearchTrue(saved.minS,ceiling,safe,'max');
return saved;
};
const bounds=finish(undefined,best?best.minS:ceiling);
if(!bounds)continue;
const{minS,capS=ceiling,fixed}=bounds;
if(best&&minS===best.minS&&best.capS===undefined)best.capS=best.finish({minS}).capS;
if(!best||minS<best.minS||minS===best.minS&&capS>best.capS)best={fi,minS,capS:bounds.capS,fixed,finish};
if(!key&&best.minS===0&&best.capS===999)break;
}
return best?best.fixed?{min:0,finIdx:best.fi,fixedFinisher:true}:{min:best.minS,finIdx:best.fi}:null;
}
function solverConditionVariables(combo,assign,targets,pathSig){
const rows=[];
solverConditionStatUsage(combo,{assign,pathSig},targets,(ci,stats,sk)=>{
rows.push({ci,fields:stats.map(key=>[key,solverStatMin(key,combo[ci].equip)]),driver:stats.length>1?sk.dmg.st:null});
});
const below=!!_solverGoldState&&!!_solverGoldState.below;
const vars=[];vars.activeSlots=0;
const seen=new Map();
for(const{ci,fields,driver}of rows){
vars.activeSlots|=1<<ci;
const index=assign[ci],domain=driver&&_solverStatDomains.get(driver);
const combined=domain&&!rows.some(o=>assign[o.ci]===index&&o.driver!==driver&&o.fields.some(([key])=>domain.sum.includes(key)));
for(const[key,legal]of combined?[[driver,domain.min]]:fields){
const id=index+':'+key,known=seen.get(id),prio=solverStatMin(key,combo[ci].equip,true);
if(known){known.legal=Math.max(known.legal,legal);known.prio=Math.max(known.prio,prio);known.floor=below?known.legal:known.prio;continue;}
const value={index,key,first:ci,legal,prio,floor:below?legal:prio,...(combined?{keys:domain.sum,ceiling:domain.max}:{})};
seen.set(id,value);
vars.push(value);
}
}
if(combo.length>4&&vars.length>1){
const groups=new Map();
vars.forEach((v,vi)=>{
if(v.keys)return;
const action=combo[v.first],weapon=v.key==='atk'?action.equip||solverDefaultEquip(lookupSkill(action.id)):_solverStatDomains.get(v.key).weapon;
const info=weapon&&SOLVER_WEAPON_INFO[weapon];
if(v.key!=='str'&&!info)return;
solverMapEntry(groups,v.index,Array).push(v.key==='str'?{vi,low:0,high:0,cap:false}:{vi,low:solverStatMin('atk',weapon)-_solverStatDomains.get('str').min,high:info.bonus,cap:true});
});
for(const list of groups.values())if(list.length>1)for(const p of list)for(const q of list){
if(p===q)continue;
const bonds=vars.bonds||(vars.bonds=[]),d=p.high-q.low;
bonds.push({i:p.vi,j:q.vi,d,cap:q.cap});
}
}
return vars;
}
function solverConditionRegionKey(instances,decays,trace){
const hits=instances.map(t=>t.hex+'|'+t.hp+'|'+t.hpLow),needs=[];
for(const row of trace){
if(row.weaponRequirements)needs.push([row.ci,row.fourceOn,row.weaponRequirements]);
const decay=decays[row.ci];
for(let i=0;i<row.steps.length;i++){
const s=row.steps[i];
hits[s.index]+='/'+row.ci+','+row.fourceOn+','+(decay?Math.min(i+1,5):1)+','+s.execute+','+s.dead+','+s.killFloor+','+s.live;
}
}
return(needs.length?JSON.stringify(needs):'')+'#'+hits.sort().join(';');
}
let solverFateRows=solverFalse;
let solverStructureKnown=solverFalse;
function solverConditionBlocked(combo,targets,gate,state,below){
if(!solverStructureKnown(state)&&(!priOrderOK(combo)||combo.length>8||
!solverCandidateStructureOK(combo,{targets,priority:!below},gate))){state.tailRank=0;return true;}
gate.total=groupTotal(targets);
gate.fEls=getFourceEls(findInlineFource(combo));
return!!gate.priority;
}
let solverLayoutSeed=solverNoop,solverLayoutReach=solverFirst;
function solverEggReachKey(combo,assign,chars){let ways='';for(let egg=0;egg<combo.length;egg++)if(solverEggSource(combo[egg]))for(let ci=egg+1;ci<combo.length;ci++)ways+=+solverEggCanReach(combo,egg,ci,assign,chars);return ways;}
const solverLayoutScan=(combo,live)=>{
const scanned=new Set(),skillStats=combo.map((action,i)=>solverConditionStatKeys(lookupSkill(action.id),false,combo,null,i)),links=[];
for(let j=4;j<combo.length;j++)for(let i=0;i<4;i++){
if((live&(1<<i|1<<j))&&skillStats[i].some(k=>skillStats[j].includes(k)))links.push([i,j]);
}
return(assign,key)=>{
let shared=0;
for(const pair of links)shared=shared*2+ +(assign[pair[0]]===assign[pair[1]]);
const order=key?key+'|'+shared:shared;
if(scanned.has(order))return true;
scanned.add(order);
return false;
};
};
let solverLayoutSure=solverFirst,solverLayoutsDone=solverNoop;
function solverProofLayouts(combo,targets,hexId,single,eggs,below,goldOnly,acceptActions,state,party,accept){
let best=null,reach=-1,sure=false;
const layouts=new Map(),neutral=party||NEUTRAL_PARTY(),hasEgg=eggs>0;
let first=null;
{
const reached=hasEgg&&solverReachedOf();
solverNeutralLayouts(combo,neutral,layouts,(assign,pattern)=>{
let diagnostic=null,vars,key;
if(hasEgg||!first){
if(!first)vars=solverConditionVariables(combo,assign,targets);
const hasVariables=first?!!first.runs:!!vars.length;
key=hasEgg&&solverEggReachKey(combo,assign,neutral);
diagnostic=reached&&reached.get(key);
if(!diagnostic){
const made=hasVariables?{runs:[]}:{};
const proof=accept(neutral,assign,made);
reach=Math.max(reach,made.reachLast>=0?made.reachLast:Infinity);
if(proof){solverNoteGold(proof.rating);if(!best||getRankOrderValue(proof.rating)>getRankOrderValue(best.rating))best=proof;}
diagnostic=made;
if(reached)reached.set(key,made);
}
if(!first)first=diagnostic;
}
layouts.set(pattern,{assign,diagnostic,vars,key});
return combo.length<=4||best&&best.rating==='gold';
});
}
if(layouts.size&&(!best||goldOnly&&best.rating!=='gold')){
const firstLayout=layouts.values().next().value,live=(firstLayout.vars||solverConditionVariables(combo,firstLayout.assign,targets)).activeSlots;
state.fixed=!live;
const scanned=live&&layouts.size>1&&solverLayoutScan(combo,live);
if(live)for(const{assign,diagnostic,vars:knownVars,key}of layouts.values()){
if(scanned&&scanned(assign,key))continue;
const seed=solverLayoutSeed(state,assign,goldOnly,below);
if(seed===false&&solverGoldFound()){reach=Infinity;continue;}
const vars=knownVars||solverConditionVariables(combo,assign,targets);
solverProofReach=-1;
const proof=accept(null,assign,diagnostic||first,vars,seed);
if(!proof){
reach=solverLayoutReach(reach);
sure=solverLayoutSure(sure,vars,assign,combo,below);
continue;
}
if(!best||proof.rating==='gold')best=proof;
solverNoteGold(proof.rating);
if(proof.rating==='gold')break;
}
}
if(!best)solverLayoutsDone(state,combo,targets,layouts,reach,sure);
return best;
}
function solverRegionTrend(sk,equip,hex,lit,axis){
const m=MONSTER_DB[hex],dm=sk.dmg,w=!dm&&axis&&(equip||solverDefaultEquip(sk));
const physical=w&&(axis.key==='atk'||_solverStatDomains.get(axis.key).weapon)&&weaponMetaValue(w,'ready')&&axis.floor>=solverStatMin('atk',w);
const rising=!METAL_ONLY_WEAPONS.has(equip)&&(!sk.el||m.s[sk.el]>=0)&&(!lit||lit.every(el=>m.s[el]>=0))&&
(physical&&!(sk.mul<0)||dm&&dm.rises);
return rising&&(physical?m.s:true);
}
const directionAt=(bits,i)=>bits>>>(2*i)&3;
const anyAxes=c=>{
if(!c.any)return c.directions;
if(c.axes===undefined)c.axes=c.any.reduce((mask,option)=>mask|option.directions,0);
return c.axes;
};
function solverSliceRange(list,target,values,b,lo,hi,limits){
const moving=[];
for(const c of list){
const direction=directionAt(anyAxes(c),target);
if(direction){
if(!c.any&&direction!==3&&c.expr.every(x=>!x.term.depends.includes(target)||x.term.single===target&&x.term.rising&&x.part!=='gain'&&!x.term.dip(x.part,b))){
const fits=value=>{values[target]=value;return limits(c,null,values);};
if((c.op==='ge')===(direction===1)){
if(!fits(lo)){if(!fits(hi)){hi=lo-1;break;}lo=binarySearchTrue(lo+1,hi,fits,'min');}
}else if(!fits(hi)){if(!fits(lo)){hi=lo-1;break;}hi=binarySearchTrue(lo,hi-1,fits,'max');}
}else moving.push(c);
}else if(!limits(c,null,values)){hi=lo-1;break;}
}
return{lo,hi,moving};
}
function solverRegionAxisLimit(c,vars,meets){
const vi=c.axis,x=c.expr[0],t=x.term;
const span={lo:vars[vi].floor,hi:vars[vi].ceiling||999};
if(t.dip(x.part,span))c.axis=-1;
else{
c.lower=(c.op==='ge')===(x.sign>0);
c.limitAt=binarySearchTrue(span.lo,span.hi,n=>meets(c,x.sign*t.at(n)[x.part]),c.lower?'min':'max');
}
}
function solverIdleAxes(vars,skills,combo,proof,instances,terms,term){
let idleAxes=0;
for(let i=0;i<vars.length;i++){
const v=vars[i],ci=v.first,sk=skills[ci];
if(v.keys||v.key==='str'||!sk.dmg||!sk.dmg.rises||!sk.el||sk.dmg.st!==v.key||sk.target!=='S'||SolverActionGate.hits(combo[ci])!==1)continue;
if(combo.some((x,k)=>k!==ci&&x.at>0&&proof.assign[k]===v.index&&solverVarReads(v,proof.assign[k],solverConditionStatKeys(skills[k],false,combo,proof.assign,k))))continue;
if(instances.every(t=>{
const d=terms[term(ci,t.hex,false)];
if(!d.rising||d.single!==i)return false;
const hit=d.at(v.floor);
return hit.min>=t.hp&&hit.hitmin>0;
}))idleAxes|=1<<i;
}
return idleAxes;
}
let solverTermCache=solverNone;
function solverTermNote(t,ci,hex,key){if(ci!==undefined)t.symbol=ci+':'+hex+':'+key;}
let solverRegionReplay=solverNone,solverRegionTablesDone=solverNoop;
let solverRegionRun=solverNone,solverRegionOver=solverFalse,solverRegionContour=solverFourth;
let solverBondLimit;
function solverRegionRows(contour,constraints,vars,meets){
const extra=[],slots=new Map();
for(const c of constraints)if(!c.any||c.implied)for(const x of(c.implied||c).expr){
const t=x.term,id=t.single<0&&t.total&&t.depends.join();
if(t.single<0&&t.total&&!slots.has(id)){slots.set(id,vars.length+extra.length);extra.push(t);}
t.slot=t.single>=0?t.single:t.total?slots.get(id):-1;
}
const axes=contour.slice();axes.push(...extra.map(t=>t.span(axes)));
const unary=axes.map(()=>[]),multi=axes.map(()=>[]),rows=[],first=axes.map(()=>Infinity);let broken=false;
for(const original of constraints){
const c=original.implied||original;
if(c.any||c.expr.some(x=>x.term.slot<0))continue;
const own=[...new Set(c.expr.map(x=>x.term.slot))];
if(!own.length){if(!meets(c,0))broken=true;continue;}
if(own.length===1){unary[own[0]].push(c);continue;}
for(const vi of own){
const expr=c.expr.filter(x=>x.term.slot===vi);
multi[vi].push({k:rows.length,expr});
for(const x of expr)first[vi]=Math.min(first[vi],x.t);
}
rows.push({c,own,ge:c.op==='ge',sign:c.op==='ge'?-1:1});
}
const at=multi.map(list=>{
const pos=new Array(rows.length).fill(-1);
for(let i=0;i<list.length;i++)pos[list[i].k]=i;
return pos;
});
return{axes,extra,rows,multi,unary,at,first,broken};
}
function solverRegionValues(v,unary,multi,meets,visit){
const amount=(expr,x)=>{let n=0;for(const y of expr)n+=y.sign*y.term.at(x)[y.part];return n;};
for(let x=v.lo;x<=v.hi;x++){
if(!unary.every(c=>meets(c,amount(c.expr,x))))continue;
visit(x,multi.map(m=>amount(m.expr,x)));
}
}
function solverRegionSpan(list,xs,size){
const min=new Array(size).fill(Infinity),max=new Array(size).fill(-Infinity),dir=new Array(size).fill(1),down=new Array(size).fill(true);
for(let c=0;c<list.length;c++)for(let j=0;j<size;j++){
const now=list[c][j];
if(now<min[j])min[j]=now;
if(now>max[j])max[j]=now;
if(c&&now<list[c-1][j])dir[j]=0;
if(c&&now>list[c-1][j])down[j]=false;
}
for(let j=0;j<size;j++)if(!dir[j]&&down[j])dir[j]=-1;
return{list,xs,dir,min,max};
}
let solverLinkedGap=solverNone;
function solverOpposedPairs(rows,active,columns,l,h,visit){
for(let a=0;a<active.length;a++)for(let b=0;b<a;b++){
const x=rows[active[a]],y=rows[active[b]];
if(x.c.expr[0].part==='val'||y.c.expr[0].part==='val')continue;
let p=0,q=0,common=0;
for(let i=0;i<columns.length;i++){
const u=columns[i][a],v=columns[i][b];
if(!u||!v)continue;
const du=u[h[i]]-u[l[i]],dv=v[h[i]]-v[l[i]];
if(du*dv<0){p+=Math.abs(dv);q+=Math.abs(du);common++;}
}
if(common>1&&visit(p*(x.ge?x.c.rhs:-x.c.rhs)+q*(y.ge?y.c.rhs:-y.c.rhs),columns.map((col,i)=>{
const u=col[a],v=col[b],sum=[];
if(u||v)for(let j=l[i];j<=h[i];j++)sum.push((u?p*u[j]:0)+(v?q*v[j]:0));
return sum;
})))return true;
}
return false;
}
function solverLinkedPoint(box,rows,at,span,order,live,budget=Infinity){
const linked=new Map(),free=span.map(()=>0),active=[];
for(let k=0;k<rows.length;k++)if(!live||live[k]){
const r=rows[k];
if(r.own.length===2&&r.c.expr.every(x=>x.part==='val')){
for(const u of r.own){
const v=r.own[0]===u?r.own[1]:r.own[0],z=linked.get(u);
if(!z)linked.set(u,{v,links:[k]});
else if(z.v===v)z.links.push(k);else z.v=-1;
}
}else{
active.push(k);
for(const u of r.own){
const j=at[u][k],x=span[u];
if(x.min[j]===x.max[j])continue;
const way=r.ge?x.dir[j]:-x.dir[j];
if(!way||free[u]&&free[u]!==way)free[u]=2;
else free[u]=way;
}
}
}
const reduced=new Set();
for(const[u,{v,links}]of linked){
if(v<0||free[u]===2||reduced.has(v)||linked.get(v).v!==u||!free[v]&&span[v].list.length>span[u].list.length)continue;
const a=span[u],b=span[v],list=[],xs=[],paired=[];
let low=0,high=-1;
for(let i=0;i<b.list.length;i++){
const y=b.list[i];
let min=-Infinity,max=Infinity;
for(const k of links){
const r=rows[k],x=r.c.expr.find(q=>q.term.slot===u),t=x.sign*(r.c.rhs-y[at[v][k]]);
if((x.sign>0)===r.ge)min=Math.max(min,t);else max=Math.min(max,t);
}
while(low<a.xs.length&&a.xs[low]<min)low++;
while(high+1<a.xs.length&&a.xs[high+1]<=max)high++;
if(low<=high){list.push(y);xs.push(b.xs[i]);paired.push(free[u]>0?high:low);}
}
if(!list.length)return false;
reduced.add(u);
span[v]={...b,list,xs,paired,u};
}
if(!linked.size)return null;
for(let k=0;k<rows.length;k++)if((!live||live[k])&&rows[k].c.expr[0].part==='val'&&!rows[k].own.some(i=>reduced.has(i)))active.push(k);
const axes=order.filter(i=>!reduced.has(i));
const lo=axes.map(()=>0),hi=axes.map(i=>span[i].list.length-1);
const columns=axes.map(i=>{
const row=span[i];
return active.map(k=>{
const a=at[i][k],b=row.paired?at[row.u][k]:-1;
if(a<0&&b<0)return;
const col=row.list.map((x,j)=>(rows[k].ge?1:-1)*((a<0?0:x[a])+(b<0?0:span[row.u].list[row.paired[j]][b])));
let up=true,down=true;
for(let j=1;j<col.length;j++){if(col[j]<col[j-1])up=false;if(col[j]>col[j-1])down=false;}
col.dir=up?1:down?-1:0;
return col;
});
});
const prefer=axes.map(()=>0),peak=[],gap=solverLinkedGap(rows,active,columns,hi.slice());
const check=(l,h)=>{
if((budget-=axes.length)<0)return;
prefer.fill(0);
let settled=true;
for(let k=0;k<active.length;k++){
const row=rows[active[k]],rhs=row.ge?row.c.rhs:-row.c.rhs;
let best=0,worst=0;
for(let i=0;i<axes.length;i++){
const col=columns[i][k];
if(!col)continue;
let a=col[l[i]],b=col[h[i]];
if(col.dir<0){const z=a;a=b;b=z;}
else if(!col.dir)for(let x=l[i];x<=h[i];x++){if(col[x]<a)a=col[x];if(col[x]>b)b=col[x];}
best+=peak[i]=b;worst+=a;
}
if(best<rhs)return false;
if(worst>=rhs)continue;
settled=false;
for(let i=0;i<axes.length;i++){
const col=columns[i][k];
if(!col||l[i]===h[i])continue;
const need=rhs-best+peak[i];
while(l[i]<=h[i]&&col[l[i]]<need)l[i]++;
while(l[i]<=h[i]&&col[h[i]]<need)h[i]--;
if(l[i]>h[i])return false;
if(!col.dir||prefer[i]&&prefer[i]!==col.dir)prefer[i]=2;
else prefer[i]=col.dir;
}
}
let next=-1,w=0;
for(let i=0;i<axes.length;i++){
if(prefer[i]===1)l[i]=h[i];
else if(prefer[i]!==2)h[i]=l[i];
else if(h[i]-l[i]>w){w=h[i]-l[i];next=i;}
}
if(!settled&&next>=0){
if(l===lo&&h===hi&&w>1&&solverOpposedPairs(rows,active,columns,l,h,(need,sums)=>sums.reduce((top,sum)=>sum.length?top+Math.max(...sum):top,0)<need))return false;
if(gap&&gap(l,h))return false;
const mid=(l[next]+h[next])>>1,left=h.slice();left[next]=mid;
const ok=check(l.slice(),left);
if(ok!==false)return ok;
l[next]=mid+1;return check(l,h);
}
if(!settled&&!active.every((k,j)=>{let sum=0;for(let i=0;i<axes.length;i++)if(columns[i][j])sum+=columns[i][j][l[i]];return sum>=(rows[k].ge?rows[k].c.rhs:-rows[k].c.rhs);}))return false;
const point=box.map((b,i)=>span[i]?span[i].xs[0]:b.lo);
axes.forEach((v,i)=>{const row=span[v];point[v]=row.xs[l[i]];if(row.paired)point[row.u]=span[row.u].xs[row.paired[l[i]]];});
return point;
};
return check(lo,hi);
}
function solverRegionCut(run,seek,box,tables,contour,constraints,vars,tag,meets,limits,find,copyBox,dirty){
if(dirty||!vars.bonds||vars.length<=2)return;
const{axes,rows,multi,unary,at,broken}=solverRegionRows(box,constraints,vars,meets);
if(broken)return null;
if(!rows.some(r=>r.c.expr[0].part==='val'))return;
const span=[],order=[];
for(let i=0;i<axes.length;i++)if(multi[i].length){
const list=[],xs=[];
solverRegionValues(axes[i],unary[i],multi[i],meets,(x,v)=>{list.push(v);xs.push(x);});
if(!xs.length)return null;
span[i]=solverRegionSpan(list,xs,multi[i].length);
order.push(i);
}
if(order.length>2&&solverLinkedPoint(axes,rows,at,span,order)===false)return null;
}
let solverRegionEnter=solverNoop,solverRegionStopped=solverFalse,solverRegionResume=solverNoop;
let solverRegionLeave=solverNoop,solverKeepOpposite=solverNoop,solverSumNextOf=solverNone;
let solverVerifiedOf=solverNone,solverSeedOf=solverNone,solverChecksOf=solverNone;
let solverDecisionQuery=solverNone,solverRegionCutsOf=solverNone,solverCutsHit=solverFalse,solverSumLost=solverFalse;
function solverStepsReset(steps){steps.length=0;}
let solverStepsShare=solverFalse;
function solverWalkTurn(d,rule,opposite,turn,held,gold,todo,trail,node,span,limits,pending){
if(gold)todo.push({trail,turn,also:d.also,node});
if(d.maybe&&limits(turn,span))pending.maybeOrange=true;
}
function solverRunReset(terms,parents){terms.length=0;parents.length=1;}
let solverKnownConstraintsOf=solverNone,solverSpanCovered=solverFalse,solverOnePath=solverFalse;
let solverDeferSlices=solverFalse;
let solverPreviousOf=solverNoop,solverProofDone=solverNoop;
let solverProofQueued=solverFalse,solverProofRequest=solverNoop,solverProofKept=solverFalse;
let solverProofSlices=solverNoop,solverProofSliced=solverFalse;
let solverRouteGoal=solverNone;
function findVariableConditionProof(combo,targets,hexId,bat,assign,tensionMul,fourceEls,accept,runs,vars,goldOnly,defer,region,seed,solve){
const party=NEUTRAL_PARTY(),sample=region&&region.proof,regions=sample&&new Map(),fates=solverFateRows(combo),routes=sample&&solverRouteGoal(combo,assign,sample,region);
const verify=(values,list)=>{
const candidate=values?cloneSolverConditionParty(party,vars,values):party,pairs=sample&&[];
const diagnostic=sample?{accept,kind:sample.fallbackKind,runs:list,pairs,fates}:{accept,runs:list,trace:[],fates};
const proof=verifySolverConditionParty(combo,targets,bat,candidate,assign,tensionMul,fourceEls,sample?sample.eggAssign:undefined,!sample,diagnostic,undefined,sample?sample.eggTargets:undefined);
solverProofReach=Math.max(solverProofReach,diagnostic.reachLast>=0?diagnostic.reachLast:Infinity);
if(!sample)return proof;
if(proof&&proof.rating===sample.rating&&proof.fallbackKind===sample.fallbackKind)for(const trace of pairs){
const key=solverConditionRegionKey(region.instances,region.decays,trace);
if(!regions.has(key))regions.set(key,{party:candidate,trace});
if(routes)routes.mark(key,trace);
}
return null;
};
if(sample)verify(null,runs=[]);
const seek={runs,goldOnly:goldOnly||(!sample&&solverGoldFound()),defer,verify,seed,routes},root={assign,party,seek,vars};
if(sample)root.eggAssign=sample.eggAssign;
const result=solve(combo,targets,hexId,bat,root,tensionMul,fourceEls);
return sample?regions:result;
}
let solverTermTable=(t,low,high)=>{
const{at}=t,rows=[];
for(let value=low;value<=high;value++)rows.push(at.call(t,value));
t.at=value=>{solverSpend(.3);return rows[value-low]||at.call(t,value);};
};
function solverSearchConditionRegions(combo,targets,hexId,bat,proof,tensionMul,fourceEls,accept,defer,vars,seek,below,verify,solve){
const skills=combo.map(v=>lookupSkill(v.id)),decays=skills.map(sk=>atkDecay(sk));
const fource=findInlineFource(combo),fEls=getFourceEls(fource,fourceEls);
const release=!solverFieldMetal&&targets.length===1&&combo[combo.length-1].id===SKILL_ID.みのがす;
const wide=()=>vars.map(v=>({lo:v.floor,hi:v.ceiling||999})),tag=x=>x.t+x.part+x.sign;
const instances=buildSimInstances(targets),terms=[],cache=solverTermCache(combo),termRows=cache&&cache.rows,termInputs=cache&&cache.inputs;
let constraints=[];
const valuesOf=party=>vars.map(v=>v.keys?getDamageStat(v.key,party[v.index].stats):party[v.index].stats[v.key]!==undefined?party[v.index].stats[v.key]:party[v.index].stats.atk);
let reference=valuesOf(proof.party);
const term=(ci,hex,on,mul=proof.eggAssign&&proof.eggAssign[ci]||1,order)=>{
const n=decays[ci]?Math.min(order||1,5):1;
const row=termRows&&termRows[ci],slots=row&&(row[hex]||(row[hex]=[]));
const key=mul===1?n+(on?5:0):mul+'|'+!!on+'|'+n,saved=slots?slots[key]:undefined;
if(saved!==undefined)return saved;
solverSpend(35);
const action=combo[ci],sk=skills[ci],ai=proof.assign[ci],metal=solverFieldMetal&&isMetalHex(hex);
let input=termInputs&&termInputs[ci];
if(!input){
const keys=vars.activeSlots>>ci&1?solverConditionStatKeys(sk,false,combo,proof.assign,ci):[];
const depends=keys.length?solverIndicesOf(vars,v=>solverVarReads(v,ai,keys)):keys;
input={keys,depends,hits:SolverActionGate.hits(action)};
if(termInputs)termInputs[ci]=input;
}
const keys=metal?[]:input.keys,depends=metal?[]:input.depends,hits=input.hits;
const lv=proof.party[ai].lv,single=depends.length===1?depends[0]:-1;
const axis=single>=0&&vars[single],sumVar=axis&&axis.keys;
const total=depends.length>1&&keys.length>1;
const equip=action.equip||(!metal&&!sk.dmg&&WEAPON_CAT_META[sk.weapon]?solverDefaultEquip(sk):'');
const lit=on&&!metal&&!weaponMetaValue(equip,'fixedDmg')&&getFourceEls(sk,fEls,true);
const rising=solverRegionTrend(sk,equip,hex,lit,axis);
const own=depends.length?{...proof.party[ai].stats}:proof.party[ai].stats;
const t={depends,single,total,rising,span(box){
if(single>=0)return box[single];
let lo=0,hi=0;
for(const i of depends){lo+=box[i].lo;hi+=box[i].hi;}
return{lo,hi};
},at(value){
solverSpend(6);
if(axis){
if(sumVar)solverSetStat(own,axis.key,value);else own[axis.key]=value;
return t.damage(own);
}
const probe=[];
let extra=value;
for(const i of depends)extra-=vars[i].floor;
for(const i of depends){const share=Math.min((vars[i].ceiling||999)-vars[i].floor,extra);probe[i]=vars[i].floor+share;extra-=share;}
return this.read(probe);
},read(values,box,upper){
if(single>=0)return t.at(values?values[single]:upper?box[single].hi:box[single].lo);
for(const i of depends)own[vars[i].key]=values?values[i]:upper?box[i].hi:box[i].lo;
return t.damage(own);
},damage(stats){
const d=skillDamagePerHit(sk,equip,hex,stats,lit,n,metal);
const t=solverActionDamage(sk,hex,lit,d,hits,mul,lv);
const off=lit&&solverActionDamage(sk,hex,null,skillDamagePerHit(sk,equip,hex,stats,null,n,false),hits,mul,lv);
return{min:t.min,max:t.max,head:t.head,hitmin:d.min,hitmax:d.max,none:d.none?1:0,plus:d.plus1Eff||0,gain:off&&(t.min>off.min||t.max>off.max)?1:0};
},
drops:function solverRegionDrops(part,whole){
const list=[];
if(rising&&(part!=='gain'||!lit)){
if(rising!==true)for(const ratio of SOLVER_DEF_RATIOS){
const at=Math.floor(rising[2]/ratio)+1;
if(at>whole.lo&&at<=whole.hi&&this.at(at)[part]<this.at(at-1)[part])list.push(at);
}
}else for(let value=whole.lo,last=-Infinity;value<=whole.hi;value++){
const now=this.at(value)[part];
if(now<last)list.push(value);
last=now;
}
return list;
},dip(part,b){
const list=this.drops(part,b);
for(let i=0;i<list.length;i++)if(list[i]>b.lo&&list[i]<=b.hi)return list;
return null;
}};
if(!seek&&axis&&vars.length>1)solverTermTable(t,axis.floor,axis.ceiling||999);
solverTermNote(t,ci,hex,key,sk,action,hits,on,fEls,mul,n,keys,vars,proof.party[ai].stats,sumVar,seek||release||solverFieldMetal&&combo[0].metalFirst,wide);
terms.push(t);if(slots)slots[key]=terms.length-1;return terms.length-1;
};
const ready=c=>{
let fixed=0,directions=0;
for(let xi=c.expr.length-1;xi>=0;xi--){
const x=c.expr[xi],t=terms[x.t];x.term=t;
for(const vi of t.depends)directions|=(x.sign>0?1:2)<<(2*vi);
if(!t.depends.length){fixed+=x.sign*t.read(reference)[x.part];c.expr.splice(xi,1);}
}
c.directions=directions;
c.rhs-=fixed;
const singles=[];
for(const x of c.expr){
if(x.term.single<0||singles[x.term.single]){singles.length=0;break;}
singles[x.term.single]=x;
}
c.singles=singles.length>0&&c.expr.length>1?singles:null;
if(c.expr.length===1&&c.expr[0].term.single>=0&&(seek||c.expr[0].term.rising&&c.expr[0].part!=='gain'))c.axis=c.expr[0].term.single;
return c;
};
const bonds=[],values0=cache&&cache.values;
const valueTerm=vi=>{
if(values0&&values0[vi]!==undefined)return values0[vi];
const t={depends:[vi],single:vi,total:false,rising:true,span(box){return box[vi];},at(x){return{val:x};},read(point,box,upper){return this.at(point?point[vi]:upper?box[vi].hi:box[vi].lo);},dip(){return false;}};
solverTermNote(t);
terms.push(t);
if(values0)values0[vi]=terms.length-1;
return terms.length-1;
};
if(vars.bonds)for(const{i,j,d,cap}of vars.bonds){
const gap=ready({expr:[{t:valueTerm(i),part:'val',sign:1},{t:valueTerm(j),part:'val',sign:-1}],op:'le',rhs:d});
bonds.push(cap?{implied:d>=0?gap:null,any:[gap,ready({expr:[{t:valueTerm(j),part:'val',sign:1}],op:'ge',rhs:999})]}:gap);
}
const part=(c,x,box,point)=>{
const t=x.term,upper=(c.op==='ge')===(x.sign>0);
if(seek&&!point){
if(t.single<0&&!t.total){if(t.depends.some(vi=>box[vi].lo<box[vi].hi))return null;}
else{
const b=t.span(box),drops=b.lo<b.hi&&t.dip(x.part,b);
if(drops){
let far=t.at(upper?b.hi:b.lo)[x.part];
for(const at of drops)if(at>b.lo&&at<=b.hi){
const value=t.at(upper?at-1:at)[x.part];
far=upper?Math.max(far,value):Math.min(far,value);
}
return x.sign*far;
}
}
}
return x.sign*t.read(point,box,upper)[x.part];
};
const endpoints=[];
const meets=(c,value)=>c.op==='ge'?value>=c.rhs:value<=c.rhs;
let total=0;
const limits=(c,box,point,pair)=>{
if(c.all||c.open===false)return!!c.all;
if(c.axis>=0&&c.limitAt!==undefined){const i=c.axis;return c.lower?(point?point[i]:box[i].hi)>=c.limitAt:(point?point[i]:box[i].lo)<=c.limitAt;}
if(c.any)return c.any.some(x=>limits(x,box,point));
let value=0;
for(const x of c.expr){const v=part(c,x,box,point);if(v===null)return true;if(pair)endpoints[x.term.single]=v;value+=v;}
total=value;
return meets(c,value);
};
const tightLink=seek&&vars.bonds&&!solverFieldMetal&&targets.length===1&&instances.length>1;
const linkedMiss=seek&&vars.bonds&&!solverFieldMetal&&skills.some((sk,i)=>sk.el&&combo[i].at>0&&targets.every(t=>solverTargetImmuneToElement(sk.el,t.hex)));
const propagate=(box,dirty=-1)=>{
let changed=dirty;
while(changed){
dirty=changed;changed=0;
constraint:for(const original of constraints){
if(original.all||dirty!==-1&&!(anyAxes(original)&dirty))continue;
let c=(tightLink||linkedMiss)&&original.implied||original,singles=null;
if(solverBondLimit&&vars.bonds){
const delta=solverBondLimit(c,box);
if(delta===null)return null;
if(delta!==undefined){dirty|=changed|=delta;continue;}
}
if(c.any){
c=null;
for(const option of original.any){
if(!limits(option,box))continue;
if(c)continue constraint;
c=option;
}
if(!c)return null;
}else{
singles=c.singles;
if(!limits(c,box,null,singles))return null;
}
if(c.axis>=0){
const vi=c.axis,b=box[vi];
if(c.limitAt===undefined)solverRegionAxisLimit(c,vars,meets);
if(c.axis>=0){
if(c.lower&&b.lo<c.limitAt){b.lo=c.limitAt;dirty|=changed|=3<<(2*vi);}
else if(!c.lower&&b.hi>c.limitAt){b.hi=c.limitAt;dirty|=changed|=3<<(2*vi);}
continue;
}
}
const whole=total;
for(let vi=0;vi<vars.length;vi++){
const direction=directionAt(c.directions,vi);
if(!direction||direction===3)continue;
if(singles&&!seek&&dirty!==-1&&!(c.directions&dirty&~(3<<2*vi)))continue;
const lower=(c.op==='ge')===(direction===1),b=box[vi];
if(b.lo===b.hi||!singles&&seek&&c.expr.some(x=>x.term.single<0&&!x.term.total&&x.term.depends.includes(vi)))continue;
let rest=0,first=null,more=false,dip=false;
if(singles){
first=singles[vi];rest=whole-endpoints[vi];
if(seek)dip=first.term.dip(first.part,b);
}else for(const x of c.expr){
const t=x.term;
if(t.single===vi||t.single<0&&t.depends.includes(vi)){
if(first)more=true;else first=x;
if(seek&&!dip)dip=t.dip(x.part,t.span(box));
}else{
const v=part(c,x,box);
if(v===null){rest=null;break;}
rest+=v;
}
}
if(rest===null)continue;
const single=!more&&first.term.single===vi;
const possible=value=>{
if(single)return meets(c,rest+first.sign*first.term.at(value)[first.part]);
const lo=b.lo,hi=b.hi;b.lo=value;b.hi=value;
let sum=rest;
if(!more){
const v=part(c,first,box);
sum=v===null?null:sum+v;
}else for(const x of c.expr)if(x.term.depends.includes(vi)){
const v=part(c,x,box);if(v===null){sum=null;break;}sum+=v;
}
b.lo=lo;b.hi=hi;
return sum===null||meets(c,sum);
};
if(dip){
let lo=b.lo,hi=b.hi;
if(single){
let left=-1,right;
for(let i=0,from=lo;;i++){
const to=i<dip.length?Math.min(b.hi,dip[i]-1):b.hi;
if(to<from)continue;
if(possible(lower?to:from)){
if(left<0){lo=from;left=to;}
right=from;hi=to;
}
if(to===b.hi)break;
from=to+1;
}
if(left<0)return null;
if(lower&&lo<left&&!possible(lo))lo=binarySearchTrue(lo+1,left,possible,'min');
else if(!lower&&hi>right&&!possible(hi))hi=binarySearchTrue(right,hi-1,possible,'max');
}else{
while(lo<=hi&&!possible(lo))lo++;
while(hi>lo&&!possible(hi))hi--;
if(lo>hi)return null;
}
if(lo>b.lo||hi<b.hi){b.lo=lo;b.hi=hi;dirty|=changed|=3<<(2*vi);}
continue;
}
if(!possible(lower?b.lo:b.hi)){
const value=binarySearchTrue(b.lo,b.hi,possible,lower?'min':'max');
if(lower?!possible(value):value<b.lo)return null;
if(lower)b.lo=value;else b.hi=value;
dirty|=changed|=3<<(2*vi);
}
}
}
}
return box;
};
const passes=values=>constraints.every(c=>limits(c,null,values));
const replayData=!seek&&solverRegionReplay(vars,passes);
let record;
const checked=(values,replay=true)=>{
if(below&&constraints.length&&values.every((x,i)=>x>=below[i]))return null;
if(seek)return passes(values);
if(replayData){
const prior=replayData.check(constraints,values,replay);
if(prior!==undefined)return prior;
}else if(!replay)return passes(values);
else if(!passes(values))return null;
const point=verify(values,record);
if(point&&record.open)point.tape=record.tape;
if(replayData)replayData.store(point,record.open);
return point;
};
let contour,idleAxes;
const tables=solverReachedOf();
const copyBox=(box,axis,lo,hi)=>box.map((b,i)=>i===axis?{lo,hi}:{lo:b.lo,hi:b.hi});
const find=(input,run=solverRegionRun(),dirty)=>{
solverSpend(10);
if(solverRegionOver(run))return null;
const box=propagate(input,dirty);if(!box)return null;
contour=solverRegionContour(run,seek,box,contour);
if(below&&constraints.length&&box.every((b,i)=>b.lo>=below[i]||bonds.some(c=>{
const gap=c.any&&c.any[0];
return gap&&gap.expr[1].term.single===i&&Math.min(999,box[gap.expr[0].term.single].lo-gap.rhs)>=below[i];
})))return null;
const steer=seek?constraints.reduce((m,c)=>m|c.directions,0):0,moving=i=>directionAt(steer,i)!==0;
const candidate=seek?box.map((b,i)=>Math.max(b.lo,Math.min(b.hi,reference[i]))):box.map(b=>b.lo);
if(seek&&below&&constraints.length&&candidate.every((x,i)=>x>=below[i])){const free=box.findIndex((b,i)=>b.lo<below[i]&&!moving(i));if(free>=0)candidate[free]=box[free].lo;}
if(checked(candidate))return candidate;
if(seek&&box.some((b,i)=>candidate[i]!==b.lo&&moving(i))){
const low=box.map((b,i)=>moving(i)?b.lo:candidate[i]);if(checked(low))return low;
}
if(linkedMiss&&below&&box.some((b,i)=>candidate[i]!==b.lo&&!moving(i))){
for(let i=0;i<box.length;i++)candidate[i]=box[i].lo;
if(checked(candidate))return candidate;
}
if(idleAxes===undefined&&!seek&&!solverFieldMetal&&!accept)idleAxes=solverIdleAxes(vars,skills,combo,proof,instances,terms,term);
let vi=-1,width=0;
box.forEach((b,i)=>{if(b.hi-b.lo>width&&(seek?moving(i):!(idleAxes>>i&1))){vi=i;width=b.hi-b.lo;}});
if(vi<0){
const open=seek&&constraints.every(c=>c.any||limits(c,null,candidate))?constraints.findIndex(c=>c.any&&!limits(c,null,candidate)):-1;
if(open<0)return null;
const c=constraints[open],sub={nodes:run?run.nodes:0,path:[],cut:-1,limit:run?run.limit:Infinity,plain:true,reach:Infinity};
let hit=null;
for(const o of c.any){
if(!limits(o,box))continue;
constraints[open]=o;hit=find(copyBox(box),sub);constraints[open]=c;
if(hit||sub.over)break;
}
if(run){run.nodes=sub.nodes;if(sub.over)run.over=true;}
return hit;
}
const cut=solverRegionCut(run,seek,box,tables,contour,constraints,vars,tag,meets,limits,find,copyBox,dirty);
if(cut!==undefined)return cut;
const mid=(box[vi].lo+box[vi].hi)>>1;
solverRegionEnter(run,box);
const mask=3<<(2*vi);
let result=find(copyBox(box,vi,box[vi].lo,mid),run,mask);
if(!result&&!solverRegionStopped(run)){
solverRegionResume(run);
result=find(copyBox(box,vi,mid+1,box[vi].hi),run,mask);
}
solverRegionLeave(run);
return result;
};
if(seek){
let lastNode=0;
const span=wide(),heads=new Map(),links=[0],through=[],hexes=buildSimInstances(targets,'hexes').filter(hex=>!(solverFieldMetal&&isMetalHex(hex)));
const fourceAt=fource?combo.indexOf(fource):-1,lit=ci=>!!fEls&&fEls.length>0&&ci>fourceAt;
const not=rule=>{
if(rule.no)return rule.no;
const opposite={expr:rule.expr,op:'le',rhs:rule.rhs-1,directions:rule.directions,axis:rule.axis,range:rule.range};
solverKeepOpposite(rule,opposite);
return opposite;
};
const child=(node,label)=>{
const branch=solverMapEntry(heads,label);
let id=branch.get(node);
if(id===undefined){branch.set(node,id=++lastNode);links[id]=through[node]?node:links[node];}
return id;
};
let values,found=null,spare=null,pointId=0;
const parents=[0],sumTerms=[],sumNext=solverSumNextOf(),variableSums=[false],hits=combo.map(SolverActionGate.hits),removal=combo.map(v=>isSolverNonDamageRemoval(v));
const verified=solverVerifiedOf(reference),seed=solverSeedOf(seek,verified,bonds,limits);
if(seed)reference=seed;
const pending=seek.defer,checks=solverChecksOf(combo,pending,fource),steps=[],sums=instances.map(()=>0);
let used=0,buffer=checks;
const make=(termId,part,rhs,sum,sign,last,range,atoms,damageParts)=>{
const expr=[];
let at=sum,t=termId,p=last;
for(;;){
if(atoms){
const slot=t*16+damageParts[p]*2+(sign>0?1:0);
expr.push(atoms[slot]||(atoms[slot]={t,part:p,sign,term:terms[t]}));
}else expr.push({t,part:p,sign});
if(!at)break;
t=sumTerms[at];at=parents[at];p=part;
}
expr.reverse();
const rule={expr,op:'ge',rhs,rawRhs:rhs,range};
if(!atoms)rule.symbol=expr.map(x=>terms[x.t].symbol+','+x.part).join(';')+'|'+sign+'|'+rhs;
return ready(rule);
};
const query=solverDecisionQuery(make,limits,span,not,cache),cuts=solverRegionCutsOf();
const test=(list,termId,part,rhs,sum=0,sign=1,last=part)=>{
solverSpend(13);
const rule=query?query(termId,part,rhs,sum,sign,last,values,pointId):make(termId,part,rhs,sum,sign,last);
const d=buffer?buffer[used]||(buffer[used]={}):{};
used++;d.rule=rule;d.held=query?rule.held:limits(rule,null,values);d.skip=d.maybe=false;d.also=null;
if(list&&rule.expr.length&&rule.always===undefined){
for(let k=0;k<list.length;k++)if(query?list[k].rule===rule:list[k].rule.symbol===rule.symbol)return d;
list.push(d);
}
return d;
};
const kind=(list,t,fatal)=>{
if(!terms[t].depends.length)return;
const hit=test(list,t,'hitmin',1),any=(!hit.held||fatal)&&test(hit.held?null:list,t,'hitmax',1),plus=terms[t].read(values).plus;
if(hit.held&&plus)test(list,t,'hitmin',-plus,null,-1);
if(fatal&&hit.held)hit.also=not(any.rule);
else if(fatal&&!any.held)any.skip=true;
test(list,t,'none',1);
};
const stepsOf=(run,shared)=>{
solverSpend(14);
const trace=run.trace;
solverStepsReset(steps);
let n=0;
if(shared)while(n<steps.length&&steps[n].row&&steps[n].row===trace[n*2+1]&&steps[n].end)n++;
if(n){
const prev=steps[n-1];
for(let k=0;k<sums.length;k++)sums[k]=prev.sums[k];
used=prev.used;
}else{used=0;sums.fill(0);}
for(let ri=2*n;ri<trace.length;ri+=2){
const pre=trace[ri],ci=pre.ci,action=combo[ci],row=trace[ri+1];
if(!run.fource&&run.rejectAt>=0&&ci>run.rejectAt)break;
const step=steps[n]||(steps[n]={base:[],gains:fource?[]:null,sums:[]});
n++;step.ci=ci;step.head=pre.head;step.end=0;step.row=null;
const slot=shared&&checks.slot&&checks.slot(pre,row,sums,run,pointId);
step.list=slot?slot.list:step.base;
if(slot&&slot.known)sums[slot.index]=slot.after;
else{
const saved=used;
if(slot){buffer=slot.buffer;used=0;}
step.list.length=0;
if(fource)step.gains.length=0;
for(let k=0;k<pre.targets.length;k++)kind(step.list,term(ci,instances[pre.targets[k]].hex,pre.fourceOn,1,k+1),pre.pre>1);
if(!row)break;
for(let k=0;k<row.steps.length;k++){
const s=row.steps[k];
if(s.execute)continue;
const inst=instances[s.index],t=term(ci,inst.hex,row.fourceOn,run.egg&&run.egg[ci]||1,k+1),sum=sums[s.index];
if(fource&&row.fourceOn&&terms[t].read(values).hitmin>0&&solverEggCanBenefit(action,[inst],null,1))test(step.gains,t,'gain',1);
const variable=variableSums[sum]||terms[t].depends.length>0;
if(variable){
const[A,V,D,K,F]=s.fate,U=V||seek.goldOnly;
const full=hits[ci]>1&&test(step.list,t,'max',1-inst.hpLow,sum,-1,'head');
if(full&&F){if(!full.held)break;full.skip=true;}
const dead=test(step.list,t,'min',inst.hp,sum);
const loose=test(dead.held?null:step.list,t,'max',inst.hpLow,sum);
if(!seek.goldOnly&&!dead.held&&loose.held&&ci===combo.length-1&&!removal[ci])test(step.list,t,'max',inst.killFloor);
const kill=!removal[ci]&&(dead.held||D!==K)&&test(dead.held?step.list:null,t,'min',inst.killFloor);
if(dead.held){
if(U&&A)dead.skip=true;
else if(U||A)dead.also=U?not(loose.rule):loose.rule;
if(pending&&!V)dead.maybe=true;
if(kill&&(kill.held?K:D))kill.skip=true;
}else{
if(kill?D&&K:D)dead.skip=true;
else if(kill&&(D||K))dead.also=K?kill.rule:not(kill.rule);
if(loose.held?A:U)loose.skip=true;
if(pending&&!loose.held&&!V)loose.maybe=true;
}
}
const next=sumNext&&(sumNext[sum]||(sumNext[sum]=[]));
let id=next?next[t]:undefined;
if(id===undefined){id=parents.length;if(next)next[t]=id;parents.push(sum);sumTerms[id]=t;variableSums[id]=variable;}
sums[s.index]=id;
}
if(slot){slot.after=sums[slot.index];buffer=checks;used=saved;}
}
if(shared&&ri+2<trace.length){
for(let k=0;k<sums.length;k++)step.sums[k]=sums[k];
step.used=used;step.row=row;
}
}
steps.length=n;
};
const walk=(list,state,todo,grow)=>{
const known=state.known;
for(const d of list){
const rule=d.rule;
const key=query?rule:rule.symbol;
if(known&&known.has(key))continue;
const parent=state.node,trail=through[parent]?parent:links[parent];
const edges=!query&&solverMapEntry(heads,'rule:'+key);
let edge=edges?edges.get(parent):rule.from===parent?rule.edge:rule.edges&&rule.edges.get(parent);
const fresh=edge===undefined;
if(fresh){
edge=lastNode+1;lastNode+=2;
if(edges)edges.set(parent,edge);
else if(rule.from===undefined){rule.from=parent;rule.edge=edge;}
else(rule.edges||(rule.edges=new Map())).set(parent,edge);
}
const held=+d.held,node=edge+1-held,gold=fresh&&!d.skip,opposite=not(rule),turn=held?opposite:rule;
solverWalkTurn(d,rule,opposite,turn,held,gold,todo,trail,node,span,limits,pending);
through[state.node=edge+held]=held?rule:opposite;
links[state.node]=trail;
if(grow)known.add(key);
}
};
const explore=job=>{
solverSpend(23);
if(found||seek.routes&&seek.routes.done(seek.verify))return;
constraints.length=0;
for(let link=job.trail;link;link=links[link])constraints.push(through[link]);
if(job.turn)constraints.push(job.turn);
if(job.also)constraints.push(job.also);
if(cuts&&solverCutsHit(constraints,cuts,meets)||solverSumLost(constraints,vars))return;
for(const c of bonds)constraints.push(c);
values=find(copyBox(span));
if(!values)return;
pointId++;
let runs=seek.runs,got=null;
if(job.turn||job.seed){
if(verified){
const key=values.join();
if(verified.has(key))return;
verified.add(key);
}
runs=[];got=seek.verify(values,runs);
}
const todo=[];
if(got&&(!seek.goldOnly||got.rating==='gold')){found=got;return;}
spare=spare||got;
for(const low of runs){
solverRunReset(terms,parents);
const egg=low.egg,state={node:child(0,egg?JSON.stringify(egg):'0'),known:egg?new Set():null};
if(egg){
const lead=[];
for(const ci in egg)for(const hex of hexes)kind(lead,term(+ci,hex,lit(+ci),1),runs.shaky[ci]&&targets.every(t=>t.hex===hex));
walk(lead,state,todo,true);
}
stepsOf(low,solverStepsShare(runs));
for(const step of steps){
if(low.rejectAt>=0&&step.ci>low.rejectAt)break;
if(!step.end){state.node=child(state.node,step.head);walk(step.list,state,todo);step.end=state.node;}
state.node=step.end;
}
if(low.fource)for(const step of steps)walk(step.gains,state,todo);
if(low.open&&pending&&seek.goldOnly)pending.maybeOrange=true;
}
for(let k=todo.length-1;k>=0;k--)if(!through[todo[k].node])explore(todo[k]);
};
explore(seed?{seed:true}:{});
return found||spare;
}
const repeated=cache&&cache.repeat;
const trace=proof.trace||[],cumulative=instances.map(()=>[]);
const expression=(ids,part)=>ids.map(t=>({t,part,sign:1}));
const knownConstraints=solverKnownConstraintsOf(),compiled=replayData&&replayData.compiled;
const add=(expr,op,rhs)=>{
let key;
if(knownConstraints){
if(op===undefined)key=JSON.stringify(expr);
else{key=op+rhs;for(const atom of expr)key+='|'+tag(atom);}
if(knownConstraints.has(key))return;
knownConstraints.add(key);
}
let c=compiled&&compiled.get(key);
if(!c){
c=op===undefined?expr:{expr,op,rhs};
if(c.any){for(const option of c.any)ready(option);}else ready(c);
if(compiled)compiled.set(key,c);
}
constraints.push(c);
};
const compile=trace=>{
constraints=[];if(knownConstraints)knownConstraints.clear();
for(const list of cumulative)list.length=0;
let affected=0;
for(const row of trace){
const ci=row.ci,multiHit=SolverActionGate.hits(combo[ci])>1;
for(const alternatives of row.weaponRequirements||[])add({any:alternatives.map(c=>({expr:[{t:term(ci,c.hex,row.fourceOn,undefined,c.order),part:c.part,sign:1}],op:c.op,rhs:c.rhs}))});
for(let k=0;k<row.steps.length;k++){
const step=row.steps[k];
if(step.execute)continue;
const i=step.index,inst=instances[i],t=term(ci,inst.hex,row.fourceOn,undefined,k+1);
if(terms[t].depends.length){
affected|=1<<i;
const d=terms[t].read(reference);
if(step.killFloor!==undefined)add([{t,part:step.dead?'min':'max',sign:1}],'ge',step.killFloor);
add([{t,part:d.hitmin>0?'hitmin':'hitmax',sign:1}],d.hitmin>0?'ge':'le',d.hitmin>0?1:0);
}else if(!(affected>>i&1)){cumulative[i].push(t);continue;}
if(multiHit)add([...expression(cumulative[i],'max'),{t,part:'head',sign:1}],'le',inst.hpLow-1);
cumulative[i].push(t);
if(step.dead)add(expression(cumulative[i],'min'),'ge',inst.hp);
else if(step.killFloor!==undefined){
add(expression(cumulative[i],'max'),'ge',inst.hpLow);
add(expression(cumulative[i],'min'),'le',inst.hp-1);
}else add(expression(cumulative[i],'max'),'le',inst.hpLow-1);
}
}
if(fource){
const killed=new Set(),gains=[];
for(const row of trace)for(const step of row.steps)if(!step.execute&&step.killFloor!==undefined)killed.add(step.index);
for(const row of trace)if(row.fourceOn)row.steps.forEach((step,k)=>{if(!step.execute&&killed.has(step.index))gains.push({expr:[{t:term(row.ci,instances[step.index].hex,true,undefined,k+1),part:'gain',sign:1}],op:'ge',rhs:1});});
if(gains.length)add({any:gains});
}
for(const c of bonds)constraints.push(c);
};
const fin=solverFinalActionIndex(combo,true);
const enlist=(trace,party)=>{
if(party)reference=valuesOf(party);
compile(trace);
return{list:constraints,trace};
};
const regs=[!vars.length&&solverFieldMetal&&!below?{list:[]}:enlist(trace)];
record={open:true};
const use=r=>{constraints=r.active||r.list;contour=r.root;};
use(regs[0]);
const binding=(c,root)=>{
if(c.any)return true;
if(!c.expr.length||c.axis>=0&&c.limitAt!==undefined)return false;
if(c.expr.some(x=>x.term.single<0||!x.term.rising||x.part==='gain'||x.term.dip(x.part,root[x.term.single])))return true;
let worst=0;
for(const x of c.expr)worst+=x.sign*x.term.read(null,root,(c.op==='le')===(x.sign>0))[x.part];
return!meets(c,worst);
};
const whole=r=>{
const root=propagate(wide());
if(root&&!solverFieldMetal&&!below&&!repeated&&combo.length>4&&vars.length>2)r.active=constraints.filter(c=>binding(c,root));
return root;
};
regs[0].root=whole(regs[0]);
if(!regs[0].root)return null;
const bounds=[],witnesses=[],spans=vars.map(()=>[]);
const unite=(list,offset,actions)=>{
const ranges=[];
if(offset===undefined)list.sort(solverOrder.low);
for(let i=0;i<list.length;i++){
if(!list[i])continue;
const lo=offset===undefined?list[i].lo:offset+i,hi=offset===undefined?list[i].hi:lo,last=ranges[ranges.length-1];
if(last&&lo<=last.hi+1&&(!actions||list[i]===list[i-1])){last.hi=Math.max(last.hi,hi);continue;}
const route=actions&&regs[list[i]-1];
if(route&&route.aim===undefined){
const same=route.trace.every(row=>{
const step=actions.find(a=>a.ci===row.ci);
return step&&step.targets.length===row.targets.length&&row.targets.every((id,i)=>id===step.targets[i].index);
});
route.aim=same?null:route.trace.map(row=>[row.ci,...row.targets]);
}
ranges.push(route&&route.aim?{lo,hi,aim:route.aim}:{lo,hi});
}
return ranges;
};
const extend=(vi,region)=>{
const root=region.root;
use(region);
if(!vi&&repeated)region.axisOnly=constraints.every(c=>c.axis>=0&&c.limitAt!==undefined);
if(region!==regs[0]&&solverSpanCovered(vi,root,spans,find,copyBox))return true;
const separate=region.active&&constraints.every(c=>!directionAt(anyAxes(c),vi));
const extreme=upper=>{
let lo=root[vi].lo,hi=root[vi].hi,witness;
if(lo<hi){
const edge=upper?hi:lo,at=propagate(copyBox(root,vi,edge,edge),3<<(2*vi));
const direct=solverFieldMetal&&combo[0].metalFirst,exact=direct||(idleAxes>>vi&1)||upper&&separate;
if(at){
const point=exact?find(at,undefined,0):at.map(b=>b.lo);
if(exact?point:checked(point))return{value:edge,witness:point};
}
if(direct){if(upper)hi--;else lo++;}
}
const start=lo,end=hi;
while(lo<hi){
const mid=upper?Math.ceil((lo+hi)/2):(lo+hi)>>1;
const found=find(copyBox(root,vi,upper?mid:start,upper?end:mid),undefined,3<<(2*vi));
if(found){
witness=found;
if(upper)lo=found[vi];else hi=found[vi];
}
else if(upper)hi=mid-1;else lo=mid+1;
}
if(!witness||witness[vi]!==lo)witness=find(copyBox(root,vi,lo,lo),undefined,3<<(2*vi));
return witness?{value:lo,witness}:null;
};
const lower=extreme(false);
if(!lower)return false;
const upper=lower.value===root[vi].hi?lower:extreme(true);
if(!upper)return false;
const b=bounds[vi]||(bounds[vi]={...vars[vi],lo:lower.value,hi:upper.value}),w=witnesses[vi]||(witnesses[vi]={lo:lower.witness,hi:upper.witness,low:region});
if(lower.value<b.lo){b.lo=lower.value;w.lo=lower.witness;w.low=region;}
if(upper.value>b.hi){b.hi=upper.value;w.hi=upper.witness;}
spans[vi]=unite([...spans[vi],{lo:lower.value,hi:upper.value}]);
if(spans[vi].length>1)b.ranges=spans[vi];else delete b.ranges;
return true;
};
for(let vi=0;vi<vars.length;vi++)if(!extend(vi,regs[0]))return null;
if(bounds.some(b=>b.lo>b.floor||b.hi<(b.ceiling||999))||vars.length>1&&regs[0].list.some(c=>binding(c,regs[0].root))){
const onePath=solverOnePath(proof,instances,combo,skills);
const free=!proof.regions&&!onePath&&solverConditionVariables(combo,proof.assign,targets);
const regions=proof.regions||(free?findVariableConditionProof(combo,targets,hexId,bat,proof.assign,tensionMul,fourceEls,accept,null,free,proof.rating==='gold',null,{proof,instances,decays},undefined,solve):[]),own=onePath&&!proof.regions?'':solverConditionRegionKey(instances,decays,trace);
if(free&&regions.size>1&&vars.activeSlots!==free.activeSlots)return solve(combo,targets,hexId,bat,{...proof,regions},tensionMul,fourceEls,accept,defer);
for(const[key,r]of regions){
if(key===own)continue;
const region=enlist(r.trace,r.party);
use(region);
region.root=whole(region);
if(!region.root)continue;
regs.push(region);
for(let vi=0;vi<vars.length;vi++)extend(vi,region);
}
if(regions.size)regions.clear();
}
if(compiled)compiled.clear();
if(knownConstraints)knownConstraints.clear();
const finSk=skills[fin];
const finKeys=finSk&&['A','G'].includes(SolverActionGate.targetKind(finSk))&&!isSolverNonDamageRemoval(combo[fin])&&solverConditionStatKeys(finSk,false,combo,proof.assign,fin),lead=finKeys?vars.findIndex(v=>solverVarReads(v,proof.assign[fin],finKeys)):-1;
const low=lead>=0?witnesses[lead].low:null;
let chosen=null;
if(low&&low.trace.some(row=>row.ci===fin&&row.targets.length>1)){use(low);chosen=find(copyBox(low.root,lead,bounds[lead].lo,bounds[lead].lo));}
if(!chosen){use(regs[0]);chosen=find(regs[0].root);}
if(!chosen)return null;
const verified=checked(chosen);
if(verified&&verified.tape){
verified.pathSig=record.signature(verified);
if(!verified.actionResults)verified.actionResults=record.actions(verified);
delete verified.tape;
}
if(replayData)replayData.release();
record.open=false;record.tape=record.signature=record.actions=null;
solverRegionTablesDone(tables);
for(const r of regs)if(r.active)r.active=null;
const slices=()=>{
const conditionalBounds=new Map();
if(regs.length===1)use(regs[0]);
const actions=regs.length>1&&verified&&verified.actionResults;
const holds=regs.length===1?checked:(values,verify)=>regs.some(r=>(r===regs[0]||values.every((x,i)=>x>=r.root[i].lo&&x<=r.root[i].hi))&&(use(r),checked(values,verify)));
const addSlice=(anchor,side)=>{
const point=witnesses[anchor][side];
const target=(anchor+1)%vars.length;
let id=String(target);
for(let i=0;i<point.length;i++)if(i!==target)id+=','+point[i];
if(conditionalBounds.has(id))return;
const values=point.slice(),fixed=[];
for(let i=0;i<values.length;i++)if(i!==target)fixed.push({variable:i,value:values[i]});
const b=bounds[target],covered=regs.length>255?new Uint32Array(b.hi-b.lo+1):new Uint8Array(b.hi-b.lo+1);
for(let ri=0;ri<regs.length;ri++){
const r=regs[ri];
let lo=b.lo,hi=b.hi;
if(r!==regs[0]||r.axisOnly){
if(fixed.some(f=>f.value<r.root[f.variable].lo||f.value>r.root[f.variable].hi))continue;
lo=Math.max(lo,r.root[target].lo);hi=Math.min(hi,r.root[target].hi);
}
if(below&&r.list.length&&fixed.every(f=>f.value>=below[f.variable]))hi=Math.min(hi,below[target]-1);
let moving=r.list;
if(!r.axisOnly)({lo,hi,moving}=solverSliceRange(moving,target,values,b,lo,hi,limits));
if(hi<lo)continue;
if(r.axisOnly||!moving.length){
covered.fill(ri+1,lo-b.lo,hi-b.lo+1);
if(lo===b.lo&&hi===b.hi)break;
continue;
}
for(let value=lo;value<=hi;value++){
if(covered[value-b.lo])continue;
values[target]=value;
let i=0;while(i<moving.length&&limits(moving[i],null,values))i++;
if(i===moving.length)covered[value-b.lo]=ri+1;
}
}
const verified=value=>{values[target]=value;return holds(values,true);};
let ranges=unite(covered,b.lo,actions);
if(ranges.some(r=>!verified(r.lo)||r.hi!==r.lo&&!verified(r.hi))){
for(let i=0;i<covered.length;i++)if(covered[i]&&!verified(b.lo+i))covered[i]=0;
ranges=unite(covered,b.lo,actions);
}
conditionalBounds.set(id,{fixed,target,ranges});
};
for(let vi=0;vi<vars.length;vi++)for(const side of['lo','hi'])addSlice(vi,side);
return Array.from(conditionalBounds.values());
};
if(solverDeferSlices(defer,vars,verified,slices))return{...verified,statBounds:bounds};
const conditionalBounds=slices();
return{...verified,statBounds:bounds,conditionalBounds};
}
function solveSolverConditionBounds(combo,targets,hexId,bat,proof,tensionMul,fourceEls,accept,defer){
const vars=proof.vars||solverConditionVariables(combo,proof.assign,targets,proof.regions?undefined:proof.pathSig);
const seek=proof.seek,below=!!_solverGoldState&&_solverGoldState.below&&(seek?seek.goldOnly:proof.rating==='gold')&&vars.map(v=>v.prio);
const verify=seek?null:(values,record)=>{
const party=cloneSolverConditionParty(proof.party,vars,values,true);
const p=verifySolverConditionParty(combo,targets,bat,party,proof.assign,tensionMul,fourceEls,proof.eggAssign,false,{accept,kind:proof.fallbackKind,record},undefined,proof.eggTargets);
return p&&p.rating===proof.rating&&p.fallbackKind===proof.fallbackKind?p:null;
};
return solverSearchConditionRegions(combo,targets,hexId,bat,proof,tensionMul,fourceEls,accept,defer,vars,seek,below,verify,solveSolverConditionBounds);
}
function findSolverConditionProof(combo,targets,hexId,bat,acceptActions,goldOnly,state,neutral){
if(solverGoldFound())goldOnly=true;
const below=!!(_solverGoldState&&_solverGoldState.below);
const previous=solverPreviousOf(state,goldOnly,below);
if(previous!==undefined)return previous;
const gate={};
if(solverConditionBlocked(combo,targets,gate,state,below))return null;
const single=gate.total===1,{fEls,eggs=solverComboFacts(combo,'eggs')}=gate;
const tension=single&&eggs?getTensionTier(eggs).mul:1;
const pending=goldOnly&&!solverGoldFound()?state:null;
const best=solverProofLayouts(combo,targets,hexId,single,eggs,below,goldOnly,acceptActions,state,neutral,(party,assign,diagnostic,vars,seed)=>{
if(!party)return findVariableConditionProof(combo,targets,hexId,bat,assign,tension,fEls,acceptActions,diagnostic.runs,vars,goldOnly,pending,undefined,seed||undefined,solveSolverConditionBounds);
diagnostic.accept=acceptActions;
diagnostic.trace=[];
const proof=verifySolverConditionParty(combo,targets,bat,party,assign,tension,fEls,undefined,true,diagnostic);
if(!proof&&pending&&diagnostic.maybeOrange)pending.maybeOrange=true;
return proof;
});
solverProofDone(state,below);
if(best){
state.raw=best;state.tension=tension;state.fEls=fEls;state.accept=acceptActions;
}
return!best||goldOnly&&best.rating!=='gold'?null:best;
}
function finalizeSolverConditionProof(entry,targets,hexId,bat,forOrder=false){
const state=entry.conditionState;
if(!state)return;
if(solverProofQueued(state))return solverProofRequest(entry,state,forOrder);
if(!solverProofKept(state)){
const{raw,tension,fEls,accept}=state,proof={...raw,party:cloneSolverConditionParty(raw.party)};
state.proof=solveSolverConditionBounds(entry.combo,targets,hexId,bat,proof,tension,fEls,accept,forOrder?state:null)||proof;
}
solverProofSlices(state,forOrder);
entry.conditionProof=state.proof;
if(!solverProofSliced(state))delete entry.conditionState;
}
solverMinStatStep=calcSolverMinStat;
solverConditionProofStep=findSolverConditionProof;
solverFinalizeProofStep=finalizeSolverConditionProof;
function buildSolverNeutralConditions(entry,targets,bat){
const proof=entry.conditionProof;
return{
bat,turn2Cost:entry.combo.length>4?proof.roundCost:null,multiOnly:isMultiTargetOnly(entry.combo,entry.assign||null),
proof:{rating:proof.rating,party:proof.party,assign:proof.assign,eggAssign:proof.eggAssign||null,eggTargets:proof.eggTargets||{},actualAT:proof.actualAT,roundCost:proof.roundCost,
...(proof.fallbackKind?{fallbackKind:proof.fallbackKind}:{}),
pathSig:proof.pathSig||'',actionResults:proof.actionResults||null,
statBounds:proof.statBounds||null,conditionalBounds:proof.conditionalBounds||null},targets
};
}
function solverRowUsage(row,proof){
if(!row.statFields)return new Map((proof.usage||[]).map(r=>[r.index,r]));
const byActor=new Map(),actions=row.statFields;
row.combo.forEach((v,ci)=>{
const index=proof.assign&&proof.assign[ci];
if(index===undefined)return;
const offset=ci*3,equip=actions[offset],keys=actions[offset+1],stats=Array.isArray(keys)?keys:keys?[keys]:[];
let entry=byActor.get(index);
if(!entry)byActor.set(index,entry={index,stats:[],actions:[]});
const action={ci,stats,equip};
if(actions[offset+2]!==undefined)action.atk=actions[offset+2];
entry.actions.push(action);
for(const key of stats)if(!entry.stats.includes(key))entry.stats.push(key);
});
if(row.neutralConditions){proof.usage=[...byActor.values()].sort(solverOrder.index);row.statFields=null;}
return byActor;
}
function solverRenderFailed(e){console.error('[Solver]',e);window._solverRenderError=e;window._solverSolvable=null;return'<div style="color:#f44;font-size:9px;">⚠ Solver error</div>';}
const SOLVER_ROW_FALLBACK_TAG={
'':' <span style="color:#fa0;font-size:9px;" title="mercy/KMC → kill all">⚡</span>',
'partial-mercy':' <span style="color:#fa0;font-size:9px;" title="Fallback: defeat some companions, then Mercy">⚡</span>'
};
const SOLVER_MISS_LABEL={all:'💨',partial:T('💨 (partial)','💨（部分）','💨（一部）')};
const SOLVER_HIT_LABEL={hit:T('Enemies hit: ','命中 ','命中 '),target:T('Targets: ','目標 ','対象 '),unit:T('',' 隻','体')};
const SOLVER_DASH='<div style="color:#666;font-size:10px;margin-left:16px;">—</div>';
function solverDashResult(solvable,extra){return{html:SOLVER_DASH,comboMap:{},buckets:{},fallback:false,solvable,incomplete:false,needsKillAll:null,...extra};}
const solverBlockPromptHTML=bucket=>'<div id="'+bucket+'_blk" style="font-size:10px;margin-left:16px;color:#08c;cursor:pointer;" onclick="showBlockFallback(\''+bucket+'\')">'+L17+'</div>';
const SOLVER_METAL_GATE_LABEL=T('Metal+Non-Metal: players usually flee instead of fighting. Click to calculate anyway.','金屬+非金屬：實務上多半逃跑不打，想打再點擊計算。','メタル+非メタル：普通は逃げる。戦うならクリックで計算開始。');
const solverMetalGatePromptHTML=(elementId,index)=>'<div id="'+elementId+'_mg" style="font-size:10px;margin-left:16px;color:#08c;cursor:pointer;" onclick="_solverRunMetalGate('+index+')">'+SOLVER_METAL_GATE_LABEL+'</div>';
const SOLVER_HTML_ESCAPES={'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
function solverConditionText(value){return String(value).replace(/[&<>"']/g,c=>SOLVER_HTML_ESCAPES[c]);}
function solverDisplayName(v,proof,ci,format){
const name=DISPLAY_LANG==='EN'?(v.en||v.jp||weaponMetaValue(v,'en')||v):(v.jp||v);
if(!format)return name;
const result=proof&&(proof.actionResults||[]).find(row=>row.ci===ci),note=(v.note||'').replace(/💨/g,'')+(result&&SOLVER_MISS_LABEL[result.miss]||'');
if(format==='variant')return solverConditionText(name+note+(v.tgtGroup!==undefined?'→'+(v.tgtGroup+1):''));
return'<span style="color:#ccc;">'+name+'</span>'+(note?'<span style="font-size:9px;">'+note+'</span>':'');
}
function getMonsterShieldName(hx){return getMonsterDisplayName(hx)+(MONSTER_DB[hx].s[4]>0?'🛡️':'');}
function solverOutputRows(useStats,targets,bat,shownList){
const neutralTargets=useStats||!shownList.length?null:(targets||[]).map(g=>{
const mon=MONSTER_DB[g.hex],hp=mon?mon.s[0]:null;
return{hex:g.hex,name:getMonsterShieldName(g.hex),count:g.count||1,
hp,hpLow:hp===null?null:monHpMin(hp)};
});
const rowOf=(v,sameCount)=>{
const row={
combo:v.combo,actionSig:v.actionSig,killTargets:targets,fieldMetal:solverFieldMetal,
eggAssign:v.eggAssign,assign:v.assign,
...(v.fallback?{fallback:true}:{}),
...(v.fallbackKind?{fallbackKind:v.fallbackKind}:{}),
...(sameCount===undefined?{}:{sameCount,skillKey:v.skillKey}),
battleProof:useStats?v.battleProof:null,
neutralConditions:useStats?null:buildSolverNeutralConditions(v,neutralTargets,bat)};
const proof=useStats?row.battleProof:row.neutralConditions.proof;
row.statFields=solverConditionStatUsage(v.combo,proof,targets,null,useStats);
return row;
};
return e=>{
const row=rowOf(e);
if(e.planVariants){
const seen=!useStats&&new Map();
row.planVariants=[];row.skillVariants=[];
for(const v of e.planVariants){
const prior=seen&&seen.get(v.conditionProof);
if(prior){prior.sameCount++;continue;}
const variant=rowOf(v,1);
if(seen)seen.set(v.conditionProof,variant);
(v.skillKey===e.skillKey?row.planVariants:row.skillVariants).push(variant);
}
}
return row;
};
}
function mergedSpeciesLabel(group,name){return(name!==undefined?name:getMonsterShieldName(group.hex))+((group.count||1)>1?'×'+group.count:'');}
function mergeSameSpeciesGroups(groups){
const byKey=new Map();
(groups||[]).forEach((g,gi)=>{
const count=g.count||1,same=byKey.get(g.hex);
if(same){same.count+=count;same.groupIdxs.push(gi);return;}
byKey.set(g.hex,{...g,count,groupIdxs:[gi]});
});
return{merged:[...byKey.values()],byKey};
}
function solverTraceInstanceNames(targets,same){
return targets.flatMap((t,i)=>{
const idxs=same.byKey.get(t.hex).groupIdxs,count=t.count||1;
const label=(t.name||getMonsterShieldName(t.hex))+(idxs.length>1?' '+String.fromCharCode(65+idxs.indexOf(i)):'');
return Array.from({length:count},(_,n)=>count>1?label+(n+1):label);
});
}
function getStatLabel(st){const domain=_solverStatDomains.get(st);if(domain&&domain.sum)return domain.sum.map(getStatLabel).join('＋');if(domain&&domain.label)return domain.label;return String(st).startsWith('atk@')?'ATK('+solverDisplayName(st.slice(4))+')':'ATK';}
function solverActorMark(index){return'①②③④'[index]||(index+1)+'.';}
function solverPercent(value,approx){
if(value>0&&value<0.05)return'&lt;0.1%';
if(value<100&&value>=99.95)return'&gt;99.9%';
return(approx?'≈':'')+(value%1===0?value:value.toFixed(1))+'%';
}
function solverBoundText(label,bound,ranges,compact){
const parts=[];
for(let i=0;i<ranges.length;i++){
const lo=ranges[i].lo;
let hi=ranges[i].hi;
while(i+1<ranges.length&&ranges[i+1].lo<=hi+1)hi=Math.max(hi,ranges[++i].hi);
if(!parts.length&&i===ranges.length-1){
if(lo===hi)return label+'='+lo;
if(compact&&hi===(bound.ceiling||999))return label+'≥'+lo;
}
parts.push(lo===hi?lo:lo+'-'+hi);
}
return label+' '+parts.join(' ∪ ');
}
function solverConditionValue(proof,index,key,summary=false,fixed=false){
const domain=_solverStatDomains.get(key);
let label;
if(!fixed){
const bounds=proof.statBounds;
const bound=bounds&&(bounds.find(b=>b.index===index&&b.key===key)||
!summary&&!(domain&&domain.sum)&&{lo:solverStatMin(key),hi:999});
label=(summary?solverActorMark(index):'')+getStatLabel(key);
if(bound){
if(summary&&bound.lo===bound.legal&&bound.hi===(bound.ceiling||999)&&!bound.ranges)return label+' '+L78;
return solverBoundText(label,bound,bound.ranges||[bound],summary);
}
}
const stats=proof.party[index].stats;
const value=domain&&domain.sum?getDamageStat(key,stats):stats[key];
return fixed?value:label+'='+value;
}
const solverBoundUsed=(usages,b)=>{const row=usages.get(b.index);return row&&row.stats.includes(b.key);};
function renderSolverConditionalBounds(proof,usages,compact,combo,names){
if(!proof||!proof.statBounds||!proof.conditionalBounds)return'';
const bounds=proof.statBounds;
const label=b=>solverActorMark(b.index)+getStatLabel(b.key);
const paths=compact?null:new Map();
let selected,matched;
for(const c of proof.conditionalBounds){
if(!c.ranges.length||!solverBoundUsed(usages,bounds[c.target])||!c.fixed.every(f=>solverBoundUsed(usages,bounds[f.variable])))continue;
if(compact){
const matches=c.fixed.every(f=>{
const b=bounds[f.variable];
return solverConditionValue(proof,b.index,b.key,false,true)===f.value;
});
if(!selected||matches&&!matched||matches===matched&&c.target>selected.target){selected=c;matched=matches;}
if(matches&&c.target===bounds.length-1)break;
continue;
}
for(const v of c.ranges){
const key=v.aim?JSON.stringify(v.aim):'';
const path=solverMapEntry(paths,key,()=>({aim:v.aim,rows:new Map()}));
solverMapEntry(path.rows,c,Array).push(v);
}
}
const formula=(c,ranges)=>{
const equal=new Map();
for(const f of c.fixed)solverMapEntry(equal,f.value,Array).push(label(bounds[f.variable]));
const premise=[];
for(const[value,fields]of equal)premise.push(fields.join('=')+'='+value);
const b=bounds[c.target];
return solverConditionText((premise.length?premise.join(' ＋ ')+' ⇒ ':'')+solverBoundText(label(b),b,ranges,true));
};
if(compact)return selected?formula(selected,selected.ranges):'';
const lines=[];
for(const{aim,rows}of paths.values()){
if(paths.size>1||aim){
const steps=aim||proof.actionResults.filter(r=>r.kind==='damage').map(r=>[r.ci,...r.targets.map(t=>t.index)]);
const targets=steps.map(([ci,...ids])=>solverConditionText(solverDisplayName(combo[ci])+' → '+ids.map(id=>names[id]).join(', ')));
lines.push('<div style="color:#ccc;margin-top:4px;">'+targets.join(' · ')+'</div>');
}
for(const[c,ranges]of rows)lines.push('<div>'+formula(c,ranges)+'</div>');
}
return lines.join('');
}
function solverTraceConditionHeader(conditions,proof,combo,targetBatch,usages,names,seat){
const escape=solverConditionText;
const lines=['<div style="color:#0ff;">'+L60+'</div>','<div style="color:#888;">'+L19+'</div>'];
if(conditions.targets.length)lines.push('<div>'+L21+targetBatch.merged.map(g=>mergedSpeciesLabel(g,escape(g.name))+(g.hp===null?'':' HP '+g.hpLow+'–'+g.hp)).join(' / ')+'</div>');
lines.push('<div style="color:#0ff;">'+L71+' · '+L73+': '+escape(proof.rating)+'</div>');
lines.push('<div style="color:#789;">'+(proof.statBounds
?T('Each stat range below shows its individual limits; values from different ranges cannot be freely combined. Verified pairings are examples with the stated values fixed, not the complete conditions for intermediate values.',
'下列範圍是各能力分別可達的上下界，不能任意配對。搭配例須固定所列數値；它們不是中間數値的完整成立條件。',
'以下は各能力それぞれの上下限で、自由に組み合わせることはできません。組合せ例は記載値を固定した場合の例であり、中間値の全条件ではありません。')
:L72)+'</div>');
for(const index of[0,1,2,3]){
const usage=usages.get(index),stats=usage?usage.stats.map(key=>solverConditionValue(proof,index,key)):[];
lines.push('<div>'+seat(index)+' · Lv'+proof.party[index].lv+' · '+L75+' '+(index+1)+(stats.length?' · '+stats.join(' · '):'')+'</div>');
}
const conditional=renderSolverConditionalBounds(proof,usages,false,combo,names);
if(conditional)lines.push('<div style="color:#0cc;white-space:normal;" role="group" aria-label="'+T('Verified pairings','已驗證的搭配例','検証済みの組合せ例')+'">'+conditional+'</div>');
if(proof.statBounds&&proof.statBounds.length>1)lines.push('<div style="color:#789;">'+T('Verified example: ','成立數値例：','成立例：')
+proof.statBounds.filter(b=>solverBoundUsed(usages,b))
.map(b=>escape(solverActorMark(b.index)+getStatLabel(b.key)+'='+solverConditionValue(proof,b.index,b.key,false,true))).join(' · ')+'</div>');
lines.push('<div>AT '+proof.actualAT+(conditions.turn2Cost===null?'':' + '+conditions.turn2Cost+' ('+L06+')')+'=Bat. '+conditions.bat+'</div>');
if(conditions.multiOnly)lines.push('<div style="color:#ff0;">'+L68+'</div>');
lines.push('<div style="color:#789;">'+L69+'</div>');
return lines.join('');
}
function renderSolverConditionSummary(row){
const proof=row.neutralConditions&&row.neutralConditions.proof;
if(!proof)return'';
const usages=row.statFields||proof.conditionalBounds?solverRowUsage(row,proof):null;
const conditional=renderSolverConditionalBounds(proof,usages,true);
if(conditional)return conditional;
const values=[];
for(const{index,stats}of proof.usage)for(const key of stats)values.push(solverConditionValue(proof,index,key,true));
return solverConditionText(values.join(' ＋ '));
}
function renderSolverPlanVariantRows(data,more){
if(more){
for(const t of more.parentElement.querySelectorAll('template[data-solver-more="'+more.dataset.solverMore+'"]'))t.parentNode.replaceChild(t.content,t);
more.remove();return;
}
if(!(data.planVariants&&data.planVariants.length||data.skillVariants&&data.skillVariants.length))return'';
const line=(v,kind,index)=>{
const proof=v.neutralConditions?v.neutralConditions.proof:v.battleProof;
const note=v.neutralConditions?renderSolverConditionSummary(v):proof?solverConditionText(proof.rating):'';
const text=v.combo.map((action,ci)=>solverDisplayName(action,proof,ci,'variant')).join(' + ')+(v.fallback?SOLVER_ROW_FALLBACK_TAG[v.fallbackKind||'']:'')
+(v.sameCount>1?' <span style="color:#888;">×'+v.sameCount+'</span>':'')
+(note?' <span style="color:#39C5BB;display:inline-block;max-width:100%;white-space:normal;">'+note+'</span>':'');
if(!proof)return'<div style="color:#aaa;">· '+text+'</div>';
return'<details data-solver-variant-kind="'+kind+'" data-solver-variant-index="'+index
+'" ontoggle="expandCombo(this)" style="color:#aaa;">'
+'<summary style="cursor:pointer;">'+text+' <span style="color:#8cf;">'+L07+'</span></summary>'
+'<div></div></details>';
};
const out=[];
for(const kind of['planVariants','skillVariants']){
const skills=kind==='skillVariants',list=data[kind];
if(!list||!list.length)continue;
out.push('<div style="color:#0ff;margin-top:2px;">'+(skills?T('Same-AT skills — different skill, same AT; each with its own variants and conditions','同 AT 招 —— 招式不同、AT 相同，各自的變體與條件','同じ AT の技 —— 技は違うが AT は同じ、各自の変種と条件'):T('Merged variants — same skills, different gear / target / buff placement','已合併的變體 —— 同一組招式，武器／攻擊目標／增益位置不同','統合した変種 —— 同じ技構成、武器・指定・補助の位置違い'))+'</div>');
const groups=new Map(),template=html=>'<template data-solver-more="'+kind+'">'+html+'</template>';
for(let i=0;i<list.length;i++)solverMapEntry(groups,skills?list[i].skillKey:'',Array).push(i);
for(const indices of groups.values()){
const shown=[],extra=[],first=list[indices[0]];
for(const i of indices)(i<12?shown:extra).push(line(list[i],kind,i));
const title=skills?'<div style="color:#8cf;">'+first.combo.filter(a=>a.at>0).map(a=>solverConditionText(solverDisplayName(a))).join(' + ')+'</div>':'';
if(shown.length)out.push(title+shown.join('')+(extra.length?template(extra.join('')):''));
else out.push(template(title+extra.join('')));
}
if(12<list.length)out.push('<div data-solver-more="'+kind+'" style="color:#39C5BB;cursor:pointer;" onclick="renderSolverPlanVariantRows(null,this)">· +'+(list.length-12)+T(' more variants (click to show)',' 個變體（點擊展開）',' 件の変種（クリックで表示）')+'</div>');
}
return out.join('');
}
function renderSolverSimTrace(data){
const{neutralConditions:conditions,combo=[],killTargets,fieldMetal}=data;
if(!conditions&&!(killTargets&&killTargets.length))return'<div style="color:#666;font-size:9px;margin-left:24px;">—</div>';
const proof=conditions?conditions.proof:data.battleProof;
if(!proof)return'<div style="color:#888;font-size:9px;margin-left:24px;">'+L19+'</div>';
const usages=solverRowUsage(data,proof);
const chars=proof.party,assign=proof.assign,escape=solverConditionText;
const eggAssign=conditions?data.eggAssign:proof.eggAssign||data.eggAssign,eggTargets=proof.eggTargets||{};
const rows=new Map((proof.actionResults||[]).map(r=>[r.ci,r]));
const targets=conditions?conditions.targets:killTargets,targetBatch=mergeSameSpeciesGroups(targets);
const names=solverTraceInstanceNames(targets,targetBatch);
const allies=T('All allies','全員','味方全員'),seat=index=>L20+(index+1);
const charLabel=c=>c?L20+(c.slot||chars.indexOf(c)+1)+(c.job!=null&&VOC_STATS[c.job]?' '+(DISPLAY_LANG==='EN'?VOC_STATS[c.job].en:VOC_STATS[c.job].jp):''):'?';
const hpRange=(low,high)=>Math.max(0,low)+'–'+Math.max(0,high);
const remainingText=(left,empty=L28)=>left.length?left.map((i,n)=>'<b>'+names[i.index===undefined?n:i.index]+'</b> HP '+hpRange(i.hpLow,i.hp)).join(' / '):empty;
const damageDetail=row=>row&&row.kind==='damage'?row.targets.map(t=>{
const ko=t.outcome==='ko',possible=t.outcome==='possible';
return names[t.index]+(t.miss?' '+SOLVER_MISS_LABEL.all:'')+': HP '+hpRange(t.hpLowBefore,t.hpBefore)+'→<span style="color:'+(ko?'#f44':possible?'#f80':'#8f8')+';">'
+hpRange(t.hpLow,t.hp)+'</span>'+(ko?L32:possible?L33:'');
}).join(' / '):'';
const hitText=(v,kind,row)=>{
const area=kind==='G'||kind==='A';
let text=' · '+(area?T('Hits per enemy','每隻擊數','1体あたりの攻撃回数'):L65)+' '+SolverActionGate.hits(v);
if(area&&row){
text+=' · '+SOLVER_HIT_LABEL.hit+row.hitCount+SOLVER_HIT_LABEL.unit;
if(row.hitCount!==row.targets.length)text+=' / '+SOLVER_HIT_LABEL.target+row.targets.length+SOLVER_HIT_LABEL.unit;
}
return text;
};
const mercyTargets=row=>{
return' → '+(row.targets.length?row.targets.map(t=>names[t.index]).join(', ')+L24:L25)+L27+remainingText(row.remaining);
};
let html='<div style="font-size:9px;color:#aaa;margin-left:24px;border-left:1px solid #555;padding-left:'+(conditions
?'6px;margin-top:2px;">'+solverTraceConditionHeader(conditions,proof,combo,targetBatch,usages,names,seat)
:'4px;margin-top:1px;"><div style="color:#888;">'+L21+remainingText(buildSimInstances(killTargets,false,fieldMetal),'')+'</div>');
for(let ci=0;ci<combo.length;ci++){
if(ci%4===0){
const acting=assign.slice(ci,ci+4),defenders=[0,1,2,3].filter(index=>!acting.includes(index));
html+='<div style="color:#789;">'+(ci?L06:L05)
+(defenders.length?' · '+L34+defenders.map(index=>conditions?seat(index):charLabel(chars[index])).join(', '):'')+'</div>';
}
const v=combo[ci],sk=lookupSkill(v.id),row=rows.get(ci),name=solverDisplayName(v),usage=usages.get(assign[ci]);
const actionUsage=usage&&usage.actions.find(r=>r.ci===ci);
const statText=actionUsage?actionUsage.stats.map(key=>getStatLabel(key)+' '+(key==='atk'&&!conditions?actionUsage.atk:solverConditionValue(proof,assign[ci],key,false,true))).join(' · '):'';
const equipment=actionUsage&&WEAPON_META[actionUsage.equip]?' · '+L64+' '+escape(solverDisplayName(actionUsage.equip)):'';
const stats=statText?' · '+escape(statText):'',miss=row&&SOLVER_MISS_LABEL[row.miss];
const target=eggTargets[ci],egg=solverEggSource(v),fource=!!isInlineFource(v);
const beneficiary=egg&&target!==undefined?(conditions?seat(assign[target]):charLabel(actorAt(chars,assign,target)))+' '+(conditions?escape(solverDisplayName(combo[target])):solverDisplayName(combo[target])):'';
const kind=sk&&SolverActionGate.targetKind(sk),step=L22+(ci+1)+L23,at=' · AT '+(v.at||0);
if(!conditions){
const char=actorAt(chars,assign,ci),lead='<div>'+step+'<span style="color:#6cf;font-size:8px;">'+charLabel(char)+'</span> ',atStr=at+equipment+stats;
if(egg)html+=lead+'<span style="color:#ff0;">'+name+'</span> → '+(beneficiary||'?')+atStr+'</div>';
else if(fource)html+=lead+'<span style="color:#f80;">'+name+'</span> → '+allies+' '+L30+atStr+'</div>';
else if(!row)html+=lead+name+atStr+'</div>';
else if(row.kind==='mercy')html+=lead+'<span style="color:#0ff;">'+name+'</span>'+atStr+mercyTargets(row)+'</div>';
else{
const mul=eggAssign&&eggAssign[ci]||1,metalOnly=mul>1&&fieldMetal&&row.targets.every(t=>isMetalHex(t.hex));
const mulStr=mul>1?'<span style="color:#ff0;">×'+mul+(metalOnly?'':'＋'+tensionFlat(mul,char&&char.lv||99))+'</span>':'';
html+=lead+'<span style="color:#ccc;">'+name+(miss?' '+miss:'')+'</span>'+mulStr+' ['+kind+']'+atStr+hitText(v,kind,row)+' → '+damageDetail(row)+L27+remainingText(row.remaining)+'</div>';
}
continue;
}
let text=step+escape(name)+(miss?' '+miss:'')+at+' · '+seat(assign[ci]);
if(egg&&beneficiary)text+=' → '+beneficiary;
if(fource)text+=' → '+allies;
text+=(v.at>0?hitText(v,kind,row):'')+equipment+stats;
if(eggAssign&&eggAssign[ci])text+=' · ⊕T'+getTensionTier(tensionStage(eggAssign[ci])).lv;
if(v.earlyKill)text+=' · '+L66;
if(isSolverRandomTargetSkill(sk))text+=' · '+L67;
const detail=damageDetail(row);
if(detail)text+=' → '+detail+L27+remainingText(row.remaining);
else if(row&&row.kind==='mercy')text+=mercyTargets(row);
else if(v.tgtGroup!==undefined&&conditions.targets[v.tgtGroup])text+=' → '+escape(conditions.targets[v.tgtGroup].name);
html+='<div>'+text+'</div>';
}
return html+renderSolverPlanVariantRows(data)+'</div>';
}
function renderSolverRows({bat,useStats,targets,isRound2,filtered:shownList,blockRule}){
const bucketId='sb'+(window._solverBucketId++);
window._solverBuckets=window._solverBuckets||{};
const rowOf=solverOutputRows(useStats,targets,bat,shownList);
const blkGate=!blockRule&&shownList.length>0&&solverFieldBlock(targets,true)>0;
const lines=[],init=Math.min(5,shownList.length);
let shownRound2=false;
for(let i=0;i<shownList.length;i++){
const e=shownList[i],{combo,kill,eggAssign}=e;
if(i<init&&combo.length>4)shownRound2=true;
const cid=window._solverComboId++,row=window._solverComboMap[cid]=rowOf(e);
const proof=useStats?e.battleProof:e.conditionProof;
let comboHtml='';
for(let ci=0;ci<combo.length;ci++){
if(ci)comboHtml+=isRound2&&ci===4?' <span style="color:#f80;font-weight:bold;font-size:9px;">⮕'+L06+'(+'+proof.roundCost+')</span> ':' + ';
comboHtml+=solverDisplayName(combo[ci],proof,ci,'summary');
if(eggAssign&&eggAssign[ci]){
const tLv=getTensionTier(tensionStage(eggAssign[ci])).lv;
comboHtml+='<span style="color:#ff0;font-size:8px;">⊕T'+tLv+'</span>';
}
}
let tag='';
if(kill==='gold')tag=' <span style="color:#ffd700;font-size:9px;">★</span>';
else if(kill==='orange')tag=' <span style="color:#f80;font-size:9px;">☆</span>';
if(e.fallback)tag+=SOLVER_ROW_FALLBACK_TAG[e.fallbackKind||''];
const disp=blkGate||i>=init?'display:none;':'';
if(!useStats){
const summary=renderSolverConditionSummary(row);
if(summary)tag+=' <span style="color:#39C5BB;font-size:9px;display:inline-block;max-width:100%;white-space:normal;">'+summary+'</span>';
}
lines.push('<div class="'+bucketId+'_row" style="'+disp+(!useStats?'white-space:normal;overflow-wrap:anywhere;':'')+'font-size:10px;margin-left:16px;color:#aaa;cursor:pointer;" onclick="expandCombo('+cid+')">'
+comboHtml+tag+' <span style="color:#555;font-size:8px;">▶'+L07+'</span></div>'
+'<div id="combo_detail_'+cid+'" style="display:none;"></div>');
}
window._solverBuckets[bucketId]={shown:blkGate?0:init,total:shownList.length,init,blocked:blkGate};
if(shownList.length>init){
const remain=shownList.length-init;
lines.push('<div id="'+bucketId+'_more" style="'+(blkGate?'display:none;':'')+'font-size:9px;margin-left:16px;color:#39C5BB;cursor:pointer;text-decoration:underline;" onclick="showMoreCombos(\''+bucketId+'\')">+'+remain+L09+'</div>');
}
if(blkGate)lines.unshift(solverBlockPromptHTML(bucketId));
if(shownRound2)lines.unshift('<div style="font-size:9px;margin-left:16px;color:#f80;">'+L08+'</div>');
return lines.join('');
}
function renderKathwackPlan(monId,monGroups,chars){
const groups=monGroups&&monGroups.length?monGroups:monId?[{hex:monId,count:1}]:[],shown=mergeSameSpeciesGroups(groups).merged;
const{might,full,baseAcc,multi,wipe,anyRes}=solverKathwackRates(shown,chars);
let html='<div style="font-size:10px;margin-left:16px;"><span style="color:#ccc;">'+solverDisplayName(lookupSkill(SKILL_ID.ザラキーマ))+'</span> '
+'<span style="color:'+(baseAcc>=100?'#4f4':'#0ff')+';font-size:9px;">'+getStatLabel('might')+'='+might+' → '+solverPercent(baseAcc)+'</span>';
for(const g of shown){
const{res,eff}=g;
if(res!==100||multi)html+=' <span style="color:#f80;font-size:9px;">'+(multi?mergedSpeciesLabel(g)+' ':'')+'×d='+res+' → '+solverPercent(eff)+'</span>';
}
if(multi)html+=' <span style="color:#ff0;font-size:9px;">'+L12+solverPercent(wipe*100,true)+'</span>';
if(baseAcc<100&&wipe<1)html+=' <span style="color:#888;font-size:9px;">('+(anyRes?L18:'100%')+': '+getStatLabel('might')+'≥'+full+')</span>';
return html+'</div>';
}
const SOLVER_VIEW={dash:SOLVER_DASH,kathwack:renderKathwackPlan,rows:renderSolverRows,failed:solverRenderFailed};
function renderSolverResult(bat,monGroups,monId,canRound2,deferKillAll,fieldMetal){
return solveSolverBattle(bat,monGroups,monId,canRound2,deferKillAll,fieldMetal,SOLVER_VIEW);
}
const SOLVER_CONDITION_BOUNDS_DIVE=65536;
const SOLVER_SHARD_CAP=30;
const SOLVER_SLOT_STEPS=16384;
const SOLVER_LIVE_LEAST=200000;
let solverWorkerSpeed;
if(typeof document==='undefined'||!document.defaultView){
function solverCachePut(map,key,value,evict){
if(!evict)map.delete(key);
map.set(key,value);
while(map.size>32){
const first=map.keys().next().value;
if(evict)evict(map.get(first));
map.delete(first);
}
}
let _solverDmgCache;
function resetSolverDamageCache(useStats,chars,hex){
const context=JSON.stringify([useStats,useStats?chars:null,hex]);
if(_solverDmgCache&&_solverDmgCache.context===context)return;
_solverDmgCache={context,search:{retryCost:0,proofCost:0,proofFails:0,savedCost:0,setCost:0,cuts:{lo:[],hi:[],stamp:[],serial:0},paper:new Map(),terms:new Map(),kmcTailContext:null,guaranteed:new Map(),blockFields:new WeakMap(),shards:new WeakMap()}};
}
resetSolverDamageCache();
const _solverVariantSegs=new WeakMap(),_solverVariantIds=new Map();
function solverInternVariant(key){return solverMapEntry(_solverVariantIds,key,()=>({key,id:_solverVariantIds.size.toString(36),swaps:null}));}
solverOrder.cluster=(ats=>c=>{let moves=0;ats.length=0;for(const v of c){if(v.at>0)ats.push(v.at);else if(!isSolverNonDamageRemoval(v))continue;moves++;}return moves+':'+ats.sort((a,b)=>a-b).join();})([]);
{const base=solverVariantId;solverVariantId=(v,intern=true,equip)=>{
let saved=_solverVariantSegs.get(v);
if(!saved){
_solverVariantSegs.set(v,saved=solverInternVariant(base(v)));
}
if(equip!==undefined){
const swaps=saved.swaps||(saved.swaps=new Map());
saved=swaps.get(equip);
if(!saved)swaps.set(equip,saved=solverInternVariant(base(v,intern,equip)));
}
return intern?saved.id:saved.key;
};}
const solverKept={
reach:(search,remaining,slots,list)=>solverMapEntry(search.reached||(search.reached=new Map()),remaining*16+slots,list),
kind:(slots,key,make)=>solverMapEntry(slots.kinds||(slots.kinds=new Map()),key,make),
clear(slots){slots.kinds=null;},
verdicts:new WeakMap(),
verdict({walk},key,judge){
let table=this.verdicts.get(walk);
if(!table||table.size>65536)this.verdicts.set(walk,table=new Map());
return solverMapEntry(table,key,judge);
},
batch(context){context.splits=new Map();},
note(context,c,splits){context.splits.set(c.sourceIndex,splits);},
find:({splits},c)=>splits&&(splits.get(c)||splits.get(c.sourceIndex)),
pass({splits},c,now){splits.set(c,now);}
};
solverDamageOrders=(action,sk,hits,actor,hexes,last,fEls)=>{
if(!_solverGoldState)return buildSolverDamageOrders(action,sk,hits,actor,hexes,last,fEls);
const pool=_solverGoldState.damageOrders||(_solverGoldState.damageOrders=new Map());
const key=_solverUseStats&&solverFieldMetal?(action.equip||'')+'|'+hits+'|'+hexes.join(',')+'|'+last+'|'+(fEls||''):JSON.stringify([action.equip||'',hits,hexes,last,fEls]);
const forms=solverMapEntry(solverMapEntry(pool,sk),key);
const input=actor?solverDamageKey(sk,actor.stats,action.equip):undefined;
let orders=forms.get(input);
if(!orders){
orders=buildSolverDamageOrders(action,sk,hits,actor,hexes,last,fEls);
forms.set(input,orders);
}
return orders;
};
const snapshot=s=>{
s.own=0;
return{...s,own:0,sim:s.sim.slice(),numericKills:s.numericKills&&s.numericKills.slice(),eggBenefited:s.eggBenefited&&s.eggBenefited.slice(),fourceBenefited:s.fourceBenefited&&s.fourceBenefited.slice(),tape:s.tape&&s.tape.slice(),trace:s.trace&&s.trace.slice()};
};
solverWritable=(s,t)=>{
if(s.own===undefined)return t;
const bit=1<<t.index;
if(s.own&bit)return s.sim[t.index];
s.own|=bit;
return s.sim[t.index]={index:t.index,hex:t.hex,groupIdx:t.groupIdx,death:t.death,hp:t.hp,hpLow:t.hpLow,killFloor:t.killFloor,alive:t.alive,hist:t.hist,top:t.top};
};
solverRepeatScan=(combo,skillDmg,lastCI,inspect,total,eggCIs,tensionMul,hasFource)=>{
if(lastCI<2||solverFieldMetal||inspect||total<=1||total>8||!_solverUseStats&&(eggCIs.length||tensionMul!==1)||hasFource)return null;
let base=0;
while(base<lastCI&&solverEggSource(combo[base]))base++;
for(;base+1<lastCI;base++){
const{sk,tgt,hits}=skillDmg[base];
if(tgt==='S'&&hits===1&&sk.dmg&&!sk.dmg.st&&(!base||_solverUseStats||!sk.aimGroup)){
let repeated=base;
while(repeated<lastCI&&skillDmg[repeated].sk===sk&&skillDmg[repeated].hits===1&&!combo[repeated].equip&&(!base||_solverUseStats||combo[repeated].tgtGroup===undefined))repeated++;
if(repeated>base+1)return{base,repeated,shift:base&&!_solverUseStats?1<<(3*total):0};
}
const fin=skillDmg[lastCI];
if(_solverUseStats||!_solverGoldState||!_solverGoldState.walk||!_solverGoldState.walk.longBat||fin.tgt==='A'&&!fin.decay&&!fin.sk.dmg)break;
}
return null;
};
solverRepeatSkip=(repeats,forks,ci,target,s,save,mul)=>{
if(ci>=repeats.repeated||!s.allAlive||(save?mul!==1:ci<=repeats.base||mul))return false;
const hit=1<<(3*target.index);
if(ci===repeats.base){
s.chipKey=hit;
if(repeats.shift){
let prefix=0;
for(let t=1;t<s.sim.length;t++){
for(let j=0;j<ci;j++)if(s.sim[t].hist>>(3*j)&7)prefix|=t<<(3*j);
}
s.chipKey+=prefix*repeats.shift;
}
return false;
}
if(ci<repeats.base||s.chipKey===undefined)return false;
const code=s.chipKey+hit;
if(forks.chips.has(code))return true;
if(save){s.chipKey=code;forks.chips.add(code);}
return false;
};
function solverShutApply(context,events){
const root=context.offShut||(context.offShut=new Map());
for(const[flag,keys,decay,cover]of events){
let node=solverMapEntry(root,flag);
for(const key of keys)node=solverMapEntry(node,solverInternVariant(key).id);
if(!cover){node.shut|=decay?2:1;continue;}
const leaf=solverMapEntry(node,decay?'D':'N');
if(leaf.cover)for(const key of cover)leaf.cover.add(key);else leaf.cover=new Set(cover);
}
}
function solverShutNote(context,flag,combo,{shut,cover},decay,lead,least){
const end=Math.max(least,lead&&shut<4?4:shut),event=[flag,combo.slice(0,end).map(v=>solverVariantId(v,false)),decay>>end?1:0,cover&&[...cover]];
solverShutApply(context,[event]);
if(context.shutLog)context.shutLog.push(event);
}
function solverShutHit(node,combo,decay,party){
for(let i=0;node&&i<combo.length-1&&(party||i<4);i++){
node=node.get(solverVariantId(combo[i]));
if(node&&i<4&&node.shut&(decay>>i+1?2:1))return i+1;
const leaf=node&&i>=4&&node.get(decay>>i+1?'D':'N');
if(leaf&&!solverNeutralLayouts(combo,party,new Map(),(assign,pattern)=>!leaf.cover.has(pattern.slice(0,2*i+1))))return-1;
}
return 0;
}
function solverEquipmentIndex(prepare){
const prepared=new WeakMap();
return action=>{
if(!action)return prepare(action);
let value=prepared.get(action);
if(value===undefined)prepared.set(action,value=prepare(action));
return value;
};
}
const _solverPartyKeys=new WeakMap();
{const base=solverStructureGroupsOf;solverStructureGroupsOf=(groups,masks)=>{
const fields=_solverDmgCache.search.blockFields;
let field=fields.get(groups);
if(!field)fields.set(groups,field=base(groups));
if(masks&&!field.transitions)field.transitions=new Map();
return field;
};}
{const base=solverFieldOf;solverFieldOf=(search,lit,eggs,mul)=>{
const tables=solverMapEntry(search.routes||(search.routes=new Map()),lit),tier=eggs||1-mul;
let field=tables.get(tier);
if(!field){
tables.set(tier,field=base(search,lit,eggs,mul));
field.moves=new Map();
}
return field;
};}
solverRangeSpace=size=>new Int32Array(size);
{const base=solverFieldRange;solverFieldRange=(field,span,search)=>{if(!field.range||search.trackMercy&&!field.span){
const{last}=field;
field.last=0;
base(field,span,search);
field.last=last;
}};}
solverUselessAction=solverFalse;solverComboShut=solverTermTable=solverNoop;solverMoveOrders=solverTierField=solverNone;
{
let on=false;
const chunk=solverQueueChunk,sort=solverShowSort,within=(step,other=solverNoop)=>(context,a,b,c,d)=>(solverShowLimit(context)?step:other)(context,a,b,c,d);
const past=({show:{edge}},c)=>c.filter(v=>v.at>0||isSolverNonDamageRemoval(v)).length*9>Math.floor(edge/8388608);
solverQueueChunk=context=>{
on=solverShowLimit(context);
if(!on)return;
const{combos,waiting,show}=context,from=context.taken||0;
if(!waiting&&combos.length<=20000)return;
if(waiting&&!combos.emitted)context.swapped=solverSwapIndex(context,!!context.killTargets);
chunk(context);
if(show.edge===Infinity&&from<8000)return;
context.combos=(waiting||context.waiting).slice(from).filter(c=>!past(context,c)).sort((a,b)=>a.sourceIndex-b.sourceIndex);
if(context.swapped)context.swapped.raws=null;
context.waiting=context.whole=null;
};
solverShowSort=(list,rows)=>{if(on&&!rows)sort(list);};
solverShowSeat=within(solverShowSeat);solverShowNote=within(solverShowNote);solverShowRestore=within(solverShowRestore);solverShowEarlier=within(solverShowEarlier,solverFalse);
const late=solverShowLate,defer=within(solverShowDefer,solverFalse);
solverShowLate=within(context=>{
const{boosts,filtered}=context,rest=late(context);
context.boosts=null;
if(boosts)for(const[combo,...args]of solverShowKeep(context,boosts,x=>x[0])){
const from=filtered.length;
solverBoostCombos(combo,context,...args);
solverShowNote(context,from,combo);
}
return rest;
},solverNone);
solverShowDefer=(context,c,queue,item)=>{
const{trial,band,ci,show}=context;
return!!trial&&trial.dead[band?c.sourceIndex:ci-1]===1||!!show&&show.edge<Infinity&&defer(context,c,queue,item);
};
}
{const base=solverRoundLayers;solverRoundLayers=function*(p,round,...args){
const{context:{useStats,singleNonMetal,planType},rounds}=p,g=_solverGoldState,from=rounds.length;
if(useStats&&(singleNonMetal||planType==='mercy_first')&&round&&!g.gold){
g.gold=true;
yield*base(p,round,...args);
if(rounds.some(solverRowGolden))return;
g.gold=false;rounds.length=from;
}
yield*base(p,round,...args);
};}
function solverShowLimit({useStats,singleNonMetal,show,source}){return!!(useStats&&singleNonMetal&&show&&!source);}
{const base=solverSlotMoves;solverSlotMoves=(field,v,search,need)=>{
const key=solverVariantId(v);
let moves=field.moves.get(key);
if(!moves)field.moves.set(key,moves=base(field,v,search,{edges:need.hp,joint:true}));
return moves;
};}
solverFieldMoves=(field,v)=>field.moves.get(solverVariantId(v));
solverFrontSteps=(combo,search,locks,pri,jobs)=>{
const frontiers=search.frontiers||(search.frontiers=new Map()),independent=!jobs.includes(12),paths=[];
const words=combo.map((_,i)=>String.fromCharCode((locks[i]?1+locks[i].reduce((mask,job)=>mask|1<<job,0):0)*4+pri[i]));
return(from,jobs,lockAt,priAt,p,source)=>{
const key=(independent||p<4)&&(paths[p+1]=(p%4?paths[p]:'')+words[source]);
let to=key&&frontiers.get(key);
if(!to){
to=solverActorFront(from,jobs,lockAt,priAt,p);
if(key)frontiers.set(key,to);
}
return to;
};
};
{const base=solverTailField;solverTailField=(context,mercy)=>{
if(!context.tail){context.tail=base(context,mercy);context.tail.states=new Map();}
return context.tail;
};}
{const base=solverTailStates;solverTailStates=(field,v,boost,priority)=>solverMapEntry(solverMapEntry(field.states,priority?boost:-boost),v,()=>base(field,v,boost,priority));}
{const base=solverFinishMove;solverFinishMove=(state,v)=>{
const moves=state.moves||(state.moves=new Map());
let row=moves.get(v);
if(!row)moves.set(v,row=base(state,v));
return row;
};}
solverReachList=(search,remaining,slots)=>solverKept.reach(search,remaining,slots,()=>{
const{variants,late,sequence,canReach}=search,list=[];
for(let k=0;k<late;k++){
const i=sequence?sequence[k]:k,{at}=variants[i];
if(at>0&&at<=remaining&&canReach(i,slots-1,remaining-at))list.push(i);
}
return list;
});
{const base=solverComboSearchOf;solverComboSearchOf=(limits,monCount,hexId,shape)=>limits.search||base(limits,monCount,hexId,shape);}
{const base=solverComboPruning;solverComboPruning=(search,shape,limits)=>search.pruning||(search.pruning=base(search,shape,limits));}
const solverShare={moves:null,count:0,wide:1,need:0,cost:0,turns:0,nodes:0,over:false,suffix:new Float64Array(144),load:new Uint8Array(4),sums:new Float64Array(9),directs:new Float64Array(9)};
function solverShareRanks(choices,stride,charges){
const ranks=Array.from({length:charges+1},()=>[]);
for(let j=0;j<choices.length;j+=4)ranks[Math.floor(choices[j+1]/stride)].push([31-Math.clz32(choices[j]),choices[j+2],choices[j+3]]);
return ranks.map(rows=>Float64Array.from(rows.sort((a,b)=>b[1]-a[1]).flat()));
}
function solverShareLeast(moves,count,charges,need,cost,turns){
const{suffix}=solverShare,wide=charges+1;
suffix.fill(0,count*wide,(count+1)*wide);
for(let i=count-1;i>=0;i--){
const{ranks}=moves[i];
if(!ranks[0].length)return undefined;
for(let c=0;c<wide;c++){
let most=0;
for(let e=0;e<=c;e++)if(ranks[e].length)most=Math.max(most,ranks[e][1]+suffix[(i+1)*wide+c-e]);
suffix[i*wide+c]=most;
}
}
let least=0;
while(suffix[least]<need)if(++least>charges)return-1;
solverShare.moves=moves;solverShare.count=count;solverShare.wide=wide;solverShare.need=need;solverShare.cost=cost;
solverShare.turns=turns;solverShare.nodes=0;solverShare.over=false;
solverShare.load.fill(0);
return least;
}
function solverShareFits(i,left){
const{moves,count,wide,need,cost,turns,suffix,load,sums,directs}=solverShare,sum=sums[i],direct=directs[i];
if(i===count)return direct>=cost;
if(++solverShare.nodes>200)return!(solverShare.over=true);
const{ranks}=moves[i];
for(let e=0;e<=left;e++){
const rows=ranks[e],rest=suffix[(i+1)*wide+left-e];
for(let k=0;k<rows.length&&sum+rows[k+1]+rest>=need;k+=3){
const a=rows[k];
if(load[a]===turns)continue;
load[a]++;
sums[i+1]=sum+rows[k+1];directs[i+1]=direct+rows[k+2];
const fits=solverShareFits(i+1,left-e);
load[a]--;
if(fits)return true;
if(solverShare.over)return false;
}
}
if(sum>=need)solverShare.over=true;
return false;
}
function solverShareReach(moves,count,need,cost,fixed,size,stride,base,full,best,queue,focus,lastBoost,screen,any){
best.fill(-1);queue[0]=fixed;best[fixed]=0;
if(focus)focus.fill(0);
let start=0,end=1,least=-1;
for(let i=0;i<count;i++){
const choices=moves[i],stop=end;
for(;start<stop;start++)for(let j=0,state=queue[start],acted=full[state];j<choices.length;j+=4){
const next=state+choices[j+1];
if(acted&choices[j]||next>=size)continue;
if(lastBoost&&next>=stride&&(screen&&next%base>1||choices[j+1]>=stride&&choices[j]!==lastBoost))continue;
const total=best[state]+choices[j+2];
if(best[next]<0)queue[end++]=next;
if(best[next]<total)best[next]=total;
if(focus){
const part=focus[state]+choices[j+3];
if(part>focus[next])focus[next]=part;
}
if(best[next]>=need&&(!focus||focus[next]>=cost)){
if(any)return 0;
const used=Math.floor(next/stride);
if(!used)return 0;
if(least<0||used<least)least=used;
}
}
if(stop===end)return-1;
}
return least;
}
function solverShareFull(base,actors,size){
const full=new Uint8Array(size);
for(let state=0;state<size;state++)for(let a=0,rest=state;a<actors;a++,rest=Math.floor(rest/base))if(rest%base===base-1)full[state]|=1<<a;
return full;
}
const solverWeakTable=()=>new WeakMap();
const solverShort={combo:null,search:null,table:null};
const solverGroupHeads=instances=>instances.filter((t,i)=>!i||t.groupIdx!==instances[i-1].groupIdx);
function solverGroupBounds(bounds,combo,table,need,groups,totals){
bounds.push({need,values:Int32Array.from(combo,v=>{
let most=0;
const row=table.get(v);
if(row)for(let j=2;j<row.length;j+=4)most=Math.max(most,row[j]);
return most;
})});
if(groups.filter(t=>!t.death).length>1)for(let g=0;g<groups.length;g++)
if(!groups[g].death)bounds.push({need:totals[g],values:Int32Array.from(combo,v=>v.at>0?table.get(v).high[g]:0)});
}
const solverWeaponAims=(v,sk)=>{
const eq=v.equip;
if(!eq||eq==='miss'||weaponMetaValue(eq,'falcon')||weaponMetaValue(eq,'fixedDmg')||METAL_ONLY_WEAPONS.has(eq)||v.priSwap||weaponMetaValue(eq,'pri')||actionPlus1(sk,eq))return null;
const pierce=sk.blk!==0&&solverActionAntiBlock(v);
return hex=>pierce&&MONSTER_DB[hex].s[4]>0||solverTypeMul(sk,eq,MONSTER_DB[hex],true)>1;
};
const solverNearForms=(v,hexId)=>solverGenericForm(v)?[v,...solverEquipOptions(v.id,hexId,'multiplier').map(o=>({...v,...o})),
...v.equip?[]:solverPriSwapCombos([v],hexId,false,{listed:new Map()}).map(x=>x.swapped)]:[v];
solverPartyCannotClear=(combo,search,tensionMul,fourceEls,screen)=>{
const{chars,targets,hexId}=search;
if(!screen)solverShort.table=null;
if(!chars)return false;
const opening=search.opening,near=screen==='near',solo=!screen||!!opening||near,bounds=Array.isArray(screen)&&screen,mercy=_solverGoldState&&_solverGoldState.walk&&_solverGoldState.walk.planType==='mercy_first'&&combo.length>4;
if(!bounds)for(let i=0;i<combo.length;i++)if(isSolverNonDamageRemoval(combo[i],false,mercy))return false;
if(groupTotal(targets)>1){
const lead=solverFieldMetal&&combo[0].metalFirst;
if(solverFieldMetal&&(combo.length<=4||_solverGoldState.walk.planType!=='kill_all')||!opening&&!mercy&&!lead&&combo.some(solverRandomLast))return false;
const{instances,uniqueHexes}=opening?search.fieldInfo:buildSimInstances(targets,true),gold=screen==='rank'||solverGoldFound(),lit=getFourceEls(combo,fourceEls);
let eggs=bounds?bounds.eggs:solverComboFacts(combo,'eggs'),need=solverNeedOf(instances,gold,mercy);
if(screen&&!bounds)eggs+=search.eggLimit===undefined?(opening?4:8)-combo.length:search.eggLimit;
const base=combo.length>4?3:2,extra=!eggs&&tensionMul>1,charges=eggs||+extra,stride=base**chars.length,size=stride*(1+charges);
const ceiling=!opening&&(gold?(search.goldCeiling||(search.goldCeiling=new Map())):(search.ceiling||(search.ceiling=new Map())));
if(solverGoldFound())search.ceiling=null;
const table=opening?(search.tables[charges]||(search.tables[charges]=new WeakMap())):
solverMapEntry(ceiling,lit||extra?(near?'near':screen?'all':'')+base+'|'+lit+'|'+charges+'|'+(extra?tensionMul:1):((near?16:screen?8:0)+base)*16+charges,solverWeakTable);
if(!screen&&!opening&&!eggs&&!extra&&!lit&&!solverFieldMetal)solverShort.table=table;
const totals=(base===3||opening)&&(table.totals||(table.totals=new Float64Array(targets.length))),moves=table.moves||(table.moves=[]);
const groups=totals&&(table.groups||(table.groups=solverGroupHeads(instances)));
if(totals){
const select=table.focus===undefined;
if(select)table.focus=-1;
for(let g=0;g<groups.length;g++){
const t=groups[g],cost=totals[g]=targets[g].count*t.hp-(gold?0:t.hp-t.hpLow);
if(select&&table.focus<0&&!t.metal&&(!mercy||!t.death)&&cost*2>need){table.focus=g;table.cost=cost;table.focusBest=new Float64Array(size);}
}
}
const focus=table.focusBest;
const singleBoost=lead&&charges<=1;
let count=0,killable=0,rank=5242879,least=Infinity,forced,ceilingSum=0,bonus=0;
for(let ci=0;ci<combo.length;ci++){
const action=combo[ci];
if(!(action.at>0)||solverFieldMetal&&isMetalExecutionAction(action))continue;
let choices=table.get(action),id;
if(!choices&&!opening){
const known=table.known||(table.known=new Map());
id=solverVariantId(action);choices=known.get(id);
if(choices&&bounds)table.set(action,choices);
}
if(!choices){
const list=[],high=totals?new Float64Array(totals.length):null;
let able=0,order=5242879,upper=0,extras=0;
const forms=screen&&(opening&&search.equips.get(action)||(near?solverNearForms(action,hexId):getSkillEquipOpts(action.id,hexId,'screen',action)));
if(opening)search.equips.set(action,forms);
for(let j=0;j<(forms?forms.length:1);j++){
const v=forms?forms[j]:action;
if(forms&&!opening)order=Math.min(order,solverOrder.rank(v,hexId,chars,false,true));
const sk=lookupSkill(v.id),lock=getSkillClassLock(sk),hits=SolverActionGate.hits(v),max=solverEggDamageAction(v,sk)?charges:0,anti=solverActionAntiBlock(v,sk)||!solverBlockRuleEnabled(),random=isSolverRandomTargetSkill(sk),aims=!solverFieldMetal&&sk.target==='S'&&!random&&solverWeaponAims(v,sk),
from=mercy&&!solverFieldMetal&&random&&targets[0].count===1&&targets.some((t,i)=>i&&!t.death)?1:0;
for(let a=0;a<chars.length;a++){
const actor=chars[a];
if(!solverActorMayUse(v,actor,lock,search.anyone))continue;
const step=base**a,orders=solverActionDamageOrders(v,sk,hits,actor,uniqueHexes,instances.length,lit);
for(let e=0;e<=max;e++){
const mul=e?extra?tensionMul:getTensionTier(e).mul:1;
let value=0,peak=0,direct=0;
for(let g=from;g<targets.length;g++){
const{hex,count=1}=targets[g];
if(solverFieldMetal&&groups[g].metal||mercy&&targets[g].death||!solverMayHit(v,sk,targets[g],g,anti)||aims&&!aims(hex))continue;
let top=0;
for(let i=0;i<orders.length;i++)for(let on=orders[i].dmgF?1:0;on>=0;on--){
const r=tableOf(orders,i,on)[hex];
if(!r.max&&mul>1)peak=Infinity;
if(r.hit)top=Math.max(top,(mul===1?r:solverActionDamage(sk,hex,on?lit:null,r.hit,hits,mul,actorLv(chars,null,a)))[gold?'min':'max']);
}
top=Math.min(top,MONSTER_DB[hex].s[0]);
const cap=sk.target==='A'||sk.target==='G'?count*top:top;
if(totals){
if(g===table.focus)direct=cap;
if(cap>high[g])high[g]=cap;
if(!SolverActionGate.hitRejectReason(groups[g],top))able|=1<<g;
}
peak=Math.max(peak,top);
value=sk.target==='A'?value+cap:Math.max(value,cap);
}
if(v.aoeK!==undefined&&peak!==Infinity)value=Math.min(value,v.aoeK*peak);
const key=step+e*stride;
let k=0;
if(forms)for(;k<list.length&&list[k+1]!==key;k+=4);
if(!forms||k===list.length)list.push(1<<a,key,value,direct);
else{
if(value>list[k+2])list[k+2]=value;
if(direct>list[k+3])list[k+3]=direct;
}
}
}
}
if(opening||singleBoost){
let top=0,peak=0;
for(let i=0;i<list.length;i+=4){
if(list[i+1]<stride)top=Math.max(top,list[i+2]);
else peak=Math.max(peak,list[i+2]);
}
table.need=need;
upper=top;extras=peak-top;
}
choices=Float64Array.from(list);
choices.high=high;choices.killable=able;choices.rank=order;choices.ranks=solverShareRanks(list,stride,charges);
choices.gap=choices.ranks[0].length?choices.ranks[0][1]-(choices.ranks[0][4]||0):0;
choices.upper=upper;choices.extra=extras;choices.swaps=null;
table.set(action,choices);
if(!opening)table.known.set(id,choices);
}
if(singleBoost){ceilingSum+=choices.upper;if(choices.extra>bonus)bonus=choices.extra;}
let at=count++;
while(at&&moves[at-1].gap<choices.gap)moves[at]=moves[--at];
moves[at]=choices;
if(screen&&!opening){
if(lead&&(action.earlyKill||solverRandomLast(action))){if(forced)return true;forced=action;rank=choices.rank;}
else if(!forced)rank=Math.min(rank,choices.rank);
}
if(totals&&!bounds){
killable|=choices.killable;
for(let g=0;g<totals.length;g++)totals[g]-=choices.high[g];
}
}
if(bounds){
Object.assign(bounds,{need,rows:table});
if(!eggs)solverGroupBounds(bounds,combo,table,need,groups,totals);
return false;
}
if(singleBoost&&ceilingSum+bonus<need)return true;
if(totals)for(let g=0;g<totals.length;g++){
const t=groups[g];
if(t.metal||mercy&&t.death)continue;
if(!(killable>>g&1)||totals[g]>0)return true;
}
let fixed=0;
if(search.trackMercy&&gold&&!screen&&eggs===1&&combo.length===8&&!combo.some(_actionPri)){
for(let i=0;i<combo.length;i++)if(!combo[i].at)fixed+=base**(i%4);
}
if(lead&&!combo.some(_actionPri))for(let i=0;i<4&&combo[i].metalFirst;i++)fixed+=base**i;
const lastBoost=lead&&fixed&&eggs===1&&chars.length===4&&
(screen?combo.length===7:combo.length===8&&solverEggSource(combo[4]))?1<<chars.length-1:0;
if(lastBoost&&!screen)fixed++;
if(!fixed&&!solverFieldMetal){
const share=solverShareLeast(moves,count,charges,need,focus?table.cost:0,base-1);
if(share<0)return true;
if(share!==undefined){
for(let c=solo?charges:share;c<=charges;c++){
if(solverShareFits(0,c)){
if(!solo)combo.finishRank=c*16777216+rank;
return false;
}
if(focus||solverShare.over)break;
}
if(!focus&&!solverShare.over)return true;
}
}
const full=table.full||(table.full=solverShareFull(base,chars.length,size));
const best=table.best||(table.best=new Float64Array(size)),queue=table.queue||(table.queue=new Int32Array(size));
least=solverShareReach(moves,count,need,focus?table.cost:0,fixed,size,stride,base,full,best,queue,focus||null,lastBoost,!!screen,solo);
if(least<0)return true;
if(!solo)combo.finishRank=least*16777216+rank;
return false;
}
return!!search.lone&&targets.length>0&&solverLoneCannotClear(combo,search,tensionMul,fourceEls,screen);
};
function solverLoneRank(row,gold){
const rank={row,low:1e9,most:-Infinity,gap:-1e9,kill:0,loss:Infinity};
row.forEach(p=>{
if(!p)return;
const hit=gold?p.floor:p.top,more=hit-rank.most;
rank.low=Math.min(rank.low,p.weak);rank.gap=Math.max(rank.gap,gold?p.gap:0);rank.kill=Math.max(rank.kill,gold?p.raise:p.most);
rank.loss=Math.min(more>0?Infinity:rank.loss,Math.abs(more));
if(more>0)rank.most=hit;
});
return rank;
}
const solverLoneTable=(search,two,screen,lit,mul)=>{
const{hexId,chars}=search,tables=solverMapEntry(search.cannotClear||(search.cannotClear=new Map()),two),table=solverMapEntry(solverMapEntry(tables,screen?true:lit),mul);
return v=>solverMapEntry(table,solverVariantId(v),()=>{
const row=solverSingleHitBounds(v,hexId,chars,[hexId],lit,mul,screen,0,two);
row.ranks=[false,true].map(gold=>solverLoneRank(row,gold));
return row;
});
};
function solverLoneNeeds(variants,depth,search){
const gold=+solverGoldFound(),hp=MONSTER_DB[search.hexId].s[0],low=monHpMin(hp),kill=p=>gold?p.raise:p.most;
const tables=(depth<8?[1,getTensionTier(8-depth).mul]:[1]).map(mul=>solverLoneTable(search,true,true,null,mul));
const rows=variants.map(v=>v.at>0?tables.map(table=>table(v)):[]);
return[[gold?hp:low,'most',kill],[(gold?hp-low:0)+1,'gap',p=>kill(p)-p.head]].map(([need,field,end])=>{
const base=rows.map(([row])=>row&&row.ranks[gold].most>0?row.ranks[gold][field]:-1e9),best=rows.map(list=>Math.max(-1e9,...list.flat().map(p=>p?end(p):-1e9)));
let bonus=0,shift=0;
base.forEach((x,i)=>{if(x>-1e9){bonus=Math.max(bonus,best[i]-x);shift=Math.max(shift,-x);}});
return{need:need-bonus+depth*shift,values:Int32Array.from(variants,(v,i)=>isSolverNonDamageRemoval(v)?1e8:Math.max(base[i],best[i]-bonus)+shift)};
});
}
function solverLoneCannotClear(combo,search,tensionMul,fourceEls,screen){
const{chars,hexId}=search,mon=MONSTER_DB[hexId],last=combo.length-1;
if(combo.some((v,e)=>{
if(!solverEggSource(v))return false;
const self=v.id===SKILL_ID.ためる,own=solverRoundStart(e);
if(e>=last||self&&own===solverRoundStart(last))return true;
for(let start=own;start<=last;start+=4){
let busy=0;
for(let ci=Math.max(start,e+1);ci<Math.min(start+4,last);ci++)if(!solverEggPass(combo[ci]))busy++;
if(busy>(start===own&&!self?2:3))return true;
}
return false;
}))return true;
const lit=getFourceEls(combo,fourceEls);
const mul=Math.max(tensionMul,solverOrderPower(combo,null));
const memo=search.loneWork||(search.loneWork={rows:[],ranks:[]}),table=solverLoneTable(search,last>3,screen,lit,mul);
const gold=solverGoldFound(),hp=mon.s[0],low=monHpMin(hp),need=gold?hp:low,threshold=hp-low;
const{rows,ranks}=memo;
let count=0,first=0,least=0,upper=0,gaps=0,gain=0,ordered=true;
for(let ci=0;ci<=last;ci++){
const v=combo[ci];
if(!(v.at>0))continue;
if(screen&&last===0)return solverSingleHitBounds(v,hexId,chars,[hexId],lit,mul,true,low);
const one=table(v),rank=one.ranks[+gold];
if(rank.most<0)return true;
if(one.priority)ordered=false;
least+=rank.low;upper+=rank.most;gaps+=rank.gap;gain=Math.max(gain,rank.kill-rank.most);
let at=count;
while(at&&ranks[at-1].loss<rank.loss)ranks[at]=ranks[--at];
ranks[at]=rank;
rows[count++]=one;
if(ci<4)first++;
}
if(upper+gain<need)return true;
if(!screen&&count>1){
const path=search.soloPath||(search.soloPath={rows:[]});
Object.assign(path,{combo,ordered,gold,need,threshold,low});
let i=0;
for(let slot=0;slot<combo.length;slot++)if(combo[slot].at>0)path.rows[slot]=rows[i++];
}
const solo=last<4,all=(1<<chars.length)-1,late=solo?0:count-first-1;
let fin,room,other;
const match=(i,used,twice,early,late,chip,sum,gap)=>{
if(i===count)return true;
if(i===fin)return match(i+1,used,twice,early,late,chip,sum,gap);
const rank=ranks[i];
for(let a=0;a<chars.length;a++){
const p=rank.row[a],bit=1<<a,again=used&bit,lead=again||!(other&bit);
if(!p||again&&(!late||!(other&bit&~twice))||lead&&!early)continue;
const hit=gold?p.floor:p.top,c=chip+p.weak-rank.low,h=sum+hit-rank.most,g=gap+(gold?p.gap:0)-rank.gap;
if(c<room&&h>=need&&g>need-room&&match(i+1,used|bit,again?twice|bit:twice,lead?early-1:early,again?late-1:late,c,h,g))return true;
}
return false;
};
for(fin=0;fin<count;fin++){
const rank=ranks[fin],chip=least-rank.low;
for(let a=ordered?last%4:0;a<chars.length;a++){
const p=rank.row[a],kill=p&&(gold?p.raise:p.most);
if(!(kill>threshold))continue;
const sum=upper-rank.most+kill,gap=gaps-rank.gap+kill;
room=low-p.head;
if(chip>=room||sum<need||gap<=need-room||gold&&kill<=need-room)continue;
other=ordered?(1<<a)-1:all^1<<a;
if(match(0,solo?all^other:0,0,solo?0:first,late,chip,sum,gap))return false;
}
}
return true;
}
{const base=solverPartyCannotClear,list=[];
solverPartyCannotClear=(combo,search,tensionMul,fourceEls,screen)=>{
const short=base(combo,search,tensionMul,fourceEls,screen);
if(!screen){solverShort.combo=short&&solverShort.table?combo:null;solverShort.search=search;}
return short;
};
solverSwapShort=(combo,i,key,make)=>{
const{table,search}=solverShort,v=combo[i];
if(solverShort.combo!==combo)return false;
const own=table.get(v)||table.known.get(solverVariantId(v)),swap=solverMapEntry(own.swaps||(own.swaps=new Map()),key,()=>({action:make(v,key),worse:null}));
if(swap.worse)return true;
list.length=0;
for(let j=0;j<combo.length;j++)list.push(j===i?swap.action:combo[j]);
const short=base(list,search,1,null),to=swap.worse===null&&table.known.get(solverVariantId(swap.action));
solverShort.table=table;
if(to)swap.worse=!(to.killable&~own.killable)&&!(to.high&&to.high.some((x,g)=>x>own.high[g]))&&solverRowWorse(to,own);
return short;
};
function solverRowWorse(to,own){
for(let j=0;j<to.length;j+=4){
let k=0;
while(k<own.length&&own[k+1]!==to[j+1])k+=4;
if(!(to[j+2]<=own[k+2]&&to[j+3]<=own[k+3]))return false;
}
return true;
}}
function solverSearchCapped(stop){if(stop)_solverSearchIncomplete=_solverSearchLimited=true;return stop;}
function solverPriceValue(ranks,prices,pick){
let most=0;
if(pick)pick[0]=-1;
for(let e=0;e<ranks.length;e++)for(let k=0;k<ranks[e].length;k+=3){
const x=ranks[e][k+1]-prices[ranks[e][k]]-prices[4]*e;
if(x>most){most=x;if(pick){pick[0]=ranks[e][k];pick[1]=e;}}
}
return most;
}
function solverSharePrices(search,target,depth,opts,{rows,need,eggs}){
const width=target+1,ways=new Float64Array(width*(depth+1));
ways[0]=1;
for(let i=0;i<search.late;i++)for(let cost=search.variants[i].at,k=width+cost;k<ways.length;k++)if(k%width>=cost)ways[k]+=ways[k-width-cost];
if(ways[ways.length-1]<100000)return[];
const samples=[],offers=[],picked=[],pick=[0,0],total=prices=>{let sum=prices[4]*eggs;for(let a=0;a<4;a++)sum+=2*prices[a];return sum;};
const cuts=(prices,moves)=>moves.reduce((sum,row)=>sum+Math.ceil(solverPriceValue(row.ranks,prices)),total(prices))<need;
for(let root=0,step=Math.ceil(search.late/32);root<search.late;root+=step){
let take=0;
walkSolverATCombos(search,target,depth,c=>{take++;samples.push(c.map(v=>rows.get(v)));},()=>take>=4,root,opts,true);
}
for(const moves of samples){
if(offers.some(prices=>cuts(prices,moves)))continue;
const share=solverShareLeast(moves,depth,eggs,need,0,2);
if(share===undefined||share>=0&&(solverShareFits(0,eggs)||solverShare.over))continue;
let prices=new Float64Array(5),least=Infinity,best=null;
for(let t=0;t<120;t++){
const spare=new Float64Array(5).fill(2);
spare[4]=eggs;
let sum=total(prices);
for(const row of moves){
sum+=solverPriceValue(row.ranks,prices,pick);
if(pick[0]>=0){spare[pick[0]]--;spare[4]-=pick[1];}
}
if(sum<least){least=sum;best=prices.map(Math.round);}
const size=Math.hypot(...spare);
if(!size)break;
prices=prices.map((x,k)=>Math.max(0,x-200/(1+t/10)*spare[k]/size));
}
if(cuts(best,moves))offers.push(best);
}
let left=samples;
while(offers.length&&picked.length<3){
let top=null,most=0;
for(const prices of offers){
let n=0;
for(const moves of left)if(cuts(prices,moves))n++;
if(n>most){most=n;top=prices;}
}
if(!top)break;
picked.push(top);
left=left.filter(moves=>!cuts(top,moves));
}
return picked.map(prices=>({need:need-total(prices),values:Int32Array.from(search.variants,v=>{const row=rows.get(v);return row?Math.ceil(solverPriceValue(row.ranks,prices)):0;})}));
}
solverPartyOpts=(search,target,depth,opts,party)=>{
const eggs=7-depth;
const priced=!!party&&party.shareCut&&depth>4&&party.lost>=2000;
if(party&&(!eggs||priced||party.lone)){
const width=target+1,span=width*(depth+1),upper=b=>{
const upper=b.upper=new Int32Array((search.late+1)*span);
b.span=span;b.width=width;
for(let i=search.late-1;i>=0;i--){
const base=i*span,cost=search.variants[i].at;
upper.copyWithin(base,base+span,base+2*span);
for(let n=1;n<=depth;n++)for(let k=base+n*width+cost,end=base+(n+1)*width;k<end;k++)
upper[k]=Math.max(upper[k],upper[k-width-cost]+b.values[i]);
}
return b;
};
if(party.lone)return{...opts,needs:(opts.needs||[]).concat(solverLoneNeeds(search.variants,depth,party).map(upper))};
const bounds=Object.assign([],{eggs});
solverPartyCannotClear(search.variants,party,1,null,bounds);
if(!eggs)opts={...opts,needs:opts.needs.concat(bounds.map(upper))};
const prices=priced&&bounds.rows?solverSharePrices(search,target,depth,opts,bounds):[];
if(prices.length)opts={...opts,needs:(opts.needs||[]).concat(prices.map(upper))};
}
const within=party&&party.layer&&!opts.within&&solverLiveWalk(search,target,depth,party);
return within?{...opts,within}:opts;
};
function solverLiveWalk({variants,late,sequence},target,depth,party){
const{layer:{walk,round,slots},chars}=party,usable=v=>v.at>0&&chars.some(c=>solverActorMayUse(v,c,getSkillClassLock(v)));
if(depth!==slots||depth<5||!solverGoldFound()||!window._solverSolvable||!chars||chars.length!==4)return null;
const order=sequence?sequence.slice(0,late):Array.from({length:late},(x,i)=>i),seats=new Map(order.map((i,k)=>[variants[i],k]));
const counts=Array.from({length:depth+1},()=>new Float64Array(target+1)),heads=[],tails=[],from=party.tried;
counts[0][0]=1;
for(let i=late-1;i>=0;i--){
const v=variants[i],old=counts[depth][target];
if(usable(v))for(let n=1;n<=depth;n++)for(let at=v.at;at<=target;at++)counts[n][at]+=counts[n-1][at-v.at];
heads[i]=counts[depth][target]-old;tails[i]=counts[depth-2].slice();
}
const total=counts[depth][target];
if(total<SOLVER_LIVE_LEAST)return null;
let done=0,root=0,next=0,judge,live;
return Object.assign((combo,n)=>{
if(live){
let code=0;
for(const v of combo)code+=live.codes.get(v);
return live.has(code);
}
if(n===2&&judge!==null){
const at=seats.get(combo[0]),end=seats.get(combo[1]);
if(at<root){judge=null;return true;}
if(at!==root){for(done=0,next=0;next<at;next++)done+=heads[order[next]];root=at;next=0;}
for(;next<end;next++){const i=order[next],rest=target-combo[0].at-variants[i].at;if(i>=order[root]&&rest>=0&&usable(variants[i]))done+=tails[i][rest];}
const tried=party.tried-from,left=done&&tried/done*(total-done);
if(tried>=2000&&left>=SOLVER_LIVE_LEAST){
if(!judge)judge=solverLiveClasses(variants.filter(usable),target,depth,party);
live=judge&&judge(left/8);
}
}
return true;
},{past:solverNone});
}
function solverLiveClasses(list,target,depth,party){
const{layer:{walk,round},bat}=party,slots=solverSlotState(party),context={walk,assignmentSearch:party,multiPlayer:solverMultiPlayerEnabled(),bat:bat-target},base=4*round-4;
const kinds=[...new Set(list.map(v=>solverSlotKind(v,slots,party)))];
if(slots.field.length>5||kinds.includes(null))return null;
const codes=new Map(kinds.map(k=>[k,Math.floor(Math.abs(Math.sin(k.no))*2**46)])),live=Object.assign(new Set(),{codes}),families=new Map();
for(const v of list)codes.set(v,codes.get(solverSlotKind(v,slots,party)));
for(const k of kinds.sort((a,b)=>b.at-a.at))solverMapEntry(families,k.family,()=>[]).push(k);
const nodeOf=list=>solverKept.kind(slots,'併'+list.map(k=>k.no),()=>({list,at:0,max:list[0].at,min:list[list.length-1].at}));
const form=node=>node.form||(node.form=solverSlotJoin([].concat(...node.list.map(k=>[].concat(...k.list.map(a=>a.forms||a)))),slots,party));
const fitted=parts=>{
for(let i=0;i<parts.length;i++){
const[node,k]=parts[i];
let from=target+node.max,to=target+node.min;
for(const[{min,max},k]of parts){from-=k*max;to-=k*min;}
const list=node.list.filter(({at})=>at>=from&&at<=to);
if(!list.length)return null;
if(list.length===node.list.length)continue;
parts=parts.slice();parts[i]=[nodeOf(list),k];i=-1;
}
return parts;
};
const lost=parts=>{
const c=[].concat(...parts.map(([node,k])=>Array(k).fill(node)));
if(!solverSlotLost(solverInsertMercy(c,base),context,4*SOLVER_SLOT_STEPS,form,undefined,null))return false;
for(let at=base;depth<7&&at<Math.min(depth,base+4);at++)if(!solverBoostAll(solverInsertMercy(c,at),context,form))return false;
return true;
};
let stack=[[]],left=[depth],tried=0;
for(const list of families.values()){
const node=nodeOf(list),next=[],rest=[];
stack.forEach((parts,i)=>{for(let k=0;k<=left[i];k++){next.push(k?[...parts,[node,k]]:parts);rest.push(left[i]-k);}});
stack=next;left=rest;
}
stack=stack.filter((parts,i)=>!left[i]);
return limit=>{
while(stack.length){
if(tried>=limit||live.size>262144)return;
const parts=fitted(stack.pop());
if(!parts||++tried&&lost(parts))continue;
const wide=parts.reduce((best,p)=>p[0].list.length>1&&(!best||(p[0].max-p[0].min)*p[1]>(best[0].max-best[0].min)*best[1])?p:best,null);
if(wide){
const rest=parts.filter(p=>p!==wide),{list}=wide[0],cut=list.length>>1,a=nodeOf(list.slice(0,cut)),b=nodeOf(list.slice(cut));
for(let k=0;k<=wide[1];k++)stack.push(rest.concat(k<wide[1]?[[a,wide[1]-k]]:[],k?[[b,k]]:[]));
continue;
}
let heads=[0];
for(const[{list:[kind]},k]of parts)heads=[].concat(...Array.from({length:k+1},(x,i)=>heads.map(s=>s+i*codes.get(kind))));
for(const code of heads)live.add(code);
}
return live;
};
}
solverSoloStep=(combo,search,visit,chars)=>{
const solo=!visit&&search.lone&&search.soloPath;
return solo&&((source,pos,chip,total)=>{
if(solo.combo!==combo)return true;
const size=chars.length,end=combo.length;
const row=solo.rows[source],last=pos+1===end;
const lo=solo.ordered?pos%4:0,hi=solo.ordered?Math.min(size,lo+1+Math.max(0,solverRoundStart(pos)+4-end)):size;
let low=Infinity,high=0;
for(let a=lo;a<hi;a++){
const x=row[a];
if(!x)continue;
if(last){
const kill=solo.gold?x.raise:x.most;
if(chip+x.head<solo.low&&kill>solo.threshold&&total+kill>=solo.need){low=0;break;}
}else{low=Math.min(low,x.weak);high=Math.max(high,solo.gold?x.floor:x.top);}
}
if(chip+low>=solo.low)return false;
solo.spent=chip+low;
solo.damage=total+high;
return solo;
});
};
solverAssignVisitor=(score,search,combo,tensionMul,fourceEls,field,entry)=>{
if(solverFieldMetal||!search.byTension)return score;
const{targets,chars}=search,n=combo.length,eggs=combo.some(solverEggSource),shared=tensionMul===1&&!eggs;
if(!shared&&!(n%4)&&!combo.some(_actionPri))return score;
const pri=combo.map(v=>!!(v.priSwap||weaponMetaValue(v.equip,'pri'))),codes=[],whole=new Map(),spans=[],prefixes=[];
prefixes[n]='';
let classes,memo;
const note=(L,kills)=>{
const len=spans[L]||n;
(len<n?memo:whole).set(prefixes[len]+codes[len-1],{last:Number.isInteger(L)?L:Infinity,kills:[...kills]});
};
return assign=>{
if(!classes){
const segs=solverComboFacts(combo,search.forms,false).sig.split('\x1e'),lit=getFourceEls(combo,fourceEls);
const actions=solverMapEntry(solverMapEntry(search.actorInputs||(search.actorInputs=new Map()),lit),shared);
classes=combo.map((v,ci)=>solverMapEntry(actions,segs[ci],()=>{
const sk=lookupSkill(v.id),hexes=search.uniqueHexes||(search.uniqueHexes=buildSimInstances(targets,'hexes')),first=new Map();
const level=v.id===SKILL_ID.みのがす||!shared&&v.at>0&&solverEggDamageAction(v,sk),alone=v.repRoles&&hexes.some(hex=>v.repRoles[hex]!==15);
return chars.map((c,i)=>alone?i:solverMapEntry(first,JSON.stringify([v.at>0&&solverActionDamageOrders(v,sk,SolverActionGate.hits(v),c,hexes,5,lit),level?actorLv(chars,null,i):0,v.at>0&&hexes.map(hex=>solverKillerFormOK(v,hex,c.stats))]),()=>i));
}));
memo=solverMapEntry(solverMapEntry(search.prefixFails||(search.prefixFails=new Map()),fourceEls),(field&&field.stay||0)+(combo[n-1].id===SKILL_ID.みのがす?1:0));
for(let ci=0,lead=false;shared&&ci<n-1;ci++){
lead=pri[ci]||ci%4!==0&&lead;
const len=spans[ci]=lead?Math.min(solverRoundStart(ci)+4,n):ci+1;
if(len<n)prefixes[len]=segs.slice(0,len).join('\x1e')+'\x1d';
}
}
let code=0,known;
for(let ci=0;ci<n;ci++)codes[ci]=code=code*(3*chars.length)+3*classes[ci][assign[ci]]+(pri[ci]?solverOutrunsLater(assign,ci,chars)?1:2:0);
if(eggs)codes[n-1]=code+'|'+solverEggReachKey(combo,assign,chars);
for(let len=1;len<=n&&!known;len++)if(prefixes[len]!==undefined)known=(len<n?memo:whole).get(prefixes[len]+codes[len-1]);
if(!known)return score(assign,note);
if(entry.kills)for(const i of known.kills)entry.kills.add(i);
entry.last=Math.max(entry.last,known.last);
return known.last;
};
};
solverFinisherScreen=(search,fin,chips,freeCI)=>{
const{killTargets,chars,mercyLv}=search;
const dmgOf=(v,i)=>{
const sk=lookupSkill(v.id),hits=SolverActionGate.hits(v),plus1Eff=actionPlus1(sk,v.equip),out={};
for(const t of killTargets){
let mn=0,mx=0,pre=null;
for(const c of chars){
const r=calcSkillDamage(sk,c.stats,t.hex,null,plus1Eff,v.equip);
if(!r)continue;
if(r.min>mn)mn=r.min;
if(r.max>mx)mx=r.max;
if(r.pre)pre={min:Math.max(pre?pre.min:0,r.pre.min),max:Math.max(pre?pre.max:0,r.pre.max)};
}
out[t.hex]=i===undefined?{min:mn,max:mx,pre,plus1Eff,hits}:solverActionDamage(sk,t.hex,null,{min:mn,max:mx,pre,plus1Eff},hits,1);
}
return out;
};
const nG=killTargets.length,finSk=lookupSkill(fin.id),finD=dmgOf(fin),chipD=chips.map(dmgOf);
return tier=>{
const need=[],cap=[];
const feasible=killTargets.every((t,g)=>{
const H=MONSTER_DB[t.hex].s[0],fd=finD[t.hex];
need[g]=Math.max(0,H-solverActionDamage(finSk,t.hex,null,fd,fd.hits,tier.mul,mercyLv).min);
cap[g]=monHpMin(H)-1;
return!(need[g]>0&&t.count>1)&&!(need[g]>cap[g]);
});
if(!feasible)return null;
const baseMin=Array(nG).fill(0),baseMax=Array(nG).fill(0);
chips.forEach((c,ci)=>{
if(freeCI.includes(ci))return;
const g=c.tgtGroup,d=chipD[ci][killTargets[g].hex];
baseMin[g]+=d.min;baseMax[g]+=d.max;
});
const lows=freeCI.map(ci=>killTargets.map(t=>chipD[ci][t.hex].min)),highs=freeCI.map(ci=>killTargets.map(t=>chipD[ci][t.hex].max)),minS=new Float64Array(nG),maxS=new Float64Array(nG);
return idxs=>{
for(let g=0;g<nG;g++){minS[g]=baseMin[g];maxS[g]=baseMax[g];}
for(let k=0;k<lows.length;k++){const g=idxs[k];minS[g]+=lows[k][g];maxS[g]+=highs[k][g];}
for(let g=0;g<nG;g++)if(minS[g]<need[g]||maxS[g]>cap[g])return false;
return true;
};
};
};
solverAssignmentRow=(combo,search,tensionMul,fourceEls,field,goldOnly)=>{
if(solverFieldMetal)return solverCandidateStructureOK(combo,{targets:search.targets,chars:search.chars})&&searchSolverAssignments(search,combo,tensionMul,fourceEls,null,field);
const{forms,byTension}=search;
const results=solverMapEntry(solverMapEntry(byTension,tensionMul),fourceEls);
const sig=solverComboFacts(combo,forms,false).sig;
let row=results.get(sig);
if(row===undefined){
const gate={};
let last,kills,pruned=!solverCandidateStructureOK(combo,{targets:search.targets,chars:search.chars},gate);
if(pruned){
last=gate.rejectLast;
}else{
last=solverGenericCounterpartKeys(combo,sig,solverComboFacts(combo,forms).slots,results,goldOnly);
pruned=last!==Infinity;
}
if(!pruned){
const result=searchSolverAssignments(search,combo,tensionMul,fourceEls,null,field);
if(result.best||result.resume)row=result;
else{last=result.last;kills=result.kills;}
}
if(!row){
row=(Number.isFinite(last)?last+1:15)+(pruned?0:16);
let place=32;
if(kills)for(const i of kills){row+=(i+1)*place;place*=16;}
}
if(!field||!field.last||!goldOnly||typeof row!=='number'||Number.isFinite(last))results.set(sig,row);
}
if(typeof row==='number'){
if(raceMulKills&&raceMulKills.c===combo)for(let k=Math.floor(row/32);k;k=Math.floor(k/16))raceMulKills.k.add(k%16-1);
return null;
}
return row;
};
let solverProof=null;
function solverProofTag(kind,which){const g=_solverGoldState;let goldAt=0;if(g&&g.gold)goldAt=g.goldAt||(g.goldAt=g.below?'B':'A');return[kind,goldAt,+!!(g&&g.below),+!!(g&&g.orange),which].join('|');}
function solverPaused(){return!!solverProof&&Date.now()>solverProof.until&&(solverProof.pause=true);}
function solverProofAsk(work,tag,self,peek,carry){
const{inbox,wanted,need}=solverProof;
if(peek&&self&&!inbox.size)return true;
const{remote,key,combo,hist}=work;
let id=[remote.id,key,hist.length,tag].join('\x1e');
if(inbox.size&&tag[0]==='P'&&tag[2]!=='0'&&!inbox.has(id)){
const before=tag[0]+'|0'+tag.slice(3),older=id.slice(0,-tag.length)+before;
if(inbox.has(older)){tag=before;id=older;}
}
let got=inbox.get(id);
if(got){if(!peek)inbox.delete(id);}
else if(!wanted.has(id)){
if(peek&&self&&got===undefined)return true;
const task=got===null?{id}:{id,ctx:remote.id,spec:remote.spec,key,combo,hist,tag,carry};
if(self&&got===undefined)got=solverProveSelf(task);
else{if(got===undefined){inbox.set(id,null);if(solverProof.open!==undefined)solverProof.open++;}wanted.add(id);need.push(task);}
}
if(got&&!peek){work.hist=hist.concat(tag);solverSearchFlags(got);}
return got;
}
function solverCarryOf(found){
const s=found.state;
if(!s||!s.raw||(s.accept&&s.accept!==solverMercyChipPrefixOK))return null;
return{combo:found.combo,raw:s.raw,tension:s.tension,fEls:s.fEls,mercy:!!s.accept};
}
function solverRootInSpace(v,space,i){return v.at>0&&v.at<=space.target&&(!space.depths||space.depths.length>0)&&(!space.roots||space.roots[i]);}
function partitionSolverRoots(spec,state){
const{variants,sequence}=spec.order,roots=[];
const{remaining,required}=state.progress;
const turns=_solverSpare?Math.max(1,solverIndicesOf(variants,v=>v.spare).length):1;
state.spaces=spec.spaces.map(space=>{
if(spec.kmc)space.cap=space.short?Infinity:space.key==='r1'?SOLVER_SHARD_CAP:14;
const{key,depths,cap,random}=space;
const group={key,byDepth:new Map(),late:new Map(),pairs:new Map(),early:new Map(),extra:[],missing:new Set()};
const channel=(dest,depth,max,wait)=>{
const id=remaining.length;
max*=turns;
if(wait)state.progress.open++;
remaining.push(max);required.push(wait);
state.routes.push({dest,depth,max,early:dest===group.early,tag:(dest===group.byDepth||dest===group.early)&&key+'|'+depth+(dest===group.early?'|early':'')});
return id;
};
space.channels={};space.limits={};
for(const depth of depths||[null]){
const max=space.limits[depth]=depth!==null&&depth<=space.short?Infinity:cap;
group.byDepth.set(depth,[]);
space.channels[depth]=[channel(group.byDepth,depth,max,true),channel(group.late,depth,max,!!random),channel(group.pairs,depth,max,false),channel(group.early,depth,max,false)];
}
if(!depths)space.extra=channel(group.extra,null,Infinity,false);
return group;
});
for(let k=0;k<(sequence||variants).length;k++){
const i=sequence?sequence[k]:k,v=variants[i];
let used=false;
for(let j=0;j<spec.spaces.length;j++)if(solverRootInSpace(v,spec.spaces[j],i)){
state.spaces[j].missing.add(i);
used=true;
}
if(used)roots.push(i);
}
return roots;
}
solverKillAllOptions=(order,bat,round2Cost,canRound2,stage,walk)=>{
const{variants,late}=order,search=buildSolverATSearch(order,bat,stage==='r1'||!canRound2?4:8);
const split=stage==='r2'&&walk.sweep&&_solverUseStats;
if(split&&walk.nextDepth===undefined)walk.nextDepth=6;
const spaces=solverRoundSpaces(bat,round2Cost,canRound2,stage,(key,target,round,min,max)=>{
if(split){if(walk.nextDepth)max=5;else min=6;}
const roots=variants.map(()=>false),depths=[];
for(let depth=min;depth<=max;depth++){
let reachable=false;
for(let i=0;i<late;i++){
const rest=target-variants[i].at;
if(search.reachesDepth(i,rest,depth-1,depth-1,true))roots[i]=reachable=true;
}
if(reachable)depths.push(depth);
}
if(stage==='r1'&&canRound2&&!solverFieldMetal&&order.sequence&&depths[0]>2&&!walk.killTargets[0].death){
const defense=solverStatMin('atk',null,true)*SOLVER_DEF_RATIOS[0];
const shortList=walk.killTargets.every(t=>!t.death&&!MONSTER_DB[t.hex].s[4])&&roots.reduce((n,open)=>n+open,0)<=SOLVER_SHARD_CAP;
let sweep=shortList&&walk.killTargets.every(t=>MONSTER_DB[t.hex].s[2]>=defense&&(t.hex===walk.killTargets[0].hex||solverHexImmune(t.hex)));
const fullOrder=!sweep&&shortList&&_solverUseStats&&walk.T>1&&depths[0]===4&&roots.some((open,i)=>open&&variants[i].id===SKILL_ID.しっぷうづき);
if(sweep&&_solverUseStats){
const strength=solverStatMin('str',null,true);
sweep=readCharStatsFromDom().some(c=>c.stats.str>=strength);
}
if(sweep||fullOrder)walk.sweep=true;
}
const short=walk.sweep&&stage==='r1'?4:split&&walk.nextDepth?5:depths[0]<=2?2:0;
return{key,target,depths,roots,short,cap:SOLVER_SHARD_CAP};
});
const ranked=!_solverUseStats&&!solverFieldMetal&&stage==='r2'&&solverGoldFound()&&!_solverGoldState.below&&spaces.every(s=>s.depths.every(d=>d>=7));
if(ranked)for(const s of spaces)s.cap=Infinity;
const pruning=_solverUseStats&&!solverFieldMetal&&stage==='r1'&&spaces[0].depths.some(n=>n>2)
?solverWalkPruning(variants,walk,true,bat,ranked,{search,slots:4}):null;
return{bat,order,table:search.table,walk,ranked,pruning,...solverApplyBuildContext(),spaces};
};
solverKmcTailOf=(spec)=>{
const state=_solverDmgCache.search,context=JSON.stringify([spec.bat,spec.T,spec.postAlive,spec.maxPostAlive,spec.round2Cost,spec.canRound2,spec.hexId,spec.tailShape.groupCounts,solverApplyBuildContext(),solverBlockRuleEnabled(),solverMultiPlayerEnabled(),DISPLAY_LANG]);
if(state.kmcTailContext!==context){
state.kmcTailContext=context;
state.kmcTailShape={...spec.tailShape,atLimits:{bat:spec.bat,slots:(spec.canRound2?8:4)-2}};
}
return state.kmcTailShape;
};
solverMercyLimitsOf=(options,round,target,slots)=>{
const limits=options.depth&&options.mercyAT;
const priority=!!(limits&&!solverUseStatsEnabled()&&solverGoldFound()&&!_solverGoldState.below);
if(limits){
if(!limits[round]||limits[round].priority!==priority)limits[round]={bat:target,slots,priority};
limits.screen=options.depth>4&&limits.search;
const walk=options.walk;
if(limits.search)limits.search.layer={walk,round,slots:options.depth};
if(walk.blockMercy&&options.depth>4&&
walk.mercyCertain.every((ok,i)=>ok===(walk.killTargets[i].death>0))){
const free=7-options.depth;
limits.clear=solverWalkPruning([],walk,true,options.bat,priority,{band:true,raw:true,boost:free&&getTensionTier(free).mul});
limits.same=target===options.bat;
}
if(limits.search)limits.search.shareCut=!limits.clear;
}
return limits;
};
const solverTried=new WeakMap();
function solverTriedLimit(spec,space,depth){
const key=space.key+'|'+depth,ends=spec.tried&&spec.tried.has(key)?[key,key+'|early'].map(key=>spec.tried.get(key)).filter(Boolean):[];
if(!ends.length)return null;
const{variants,sequence}=spec.order;
const{seat,index,larger,turns,top}=spec.seats||(spec.seats=(()=>{
const seat=[],index=new Map(),larger=new Map();
(sequence||variants).forEach((i,k)=>seat[sequence?i:k]=k);
variants.forEach((v,i)=>{
if(v.spare)return;
index.set(v,i);index.set(solverVariantId(v),i);
if(v.repRoles)solverMapEntry(larger,v.at+'|'+v.hits,Array).push(i);
});
return{seat,index,larger,turns:Math.max(...[...larger.values()].map(list=>list.length)),top:Math.max(...[...larger.values()].flat())};
})());
const of=v=>solverMapEntry(index,v,()=>v.spare?larger.get(v.at+'|'+v.hits):index.get(solverVariantId(v)));
const deep=spec.kmc&&!spec.maxPostAlive&&space.hiLen>4&&Number.isFinite(space.cap),byIndex=(a,b)=>a-b;
const lasts=ends.map(end=>{
const cut=end.findIndex(v=>v.id===SKILL_ID.みのがす);
return(cut<0?end:end.slice(0,cut)).filter(v=>v.at>0).map(of).sort(byIndex).map(i=>seat[i]);
});
const own=[],swapped=[],back=[];
const most=(combo,head)=>{
own.length=swapped.length=0;
let room=-1;
for(const v of combo){
if(v.id===SKILL_ID.みのがす)break;
if(v.at>0)(v.spare?swapped:own).push(of(v));
}
own.sort(byIndex);
const swaps=swapped.length,count=own.length+swaps;
back.length=swaps;
for(const last of lasts)next:for(let k=0;k<turns;k++){
for(let n=0;n<swaps;n++)back[n]=swapped[n][Math.min(k,swapped[n].length-1)];
if(swaps>1)back.sort(byIndex);
for(let n=0,a=0,b=0;n<count;n++){
let i;
if(b<swaps&&!(a<own.length&&own[a]<=back[b])){
if(head!==undefined&&a>=own.length)return Infinity;
i=back[b++];
}else i=own[a++];
if(seat[i]!==last[n]){if(seat[i]>last[n])continue next;return Infinity;}
if(deep&&!n){
const size=head||count;
if(size!==last.length){if(size>last.length)continue next;return Infinity;}
}
}
room=Math.max(room,count<last.length?last[count]:Infinity);
}
return room;
};
const within=(combo,head)=>most(combo,head)>=0;
within.past=combo=>{
const room=most(combo);
return i=>i>top&&seat[i]>room;
};
within.root=v=>lasts.some(last=>v.spare?variants.some((u,k)=>k<=top&&!u.spare&&seat[k]<=last[0]):seat[of(v)]<=last[0]);
return within;
}
function solverShardBatch(chunks,space,depth,{combos,finishers,pairs,early,extra}){
const[main,late,paired,race]=space.channels[depth];
if(combos.length)chunks.push([main,combos]);
if(finishers.length)chunks.push([late,finishers]);
if(pairs.length)chunks.push([paired,pairs]);
if(early&&early.length)chunks.push([race,early]);
if(extra&&extra.length)chunks.push([space.extra,extra]);
}
function buildSolverShardPayload(spec,roots){
return solverApplyBuildContext(spec,()=>{
const{kmc,table}=spec,chunks=[],search=solverMapEntry(_solverDmgCache.search.shards,spec,()=>{
const s=buildSolverATSearch(spec.order,spec.bat,table.maxSlots,table);
s.once=solverOnceMap(s.variants);
if(spec.pruning){
s.pruning=spec.pruning;
const targets=spec.walk.killTargets,hexId=targets[0].hex,f=spec.spaces[0].depths.includes(3)&&pickBestFource(hexId);
const chars=readCharStatsFromDom(),force=getFourceEls(f),panel={opening:true,anyone:!_solverSpare,killTargets:targets,targets,hexId,chars,fieldInfo:buildSimInstances(targets,true),tables:[],equips:new WeakMap()};
const rows=[new Map(),new Map(),new Map()],slots=[],pick=[],pri=[];
let field,n,early,skipped;
const walk=(k,alive,used,state,egg,swap)=>{
if(k===n)return!swap||!swap.action.priSwap||solverWeaponPurposeOK(swap.action,null,[],null,pick,swap.ci,chars);
for(let i=0;i<n;i++)if(!(used>>i&1))for(const form of slots[i]){
const{moves}=form,p=pri[k]=moves.priority;
if(form.swap&&swap||k&&p>pri[k-1]||form.egg&&!egg||egg&&k+1===n&&!form.egg)continue;
if(form.last&&k+1<n&&!early){skipped=true;continue;}
for(let a=k&&p===pri[k-1]?pick[k-1]+1:0;a<chars.length;a++){
if(!moves[a]||!p&&chars.length-a<n-k)continue;
const next=solverActorSlotOK(chars[a].job,null,k,a,pri,state);
if(next<0)continue;
const reach=solverStructureBounds(alive,k+1,moves[a],false,field);
if(!reach)continue;
pick[k]=a;
if(form.swap)form.ci=k;
if(walk(k+1,reach,used|1<<i,next,egg&&!form.egg,form.swap?form:swap))return true;
}
}
return false;
};
s.screen=combo=>{
n=combo.length;
const bounds=panel.tables[4-n];
if(bounds){
let total=0,bonus=0;
for(let i=0;i<n;i++){
const c=bounds.get(combo[i]);
if(!c){total=Infinity;break;}
total+=c.upper;
if(c.extra>bonus)bonus=c.extra;
}
if(total+bonus<bounds.need)return false;
}
if(solverPartyCannotClear(combo,panel,1,n<4?force:null,true))return false;
for(const v of combo)if(isSolverNonDamageRemoval(v))return true;
pick.length=n;early=skipped=false;
for(let turn=0,modes=n===4?1:force?3:2;turn<modes||skipped&&turn<modes*2;turn++){
const mode=turn%modes,cache=rows[mode];
early=turn>=modes;
for(let i=0;i<n;i++){
const v=combo[i];
let row=cache.get(v);
if(!row){
row=[];
const forms=mode&&rows[0].get(v);
const choices=mode?forms:panel.equips.get(v);
for(const choice of choices){
const action=mode?choice.action:choice;
if(mode===2&&_actionPri(action))continue;
if(mode===1&&!solverEggDamageAction(action))continue;
const f=solverAssignmentField([action],panel,mode===1?getTensionTier(1).mul:1,mode===2?force:null);
row.push({moves:f.actors[0],action,egg:mode===1,swap:action.priSwap||action.id!==v.id,last:weaponMetaValue(action.equip,'wmul')});
cache.field=f;
}
if(mode===1)row.push(...forms);
cache.set(v,row);
}
slots[i]=row;
}
field=cache.field;
if(!field)continue;
field.last=n;
if(walk(0,field.start,0,0,mode===1,null))return early?2:1;
}
return 0;
};
}else if(!kmc||spec.useStats)s.pruning=solverWalkPruning(s.variants,spec.walk,true,spec.bat,spec.ranked,spec.spaces.length===1&&spec.spaces[0].key==='r1'&&(!kmc||!spec.maxPostAlive)?{search:s,slots:table.maxSlots}:null);
if(!s.screen&&spec.useStats&&!kmc&&!solverFieldMetal&&spec.walk&&spec.walk.T>1&&spec.walk.planType==='kill_all'&&
(spec.walk.nextDepth||solverBlockRuleEnabled()&&spec.walk.killTargets.every(t=>!t.death&&MONSTER_DB[t.hex].s[4]>0))){
const targets=spec.walk.killTargets;
s.panel={targets,killTargets:targets,hexId:targets[0].hex,chars:readCharStatsFromDom(),anyone:!_solverSpare};
if(spec.walk.nextDepth)s.panel.eggLimit=makeEggOnPrefix(null,{length:spec.walk.nextDepth-1},-1,8).length;
}
return s;
});
for(const space of spec.spaces){
for(const root of roots){
if(!solverRootInSpace(search.variants[root],space,root))continue;
if(kmc){
space.within=solverTriedLimit(spec,space,null);
if(!space.within||space.within.root(search.variants[root]))solverShardBatch(chunks,space,null,buildKmcRootSpace(spec,space,root,search));
}
else for(const depth of space.depths){
const combos=[],pairs=[],early=[],{pruning}=search,cap=space.limits[depth];
const within=solverTriedLimit(spec,space,depth);
if(within&&!within.root(search.variants[root]))continue;
const levels=spec.walk.splitKill&&pruning.finish&&pruning.finish.blocked&&(pruning.levels||(pruning.levels=new Map()));
const ranked=search.panel&&spec.walk.nextDepth;
const finish=!spec.pruning&&depth>4&&(depth===8?pruning.finish:
levels&&solverMapEntry(levels,depth,()=>solverWalkPruning([],spec.walk,true,spec.bat,false,{boost:getTensionTier(8-depth).mul})));
if(finish&&finish.blocked){
const first=search.variants[root];
if(solverFinishMove(finish,first).impossible)continue;
finish.early=!search.once;
pruning.finishGate=finish;
}
walkSolverATCombos(search,space.target,depth,(combo,state,pair,shared)=>{
if(within&&!within(combo))return;
const form=search.screen&&depth>2?search.screen(combo):1;
if(!form||form===2&&solverSearchCapped(early.length>=cap))return;
if(ranked)combo.finishRank=undefined;
if(search.panel&&depth>4&&(!ranked||solverPartyCannotClear(combo,search.panel,1,null,'rank'))){
if(solverPartyCannotClear(combo,search.panel,1,null,true))return;
if(ranked)combo.finishRank=Infinity;
}
const rank=finish&&solverFinishRank(finish,combo,space.target===spec.bat);
if(rank===Infinity)return;
const kept=shared&&!finish?combo:combo.slice();
if(ranked)kept.finishRank=combo.finishRank;
else if(finish)kept.finishRank=rank;
(form===2?early:pair?pairs:combos).push(kept);
},(pair,held=0)=>{
if(pair&&depth<=4)return true;
if(!solverSearchCapped((pair?pairs:combos).length+held>cap))return false;
if(held>cap&&finish&&finish.blocked)finish.early=true;
return true;
},root,within?{...pruning,within}:pruning);
if(finish&&finish.blocked)pruning.finishGate=null;
const k=combos.findIndex(c=>isSolverRandomTargetSkill(lookupSkill(c[c.length-1].id)));
solverShardBatch(chunks,space,depth,{combos,finishers:k<0?[]:combos.splice(k),pairs,early});
}
}
}
return{chunks,report:{roots,...solverSearchFlags()}};
});
}
function mergeSolverShardPayloads(state,progress){
for(const report of progress.reports){
if(report.incomplete)state.incomplete=true;
if(report.limited)state.limited=true;
for(const{missing}of state.spaces)for(const root of report.roots)missing.delete(root);
}
for(const[id,parts]of progress.parts){
const{dest,depth,max,early,tag}=state.routes[id];
const out=Array.isArray(dest)?dest:solverMapEntry(dest,depth,Array);
for(const chunk of parts){
const take=Math.min(max-out.length,chunk.length);
if(take<chunk.length)state.incomplete=state.limited=true;
for(let i=0;i<take;i++)out.push(chunk[i]);
}
if(tag&&state.tried&&out.length&&(early||out.length>=max))state.tried.set(tag,out[out.length-1]);
}
const missing=state.spaces.some(s=>s.missing.size);
if(!progress.open&&missing)state.incomplete=state.limited=true;
const merged={incomplete:state.incomplete||missing,limited:!!state.limited};
for(const{key,byDepth,late,pairs,early,extra}of state.spaces)merged[key]=[...byDepth.values(),...late.values(),extra,...pairs.values(),...early.values()].flat();
return merged;
}
const _solverRoundPrepared=new WeakMap();
let solverLocalKmc=false;
solverPlanPayload=(options,killAll,stage)=>{
const latest=options._round2&&_solverRoundPrepared.get(options.walk);
if(latest)options.prepared=latest;
const{walk:{isMetal,T},_round2,prepared,deferKillAll}=options;
if(options.layer&&options.layer===options.walk.nextDepth)options.walk.nextDepth=0;
else if(prepared&&(_round2?'r2a':'r1')in prepared)return prepared;
if(killAll&&(isMetal||T<=1))return prepared;
if(!_round2&&_solverGoldState&&_solverGoldState.onlySecond)return{r1:[]};
const spec=solverRoundOptions(options,stage);
const progress={open:0,remaining:[],required:[],parts:new Map(),reports:[]};
const state={progress,routes:[],incomplete:false,limited:false},roots=partitionSolverRoots(spec,state);
if(_solverSpare)spec.tried=solverTried.get(options.source);
else state.tried=solverMapEntry(solverTried,options.walk);
const local=spec.kmc&&!spec.fieldMetal&&(_round2?solverLocalKmc&&!spec.common:spec.spaces[0].short||roots.length===1);
if(deferKillAll&&roots.length&&!local){
_solverGoldState.shards=state;
spec.found={gold:solverGoldFound(),below:!!_solverGoldState.below,walk:spec.walk};
const kind=killAll?'killAll':'kmc';
window._solverNeedsKillAll={kind,stage,spec,roots,progress,grouped:!spec.kmc&&!!spec.spaces[0].short};
return false;
}
for(const root of roots)if(solverReceiveBatch(progress,buildSolverShardPayload(spec,[root])))break;
const merged=mergeSolverShardPayloads(state,progress);
solverSearchFlags(merged);
return merged;
};
solverLayoutsDone=(state,combo,targets,layouts,reach,sure)=>{
if(sure&&reach>=0&&reach<4&&reach<combo.length-1)state.shut=reach+1;
else if(reach>=4&&reach<combo.length-1&&!combo.some((v,ci)=>ci>=4&&v.id===SKILL_ID.おうえん)){
const cover=new Set(),tops=[];
for(const[pattern,{assign,vars}]of layouts){
if(solverLayoutSure(false,vars||solverConditionVariables(combo,assign,targets),assign,combo,false,reach,tops))cover.add(pattern.slice(0,2*reach+1));
}
state.shut=reach+1;state.cover=cover;
}
};
solverProofRequest=(entry,state,forOrder)=>{
const slot=forOrder?'ordered':'shown',work=state.work,carry=state.carry,fresh=!!carry&&state.sent!==slot;
if(!state[slot]){
const local=work.self&&(!carry||!solverProof.idle&&(entry.combo.length<=4||!solverFieldMetal&&work.remote.spec.ctx.walk.longBat&&(!state.ordered||state.ordered.self)));
if(local&&carry&&entry.combo.length>4&&solverPaused())return true;
if(local&&solverProof.sent&&(!carry||entry.combo.length>4)){solverProof.deferred=true;return true;}
if(!(state[slot]=solverProofAsk(work,solverProofTag(forOrder?'O':'D',state.which),local,false,fresh?carry:undefined))){if(fresh){state.sent=slot;solverProof.sent=true;}solverProof.settle=true;return true;}
}
entry.conditionProof=state[slot].proof;
if(state[slot].cleared){state.ordered=state.shown=state[slot];delete entry.conditionState;}
};
solverTermNote=(t,ci,hex,key,sk,action,hits,on,fEls,mul,n,keys,vars,stats,sumVar,share,wide)=>{
const{at,read,damage,drops,depends,single,total}=t;
if(!sk)return;
const id=share&&(total||single>=0&&(sumVar||keys.length===1))&&JSON.stringify([sk.id,action.equip,hits,hex,on&&fEls,mul,depends.map(i=>[vars[i].key,vars[i].legal]),total&&keys.map(key=>stats[key]),n]);
const shared=id&&solverMapEntry(_solverDmgCache.search.terms,id,()=>({cache:new Map(),dips:{}}));
const sumKey=total&&depends.every(i=>!vars[i].keys&&keys.includes(vars[i].key)),tuple=depends.length>1&&!sumKey;
const cache=!tuple&&shared?shared.cache:new Map();
const line=single>=0||sumKey?cache:total&&shared?shared.cache:new Map();
t.at=value=>{
const known=line.get(value);
if(known!==undefined)return known;
const result=at.call(t,value);
if(!sumKey)line.set(value,result);
return result;
};
if(sk.dmg&&sk.dmg.st){
const rounded=shared?(shared.rounded||(shared.rounded=new Map())):new Map();
t.damage=stats=>{
const base=solverDamageInput(sk,stats),prior=rounded.get(base);
if(prior)return prior;
const result=damage(stats);
rounded.set(base,result);
return result;
};
}
if(single<0)t.read=(values,box,upper)=>{
let key=0;
if(sumKey)for(const i of depends)key+=values?values[i]:upper?box[i].hi:box[i].lo;
else if(tuple)key=depends.map(i=>values?values[i]:upper?box[i].hi:box[i].lo).join(',');
const known=cache.get(key);
if(known!==undefined)return known;
const result=read(values,box,upper);
cache.set(key,result);
return result;
};
let series;
if(!tuple)t.series=()=>{
if(series)return series;
const b=t.span(wide()),key=b.lo+':'+b.hi,saved=shared&&shared.series||{};
if(shared)shared.series=saved;
if(series=saved[key])return series;
const size=b.hi-b.lo+1;
series=saved[key]={lo:b.lo,max:new Float64Array(size),min:new Float64Array(size)};
for(let i=0;i<size;i++){const d=t.at(b.lo+i);series.max[i]=d.max;series.min[i]=d.min;}
series.hull=solverSumHull(series,series.min);
return series;
};
let dips,w;
t.drops=part=>{
if(!dips){
w=t.span(wide());
if(shared){const key=w.lo+':'+w.hi;dips=shared.dips[key]||(shared.dips[key]={});}
else dips={};
}
return dips[part]||(dips[part]=drops.call(t,part,w));
};
};
solverLinkedGap=(rows,active,columns,full)=>{
let turns=0,pairs=null;
return(l,h)=>{
if(!pairs){
if(++turns<32)return false;
pairs=[];
solverOpposedPairs(rows,active,columns,full.map(()=>0),full,(need,sums)=>{pairs.push({need,tops:sums.map(sum=>sum.length&&solverRangeTop(sum))});});
}
return pairs.some(({need,tops})=>{
let top=0;
for(let i=0;i<tops.length;i++)if(tops[i])top+=tops[i](l[i],h[i]);
return top<need;
});
};
};
function solverRangeTop(list){
const rows=[Float64Array.from(list)];
for(let s=1;2*s<=list.length;s*=2){
const last=rows[rows.length-1],next=new Float64Array(list.length-2*s+1);
for(let j=0;j<next.length;j++)next[j]=Math.max(last[j],last[j+s]);
rows.push(next);
}
return(lo,hi)=>{
const k=31-Math.clz32(hi-lo+1),row=rows[k];
return Math.max(row[lo],row[hi-(1<<k)+1]);
};
}
solverRegionReplay=(vars,passes)=>{
const weights=[],verdicts=new Map();
let space=1;
for(const v of vars){weights.push(space);space*=(v.ceiling||999)+1;}
const numeric=Number.isSafeInteger(space);
return{
compiled:new Map(),
check(list,values,replay){
let key;
if(numeric){key=0;for(let vi=0;vi<values.length;vi++)key+=values[vi]*weights[vi];}
else key=values.join(',');
const points=list.points||(list.points=new Map());
let point=points.get(key);
if(point===undefined){point=passes(values);points.set(key,point);}
if(!replay)return point;
if(!point)return null;
this.key=key;
return verdicts.get(key);
},
store(point,open){verdicts.set(this.key,point&&!open?true:point);},
release(){for(const[key,point]of verdicts)if(point)verdicts.set(key,true);}
};
};
solverRegionCutsOf=()=>_solverDmgCache.search.cuts;
function solverDominanceTree(d){
const q=new Float64Array(d);
let n=0,vals=new Float64Array(64*d),top=new Float64Array(64*d);
return{
q,
reset(){n=0;},
covered(){
for(let i=n;i;){
const at=(i-1)*d;
let j=0;
while(j<d&&top[at+j]>=q[j])j++;
if(j<d){i-=i&-i;continue;}
j=0;
while(j<d&&vals[at+j]>=q[j])j++;
if(j===d)return true;
i--;
}
return false;
},
add(){
const at=n*d;
if(at===vals.length){
const v=new Float64Array(2*at),t=new Float64Array(2*at);
v.set(vals);t.set(top);vals=v;top=t;
}
for(let j=0;j<d;j++){const x=q[j];vals[at+j]=x;top[at+j]=x===x?x:-Infinity;}
n++;
const start=n-(n&-n);
for(let i=n-1;i>start;i-=i&-i){
const prev=(i-1)*d;
for(let j=0;j<d;j++)if(top[prev+j]>top[at+j])top[at+j]=top[prev+j];
}
}
};
}
function solverHullAdd(top,x,y){
if(top.length&&y<=top[top.length-1][1])return;
while(top.length){
const[x2,y2]=top[top.length-1];
if(x2!==x){
if(top.length<2)break;
const[x1,y1]=top[top.length-2];
if((x2-x1)*(y-y2)>(y2-y1)*(x-x2))break;
}
top.pop();
}
top.push([x,y]);
}
function solverHullFit(hulls,room,need,bests){
const at=hulls.map(()=>0);
for(const hull of hulls){room+=hull[0][0];need-=hull[0][1];}
if(room<0)return false;
for(let cut=false;need>0;){
let pick=-1,cost=0,gain=0,rate=0;
for(let i=0;i<hulls.length;i++){
const hull=hulls[i],k=at[i];
if(k+1>=hull.length)continue;
const c=hull[k][0]-hull[k+1][0],g=hull[k+1][1]-hull[k][1];
if(bests?pick<0||g*cost>gain*c:g/c>rate){
pick=i;cost=c;gain=g;
if(!bests)rate=g/c;
}
}
if(pick<0)return cut?undefined:false;
if(!bests&&cost>=room)return!(need-rate*room>1e-6);
if(cost>room){
if(!cut&&gain*room<need*cost)return false;
const[x,y]=hulls[pick][at[pick]],best=bests[pick];
for(let k=room;k>0;k--)if(best[k-x]>=need+y)return true;
cut=true;at[pick]=Infinity;
continue;
}
at[pick]++;room-=cost;need-=gain;
}
return true;
}
solverBondLimit=(c,box)=>{
const gap=c.any?c.implied===undefined?null:c.any[0]:c;
if(!gap||gap.expr.length!==2||gap.expr[0].part!=='val')return;
const i=gap.expr[0].term.single,j=gap.expr[1].term.single,x=box[i],y=box[j],d=gap.rhs;
if(c.any&&y.hi>=999)return x.lo<=y.hi+d?0:undefined;
if(x.lo>y.hi+d)return null;
let delta=0;
if(x.hi>y.hi+d){x.hi=y.hi+d;delta=3<<2*i;}
if(y.lo<x.lo-d){y.lo=x.lo-d;delta|=3<<2*j;}
return delta;
};
function solverSoleOption(c,box,limits){
const[a,b]=c.any,x=limits(a,box),y=limits(b,box);
return x===y?null:x?a:b;
}
function solverRegionFeasible(box,tables,constraints,contour,vars,tag,meets,limits,base){
let layout=tables.layout;
if(!layout||layout.list.length!==constraints.length||constraints.some((c,i)=>layout.list[i]!==c)||box.some((b,i)=>b.lo<layout.axes[i].lo||b.hi>layout.axes[i].hi)||layout.open.length&&layout.base!==base&&layout.open.some(c=>solverSoleOption(c,base,limits))){
let open=constraints.filter(c=>c.implied===null&&!solverSoleOption(c,contour,limits));
const rest=open.filter(c=>!solverSoleOption(c,base,limits)),edge=rest.length<open.length?base:contour;open=rest;
const{axes,extra,rows,multi,unary,at,first,broken}=solverRegionRows(edge,constraints.map(c=>c.implied===null&&solverSoleOption(c,edge,limits)||c),vars,meets);
const kinds=axes.map(()=>null),label=axes.map(()=>null);
axes.forEach((v,vi)=>{
if(!multi[vi].length&&unary[vi].every(c=>c.all||c.axis>=0&&c.limitAt!==undefined))return;
solverKeep(unary[vi],c=>!c.all&&!(c.axis>=0&&(c.lower?v.lo>=c.limitAt:v.hi<=c.limitAt)));
const shape=c=>c.expr.map(tag).join()+(c.op||'')+(c.op?c.rhs:'');
const sign=v.lo+':'+v.hi+'|'+unary[vi].map(shape).join(';')+'|'+multi[vi].map(shape).join(';'),table=tables.get(sign);
if(table){kinds[vi]=table.list;label[vi]=table.label;return;}
const seen=new Map(),list=[],lo=v.lo,size=multi[vi].length;
label[vi]=new Int32Array(v.hi-lo+1).fill(-1);
let last=null,k=-1;
solverRegionValues(v,unary[vi],multi[vi],meets,(x,vec)=>{
let same=!!last;
for(let j=0;j<size&&same;j++)same=vec[j]===last[j];
if(!same){
const id=vec.join();
k=seen.get(id);
if(k===undefined){seen.set(id,k=list.length);list.push(vec);}
last=vec;
}
label[vi][x-lo]=k;
});
kinds[vi]=list;
tables.set(sign,{list,label:label[vi]});
});
const live=rows.map(()=>true);
const covers=(a,b)=>rows[b].sign*rows[b].c.rhs<=rows[a].sign*rows[a].c.rhs&&at.every((pos,vi)=>{
const i=pos[a],j=pos[b];
return i<0&&j<0||kinds[vi].every(vec=>(i<0?0:rows[a].sign*vec[i])<=(j<0?0:rows[b].sign*vec[j]));
});
rows.forEach((r,a)=>{live[a]=!rows.some((q,b)=>b!==a&&live[b]&&covers(a,b));});
const used=solverIndicesOf(multi,list=>list.some(m=>live[m.k])).sort(solverOrder.axis(first)),bit=axes.map(()=>0);
used.forEach((vi,i)=>bit[vi]=1<<i);
const span=1<<used.length,cover=rows.map(r=>r.own.reduce((m,vi)=>m|bit[vi],0)),size=vi=>Math.max(2,kinds[vi].length),cost=new Float64Array(span);
for(let mask=1;mask<span;mask++){
const sets=new Map();
rows.forEach((r,k)=>{
if(!live[k]||!(cover[k]&mask)||!(cover[k]&~mask))return;
const items=r.c.expr.filter(x=>bit[x.term.slot]&mask),id=items.map(tag).sort().join();
const q=solverMapEntry(sets,id,()=>({set:items.reduce((m,x)=>m|bit[x.term.slot],0),ge:false,le:false}));
q[r.ge?'ge':'le']=true;
});
let joint=0,all=0,top=-1,pivot=null;
const reach=q=>used.reduce((n,vi)=>bit[vi]&q.set?n+size(vi):n,0);
for(const q of sets.values()){
all|=q.set;
if(q.ge===q.le)continue;
const n=reach(q);
if(n>top){top=n;pivot=q;}
}
for(const q of sets.values())if(q!==pivot)joint+=Math.log(reach(q));
cost[mask]=Math.min(joint,used.reduce((n,vi)=>bit[vi]&all?n+Math.log(size(vi)):n,0));
}
const worst=new Float64Array(span).fill(Infinity),total=new Float64Array(span).fill(Infinity),pick=new Int32Array(span).fill(-1);
worst[0]=0;total[0]=0;
for(let mask=0;mask<span;mask++)if(worst[mask]<Infinity)for(const vi of used){
if(bit[vi]&mask)continue;
const next=mask|bit[vi],w=Math.max(worst[mask],cost[next]),t=total[mask]+cost[next];
if(w<worst[next]||w===worst[next]&&t<total[next]){worst[next]=w;total[next]=t;pick[next]=vi;}
}
const order=[];
for(let mask=span-1;mask;mask^=bit[pick[mask]])order.unshift(pick[mask]);
const stage=axes.map(()=>-1);
order.forEach((vi,s)=>stage[vi]=s);
const from=rows.map(r=>Math.min(...r.own.map(vi=>stage[vi]))),to=rows.map(r=>Math.max(...r.own.map(vi=>stage[vi])));
let prior=null;
const stages=order.map((vi,s)=>{
const groups=[],ids=new Map(),of=new Map(),closing=[];
rows.forEach((r,k)=>{
if(!live[k]||from[k]>s||to[k]<s)return;
const parent=from[k]<s?prior.get(k):-1;
if(to[k]===s){closing.push({r,parent,pos:at[vi][k]});return;}
const picked=r.c.expr.filter(x=>stage[x.term.slot]<=s),id=picked.map(tag).sort().join();
let g=ids.get(id);
if(g===undefined){ids.set(id,g=groups.length);groups.push({parent,pos:at[vi][k],ge:[],le:[]});}
groups[g][r.ge?'ge':'le'].push(k);of.set(k,g);
});
prior=of;
return{vi,groups,closing};
});
tables.layout=layout={contour,open,extra,axes,list:constraints.slice(),broken,live,multi,rows,at,kinds,label,stage,stages,memo:new Map(),seen:new Map(),points:[]};
if(stages.length>2&&(solverFieldMetal||_solverGoldState&&_solverGoldState.walk&&_solverGoldState.walk.T===1)){
let upper=-1,lower=-1,ok=true;
const peers=at.map(()=>-1),gap=at.map(()=>Infinity);
for(let k=0;k<rows.length&&ok;k++)if(live[k]){
const r=rows[k],e=r.c.expr;
if(e[0].part==='val'){
if(e.length!==2||r.ge||e[0].sign!==1||e[1].sign!==-1||e[1].part!=='val'){ok=false;break;}
const i=e[0].term.slot,j=e[1].term.slot;
if(peers[i]>=0&&peers[i]!==j||peers[j]>=0&&peers[j]!==i){ok=false;break;}
peers[i]=j;peers[j]=i;gap[i]=Math.min(gap[i],r.c.rhs);
}else if(r.ge&&lower<0)lower=k;
else if(!r.ge&&upper<0)upper=k;
else ok=false;
}
if(ok&&upper>=0&&lower>=0){
const cap=rows[upper].c.rhs;
if(Number.isInteger(cap)&&cap>=0&&3*(cap+1)<=SOLVER_CONDITION_BOUNDS_DIVE&&rows[upper].c.expr.every(x=>x.sign===1&&(x.part==='max'||x.part==='head'))&&rows[lower].c.expr.every(x=>x.sign===1&&x.part==='min')){
const parts=[];
const free=i=>at[i][upper]<0&&at[i][lower]<0;
for(const{vi:i}of stages){const j=peers[i];if(j<0||(free(i)===free(j)?i<j:free(j)))parts.push(i);}
const size=cap+1;
layout.front={parts,peers,gap,upper,lower,cap,cur:new Float64Array(size),next:new Float64Array(size),bests:parts.map(()=>new Float64Array(size)),turn:new Int32Array(Math.max(...stages.map(t=>kinds[t.vi].length)))};
}
}
}
}
layout.base=base;
if(layout.broken)return false;
if(layout.extra.length)box=box.concat(layout.extra.map(t=>t.span(box)));
const known=box.map(b=>b.lo+','+b.hi).join(),answer=layout.seen.get(known);
if(answer!==undefined)return answer;
const keep=point=>{if(layout.points.push(point)>64)layout.points.shift();return true;};
recent:for(let j=layout.points.length-1;j>=0;j--){
const point=layout.points[j];
for(let i=0;i<point.length;i++)if(layout.kinds[i]&&!(point[i]>=box[i].lo&&point[i]<=box[i].hi))continue recent;
return true;
}
const{multi,rows,at,kinds,label,stage,stages,memo}=layout,span=[],result=(()=>{
for(let vi=0;vi<box.length;vi++){
if(!kinds[vi])continue;
const b=box[vi],key=vi+':'+b.lo+':'+b.hi;
let hit=memo.get(key);
if(!hit){
const marks=new Uint8Array(kinds[vi].length),list=[],xs=[],lo=layout.axes[vi].lo;
for(let x=b.lo;x<=b.hi;x++){const k=label[vi][x-lo];if(k>=0&&!marks[k]){marks[k]=1;list.push(kinds[vi][k]);xs.push(x);}}
hit=solverRegionSpan(list,xs,multi[vi].length);
memo.set(key,hit);
}
if(!hit.list.length)return false;
span[vi]=hit;
}
if(layout.front){
const{parts,peers,gap,upper,lower,cap,bests,turn}=layout.front,target=rows[lower].c.rhs;
let{cur,next}=layout.front;
let room=cap;
for(const i of rows[upper].own)room-=span[i].min[at[i][upper]];
if(room<0)return false;
const fill=(i,best)=>{
const j=peers[i],a=span[i],b=span[j],u=at[i][upper],v=at[i][lower],p=j<0?-1:at[j][upper],q=j<0?-1:at[j][lower];
const base=(u<0?0:a.min[u])+(p<0?0:b.min[p]);
best.fill(-Infinity,0,room+1);
let lo=0,hi=0,end=-1,done=0,h0=-1,l0=-1;
if(j>=0)for(let y=b.list.length-1,z=y+1;y>=0;y--){const g=b.list[y],k=b.list[y+1];if(k&&(p>=0&&g[p]!==k[p]||q>=0&&g[q]!==k[q]))z=y+1;turn[y]=z;}
for(let x=0;x<a.list.length;x++){
const col=a.list[x],h=(u<0?0:col[u])-base,l=v<0?0:col[v];
if(h>room)continue;
if(j<0){
if(l>best[h])best[h]=l;
if(h>end)end=h;
}else{
while(lo<b.xs.length&&b.xs[lo]<a.xs[x]-gap[i])lo++;
while(hi<b.xs.length&&b.xs[hi]<=a.xs[x]+gap[j])hi++;
const stop=p<0&&q<0?Math.min(hi,lo+1):hi;
if(h!==h0||l!==l0){h0=h;l0=l;done=0;}
for(let y=Math.max(lo,done);y<stop;y=turn[y]){
const col2=b.list[y],cost=h+(p<0?0:col2[p]),gain=l+(q<0?0:col2[q]);
if(cost<=room&&gain>best[cost]){best[cost]=gain;if(cost>end)end=cost;}
}
done=stop;
}
}
return end;
};
const hulls=[],ends=[];
for(let z=0;z<parts.length;z++){
const best=bests[z],end=fill(parts[z],best),hull=[];
if(end<0)return false;
for(let k=0;k<=end;k++)if(best[k]>-Infinity)solverHullAdd(hull,-k,best[k]);
hulls.push(hull);ends.push(end);
}
const quick=solverHullFit(hulls,room,target,bests);
if(quick!==undefined)return quick;
const steps=[];
hulls.forEach((hull,z)=>{for(let k=1;k<hull.length;k++)steps.push([hull[k-1][0]-hull[k][0],hull[k][1]-hull[k-1][1],z]);});
steps.sort((a,b)=>b[1]*a[0]-a[1]*b[0]);
const left=[0];cur[0]=0;
for(let z=0;;z++){
const best=bests[z],end=ends[z];
let peak=-Infinity;
if(z===parts.length-1){
for(let k=1;k<=end;k++)if(best[k]<best[k-1])best[k]=best[k-1];
for(let k=Math.min(end,room-left[0]),n=0;k>=0&&n<left.length;k--){
for(;n<left.length&&left[n]<=room-k;n++)peak=cur[left[n]];
if(best[k]+peak>=target)return true;
}
return false;
}
const high=Math.min(room,left[left.length-1]+end);
next.fill(-Infinity,0,high+1);
for(let k=0;k<=end;k++){
const gain=best[k];if(gain<=peak)continue;
peak=gain;
for(let n=0;n<left.length&&left[n]<=room-k;n++){const m=left[n];if(cur[m]+gain>next[k+m])next[k+m]=cur[m]+gain;}
}
let spare=room,need=target,n=0;
for(let q=z+1;q<hulls.length;q++){spare+=hulls[q][0][0];need-=hulls[q][0][1];}
left.length=0;
for(let m=high;m>=0;m--){
while(n<steps.length&&(steps[n][2]<=z||steps[n][0]<=spare-m)){if(steps[n][2]>z){spare-=steps[n][0];need-=steps[n][1];}n++;}
if(spare>=m&&(next[m]>=need||n<steps.length&&(need-next[m])*steps[n][0]<=(spare-m)*steps[n][1]))left.push(m);
}
left.reverse();
let kept=0;peak=-Infinity;
for(const m of left)if(next[m]>peak){peak=next[m];left[kept++]=m;}
left.length=kept;
if(!kept)return false;
const swap=cur;cur=next;next=swap;
}
}
if(vars.bonds&&stages.length>2){
let budget=SOLVER_CONDITION_BOUNDS_DIVE;
if(solverFieldMetal&&_solverGoldState&&_solverGoldState.walk&&_solverGoldState.walk.shortPair){
let depth=1;
for(const axis of stages)depth+=Math.ceil(Math.log2(span[axis.vi].list.length));
budget=Math.min(budget,stages.length*depth);
}
const point=solverLinkedPoint(box,rows,at,span,stages.map(t=>t.vi),layout.live,budget);
if(point)return keep(point);
if(point===false||point===undefined&&solverFieldMetal)return point;
}
const rest=(k,s,side)=>{let n=0;for(const vi of rows[k].own)if(stage[vi]>s)n+=span[vi][side][at[vi][k]];return n;};
const plan=stages.map(({vi,groups,closing},s)=>{
const low=[],high=[];
groups.forEach((q,g)=>{
low[g]=-Infinity;high[g]=Infinity;
for(const k of q.ge)low[g]=Math.max(low[g],rows[k].c.rhs-rest(k,s,'max'));
for(const k of q.le)high[g]=Math.min(high[g],rows[k].c.rhs-rest(k,s,'min'));
});
return{low,high,pool:span[vi].list,dir:span[vi].dir,ordered:!span[vi].dir.includes(0),endPos:closing.map(z=>z.pos),endGe:closing.map(z=>z.r.ge),endRhs:closing.map(z=>z.r.c.rhs),endBase:new Array(closing.length),pos:groups.map(q=>q.pos),base:new Array(groups.length),vals:new Array(groups.length+2)};
});
let c1,c2;
const cut=(pool,way,j,need,atLeast)=>{
if(!way)return;
const lower=atLeast===(way>0);
let lo=c1,hi=c2+1;
while(lo<hi){const mid=(lo+hi)>>1;if((atLeast?pool[mid][j]>=need:pool[mid][j]<=need)===lower)hi=mid;else lo=mid+1;}
if(lower)c1=lo;else c2=lo-1;
};
const point=box.map(b=>b.lo),path=[];
for(let vi=0;vi<box.length;vi++)if(span[vi])point[vi]=span[vi].xs[0];
let fuel=SOLVER_CONDITION_BOUNDS_DIVE;
const reads=stages.map(({groups,closing})=>[...new Set(groups.concat(closing).map(q=>q.parent).filter(p=>p>=0))]),ways=reads.map((list,s)=>list.map(p=>{const q=stages[s-1].groups[p];return q.ge.length?q.le.length?0:1:-1;})),back=[],prev=[];
let V=[],n=1,hit=-1;
for(let s=0;s<stages.length&&hit<0&&fuel>=0;s++){
const list=reads[s],w=list.length,next=reads[s+1],nw=next?next.length:0,way=ways[s+1],NV=next&&[],NF=next&&[],NC=next&&[],sided=[];
for(let j=0;j<nw;j++)if(way[j])sided.push(j);
const d=sided.length,plain=d===nw&&d<=2,end=d?sided[d-1]:-1;
let lo=0,hi=0,index;
if(plain&&d===2){
const q=stages[s].groups[next[0]],k=(q.ge.length?q.ge:q.le)[0];
for(const vi of rows[k].own)if(stage[vi]<=s){const j=at[vi][k];lo+=span[vi].min[j];hi+=span[vi].max[j];}
if(hi-lo<=16384){
index=layout.index;
if(!index||index.length<=hi-lo)layout.index=index=new Int32Array(hi-lo+1);
else index.fill(0,0,hi-lo+1);
}
}
const pick=!index&&(!plain||d===2)?new Map():null;
const{groups,closing}=stages[s],{low,high,pool,dir,ordered,endPos,endGe,endRhs,endBase,pos,base,vals}=plan[s],G=groups.length,Z=closing.length;
outer:for(let i=0;i<n&&hit<0&&fuel>=0;i++){
for(let j=0;j<w;j++)prev[list[j]]=V[i*w+j];
c1=0;c2=pool.length-1;
for(let i=0;i<Z;i++){
endBase[i]=closing[i].parent<0?0:prev[closing[i].parent];
cut(pool,dir[endPos[i]],endPos[i],endRhs[i]-endBase[i],endGe[i]);
}
for(let g=0;g<G;g++){
base[g]=groups[g].parent<0?0:prev[groups[g].parent];
if(pos[g]<0){if(base[g]<low[g]||base[g]>high[g])continue outer;continue;}
if(low[g]>-Infinity)cut(pool,dir[pos[g]],pos[g],low[g]-base[g],true);
if(high[g]<Infinity)cut(pool,dir[pos[g]],pos[g],high[g]-base[g],false);
}
for(let ci=c1;ci<=c2;ci++){
const vec=pool[ci];
let ok=true;
if(!ordered)for(let i=0;i<Z;i++){const v=endBase[i]+vec[endPos[i]];if(endGe[i]?v<endRhs[i]:v>endRhs[i]){ok=false;break;}}
if(!ok)continue;
for(let g=0;g<G;g++){const v=base[g]+(pos[g]<0?0:vec[pos[g]]);if(!ordered&&(v<low[g]||v>high[g])){ok=false;break;}vals[g]=v;}
if(!ok)continue;
if(!next){path[s]=ci;hit=i;break;}
let key=0;
if(plain){if(d===2)key=vals[next[0]]-lo;}
else if(nw-(d?1:0)===1)key=vals[next[end===0?1:0]];
else{key='';for(let j=0;j<nw;j++)if(j!==end)key+=vals[next[j]]+',';}
const at=index?index[key]-1:pick?pick.get(key):NF.length?0:undefined;
if(at===undefined||at<0){
if(--fuel<0)break;
if(index)index[key]=NF.length+1;else if(pick)pick.set(key,NF.length);
for(let j=0;j<nw;j++)NV.push(vals[next[j]]);
NF.push(i);NC.push(ci);
}
else if(d&&way[end]*vals[next[end]]>way[end]*NV[at*nw+end]){NV[at*nw+end]=vals[next[end]];NF[at]=i;NC[at]=ci;}
}
}
if(!next||fuel<0)break;
const m=NF.length;
if(!m)return false;
if(d<=1||m===1){back.push({PF:NF,PC:NC});V=NV;n=m;continue;}
const keys=plain?null:[],order=[],kept=d>2?solverDominanceTree(d):null,PF=[],PC=[];V=[];
if(index&&hi-lo<=m*8){
for(let k=0;k<=hi-lo;k++){const v=index[way[0]>0?hi-lo-k:k];if(v)order.push(v-1);}
}else{
for(let k=0;k<m;k++){if(!plain){let key='';for(let j=0;j<nw;j++)if(!way[j])key+=NV[k*nw+j]+',';keys.push(key);}order.push(k);}
order.sort((x,y)=>{if(!plain&&keys[x]!==keys[y])return keys[x]<keys[y]?-1:1;for(const j of sided)if(NV[x*nw+j]!==NV[y*nw+j])return way[j]*(NV[y*nw+j]-NV[x*nw+j]);return 0;});
}
let top=-Infinity,key;
for(const k of order){
if(!plain&&key!==keys[k]){key=keys[k];if(kept)kept.reset();else top=-Infinity;}
if(d===2){const tail=way[end]*NV[k*nw+end];if(top>=tail)continue;top=tail;}
else{
const q=kept.q;
for(let j=0;j<d;j++)q[j]=way[sided[j]]*NV[k*nw+sided[j]];
if(kept.covered())continue;
kept.add();
}
for(let j=0;j<nw;j++)V.push(NV[k*nw+j]);
PF.push(NF[k]);PC.push(NC[k]);
}
back.push({PF,PC});n=PF.length;
}
if(fuel<0)return;
if(stages.length&&hit<0)return false;
for(let s=stages.length-2,i=hit;s>=0;s--){path[s]=back[s].PC[i];i=back[s].PF[i];}
stages.forEach(({vi},s)=>{point[vi]=span[vi].xs[path[s]];});
return keep(point);
})();
if(result!==undefined)layout.seen.set(known,result);
return result;
}
solverPreviousOf=(state,goldOnly,below)=>{
if(state.raw)return!goldOnly||state.raw.rating==='gold'?state.raw:null;
if(state.tailRank<(goldOnly?2:1)||state.done&&(!goldOnly?!state.maybeOrange:state.below||!below||state.fixed))return null;
};
solverDecisionQuery=(make,limits,span,not,cache)=>{
const rules=[],atoms=[],damageParts={min:0,max:1,head:2,hitmin:3,hitmax:4,none:5,gain:6};
let rangeCount=0;
return(termId,part,rhs,sum,sign,last,values,pointId)=>{
const row=rules[sum]||(rules[sum]=new Map());
const id=termId*128+(sum?damageParts[part]*16:0)+damageParts[last]*2+(sign>0?1:0);
const first=row.get(id);
let rule=first;
while(rule&&rule.rawRhs!==rhs)rule=rule.nextRhs;
if(!rule){
const peer=first||row.get(id^1),range=sign*(peer?Math.abs(peer.range):++rangeCount);
if(first)rule={expr:first.expr,op:'ge',rhs:rhs+first.rhs-first.rawRhs,rawRhs:rhs,nextRhs:first,range,directions:first.directions,axis:first.axis};
else rule=make(termId,part,rhs,sum,sign,last,range,atoms,damageParts);
row.set(id,rule);
if(cache.repeat&&span.length>1&&rule.axis>=0){
if(!limits(rule,span))rule.always=false;
else if(!limits(not(rule),span))rule.always=true;
}
}
if(rule.point!==pointId){
rule.point=pointId;
rule.held=rule.always===undefined?limits(rule,null,values):rule.always;
}
return rule;
};
};
solverCutsHit=(constraints,cuts,meets)=>{
const{lo,hi,stamp}=cuts,serial=++cuts.serial;
for(const c of constraints){
if(!c.all&&(c.open===false||!c.expr.length&&!meets(c,0)))return true;
const axis=c.axis>=0&&c.limitAt!==undefined;
const i=axis?2*c.axis+1:2*Math.abs(c.range),value=axis?c.limitAt:c.range>0?c.rhs:-c.rhs;
if(stamp[i]!==serial){stamp[i]=serial;lo[i]=-Infinity;hi[i]=Infinity;}
if(axis?c.lower:(c.op==='ge')===(c.range>0))lo[i]=Math.max(lo[i],value);else hi[i]=Math.min(hi[i],value);
if(lo[i]>hi[i])return true;
}
return false;
};
function solverSumHull({max},gain){
const order=solverIndicesOf([...max],solverTrue).sort((a,b)=>max[a]-max[b]||gain[b]-gain[a]),hull=[];
for(const i of order)solverHullAdd(hull,-max[i],gain[i]);
return hull;
}
function solverSumSide(c){
const{expr,op,rhs}=c;
if(c.any||!expr||!expr.length)return{side:0};
const{part,sign}=expr[0],lower=(op==='ge')===(sign>0);
if(part!==(lower?'min':'max')||!expr.every(x=>x.part===part&&x.sign===sign&&x.term.series))return{side:0};
return{side:lower?2:1,bound:sign*rhs,terms:new Set(expr.map(x=>x.term))};
}
solverSumLost=(constraints,vars)=>{
for(const c of constraints){
const low=c.sumSide||(c.sumSide=solverSumSide(c));
if(low.side!==2)continue;
let high=null;
for(const o of constraints){
const q=o.sumSide||(o.sumSide=solverSumSide(o));
if(q.side!==1||q.terms.size>low.terms.size||high&&q.terms.size<=high.terms.size)continue;
let all=true;
for(const t of q.terms)if(!low.terms.has(t)){all=false;break;}
if(all)high=q;
}
if(!high)continue;
if(low.high!==high){low.high=high;low.lost=solverSumShort(low,high,vars);}
if(low.lost)return true;
}
return false;
};
function solverSumShort(low,high,vars){
let room=high.bound,need=low.bound;
const hulls=new Map(),bonds=vars.bonds||[];
for(const t of high.terms)hulls.set(t,t.series().hull);
for(const t of low.terms){
if(high.terms.has(t))continue;
const last=t.series(),top=last.max.length-1;
let mate=null,bond=null;
if(t.single>=0)for(const o of high.terms){
if(o.single<0||hulls.get(o)!==o.series().hull)continue;
if(o.single===t.single){mate=o;bond=null;break;}
if(!mate&&(bond=bonds.find(b=>b.i===t.single&&b.j===o.single)))mate=o;
}
if(!mate){need-=last.hull[last.hull.length-1][1];continue;}
const chip=mate.series(),gain=new Float64Array(chip.max.length);
for(let i=0,k=-1,best=-Infinity;i<gain.length;i++){
if(!bond){gain[i]=chip.min[i]+last.min[i];continue;}
const x=chip.lo+i,to=bond.cap&&x>=999?top:Math.min(top,x+bond.d-last.lo);
while(k<to)best=Math.max(best,last.min[++k]);
gain[i]=chip.min[i]+best;
}
hulls.set(mate,solverSumHull(chip,gain));
}
return!solverHullFit([...hulls.values()],room,need);
}
solverOnePath=(proof,instances,combo,skills)=>proof.rating==='gold'&&instances.length===1&&!instances[0].metal&&
combo.every((v,ci)=>v.at===0||!isSolverNonDamageRemoval(v)&&!actionPlus1(skills[ci],v.equip)&&(skills[ci].miss!==v.at||SolverActionGate.atError(v,skills[ci],1,0)));
function solverDamageSeries(v,sk,hex,n,els,mul,lv){
const hits=SolverActionGate.hits(v),eff=actionPlus1(sk,v.equip),force=els&&getFourceEls(sk,els,true);
const metal=solverFieldMetal&&isMetalHex(hex);
let prior,damage;
return stats=>{
const hit=metal?metalChipPerHit(sk,v.equip):solverSkillHitRange(sk,stats,hex,force,eff,v.equip,n,prior);
if(hit!==prior){
prior=hit;
damage=solverActionDamage(sk,hex,els,hit||{min:0,max:0},hits,mul,lv);
}
return damage;
};
}
let solverTurns=0;
function solverSetAction(v,sk,field,T,block){
const keys=solverConditionStatKeys(sk,false,[v],[0],0),sum=keys.length>1?sk.dmg.st:null,domain=sum&&_solverStatDomains.get(sum);
if(keys.length>1&&!domain)return null;
const key=sum||keys[0],lo=key?solverStatMin(key,v.equip,true):0,hi=domain?domain.max:key?999:0,hits=SolverActionGate.hits(v),eff=actionPlus1(sk,v.equip);
const kind=SolverActionGate.targetKind(sk),purpose=kind==='S'&&!sk.dmg&&!weaponMetaValue(v.equip,'fixedDmg'),free=!block||solverActionAntiBlock(v,sk);
const ends=new Set([hi]);
let cut=true;
if(key)for(const{hex}of field){
const rising=solverRegionTrend(sk,v.equip,hex,null,{key,floor:lo});
if(!rising)cut=false;
else if(rising!==true)for(const ratio of SOLVER_DEF_RATIOS){const at=Math.floor(rising[2]/ratio);if(at>=lo&&at<hi)ends.add(at);}
}
const points=[],last=[],step=cut?Math.max(1,Math.ceil((hi-lo)/96)):1;
let from=lo;
for(const end of[...ends].sort((a,b)=>a-b)){
for(let x=from;x<end;x+=step){points.push(x);last.push(!cut);}
points.push(end);last.push(true);from=end+1;
}
const solid=kind!=='S'||!SolverActionGate.atError(v,sk,1,0,true),idle=kind==='S'&&!SolverActionGate.atError(v,sk,1,1,true);
const party=points.map(x=>sum?solverSetStat({...EXT_STATS},sum,x):key?{...EXT_STATS,[key]:x}:EXT_STATS),tables=new Map(),fronts=new Map();
const action={
v,sk,kind,hits,egg:solverEggDamageAction(v,sk),decay:atkDecay(sk)?Math.min(T,5):1,
can:field.map(t=>solverMayHit(v,sk,t,t.groupIdx,free)&&!(kind==='S'&&v.repRoles&&!v.repRoles[t.hex])&&!(v.needDeath0&&!solverNeedleTargetOK(t.hex))),
rows(hex,tier,n){
return solverMapEntry(tables,hex+'|'+tier+'|'+n,()=>{
_solverDmgCache.search.setCost+=party.length;
const mul=tier?getTensionTier(tier).mul:1,at=party.map(stats=>{
const hit=solverSkillHitRange(sk,stats,hex,null,eff,v.equip,n)||{min:0,max:0};
return{damage:solverActionDamage(sk,hex,null,hit,hits,mul,99),fit:!purpose||solverWeaponPurposeOK(v,sk,[{hex}],hit,null,0)};
});
return at.map((low,i)=>{
const high=last[i]?low:at[i+1];
return{max:low.damage.max,min:low.fit||high.fit||eff&&!(low.damage.min>0)?high.damage.min:0,head:hits>1?low.damage.head:0,none:low.damage.max<=0};
});
});
},
front(hex,tier,part,unit){
return solverMapEntry(fronts,hex+'|'+tier+'|'+part,()=>{
const best=[],out=[];
for(let n=1;n<=action.decay;n++)for(const d of action.rows(hex,tier,n)){
if(d.min>0?!solid:!(d.none&&idle&&part==='max'))continue;
const at=Math.floor(d[part]/unit);
if(!(best[at]>=d.min))best[at]=d.min;
}
let top=-1;
best.forEach((min,at)=>{if(min>top){out.push(at,min);top=min;}});
return out;
});
},
spread(hex,tier,unit){
return solverMapEntry(fronts,hex+'|'+tier,()=>{
const lists=[];
for(let n=1;n<=action.decay;n++)lists.push(action.rows(hex,tier,n));
return lists[0].map((d,x)=>{
let max=Infinity,min=-1,head=Infinity;
for(const list of lists){const r=list[x];if(r.min>0||r.none){max=Math.min(max,r.max);min=Math.max(min,r.min);head=Math.min(head,r.head);}}
return min<0?null:{max:Math.floor(Math.max(0,max)/unit),min,head:Math.floor(head/unit)};
});
});
}
};
return action;
}
const solverRoutesOf=new WeakMap();
let solverRouteList=null;
{const base=solverFinalizeProofStep;solverFinalizeProofStep=(entry,...x)=>{
const state=entry.conditionState;
solverRouteList=state&&solverRoutesOf.get(state);
try{return base(entry,...x);}finally{solverRouteList=null;}
};}
solverRouteGoal=(combo,assign,sample,{instances,decays})=>{
const list=solverRouteList;
if(!list||sample.rating!=='gold')return null;
const release=_solverGoldState&&_solverGoldState.walk&&_solverGoldState.walk.releaseKill,eggs=solverIndicesOf(combo,solverEggSource);
let block=solverRepeatScan(combo,combo.map(v=>{const sk=lookupSkill(v.id);return{sk,tgt:SolverActionGate.targetKind(sk),hits:SolverActionGate.hits(v),decay:atkDecay(sk)};}),combo.length-1,false,instances.length,release?[]:eggs,1,false);
if(block&&eggs.length&&(block.base||block.repeated>eggs[0]))block=null;
const keyOf=rows=>{
if(block){
const own=[];
for(const row of rows){
if(row.ci>=block.repeated||row.steps.some(s=>s.dead))break;
if(row.ci>=block.base)own.push(row);
}
const steps=own.map(row=>row.steps).sort((a,b)=>a[0].index-b[0].index);
if(steps.length>1)rows=rows.map(row=>own.includes(row)?{...row,steps:steps[own.indexOf(row)]}:row);
}
return solverConditionRegionKey(instances,decays,rows);
};
const found=new Set();
let open=null,turns=0;
return{
mark(key,trace){
if(trace.some(row=>row.weaponRequirements)){turns=Infinity;open=null;return;}
if(block)key=keyOf(trace);
found.add(key);if(open)open.delete(key);
},
done(verify){
if(++turns===(release?1:16)){
const keys=new Map(),routes={assign,block,boost:sample.eggAssign||{},steps:0,lost:false,add(aims,point){
const rows=[];
aims.forEach((aim,ci)=>{
if(!aim)return;
const steps=[];
for(let t=0;t<instances.length;t++)if(aim.hit>>t&1){
const{r}=aim.row[t][aim.row[t].length-1],top=r.mx.length-1,dead=!!(aim.take>>t&1);
if(!(r.mx[r.pos]>0)&&r.mx[top]>0)routes.lost=true;
steps.push({index:t,execute:undefined,dead,killFloor:dead?instances[t].killFloor:undefined,live:r.mx[top]>0});
}
rows.push({ci,fourceOn:null,steps});
});
const key=keyOf(rows);
if(!keys.get(key))keys.set(key,point);
}};
list(routes);
if(release&&!eggs.length&&sample.trace&&!sample.trace.some(row=>row.weaponRequirements))keys.delete(keyOf(sample.trace));
if(!routes.lost){open=keys;for(const key of found)open.delete(key);for(const[key,point]of keys)if(point&&open&&open.has(key))verify(point,[]);}
}
return!!open&&!open.size;
}
};
};
function solverSetCheck({_offTargets,bat},combo){
const{search}=_solverDmgCache,field=buildSimInstances(_offTargets),T=field.length,block=solverBlockRuleEnabled(),kinds=new Map(),kindOf=new Map();
const paid=search.setCost,begun=search.proofCost;
if(solverFieldMetal||T<2||T>5)return null;
let eggs=0,lost=false;
for(const v of combo){
if(v.id===SKILL_ID.おうえん){eggs++;continue;}
const own=lookupSkill(v.id),sk=own&&own.baseSkillId!==undefined?lookupSkill(own.baseSkillId):own;
if(!(v.at>0)||v.supTarget||isSolverNonDamageRemoval(v)||isSolverRandomTargetSkill(sk)||!'SGA'.includes(SolverActionGate.targetKind(sk)))return null;
const a=solverMapEntry(kinds,JSON.stringify([v.id,v.equip,v.at,v.hits,v.aoeK,v.tgtGroup,v.needDeath0,v.repRoles]),()=>solverSetAction(v,sk,field,T,block));
if(!a)return null;
if(!a.can.includes(true))lost=true;
kindOf.set(v,a);
}
if(lost)return()=>true;
const order=[...kinds.values()];
order.forEach((a,i)=>{a.no=i;});
const aimed=combo.some(v=>v.tgtGroup!==undefined),twins=field.map((t,m)=>{for(let j=m+1;j<T;j++)if(!aimed&&t.groupIdx&&field[j].groupIdx&&field[j].hex===t.hex)return j;return-1;});
const N=combo.length-eggs,units=field.map(t=>Math.max(1,Math.floor(t.hpLow/160))),caps=field.map((t,m)=>Math.floor((t.hpLow-1)/units[m]));
const mains=solverIndicesOf(field,t=>!t.groupIdx),removed=solverRoundFall(combo,T,bat);
const books=solverMultiPlayerEnabled()?[]:[...new Set(combo.map(v=>v.id))].filter(id=>lookupSkill(id).hiden&&combo.filter(v=>v.id===id).length>1);
const stack=books.includes(SKILL_ID.おうえん)&&!combo.some(_actionPri)?1:eggs;
const top=(a,m,tier)=>{if(!a.can[m])return 0;const list=a.front(field[m].hex,tier,'head',units[m]);return list.length?list[list.length-1]:0;};
const extra=field.map((t,m)=>eggs?Math.max(...order.map(a=>a.egg?top(a,m,stack)-top(a,m,0):0)):0);
const held=new Map(),holdOf=(m,list)=>solverMapEntry(held,field[m].hex+'|'+list.join(),()=>{
const row=new Float64Array(caps[m]+1);
if(!list.length)return row;
const prior=holdOf(m,list.slice(0,-1)),front=order[list[list.length-1]].front(field[m].hex,0,'max',units[m]);
row.fill(-Infinity);
for(let i=0;i<front.length&&front[i]<=caps[m];i+=2)for(let at=front[i];at<row.length;at++)row[at]=Math.max(row[at],prior[at-front[i]]+front[i+1]);
return row;
});
const groups=solverOrderMasks(field,[]);
const aims=new Map(),aimOf=(a,tier,mask)=>solverMapEntry(aims,a.no+'|'+tier+'|'+mask,()=>{
const hit=solverIndicesOf(field,(t,m)=>mask>>m&1),lists=[],damage=[];
if(hit.some(m=>!a.can[m]))return null;
let miss=0,none=0;
for(const m of hit){lists[m]=a.spread(field[m].hex,tier,units[m]);if(lists[m].some(d=>d&&!d.max))none++;if(!lists[m].some(d=>d&&d.min>0))miss++;}
while(miss<=none&&SolverActionGate.atError(a.v,a.sk,hit.length,miss,true))miss++;
if(miss>none)return null;
const kept=[];
for(let x=lists[hit[0]].length-1;x>=0;x--){
const next=kept[kept.length-1];
if(hit.every(m=>lists[m][x])&&!(kept.length&&hit.every(m=>{const p=lists[m][x],q=lists[m][next];return q.max===p.max&&q.head===p.head&&q.min>=p.min;})))kept.push(x);
}
kept.reverse();
for(const m of hit)damage[m]=kept.map(x=>lists[m][x]);
return{hit,damage,size:kept.length};
});
const solo=new Map();
const verdict=c=>{
const gain=(c?1:8)*search.proofCost/Math.max(1,search.proofFails);
const spent=c?search.setCost:paid,limit=Math.max(4096,Math.min(4*gain,((search.proofCost+search.savedCost)/2-search.setCost)/2),c?0:search.proofCost-begun);
const acts=[],spots=[],ready=[];
let given=0;
for(let ci=0;ci<combo.length;ci++){
const v=(c||combo)[ci],a=kindOf.get(v);
if(a){acts.push(a);spots.push(ci);ready.push(given);}
else if(v.id===SKILL_ID.おうえん)given++;
else return false;
}
if(!c)acts.sort((a,b)=>(a.kind==='S')-(b.kind==='S')||a.no-b.no);
const rest=[];
rest[N]=field.map(()=>0);
for(let i=N-1;i>=0;i--)rest[i]=rest[i+1].map((x,m)=>x+top(acts[i],m,0));
const single=field.map(()=>[]),total=field.map(()=>0),tiers=new Array(N).fill(0),wide=[],finals=field.map(()=>[]),pick=[];
let steps=0;
const boosts=()=>{
let loose=0;
for(let i=0;i<N;i++)if(tiers[i]&&(!pick.includes(i)||!mains.some(m=>pick[m]===i)&&(c?i<N-1:++loose>1)))return false;
return true;
};
const orderly=()=>{
const first=mains.some(z=>{
const end=pick[z],before=single[z].concat(wide.filter(w=>w.mask>>z&1).map(w=>w.i));
if(field.some((t,m)=>t.groupIdx&&pick[m]!==end&&before.includes(pick[m])))return false;
return removed!==true||before.length+tiers[end]<=4&&!books.some(id=>before.filter(i=>acts[i].v.id===id).length>1);
});
if(!first||!boosts())return false;
if(removed===false){
const ends=[...new Set(pick)];
let late=ends.length;
for(const id of books){const n=ends.filter(i=>acts[i].v.id===id).length;if(n>1)return false;if(!n)late++;}
if(late>combo.length-4)return false;
}
return true;
};
const timely=()=>{
let main=N,early=N;
for(let m=0;m<T;m++){
let end=single[m].length?single[m][single[m].length-1]:-1;
for(const w of wide)if(w.mask>>m&1&&w.i>end)end=w.i;
if(end<0)return false;
pick[m]=end;early=Math.min(early,end);
if(!field[m].groupIdx)main=Math.min(main,end);
}
if(early<main||removed!==undefined&&removed!==spots[early]<4||!boosts())return false;
return wide.every(w=>{
const live=field.reduce((bits,t,m)=>pick[m]>=w.i?bits|1<<m:bits,0);
return w.mask===(live&w.all);
});
};
const settle=m=>m===T?!!c||orderly():finals[m].some(i=>{pick[m]=i;return settle(m+1);});
const check=()=>{
if(c&&!timely())return false;
const lasts=field.map((t,m)=>{
const list=single[m],boosted=c?list.indexOf(pick[m])<0?-1:pick[m]:list.find(i=>tiers[i]),out=[];
list.forEach((i,at)=>{
if(boosted===undefined?!at||acts[list[at-1]]!==acts[i]:i===boosted)out.push({i,a:acts[i],others:list.filter(j=>j!==i).map(j=>acts[j].no).sort((x,y)=>x-y)});
});
return out;
});
const fits=(m,{i,a,others},cap,more)=>{
const front=a.front(field[m].hex,tiers[i],'head',units[m]),row=holdOf(m,others);
for(let k=0;k<front.length&&front[k]<=cap;k+=2)if(row[cap-front[k]]+front[k+1]+more>=field[m].hp)return true;
return false;
};
const hits=field.map((t,m)=>wide.filter(w=>w.mask>>m&1));
for(let m=0;m<T;m++){
finals[m].length=0;
if(hits[m].length)continue;
for(const last of lasts[m])if(solverMapEntry(solo,field[m].hex+'|'+last.a.no+'|'+tiers[last.i]+'|'+last.others.join(),()=>fits(m,last,caps[m],0)))finals[m].push(last.i);
if(!finals[m].length)return false;
}
if(!wide.length)return settle(0);
const free=field.map((t,m)=>hits[m].length&&!single[m].some(i=>tiers[i])?holdOf(m,single[m].map(i=>acts[i].no).sort((x,y)=>x-y)):null);
const most=field.map((t,m)=>single[m].reduce((sum,i)=>sum+top(acts[i],m,tiers[i]),0));
const used=field.map(()=>[0]),more=field.map(()=>[0]),peak=field.map(()=>[0]),later=[],point=[];
later[wide.length]=field.map(()=>0);
for(let at=wide.length-1;at>=0;at--)later[at]=later[at+1].map((x,m)=>x+(wide[at].mask>>m&1?top(acts[wide[at].i],m,tiers[wide[at].i]):0));
const scan=at=>{
if(at===wide.length){
for(let m=0;m<T;m++){
if(!hits[m].length)continue;
finals[m].length=0;
const sum=used[m][at],low=more[m][at];
if(sum<=caps[m])for(const last of lasts[m])if(fits(m,last,caps[m]-sum,low))finals[m].push(last.i);
if(free[m])for(const w of hits[m]){
if(c&&pick[m]!==w.i)continue;
const d=w.damage[m][point[w.at]],cap=caps[m]-sum+d.max-d.head;
if(d.min>0&&cap>=0&&free[m][cap]+low>=field[m].hp)finals[m].push(w.i);
}
if(!finals[m].length)return false;
}
return settle(0);
}
const w=wide[at];w.at=at;
point:for(let x=0;x<w.size;x++){
if(++steps>limit)return true;
for(let m=0;m<T;m++){
let sum=used[m][at],low=more[m][at],max=peak[m][at];
if(w.mask>>m&1){
const d=w.damage[m][x];
sum+=d.max;low+=d.min;max=Math.max(max,d.max-d.head);
if(sum-max>caps[m]||low+most[m]+later[at+1][m]<field[m].hp)continue point;
}
used[m][at+1]=sum;more[m][at+1]=low;peak[m][at+1]=max;
}
point[at]=x;
if(scan(at+1))return true;
}
return false;
};
return scan(0);
};
const assign=(i,left,used,prior)=>{
if(++steps>limit)return true;
for(let m=0;m<T;m++)if(total[m]+rest[i][m]+left*extra[m]<field[m].hp)return false;
if(i===N)return!left&&check();
const a=acts[i],same=!c&&i&&acts[i-1]===a;
for(let tier=a.egg&&used<=mains.length?Math.min(left,stack,c?ready[i]:left):0;tier>=0;tier--){
tiers[i]=tier;
if(a.kind==='S')for(let m=0;m<T;m++){
const code=tier<<T|m,more=top(a,m,tier),twin=twins[m];
if(!more&&(tier||!a.can[m]||!a.front(field[m].hex,0,'max',units[m]).length)||same&&code>prior||single[m].some(j=>tiers[j]&&(c||tier))||
twin>=0&&!single[m].length&&!single[twin].length&&wide.every(w=>(w.mask>>m&1)===(w.mask>>twin&1)))continue;
single[m].push(i);total[m]+=more;
const ok=assign(i+1,left-tier,used+!!tier,code);
single[m].pop();total[m]-=more;
if(ok)return true;
}else for(const all of a.kind==='A'?[(1<<T)-1]:groups)for(let mask=all;mask;mask=(mask-1)&all){
const code=tier<<T|mask;
if(same&&code>prior)continue;
const aim=aimOf(a,tier,mask);
if(!aim)continue;
const{hit}=aim;
wide.push({i,mask,all,damage:aim.damage,size:aim.size});
for(const m of hit)total[m]+=top(a,m,tier);
const ok=assign(i+1,left-tier,used+!!tier,code);
wide.pop();
for(const m of hit)total[m]-=top(a,m,tier);
if(ok)return true;
}
}
tiers[i]=0;
return false;
};
const lost=!assign(0,eggs,0,Infinity);
if(lost){search.setCost=spent;search.savedCost+=gain;}
else search.setCost+=2*steps;
if(!c)verdict.again=!lost&&steps>limit?begun+2*limit:Infinity;
return lost;
};
return verdict;
}
const SOLVER_SLOT_NONE=[];
const solverSlotPool={stamp:0,steps:0,seen:new Int32Array(4096),best:new Float64Array(24576)};
function solverSlotAction(v,{field,actions,hexes},{targets,chars}){return solverMapEntry(actions,solverVariantId(v),()=>{
const sk=lookupSkill(v.id),id=actions.size+1;
if(solverFieldMetal&&isMetalExecutionAction(v)){const lock=getSkillClassLock(sk);return{id,kind:'X',pri:_actionPri(v),actors:chars.reduce((bits,c,i)=>solverActorMayUse(v,c,lock)?bits|1<<i:bits,0),rows:chars.map(()=>null)};}
if(!(v.at>0)||v.supTarget||isSolverNonDamageRemoval(v))return null;
const lone=isSolverRandomTargetSkill(sk),kind=lone?'S':SolverActionGate.targetKind(sk),T=field.length;
if(!'SGA'.includes(kind))return null;
const lock=getSkillClassLock(sk),hits=SolverActionGate.hits(v),anti=!solverBlockRuleEnabled()||solverActionAntiBlock(v,sk);
let actors=0,soft=0,counts=0;
const rows=chars.map((c,i)=>{
if(!solverActorMayUse(v,c,lock))return null;
actors|=1<<i;
const orders=solverActionDamageOrders(v,sk,hits,c,hexes,T,null);
return field.map(t=>{
if(!solverMayHit(v,sk,targets[t.groupIdx],t.groupIdx,anti)||!orders[0].dmg[t.hex].hit)return null;
return orders.map(({dmg:{[t.hex]:d}})=>[d.min,d.max,d.head||0,d.max,d.hit]);
});
});
if(!actors)return null;
if(kind!=='S'){
for(let m=0;m<T;m++)if(rows.some(r=>r&&r[m]&&r[m].some(d=>!(d[0]>0))))soft++;
for(let n=1;n<=T;n++)for(let k=0;k<=soft&&k<=n&&!(counts>>n&1);k++)if(!SolverActionGate.atError(v,sk,n,k,true))counts|=1<<n;
}
const aims=solverWeaponAims(v,sk),use=aims?field.reduce((bits,t,m)=>aims(t.hex)?bits|1<<m:bits,0):-1;
return{id,v,sk,hits,kind,lone,use,rows,actors,counts,pri:_actionPri(v),group:v.tgtGroup,must:lone||!!v.earlyKill,egg:solverEggDamageAction(v,sk),book:solverMultiPlayerEnabled()?undefined:solverOnceId(v)};
});}
function solverSlotMerge(list,slots,{chars}){
const of=k=>list.reduce((bits,f)=>bits|f[k],0);
return list.length<2?list[0]:{...list[0],id:slots.merged=(slots.merged||262144)+1,parts:list,gains:null,kills:null,fit:null,table:null,egg:list.some(f=>f.egg),book:list.every(f=>f.book===list[0].book)?list[0].book:undefined,must:list.every(f=>f.must),use:of('use'),actors:of('actors'),counts:of('counts'),rows:chars.map((c,i)=>slots.field.map((t,m)=>{
const rows=list.filter(f=>f.rows[i]&&f.rows[i][m]&&(f.kind!=='S'||f.use>>m&1)).map(f=>f.rows[i][m]);
return rows.length?Array.from({length:Math.max(...rows.map(r=>r.length))},(x,k)=>{
const ds=rows.map(r=>r[Math.min(k,r.length-1)]);
return[Math.max(...ds.map(d=>d[0])),Math.min(...ds.map(d=>d[1])),Math.min(...ds.map(d=>d[2])),Math.max(...ds.map(d=>d[3]))];
}):null;
}))};
}
function solverSlotJoin(all,slots,search){
const kinds=new Map(),calm=all.filter(f=>!f.pri);
for(const f of all)solverMapEntry(kinds,f.pri+'|'+f.must,()=>[]).push(f);
const forms=[...kinds.values()].map(list=>solverSlotMerge(list,slots,search)),[a]=forms;
return a?{...forms.length<2?a:{id:slots.merged=(slots.merged||262144)+1,forms,kind:a.kind,rows:[].concat(...forms.map(f=>f.rows)),actors:forms.reduce((bits,f)=>bits|f.actors,0)},plain:calm.length?solverSlotMerge(calm,slots,search):null}:null;
}
function solverSlotForms(v,slots,search){return solverMapEntry(slots.families,solverVariantId(v),()=>v.supTarget||isSolverNonDamageRemoval(v)?null:
solverSlotJoin(getSkillEquipOpts(v.id,search.hexId,'screen',v).map(u=>solverSlotAction(u,slots,search)).filter(Boolean),slots,search));}
function solverSlotKind(v,slots,search){return solverKept.kind(slots,v,()=>{
const a=solverSlotForms(v,slots,search);
if(!a)return null;
const{at}=v,family=[a.kind,v.tgtGroup,(a.forms||[a])[0].lone].join(),kind=solverKept.kind(slots,at+','+family,()=>({list:[],at,family}));
if(!kind.list.includes(a)){kind.list.push(a);kind.form=null;kind.no=slots.merged=(slots.merged||262144)+1;}
return kind;
});}
function solverSlotKindForm(v,slots,search){
const kind=solverSlotKind(v,slots,search);
return kind&&(kind.form||(kind.form=solverSlotJoin([].concat(...kind.list.map(a=>a.forms||a)),slots,search)));
}
function solverSlotState(search){
const pale=!solverGoldFound();
let{slots}=search;
if(slots){
if(slots.pale!==pale){slots.pale=pale;slots.ends.clear();slots.families.clear();solverKept.clear(slots);slots.size=0;}
return slots;
}
const{chars}=search,every=buildSimInstances(search.targets),field=every.filter(t=>!t.metal),T=field.length,lead=new Uint8Array(1<<T);
for(let alive=1;alive<1<<T;alive++){
const counts=new Array(field[T-1].groupIdx+1).fill(0);
for(let m=0;m<T;m++)if(alive>>m&1)counts[field[m].groupIdx]++;
lead[alive]=counts.indexOf(Math.max(...counts));
}
const flee=chars.map((c,a)=>solverOrderMasks(field,null,actorLv(chars,null,a)));
return search.slots={pale,field,metals:every.length-T,lead,flee,hexes:[...new Set(field.map(t=>t.hex))],actions:new Map(),families:new Map(),kinds:null,ends:new Map(),size:0,made:0,lost:0};
}
function solverSplitsOf(combo,at,name){
const ids=new Map();
let total=0;
combo.forEach((v,i)=>{if(i!==at)total+=solverMapEntry(ids,name(v),()=>5**ids.size);});
return{name,ids,early:at<4,total,open:new Set()};
}
function solverSplitCodes(combo,at,{name,ids,early,total}){
const codes=combo.map((v,i)=>i===at?0:ids.get(name(v))),odd=codes.indexOf(undefined);
if(odd>=0)codes[odd]=codes.reduce((a,b)=>a-(b||0),total);
return at<4===early&&codes.reduce((a,b)=>a+b,0)===total&&(odd<0||[...ids.values()].includes(codes[odd]))?codes:null;
}
let solverSplits=null;
function solverSlotMercy(combo,walk,{field:[first],metals}){
if(!solverFieldMetal)return solverMercyIndex(combo,walk);
const at=combo.findIndex(v=>v.id===SKILL_ID.みのがす);
return first&&first.groupIdx>0&&metals<4&&(at<0||at===metals)&&combo.every((v,i)=>isMetalExecutionAction(v)===i<metals&&(i>=metals||v.metalFirst))?at:undefined;
}
function solverSlotLost(combo,{walk,assignmentSearch:search},limit,action=solverSlotAction,fixed,from=action===solverSlotAction&&solverSplits,to){
const{chars}=search,n=combo.length;
if(!chars||n<=4||chars.length!==4)return false;
const slots=solverSlotState(search),at=solverSlotMercy(combo,walk,slots),{field,metals}=slots,acts=[];
if(at===undefined||at<0&&walk.planType!=='kill_all'||field.length>5)return false;
for(let i=0;i<n;i++){
const v=combo[i],a=i===at?null:i<metals?solverSlotAction(v,slots,search):action(v,slots,search,i);
if(i!==at&&!a)return false;
acts.push(a);
}
const leave=at<0&&!metals?solverRoundFall(combo,field.length,search.bat):undefined;
const given=from&&solverSplitCodes(combo,at,from),found=to&&solverSplitCodes(combo,at,to);
let steps=0,live=false;
for(const set of at<0?slots.whole||(slots.whole=solverSlotSets(slots,true)):slots.sets||(slots.sets=solverSlotSets(slots))){
const lost=solverSlotSearch(acts,field,at,limit-steps,set,slots,leave,fixed||metals>0,given,from,found,to);
solverSlotPool.steps=steps+=solverSlotPool.steps;
if(!lost){
if(!to)return false;
live=true;
}
}
if(!live)slots.lost++;
return!live;
}
function solverSlotSets({field,lead,flee},whole){
const sets=[],T=field.length,G=field[T-1].groupIdx+1;
for(let c=0;c<(whole?1:4);c++){
if(!whole&&(!flee[c]||!solverFieldMetal&&flee[c]&1))continue;
const kept=solverIndicesOf(field,(t,m)=>whole||!(flee[c]>>m&1)),same=sets.find(s=>s.kept.join()===kept.join());
if(same){same.casters|=1<<c;continue;}
let main=0;
kept.forEach((m,k)=>{if(!field[m].groupIdx)main|=1<<k;});
if(solverFieldMetal)main=1<<kept.length;
const mate=kept.map((m,k)=>k&&field[kept[k-1]].groupIdx===field[m].groupIdx&&field[kept[k-1]].hex===field[m].hex?k-1:-1);
sets.push({id:sets.length+(whole?4:0),none:[],mate,casters:whole?15:1<<c,kept,main,need:kept.map(m=>field[m].hp),low:kept.map(m=>field[m].hpLow),floor:kept.map(m=>field[m].killFloor)});
}
for(const set of sets){
const{kept}=set,K=kept.length,size=(G+1)*(2<<K),area=set.area={G,mine:new Uint8Array(size),met:new Uint8Array(size),hits:new Uint8Array(size),ranks:new Uint16Array(size),lead:new Uint8Array(2<<K)};
for(let g=0;g<=G;g++)for(let now=0;now<2<<K;now++){
const q=(g<<K+1)+now;
for(let m=0;m<T;m++){
const k=kept.indexOf(m);
if(g<G&&field[m].groupIdx!==g||(k<0?now&1:!(now>>k+1&1)))continue;
if(k>=0){area.mine[q]|=1<<k;area.ranks[q]|=area.hits[q]<<3*k;}
area.met[q]|=1<<m;area.hits[q]++;
}
if(g===G)area.lead[now]=lead[area.met[q]];
}
}
return sets;
}
function solverSlotSearch(acts,field,at,limit,set,slots,leave,fixed,given,from,found,to){
const early=at<4,clear=at<0;
const{kept,main,need,low,floor,casters,mate,area}=set,{pale}=slots,n=acts.length,K=kept.length,free=field.length-K,all=(1<<K)-1,B=pale?3*K:2*K;
if(!K)return true;
const W=K+1,{seen,best}=solverSlotPool,stamp=++solverSlotPool.stamp;
let repeated=0;
const strict=fixed===2;
const twin=acts.map((a,i)=>{
for(let j=i-1;j>=0;j--)if(acts[j]===a){repeated|=1<<i;return 1<<j;}
return 0;
});
const opens=acts.reduce((bits,a,i)=>a&&a.kind==='X'?bits|1<<i:bits,0);
const gains=acts.map(function gain(a){
const saved=a?a.gains||(a.gains=[]):set.none;
if(saved[set.id])return saved[set.id];
if(a&&a.forms){
const list=a.forms.map(gain);
(a.kills||(a.kills=[]))[set.id]=[0,1].map(at=>a.forms.reduce((bits,f)=>bits|f.kills[set.id][at],0));
return saved[set.id]=list[0].map((x,i)=>Math.max(...list.map(row=>row[i])));
}
if(a){
(a.kills||(a.kills=[]))[set.id]=[0,3].map(at=>kept.reduce((bits,m,k)=>(a.kind!=='S'||a.use>>m&1)&&a.rows.some(r=>r&&r[m]&&r[m].some(d=>d[at]>=floor[k]))?bits|1<<k:bits,0));
if(a.kind==='S')(a.fit||(a.fit=[]))[set.id]=kept.reduce((bits,m,k)=>a.use>>m&1?bits|1<<k:bits,0);
}
const out=saved[set.id]=new Float64Array(4*W);
if(a)for(let c=0;c<4;c++)if(a.rows[c]){
const x=kept.map((m,k)=>{const d=a.rows[c][m];return d&&!(a.lone&&K>1&&main===1<<k)&&(a.kind!=='S'||a.use>>m&1)?Math.min(Math.max(...d.map(q=>q[0])),need[k]):0;}),most=a.kind==='S'?1:31-Math.clz32(a.counts);
for(let k=0;k<K;k++)out[c*W+k]=x[k];
out[c*W+K]=x.sort((p,q)=>q-p).slice(0,most).reduce((p,q)=>p+q,0);
}
return out;
});
const fades=mate.some(k=>k>=0)&&acts.reduce((bits,a,i)=>a&&a.rows.some(r=>r&&r.some(d=>d&&d.length>1))?bits|1<<i:bits,0);
let later=0;
const unfit=(left,live,loose)=>{
let sure=0,maybe=0,most=0;
for(let x=left;x;x&=x-1){const a=acts[31-Math.clz32(x&-x)];if(!a||a.kind==='X')continue;const k=a.kills[set.id];sure|=k[0];if(loose)maybe|=k[1];most+=a.kind==='S'?1:K;}
const rest=live&~sure;
if(rest&&(!loose||rest&rest-1||rest&~maybe))return true;
if(most>=K)return false;
for(let x=live;x;x&=x-1)most--;
return most<0;
};
const rest=(idle,left,spare)=>{
if(!left)return 0;
const id=idle<<8|left,at=id*6;
if(seen[id]===stamp)return at;
seen[id]=stamp;
const c=31-Math.clz32(idle),less=idle^1<<c;
if(spare){const from=rest(less,left,spare-1);for(let w=0;w<W;w++)best[at+w]=best[from+w];}
else for(let w=0;w<W;w++)best[at+w]=-Infinity;
for(let x=left;x;x&=x-1){
const i=31-Math.clz32(x&-x),a=acts[i];
if(twin[i]&left||!((a?a.actors:casters)>>c&1))continue;
const next=rest(less,left^1<<i,spare);
if(best[next+K]===-Infinity)continue;
const g=gains[i];
for(let w=0;w<W;w++){const y=best[next+w]+g[c*W+w];if(y>best[at+w])best[at+w]=y;}
}
return at;
};
const turns=(left,idle,pri,last,alive,gone,act)=>{
for(let x=strict?left&-left:left;x;x&=x-1){
const i=31-Math.clz32(x&-x),forms=acts[i]&&acts[i].forms;
if(twin[i]&left||left&opens&&!(opens>>i&1)||fixed&&!acts[i]&&(idle^15).toString(2).split('1').length-1!==at%4)continue;
for(let f=forms?forms.length:1;f--;){
const a=forms?forms[f]:acts[i],rank=a?a.pri:0;
if(rank<=pri)for(let c=rank===pri?last+1:0;c<4;c++)if(idle>>c&1&&(a?a.actors:casters)>>c&1&&aims(a,c,left^1<<i,idle^1<<c,rank,alive,gone,act))return true;
}
}
return false;
};
const worn=field.map(()=>0),loose=field.reduce((bits,t,m)=>kept.includes(m)?bits:bits|1<<m,0);
const wear=(a,c,hits,next)=>{
let ok=true;
for(let x=hits&=loose;x;x&=x-1){const m=31-Math.clz32(x&-x),d=a.rows[c][m];if(d&&(worn[m]+=d[d.length-1][1])>=field[m].hpLow)ok=false;}
ok=ok&&next();
for(let x=hits;x;x&=x-1){const m=31-Math.clz32(x&-x),d=a.rows[c][m];if(d)worn[m]-=d[d.length-1][1];}
return ok;
};
const aims=(a,c,left,idle,pri,alive,gone,act)=>{
if(!a||a.kind==='X')return act(a,c,left,idle,pri,alive,gone||!a,0,0,0,alive);
if(a.must&&left|later)return false;
if(a.kind==='S'){
if(a.lone&&(alive&alive-1||free>0&&!gone))return false;
const fit=a.fit[set.id];
for(let bits=alive&fit;bits;bits&=bits-1){
const k=31-Math.clz32(bits&-bits);
let twin=fades&(left|later)?-1:mate[k];
while(twin>=0&&!(alive>>twin&1&&alike(twin,k)))twin=mate[twin];
if(twin<0&&act(a,c,left,idle,pri,alive,gone,bits&-bits,0,0,alive))return true;
}
if(!gone)for(let x=loose&a.use;x;x&=x-1)if(a.rows[c][31-Math.clz32(x&-x)]&&wear(a,c,x&-x,()=>act(a,c,left,idle,pri,alive,gone,0,0,0,alive)))return true;
return false;
}
const now=alive<<1|+gone,q=((a.kind==='A'?area.G:a.group===undefined?area.lead[now]:a.group)<<K+1)+now,hits=area.hits[q];
return hits>0&&(a.counts>>hits&1)===1&&(area.met[q]&a.use)!==0&&(gone?act(a,c,left,idle,pri,alive,gone,area.mine[q],area.ranks[q],0,alive):wear(a,c,area.met[q],()=>act(a,c,left,idle,pri,alive,gone,area.mine[q],area.ranks[q],0,alive)));
};
const lo=new Array(K).fill(0),hi=new Array(K).fill(0),top=new Array(K).fill(0);
const same=(p,q)=>lo[p]===lo[q]&&hi[p]===hi[q]&&top[p]===top[q];
let alike=same;
const endsOf=(left,alive,gone)=>{
const ids=[0,0,0,0];
let size=0;
for(let x=left;x;x&=x-1){const a=acts[31-Math.clz32(x&-x)];ids[size++]=a?a.id:fixed?1048570+at%4:0;}
if(!strict)for(let i=1;i<4;i++)for(let j=i;j&&ids[j]<ids[j-1];j--){const x=ids[j];ids[j]=ids[j-1];ids[j-1]=x;}
if(slots.size>524288){slots.ends.clear();slots.size=0;}
const page=solverMapEntry(slots.ends,(ids[0]*1048576+ids[1])*(strict?-1:1)),key=((ids[2]*1048576+ids[3])*8+set.id)*64+(alive<<1|+gone),known=page.get(key);
if(known)return known;
const lack=new Array(K).fill(0),room=low.slice(),reach=new Array(K).fill(0),list=[];
let vague=false;
const close=(left,idle,pri,last,rest1,gone)=>{
slots.made++;
known:for(const o of list){
for(let k=0;k<K;k++)if(o[k]>lack[k]||o[K+k]<room[k]||pale&&o[2*K+k]>reach[k])continue known;
return false;
}
if(!left){
if(rest1)return false;
const box=lack.concat(room,pale?reach:[]);
for(let q=list.length-1;q>=0;q--)if(covers(box,list[q],K))list.splice(q,1);
list.push(box);
return false;
}
if(!rest1||unfit(left,rest1,pale&&!vague))return false;
const at=rest(idle,left,8-n);
let short=0;
for(let k=0;k<K;k++)if(rest1>>k&1&&best[at+k]<need[k]-lo[k]-(low[k]-1)&&(!pale||short++))return false;
return turns(left,idle,pri,last,rest1,gone,drop);
};
const drop=(a,c,left,idle,pri,alive,gone,bits,ranks,k,after)=>{
while(k<K&&!(bits>>k&1))k++;
if(k===K)return SolverActionGate.fall(alive,alive^after,main)&&close(left,idle,pri,c,after,gone);
const row=a.rows[c][kept[k]],l=lack[k],m=room[k],x=lo[k],y=hi[k],z=top[k];
if(!row)return false;
const d=row[Math.min(ranks>>3*k&7,row.length-1)],over=Math.min(m,low[k]-y-d[1]);
if(over>l){
room[k]=over;lo[k]=x+d[0];hi[k]=y+d[1];top[k]=z+d[3];
drop(a,c,left,idle,pri,alive,gone,bits,ranks,k+1,after);
lo[k]=x;hi[k]=y;top[k]=z;room[k]=m;
}
if(!gone)return false;
const least=Math.max(l,need[k]-x-d[0]),less=Math.min(m,low[k]-y-d[2]);
if(least<less&&d[0]>=floor[k]){
lack[k]=least;room[k]=less;
drop(a,c,left,idle,pri,alive,gone,bits,ranks,k+1,after&~(1<<k));
lack[k]=l;room[k]=m;
}
const was=reach[k],near=Math.max(was,low[k]-z-d[3]);
if(pale&&!left&&!vague&&d[3]>=floor[k]){
vague=true;reach[k]=near;
drop(a,c,left,idle,pri,alive,gone,bits,ranks,k+1,after&~(1<<k));
vague=false;reach[k]=was;
}
return false;
};
alike=(p,q)=>same(p,q)&&lack[p]===lack[q]&&room[p]===room[q]&&reach[p]===reach[q];
close(left,15,Infinity,-1,alive,gone);
alike=same;
for(let grown=true;grown;){
grown=false;
for(let k=1;k<K;k++)if(mate[k]>=0&&alive>>k&alive>>k-1&1)for(let i=0,n=list.length;i<n;i++){
const box=list[i].slice();
for(let at=k;at<B;at+=K){box[at]=list[i][at-1];box[at-1]=list[i][at];}
if(!list.some(o=>covers(o,box,K))){list.push(box);grown=true;}
}
}
const out=list.length?[].concat(...list):SOLVER_SLOT_NONE;
page.set(key,out);
slots.size+=1+out.length;
return out;
};
let steps=64,whole;
const goals=[],least=new Array(K),required=need.reduce((a,b)=>a+b,0)-(pale?Math.max(...need):0);
const place=(left,idle,pri,last,alive,gone)=>{
if(++steps>limit)return true;
if(!left){
nextGoal:for(let i=0;i<goals.length;i+=3)if(goals[i]===alive){
const box=goals[i+1],j=goals[i+2];
for(let k=0;k<K;k++)if(alive>>k&1&&(lo[k]<box[j+k]||hi[k]>=box[j+K+k]||pale&&top[k]<box[j+2*K+k]))continue nextGoal;
return true;
}
return false;
}
if(!alive)return false;
const at=rest(idle,left,0);
let sum=best[at+K];
for(let k=0;k<K;k++){const x=alive>>k&1?lo[k]:need[k];if(alive>>k&1&&x+best[at+k]<least[k])return false;sum+=x;}
return sum>=whole&&turns(left,idle,pri,last,alive,gone,strike);
};
const strike=(a,c,left,idle,pri,alive,gone,bits,ranks,k,after)=>{
while(k<K&&!(bits>>k&1))k++;
if(k===K)return SolverActionGate.fall(alive,alive^after,main)&&place(left,idle,pri,c,after,gone);
const row=a.rows[c][kept[k]],x=lo[k],y=hi[k],z=top[k];
if(!row)return false;
const d=row[Math.min(ranks>>3*k&7,row.length-1)];
if(gone&&x+d[0]>=need[k]&&y+d[2]<low[k]&&d[0]>=floor[k]&&strike(a,c,left,idle,pri,alive,gone,bits,ranks,k+1,after&~(1<<k)))return true;
if(y+d[1]>=low[k])return false;
lo[k]=x+d[0];hi[k]=y+d[1];top[k]=z+d[3];
const ok=strike(a,c,left,idle,pri,alive,gone,bits,ranks,k+1,after);
lo[k]=x;hi[k]=y;top[k]=z;
return ok;
};
const open=left=>{
const at=rest(15,left,0);
if(best[at+K]===-Infinity)return false;
const second=((1<<n)-1)^left,after=rest(15,second,8-n);
if(best[at+K]+best[after+K]<required)return false;
let short=0;
for(let k=0;k<K;k++)if(best[at+k]+best[after+k]<need[k]&&(!pale||short++))return false;
goals.length=0;
for(let alive=all;alive;alive=early&&leave!==false?alive-1:0){
if(leave===(alive===all)||!SolverActionGate.fall(all,all^alive,main))continue;
let sum=0;
for(let k=0;k<K;k++)if(!(alive>>k&1))sum+=best[at+k]<need[k]?Infinity:need[k];
if(sum>best[at+K])continue;
if(unfit(second,alive,pale)||alive!==all&&unfit(left,all^alive,false))continue;
const ends=endsOf(second,alive,early);
for(let j=0;j<ends.length;j+=B){
let all=sum;
for(let k=0;k<K;k++)if(alive>>k&1)all+=ends[j+k]>best[at+k]?Infinity:ends[j+k];
if(all>best[at+K])continue;
if(!goals.length){least.fill(Infinity);whole=Infinity;}
goals.push(alive,ends,j);
for(let k=0;k<K;k++)least[k]=Math.min(least[k],alive>>k&1?ends[j+k]:need[k]);
whole=Math.min(whole,all);
}
}
if(!goals.length)return false;
later=second;
const ok=place(left,15,Infinity,-1,all,clear&&leave!==false);
later=0;
return ok;
};
const code=(codes,left)=>{let sum=set.id*390625;for(let x=left;x;x&=x-1)sum+=codes[31-Math.clz32(x&-x)];return sum;};
let lost=slots.made<33554432+4096*slots.lost,live=false;
if(to&&!lost)to.total=-1;
for(let left=15;lost&&left<(strict?16:1<<n);){
let ok=(clear||!!(left>>at&1)===early)&&(left&opens)===opens;
for(let x=left&repeated;ok&&x;x&=x-1)ok=twin[31-Math.clz32(x&-x)]&left;
if(ok&&(!given||from.open.has(code(given,left)))&&open(left)){
if(to){to.open.add(code(found,left));live=true;}
else lost=false;
}
const last=left&-left,next=left+last;
left=next|(left^next)/last>>>2;
}
solverSlotPool.steps=steps;
return lost&&!live;
}
function solverSlotTable(a,field,chars){
if(a.table)return a.table;
const T=field.length,C=chars.length,W=1<<T;
if(a.parts){
const ts=a.parts.map(f=>solverSlotTable(f,field,chars)),wide=Math.max(...ts.map(t=>t.wide)),most=k=>ts[0][k].map((x,i)=>Math.max(...ts.map(t=>t[k][i]))),table=a.table={lo:[],hi:[],head:[],peak:most('peak'),lift:most('lift'),crest:most('crest'),surge:most('surge'),wide};
for(let c=0;c<C;c++)for(let m=0;m<T;m++)for(let k=0;k<wide;k++)for(let e=0;e<4;e++){
const ds=[];
a.parts.forEach((f,i)=>{const t=ts[i],at=((c*T+m)*t.wide+Math.min(k,t.wide-1))*4+e;if(t.lo[at]>=0&&(f.kind!=='S'||f.use>>m&1))ds.push([t.lo[at],t.hi[at],t.head[at]]);});
table.lo.push(Math.max(-1,...ds.map(d=>d[0])));table.hi.push(Math.min(...ds.map(d=>d[1])));table.head.push(Math.min(...ds.map(d=>d[2])));
}
return table;
}
const wide=Math.max(...a.rows.map(r=>r?Math.max(...r.map(x=>x?x.length:0)):0)),size=C*T*wide*4;
const lo=new Int32Array(size).fill(-1),hi=new Int32Array(size),head=new Int32Array(size),peak=new Int32Array(C*W),lift=new Int32Array(W*4),tops=new Array(T);
const crest=new Int32Array(C*W),surge=new Int32Array(W*4),highs=new Array(T);
for(let c=0;c<C;c++)if(a.rows[c])for(let e=0;e<(a.egg?4:1);e++){
for(let m=0;m<T;m++){
const row=a.rows[c][m];
tops[m]=highs[m]=0;
if(!row||a.v.repRoles&&!((a.kind==='S'&&!a.lone?a.v.repRoles[field[m].hex]:a.v.repRoles.all)&1<<(chars[c].slot-1)))continue;
for(let k=0;k<wide;k++){
const d=row[Math.min(k,row.length-1)],at=((c*T+m)*wide+k)*4+e;
const w=e?solverActionDamage(a.sk,field[m].hex,null,d[4],a.hits,getTensionTier(e).mul,actorLv(chars,null,c)):null;
lo[at]=Math.floor(w?w.min:d[0]);hi[at]=Math.floor(w?w.max:d[1]);head[at]=a.hits>1?Math.floor(w?w.head:d[2]):0;
tops[m]=Math.max(tops[m],Math.min(lo[at],field[m].hp));highs[m]=Math.max(highs[m],Math.min(hi[at],field[m].hp));
}
}
for(let bits=1;bits<W;bits++){
let top=0,high=0;
for(let g=0;g<(a.kind==='A'?1:Math.max(T,field[T-1].groupIdx+1));g++){
let sum=0,most=0;
for(let m=0;m<T;m++)if(bits>>m&1&&(a.kind==='A'||(a.kind==='S'?m===g:field[m].groupIdx===g&&(a.group===undefined||a.group===g)))){sum+=tops[m];most+=highs[m];}
top=Math.max(top,sum);high=Math.max(high,most);
}
if(!e){peak[c*W+bits]=top;crest[c*W+bits]=high;}
else{lift[e*W+bits]=Math.max(lift[e*W+bits],top-peak[c*W+bits]);surge[e*W+bits]=Math.max(surge[e*W+bits],high-crest[c*W+bits]);}
}
}
return a.table={lo,hi,head,peak,lift,crest,surge,wide};
}
const solverEggMask=combo=>combo.reduce((bits,v,i)=>v.id===SKILL_ID.おうえん?bits|1<<i:bits,0);
let solverBoostLost;
{
const hp=new Int32Array(45),low=new Int32Array(45),need=new Int32Array(32),tall=new Int32Array(32),packs=[];
const gains=new Int32Array(2048),most=new Int32Array(8192),bonus=new Int32Array(288);
const crests=new Int32Array(2048),peaks=new Int32Array(8192),surges=new Int32Array(288),slack=new Int32Array(32);
const kinds=new Uint8Array(8),left=new Uint8Array(8),heads=new Uint8Array(8),held=new Uint8Array(4),count=new Uint8Array(256);
for(let mask=1;mask<256;mask++)count[mask]=count[mask&mask-1]+1;
const acts=[],tables=[],books=new Map(),spans=new Int8Array(8),masks=[];
let field,lead,n,T,V,size,gone,kept,flee,fall,steps,egged,pale,merged,opener,metals;
const forks=(i,a,v,bits)=>{
const t=tables[v];
let out=0;
if(merged&&!acts[v].must)for(let m=0,k=0;m<T;m++)if(bits>>m&1){
const at=((a*T+m)*t.wide+Math.min(k++,t.wide-1))*4+Math.min(held[a],3);
if(hp[i*5+m]<=t.lo[at]&&low[i*5+m]>t.hi[at])out|=1<<m;
}
return out;
};
const strike=(i,a,v,bits,alive,slain,skip)=>{
const t=tables[v],e=Math.min(held[a],3),from=i*5,to=from+5;
const end=pale&&i===n-1;
let rest=alive,k=0,main=false,vague=false;
for(let m=0;m<T;m++){
if(!(alive>>m&1))continue;
const x=hp[from+m],y=low[from+m];
if(!(bits>>m&1)){hp[to+m]=x;low[to+m]=y;continue;}
const at=((a*T+m)*t.wide+Math.min(k++,t.wide-1))*4+e,lo=t.lo[at],head=t.head[at];
const early=head&&head>=y;
if(lo<0||early&&!end)return-1;
hp[to+m]=x-lo;low[to+m]=y-t.hi[at];
if(end&&(x>lo||early)&&low[to+m]<=0){
if(vague||t.hi[at]<field[m].killFloor)return-1;
vague=true;
}else if(x<=lo&&!(skip>>m&1)){
if(i<gone||lo<field[m].killFloor)return-1;
}else{
if(low[to+m]<=0||acts[v].must)return-1;
continue;
}
if(!field[m].groupIdx)main=true;
else if(!slain&&!main)return-1;
rest&=~(1<<m);
}
return e&&!main&&i<n-1?-1:rest;
};
const helps=(i,a,b)=>b!==a&&(i>=4?b>a:b<a||kinds[b]===1||fall!==false&&gone<b);
const place=(i,eggs,last,alive,slain,cut,charged,rest)=>{
if(i===n)return!alive&&!charged;
if(!alive)return false;
if(++steps>262144)return true;
const own=i%4;
if(!own){
if(i&&fall!==undefined&&cut!==fall)return false;
last=-1;
}
const live=i>gone?alive:alive&kept,from=i*5,limit=rest<<T,plus=eggs+charged<<T;
for(const bits of packs){
if(bits&~live)continue;
const at=from+31-Math.clz32(bits&-bits),x=hp[at],sum=need[bits]=need[bits&bits-1]+x,top=tall[bits]=Math.max(tall[bits&bits-1],x);
if(sum-(pale?top:0)>most[limit+bits]+bonus[plus+bits])return false;
if(pale&&sum-(slack[bits]=Math.max(slack[bits&bits-1],x-low[at]))>peaks[limit+bits]+surges[plus+bits])return false;
}
const end=4-Math.min(4-own,n-i),kind=kinds[i];
if(kind)for(let m=0;m<T;m++){hp[from+5+m]=hp[from+m];low[from+5+m]=low[from+m];}
for(let a=last+1;a<=end;a++){
if(kind===2){
if(flee[a]&&!held[a]&&(!slain||metals)&&place(i+1,eggs,a,alive&~flee[a],slain,cut||i<4,charged,rest))return true;
continue;
}
if(kind===3){
if(opener.actors>>a&1&&!held[a]&&place(i+1,eggs,a,alive,slain,cut,charged,rest))return true;
continue;
}
if(kind){
for(let b=0;b<4;b++)if(helps(i,a,b)){
held[b]++;
const ok=place(i+1,eggs-1,a,alive,slain,cut,charged+1,rest);
held[b]--;
if(ok)return true;
}
continue;
}
for(let v=0;v<V;v++){
const act=acts[v],e=held[a];
if(!left[v]||!(act.actors>>a&1)||act.must&&i<n-1||e&&!act.egg)continue;
const book=act.book,user=book===undefined?a:books.get(book);
if(user!==undefined&&user!==a)continue;
for(let g=0;g<T+metals;g++){
let bits=0;
if(act.kind==='S'){
if(act.lone&&alive!==1<<g)continue;
bits=alive&1<<g;
}else{
if(act.kind==='A'?g:(act.group===undefined?lead[alive]:act.group)!==g)continue;
for(let m=0;m<T;m++)if(alive>>m&1&&(act.kind==='A'||field[m].groupIdx===g))bits|=1<<m;
if(!(act.counts>>count[bits]&1))continue;
}
if(!(bits&act.use))continue;
if(act.kind==='S'){
let twin=g-1;
while(twin>=0&&!(alive>>twin&1&&field[twin].groupIdx===field[g].groupIdx&&hp[from+twin]===hp[from+g]&&low[from+twin]===low[from+g]))twin--;
if(twin>=0&&!tables.some((t,u)=>left[u]&&t.wide>1))continue;
}
for(let both=forks(i,a,v,bits),skip=both;;skip=skip-1&both){
const next=strike(i,a,v,bits,alive,slain,skip);
if(next>=0&&!(i===n-1&&next)){
left[v]--;held[a]=0;
if(user===undefined)books.set(book,a);
const ok=place(i+1,eggs,a,next,slain||next!==alive,cut||next!==alive&&i<4,charged-e,rest^1<<heads[v]+left[v]);
left[v]++;held[a]=e;
if(user===undefined)books.delete(book);
if(ok)return true;
}
if(!skip)break;
}
}
}
}
return false;
};
const bound=eggs=>{
let stale=-1;
for(let i=0,s=0;i<n;i++){
if(kinds[i])continue;
const own=i%4,end=4-Math.min(4-own,n-i),span=own*8+end*2+(i===n-1?1:0);
if(spans[s]===span){s++;continue;}
spans[s]=span;stale=s;
gains.fill(0,s*V<<T,(s+1)*V<<T);crests.fill(0,s*V<<T,(s+1)*V<<T);
for(let v=0;v<V;v++){
if(acts[v].must&&i<n-1)continue;
const{peak,crest}=tables[v],base=s*V+v<<T;
for(let a=own;a<=end;a++)for(const bits of packs){
const x=peak[(a<<T)+bits],y=crest[(a<<T)+bits];
if(x>gains[base+bits])gains[base+bits]=x;
if(y>crests[base+bits])crests[base+bits]=y;
}
}
s++;
}
for(let e=egged+1;e<=eggs;e++)for(const bits of packs){
let top=0,high=0;
for(let k=1;k<=e&&k<4;k++)for(let v=0;v<V;v++){
top=Math.max(top,tables[v].lift[(k<<T)+bits]+(e>k?bonus[(e-k<<T)+bits]:0));
high=Math.max(high,tables[v].surge[(k<<T)+bits]+(e>k?surges[(e-k<<T)+bits]:0));
}
bonus[(e<<T)+bits]=top;surges[(e<<T)+bits]=high;
}
egged=Math.max(egged,eggs);
for(const mask of masks){
const s=size-count[mask],to=mask<<T;
if(!mask||s>stale)continue;
for(const k of packs)most[to+k]=peaks[to+k]=0;
for(let v=0;v<V;v++){
const same=mask>>heads[v]&(1<<left[v])-1;
if(!same)continue;
const from=(mask^1<<heads[v]+31-Math.clz32(same))<<T,base=s*V+v<<T;
for(const k of packs){
const x=gains[base+k]+most[from+k],y=crests[base+k]+peaks[from+k];
if(x>most[to+k])most[to+k]=x;
if(y>peaks[to+k])peaks[to+k]=y;
}
}
}
};
solverBoostLost=(combo,{assignmentSearch:search,multiPlayer,bat,walk},whole)=>{
if(combo.length>=8||combo[combo.length-1].id===SKILL_ID.みのがす)return;
const{chars}=search,slots=solverSlotState(search);
pale=!solverGoldFound();merged=!!whole;
({field,lead,metals}=slots);T=field.length;
if(T<(metals?1:2)||T>5||solverSlotMercy(combo,walk,slots)===undefined)return;
let mercy=false;
acts.length=tables.length=0;V=size=0;
for(const v of combo){
if(v.id===SKILL_ID.みのがす){
if(mercy)return;
flee=slots.flee.map(bits=>!metals&&bits&1?0:bits);
if(!flee.some(Boolean))return;
mercy=true;continue;
}
if(metals&&isMetalExecutionAction(v)){opener=solverSlotAction(v,slots,search);continue;}
const forms=whole&&whole(v,slots,search),act=whole?forms&&forms.plain:solverSlotAction(v,slots,search);
if(!act||act.pri)return;
size++;
let k=acts.indexOf(act);
if(k<0){k=V++;acts.push(act);tables.push(solverSlotTable(act,field,chars));left[k]=0;}
left[k]++;
}
const all=(1<<T)-1;
kept=mercy?flee.reduce((bits,x)=>bits&~x,all):all;
const stay=mercy?all&~flee.reduce((bits,x)=>x?bits&x:bits,all):all;
packs.length=0;
for(let bits=1;bits<=all;bits++)if(!(bits&~stay))packs.push(bits);
fall=metals?undefined:solverRoundFall(combo,T,bat);
for(let m=0;m<T;m++){hp[m]=field[m].hp;low[m]=field[m].hpLow;}
masks.length=0;masks.push(0);
for(let v=0,at=0;v<V;v++){
heads[v]=at;
for(let k=1,w=masks.length;k<=left[v];k++)for(let i=0;i<w;i++)masks.push(masks[i]|(1<<k)-1<<at);
at+=left[v];
}
spans.fill(-1);egged=0;
const out=new Map();
for(const{eggs,mul}of makeEggOnPrefix(null,combo,-1,8,multiPlayer)){
if(!pale&&combo.minEggs>eggs)continue;
let short=!whole&&solverPartyCannotClear(metals?combo.concat(makeEggOnPrefix(eggs)):makeEggOnPrefix(eggs).concat(combo),search,mul,null);
for(const placed of makeEggOnPrefix(eggs,combo,metals?solverMercyIndex(combo):-1)){
const where=solverEggMask(placed);
out.set(where,true);
short=short&&(!search.trackMercy||solverPartyCannotClear(placed,search,mul,null));
if(short)continue;
n=placed.length;gone=-1;
for(let i=0;i<n;i++){
const{id}=placed[i];
kinds[i]=id===SKILL_ID.おうえん?1:id===SKILL_ID.みのがす?2:metals&&id===SKILL_ID.一閃づき?3:0;
if(kinds[i]===2)gone=i;
}
const first=kinds.indexOf(1);
let able=false;
for(let a=first%4;a<=4-Math.min(4-first%4,n-first);a++)for(let b=0;b<4;b++)able=able||helps(first,a,b);
if(!able)continue;
bound(eggs);
steps=0;
if(place(0,eggs,-1,all,metals>0,false,0,(1<<size)-1))out.set(where,false);
}
}
return out;
};
}
let solverSetMoved=false;
function solverSetLost(combo,search){
solverSetMoved=false;
const walk=_solverGoldState.walk,state=(search.setChecks||(search.setChecks=[{steps:0,lost:0},{steps:0,lost:0}]))[+solverGoldFound()];
if(combo[combo.length-1].id===SKILL_ID.みのがす||state.steps>SOLVER_SLOT_STEPS+4096*state.lost)return false;
solverSlotPool.steps=0;
const lost=solverSlotLost(combo,{walk,assignmentSearch:search},SOLVER_SLOT_STEPS);
state.steps+=solverSlotPool.steps;
if(lost)state.lost++;
else if(solverGoldFound()&&!solverFieldMetal)solverSetMoved=solverSlotLost(combo,{walk,assignmentSearch:search},SOLVER_SLOT_STEPS,undefined,true);
return lost||solverSetMoved;
}
{const recover=solverRecoverMercy,prefix=solverPermutePrefix;
let firsts=null,seats,codes,moving=null;
const cut=solverMercyRouteCut;
solverMercyRouteCut=(field,trial)=>!!moving&&solverSlotLost(trial,moving,SOLVER_SLOT_STEPS,undefined,2)||cut(field,trial);
solverRecoverMercy=(context,combo,...rest)=>{
if(!context.useStats)return recover(context,combo,...rest);
const{walk,assignmentSearch}=context,at=solverMercyIndex(combo,walk);
firsts=null;
if(at>=0&&combo.length>4&&assignmentSearch.chars){
const splits=solverSplitsOf(combo,at,v=>solverVariantId(v));
seats=at<4?3:4;codes=combo.map(v=>splits.ids.get(solverVariantId(v)));
if(solverSlotLost(combo,{walk,assignmentSearch},SOLVER_SLOT_STEPS,undefined,undefined,null,splits))return null;
if(splits.open.size&&splits.total>0)firsts=new Set([...splits.open].map(x=>x%390625));
}
moving=context;
const found=recover(context,combo,...rest);
firsts=moving=null;
return found;
};
solverPermutePrefix=(combo,slots,cur,...rest)=>{
const keep=prefix(combo,slots,cur,...rest),open=firsts,of=codes,n=seats;
if(!open||slots.length!==combo.length-1)return keep;
return alive=>cur.length===n&&!open.has(cur.reduce((sum,i)=>sum+of[i],0))?undefined:keep?keep(alive):alive;
};
}
{const base=permuteComboSlots;permuteComboSlots=(...args)=>{
const found=base(...args);
if(found&&found.impossible&&solverSetMoved){found.impossible=solverSetMoved=false;}
return found;
};}
const solverClearLost=(combo,search)=>{
const walk=_solverGoldState.walk;
if(!walk||walk.planType!=='kill_all'||combo.length<=4||!search.chars||solverFieldMetal||isMetalHex(search.hexId)||solverEggMask(combo))return false;
if(!solverGoldFound()&&planAFinisher(combo,search,8,true))return false;
return solverSlotLost(combo,{walk,assignmentSearch:search},4*SOLVER_SLOT_STEPS);
};
let solverBoostKnown=null;
{const base=solverAssignmentField;solverAssignmentField=(combo,search,tensionMul,fourceEls,visit,metal,hasPriority)=>{
const field=base(combo,search,tensionMul,fourceEls,visit,metal,hasPriority);
if(field===true||visit||search.opening)return field;
if(solverBoostKnown&&solverBoostKnown.get(solverEggMask(combo))||(solverFieldMetal||field&&field.mercy>=0?solverSetLost(combo,search):solverClearLost(combo,search)))return true;
return field;
};}
{const base=solverBoostCombos;solverBoostCombos=(combo,context,req,baseRank,add)=>{
const{assignmentSearch:search}=context;
if(context.show&&context.show.edge<Infinity&&solverShowLimit(context)&&context.boosts!==null&&solverShowOver(context,{edge:context.show.edge-8388608},combo)){
solverSeatKeep(context,combo);
(context.boosts||(context.boosts=[])).push([combo,req,baseRank,add]);
return;
}
if(!context.useStats||combo.length<=4||!search.chars)return base(combo,context,req,baseRank,add);
const known=solverBoostLost(combo,context);
if(known&&[...known.values()].every(Boolean))return;
solverBoostKnown=known;
try{base(combo,context,req,baseRank,add);}finally{solverBoostKnown=null;}
};}
function solverPaperShort(combo,targets,mercyAt,groups,bound){
const living=targets.map((g,i)=>({g,i,count:mercyAt>=0&&g.death>0?(i===0?1:0):g.count})).filter(({g,count})=>count>0&&!(solverFieldMetal&&isMetalHex(g.hex))),n=living.length;
if(!n||n>groups||!living.every(({g})=>MONSTER_DB[g.hex]))return;
const hp=living.map(({g})=>MONSTER_DB[g.hex].s[0]),need=living.map(({count},i)=>count*monHpMin(hp[i])),minNeed=living.map(({count},i)=>count*hp[i]),highs=[],lows=[];
let choices=0;
for(let ci=0;ci<combo.length;ci++){
const v=combo[ci];
if(!(v.at>0)||solverFieldMetal&&isMetalExecutionAction(v))continue;
const kind=SolverActionGate.targetKind(lookupSkill(v.id));
if(!kind)return;
for(let t=0;t<n;t++){
const{g,i,count}=living[t],d=bound(v,g.hex,g,i,ci),hits=kind==='A'||kind==='G'?count:1,high=d?d.max*hits:0,low=d?d.min*hits:0;
if(!Number.isFinite(high)||!Number.isFinite(low))return;
need[t]-=high;minNeed[t]-=low;
if(kind!=='A'){const slot=choices*n+t;highs[slot]=high;lows[slot]=low;}
}
if(kind!=='A')choices++;
}
const shift=(slot,t,way)=>{need[t]+=way*highs[slot];minNeed[t]+=way*lows[slot];};
const fits=left=>{
let uncertain=0;
for(let t=0;t<n;t++)if(need[t]>0||minNeed[t]>hp[t]||minNeed[t]>0&&++uncertain>+!solverGoldFound())return false;
if(!left)return true;
const slot=(left-1)*n;
for(let t=0;t<n;t++)shift(slot+t,t,1);
for(let t=0;t<n;t++){
shift(slot+t,t,-1);
if(fits(left-1))return true;
shift(slot+t,t,1);
}
for(let t=0;t<n;t++)shift(slot+t,t,-1);
return false;
};
return!fits(choices);
}
function solverScreenOrders(context,e,orange,key,longProof,below,screen,paper,again){
const{bat,hexId,isMetal,T,_offTargets,singleNonMetal,_offProofs}=context,combo=e.combo,g=_solverGoldState;
const two=combo.length>4,mercyAt=paper?paper.mercyAt:solverMercyIndex(combo),spare=two&&bat-solverComboFacts(combo,'at');
const plain=!!paper||!solverFieldMetal&&solverComboFacts(combo,'plain');
const mixedMetal=solverFieldMetal&&T>1&&(!isMetal||_offTargets.some(g=>!isMetalHex(g.hex)))&&combo.some(isMetalExecutionAction)&&solverComboFacts(combo,'plain');
const metalTail=mixedMetal&&isMetal&&mercyAt<0&&combo.some(v=>v.metalFirst);
let fieldProof,strict=false,strictProof;
const form=()=>paper||(paper=solverOrderPower(combo));
const multiMercy=two&&plain&&mercyAt>=0&&context.walk.multiMercy&&solverGoldFound()&&combo.some(solverEggSource);
const splitEgg=two&&T>1&&plain&&mercyAt<0&&!_offTargets[0].death&&combo.some(solverEggSource)&&form().ids.some((id,i,ids)=>{
if(ids.indexOf(id)===i)return false;
const sk=lookupSkill(combo[i].id);
return sk.dmg&&!sk.dmg.st&&sk.target==='S';
});
const windowOK=(c,end,grade,unordered)=>{
if(end!==undefined){
if(!fieldProof){
const field=solverStructureStep(_offTargets,true),{transitions,masks:fields,full,targets}=field,choices=new Map();
const{ids,fEls,eggs,boost}=form(),levels=eggs&&(multiMercy||longProof||metalTail||splitEgg&&unordered)?{}:null;
const priority=strict||((plain||metalTail)&&(mercyAt<0||_solverSearchLimited||solverGoldFound()&&!below)?solverGoldFound()&&!below:undefined);
const{main,mercy}=solverOrderMasks(targets);
for(let n=levels?0:eggs;n<=eggs;n++){
const tier=n?getTensionTier(n).mul:1,table=tier===boost?choices:new Map(),buffs=tier+'|'+(fEls||'')+'|'+(priority===undefined?'':+priority)+'|';
if(levels)levels[tier]=table;
for(let ci=0;ci<combo.length;ci++){
const v=combo[ci];
if(table.has(v))continue;
const key=buffs+ids[ci],cached=transitions.get(key);
if(cached){table.set(v,cached);continue;}
let states;
if(!(v.at>0))states=solverZeroATStates(v,full,main,mercy);
else if(mixedMetal&&isMetalExecutionAction(v)){
states=[];
for(let mask=1;mask<=full;mask++){
const edges=states[mask]=[];
for(let t=0;t<T;t++){const take=1<<t;if((take&mask)&&isMetalHex(targets[t].hex))edges.push({take,can:take,hit:0});}
}
}else states=solverMaskHits(combo,ci,tier,fEls,targets,fields,mixedMetal,priority);
table.set(v,states);transitions.set(key,states);
}
}
const cache=_solverDmgCache.search;
const envelope=!solverFieldMetal&&(cache.envelope||(cache.envelope=new Map()));
const ratios=envelope&&eggs&&(cache.ratios||(cache.ratios=new Map()));
const sweep=(v,sk,stat,inst,n,els,mul,r)=>{
const at=solverDamageSeries(v,sk,inst.hex,n,els,mul,99),stats=stat?{...EXT_STATS}:null;
let prior;
for(let x=stat?solverStatMin(stat,v.equip):999;x<=999;x++){
if(stat)stats[stat]=x;
const w=at(stats);
if(w!==prior&&w.max>0){
const a=w.min,b=w.max;
if(a*r[1]>r[0]*b){r[0]=a;r[1]=b;}
}
prior=w;
}
};
const fixed=_offTargets.some(g=>g.death===0);
const ceiling=inst=>{
const cap=inst.hpLow-1;
if(solverFieldMetal)return cap;
let p=0,q=1;
for(let ci=0;ci<combo.length;ci++){
const v=combo[ci];
if(!(v.at>0)||isSolverNonDamageRemoval(v))continue;
const prefix=ids[ci]+'|'+inst.hex+'|',key=prefix+(fEls||'')+(fixed?'|':'/')+T;
let list=envelope.get(key);
if(list===null)return cap;
if(!list||eggs){
const sk=lookupSkill(v.id),stat=solverConditionStatKeys(sk,false,combo,null,ci);
if(stat.length!==1&&(!fixed||!sk.dmg||sk.dmg.st)){if(!eggs)envelope.set(key,null);return cap;}
if(!eggs)list=[0,1];
const boosts=eggs&&solverEggDamageAction(v,sk)?eggs:0;
for(let n=1;n<=(atkDecay(sk)?Math.min(T,5):1);n++)for(const els of fEls?[null,fEls]:[null]){
if(!eggs){
sweep(v,sk,stat[0],inst,n,els,1,list);
}else for(let k=list?1:0;k<=boosts;k++){
const mul=k?getTensionTier(k).mul:1,id=prefix+n+'|'+(els||'')+'|'+mul;
let r=ratios.get(id);
if(!r){
r=[0,1];
sweep(v,sk,stat[0],inst,n,els,mul,r);
ratios.set(id,r);
}
if(r[0]*q>p*r[1]){p=r[0];q=r[1];}
}
}
if(!eggs)envelope.set(key,list);
}
if(list&&list[0]*q>p*list[1]){p=list[0];q=list[1];}
}
return Math.min(cap,Math.floor(p*cap/q));
};
const ceil=[];
let sameMain=false,repeat,chipHits;
for(let i=0;i<T;i++){
let k=0;
while(k<i&&(targets[k].hex!==targets[i].hex||targets[k].hpLow!==targets[i].hpLow))k++;
ceil.push(k<i?ceil[k]:ceiling(targets[i]));
if(!k&&targets[i].groupIdx)sameMain=true;
}
if(sameMain&&longProof&&plain&&two&&!eggs&&!fEls&&!solverFieldMetal)for(let i=1;i<combo.length;i++){
const v=combo[i];
if(!(v.at>0)||combo.indexOf(v)===i)continue;
const sk=lookupSkill(v.id);
if(!sk.dmg||sk.dmg.st||!sk.dmg.rises||sk.target!=='S'||v.at===sk.miss||v.equip||v.earlyKill||SolverActionGate.hits(v)!==1)continue;
repeat=v;
if(context.walk.releaseKill&&mercyAt<0&&solverGoldFound()&&!below){
const states=choices.get(v);
let valid=states[full].length===T;
for(let mask=full;valid&&mask;mask--){
let covered=0;
for(const edge of states[mask]){
const t=31-Math.clz32(edge.hit),d=edge.damage[t];
if(edge.can||!edge.hit||edge.hit&(edge.hit-1)||d!==states[full][t].damage[t]||d.head||!Number.isFinite(d.min)||!Number.isFinite(d.max)){valid=false;break;}
covered|=edge.hit;
}
if(covered!==mask)valid=false;
}
if(valid)chipHits=states[full];
}
break;
}
fieldProof={field,full,main,targets,choices,levels,ceil,sameMain,repeat,chipHits,mercyAction:combo[mercyAt],spent:new Float64Array((combo.length+1)*4*T),removed:spare===solverRoundCost(combo,T,true),dead:new Set(),keys:new Float64Array(combo.length+1)};
}
const{full,main,targets,choices,levels,ceil,spent,removed,mercyAction,dead,keys}=fieldProof,width=T*4;
const gold=solverGoldFound(),goal=grade?2:1;
const indexed=context.walk.releaseKill&&gold&&!below&&plain&&mercyAt<0&&!levels&&!form().fEls&&c.every(v=>v.at>0);
const chipHits=indexed&&fieldProof.chipHits;
let deep=0,known=-1,allocation;
for(let k=0,key=(c.length*10+end+1)*2+ +gold;!unordered&&k<c.length;k++){const i=combo.indexOf(c[k]);if(i<0)break;keys[k]=key=key*16+i+1;known=k;if(dead.has(key))return false;}
const tail=(longProof||metalTail)&&!unordered&&(fieldProof.suffixMasks||(fieldProof.suffixMasks=new Int32Array(c.length+1)));
if(tail){
const suffix=indexed?fieldProof.routes||(fieldProof.routes=new Map()):fieldProof.suffix||(fieldProof.suffix=new Map());
tail[c.length]=1;
for(let ci=c.length-1;ci>=0;ci--){
const v=c[ci],states=choices.get(v)||(v.id===SKILL_ID.みのがす&&choices.get(mercyAction));
if(!states){tail[ci]=-1;continue;}
const next=tail[ci+1],table=solverMapEntry(suffix,states);
let allowed=table.get(next);
if(allowed===undefined){
allowed=0;
if(indexed){
const move=solverStructureBounds(states,v,fieldProof);
if(next===1)allowed=move.ends;
else for(let mask=1;mask<=full;mask++)if(move.step[mask]&next)allowed|=1<<mask;
}else for(let mask=1;mask<=full;mask++){
edges:for(const edge of states[mask]){
for(let take=edge.can;;take=(take-1)&edge.can){
if(next>>>(mask^take)&1){allowed|=1<<mask;break edges;}
if(!take)break;
}
}
}
table.set(next,allowed);
}
tail[ci]=ci===4?allowed&(removed?~(1<<full):1<<full):allowed;
if(!tail[ci])return 0;
}
}
let slots=0,extent=1,memo,stamp,front,previous,unit,books,reach;
const charges=unordered?form().eggs+1:1;
let optionsOf,closing=0,repeated=0,stock=0;
if(unordered){
const{ids}=form(),byId=new Map();
previous=[];unit=[];
const once=solverOnceMap(c);
if(once){const groups=new Map();for(let i=0;i<c.length;i++)if(once.has(c[i])){const id=once.get(c[i]);groups.set(id,(groups.get(id)||0)|1<<i);}
books=[...groups.values()].filter(bits=>bits&(bits-1));}
for(let i=0;i<c.length;i++){
if(indexed&&(c[i].earlyKill||!solverRaceMulFree(c)&&weaponMetaValue(c[i].equip,'wmul')))closing|=1<<i;
const id=ids[i],prior=byId.get(id);
previous[i]=prior?1<<prior.last:0;
if(fieldProof.sameMain&&prior&&prior.last===i-1)repeated|=1<<i;
if(prior){prior.last=i;prior.count++;}else byId.set(id,{last:i,count:1});
if((unordered>1||c[i].at>0)&&!(metalTail&&isMetalExecutionAction(c[i])))slots|=1<<i;
}
for(const group of byId.values()){group.step=extent;extent*=group.count+1;}
for(const id of ids)unit.push(byId.get(id).step);
const size=extent*(full+1)*charges,field=fieldProof.field;
if(!field.front||field.front.mark.length<size)field.front={mark:new Uint32Array(size),rows:new Uint32Array(size),bounds:new Float64Array(width*32),next:new Int32Array(32),stamp:0};
memo=field.front.mark;front=field.front;stamp=++front.stamp;front.used=0;
if(indexed){
if(chipHits&&(!books||!books.length)){
const repeat=fieldProof.repeat,group=byId.get(ids[c.indexOf(repeat)]);
let chips=0;
for(let i=0;i<c.length;i++)if(c[i]===repeat){chips|=1<<i;stock++;}
if(stock===4&&stock===group.count){
slots^=chips;
spent.fill(0,stock*width,(stock+1)*width);
}else stock=0;
}
optionsOf=front.options||(front.options=[]);
reach=front.reach||(front.reach=new Int32Array(256));
const counts=front.counts||(front.counts=new Uint8Array(reach.length));
for(let i=0;i<c.length;i++){
if(!(slots>>i&1))continue;
const states=choices.get(c[i]),move=solverStructureBounds(states,c[i],fieldProof);
optionsOf[i]=states;
if(!move.reverse){
const reverse=move.reverse=new Int32Array(full+1);
reverse[0]=move.ends;
for(let m=1;m<=full;m++)for(let a=move.step[m];a;a&=a-1)reverse[31-Math.clz32(a&-a)]|=1<<m;
}
}
reach[0]=1;
for(let left=slots&-slots;left;left=(left-slots)&slots){
let allowed=0;
const n=counts[left]||(counts[left]=counts[left&(left-1)]+1);
if(repeated&(left<<1)&~left){reach[left]=0;continue;}
for(let rest=left;rest;rest&=rest-1){
const b=rest&-rest,i=31-Math.clz32(b);
if(previous[i]&left||n>1&&(closing&b))continue;
const row=optionsOf[i].route.reverse;
for(let a=reach[left^b];a;a&=a-1)allowed|=row[31-Math.clz32(a&-a)];
}
reach[left]=n===c.length-4&&!(stock&&removed)?allowed&(removed?~(1<<full):1<<full):allowed;
}
if(!(reach[slots]>>>full&1))return 0;
}
}
const orderedChips=unordered&&!removed&&charges===1&&plain&&mercyAt<0&&slots===(1<<c.length)-1;
const possible=(ci,mask,rest,code,available=0,chip=0,least=0,most=0)=>{
if(tail&&!(tail[ci]>>>mask&1)){deep=c.length-1;return 0;}
if(ci>deep)deep=ci;
const last=ci===c.length-1,src=ci*width,dest=src+width;
if(unordered&&(!chipHits||mask===full)){
const key=(code*(full+1)+mask)*charges+available,head=memo[key]===stamp?front.rows[key]:-1;
for(let row=head;row>=0;row=front.next[row])if(covers(spent,front.bounds,T,mask,src,row*width))return 0;
const row=front.used++,at=row*width;
if(at===front.bounds.length){const wide=new Float64Array(at*2),links=new Int32Array(row*2);wide.set(front.bounds);links.set(front.next);front.bounds=wide;front.next=links;}
for(let t=0;t<width;t++)front.bounds[at+t]=spent[src+t];
front.next[row]=head;front.rows[key]=row;memo[key]=stamp;
}
let best=0;
let options=unordered?(stock||slots>>ci&1?rest&slots:rest&(1<<ci)):1<<ci;
if(closing&&!last)options&=~closing;
if(orderedChips&&ci<4){
const start=32-Math.clz32(slots^rest),stop=c.length-4+ci+1;
options&=(1<<stop)-(1<<start);
}
for(;options;options&=options-1){
const bit=options&-options,i=31-Math.clz32(bit);
if(unordered&&previous[i]&rest||reach&&!reach[rest^bit])continue;
if(books&&ci===3&&books.some(pair=>!(pair&(rest^bit))||!(pair&~(rest^bit))))continue;
const v=c[i],assigned=allocation&&allocation[ci]||1,fixed=(multiMercy||splitEgg)&&assigned>1?1:0;
if(chipHits&&v===fieldProof.repeat){
if(last||ci===3&&removed!==(mask!==full)||reach&&!(reach[rest^bit]>>>mask&1))continue;
spent.copyWithin(dest,src,dest);
const rank=possible(ci+1,mask,rest^bit,unordered?code+unit[i]:0,0,0,least+1,most+1);
if(!unordered||rank>=goal)return rank;
if(rank)best=rank;
continue;
}
const budget=unordered&&available&&solverEggDamageAction(v)?available:fixed;
if(!optionsOf&&!last&&(v.earlyKill||mercyAt<0&&!solverRaceMulFree(c)&&weaponMetaValue(v.equip,'wmul')))continue;
const floor=unordered&&!(repeated&bit)?0:chip;
for(let use=budget;use>=fixed;use--){
const states=optionsOf?optionsOf[i]:(allocation?levels[assigned]:unordered&&levels?levels[use?getTensionTier(use).mul:1]:choices).get(v)||(v.id===SKILL_ID.みのがす&&choices.get(mercyAction));
if(!states)return 2;
for(const edge of states[mask]){
const keepAll=ci<end||ci<4&&!removed||unordered&&mask===full&&mercyAt>=0&&context.walk.planType==='mercy_first'&&v.id!==SKILL_ID.みのがす;
if(!last&&edge.random)continue;
let may=keepAll?0:edge.can,must=last?mask:edge.take||0;
if(must&~may||!may&&edge.hit<floor)continue;
if(tail&&!last&&!(tail[ci+1]>>>mask&1)&&!(may&(may-1))){
deep=c.length-1;
if(!may||!(tail[ci+1]>>>(mask^may)&1)||edge.take===undefined&&!SolverActionGate.fall(mask,may,main))continue;
must=may;
}
const uncertain=solverOrderFit(fieldProof,edge,src,mask,may,must,last,gold,most);
if(uncertain<0)continue;
must=fieldProof.must;
const free=fieldProof.may&~must,ordered=(tail&&!levels&&c[ci+1]===v||orderedChips&&ci<3&&repeated&(bit<<1)&&choices.get(c[i+1])===states)&&!(edge.hit&(edge.hit-1));
for(let extra=free;;extra=(extra-1)&free){
const take=must|extra,left=mask^take;
if(!take&&edge.hit<floor)break;
if((left===0)===last&&(!reach||reach[rest^bit]>>left&1)&&(!unordered||!last||!available||use===available)&&(!use||last||!!(take&main))&&
(!unordered||!last||v.id!==SKILL_ID.みのがす||SolverActionGate.mercyPhaseOK(g.mode,!!((full^mask)&~main)&&!!(take&~main)))&&(edge.take!==undefined||SolverActionGate.fall(mask,take,main))&&
(ci!==3||stock&&removed||removed===(left!==full))){
let low=least,high=most;
if(most&&take){
for(let bits=take;bits;bits&=bits-1){
const t=31-Math.clz32(bits&-bits),d=edge.damage[t],a=chipHits[t].damage[t],inst=targets[t],cap=inst.hpLow-1;
const spread=Math.max(a.spread,a.chip-a.min);
let first=-1,top=0;
for(let n=0;n<=most;n++){
if(spent[src+2*T+t]+n*a.chip+d.head>cap)break;
if(Math.min(spent[src+t]+n*a.max,cap)+d.max<inst.hpLow||
Math.min(spent[src+T+t]+n*a.min,cap-spent[src+3*T+t]-n*spread,ceil[t])+d.min<inst.hp)continue;
if(first<0)first=n;
top=n;
}
if(first<0){high=-1;break;}
high-=first;
if(high<0)break;
low=Math.max(0,low-top);
}
if(stock&&removed&&mask===full)low=Math.max(low,ci-3);
if(high<0||stock&&high<low||last&&low){
if(!extra)break;
continue;
}
}
const rank=last?(uncertain?1:2):possible(ci+1,left,rest^bit,unordered?code+unit[i]:0,unordered?available-use+solverEggSource(v):0,!take&&ordered?edge.hit:0,low,high);
if(rank>=goal)return rank;
if(rank)best=rank;
}
if(!extra)break;
}
}
}
}
return best;
};
const bound=stock?possible(stock,full,slots,0,0,0,stock,stock):possible(0,full,(1<<c.length)-1,0);
if(unordered)return bound;
if(!bound&&deep<=known)dead.add(keys[deep]);
if(!bound||!levels)return bound;
let rank=0;
buildSolverEggAssignments(c,undefined,plan=>{
allocation=plan;rank=Math.max(rank,possible(0,full));return rank>=Math.min(goal,bound);
});
return rank;
}
return solverGroupWindow(combo,_offTargets,mercyAt,form(),c,grade);
};
const fail=low=>{
const failed={combo,proof:null,kills:new Set()};
_offProofs.set(key,{gold:failed,orange:failed,below:low,trials:context.remote?0:[]});
return failed;
};
const goldOnly=screen&&(mercyAt<0?plain||mixedMetal:plain&&context.band&&!form().eggs);
if(!again&&(goldOnly||(longProof||splitEgg)&&two&&(plain||mixedMetal&&!isMetal&&mercyAt<0&&!form().eggs)&&!context.dispatched&&
(mercyAt<0||mercyAt===combo.length-1&&context.walk.planType!=='mercy_first'&&
(solverRaceMulIndex(combo)>=0||!combo.some(v=>v.at>0&&getSkillEquipOpts(v.id,hexId,'multiplier').length))))){
const checked=context.clearance||(context.clearance=new WeakSet());
if(!checked.has(combo)){
if(goldOnly?windowOK(combo,-1,true,2)!==2:!windowOK(combo,-1,false,true))fail(true);
else checked.add(combo);
}
}
if(again||(!context.remote||metalTail)&&!_offProofs.has(key)){
const exec=isMetal?combo.findIndex(isMetalExecutionAction):-1;
let impossible=!again&&(two&&spare!==solverRoundCost(combo,T,true)&&(exec>=0&&exec<4&&(combo[exec].metalFirst||mercyAt<0)||
mixedMetal&&!isMetal&&mercyAt<0&&!spare&&!combo.some((v,i)=>i>=4&&v.at>0&&!isMetalExecutionAction(v))||
!isMetal&&combo[0].id===SKILL_ID.おうえん&&!combo.some((v,ci)=>v.id===SKILL_ID.ザラキーマ||ci&&ci<4&&(v.id===SKILL_ID.みのがす||solverEggPass(v)))));
const endings=!impossible&&singleNonMetal&&context.endings?context.endings(combo):undefined;
if(endings===0)impossible=true;
if(!impossible&&!again&&(metalTail?!context.dispatched:!isMetal&&T>1&&(longProof||!two||mercyAt<0)&&
(combo[combo.length-1].id!==SKILL_ID.みのがす||solverRaceMulIndex(combo)>=0)&&plain)){
const{fEls,boost}=form(),short=solverPaperShort(combo,_offTargets,mercyAt,metalTail?2:3,(v,hex,g,i,ci)=>solverMayHit(v,lookupSkill(v.id),g,i,!solverBlockRuleEnabled()||solverActionAntiBlock(v))&&solverPaperDamageUpperBound(combo,hex,boost,fEls,ci));
impossible=!!short;
if(short===false&&!metalTail&&solverGoldFound()&&(!two||mercyAt<0))impossible=!windowOK(null);
}
if(impossible)return fail();
if(context.remote){
(context.clearance||(context.clearance=new WeakSet())).add(combo);
return;
}
const onlyExec=two&&isMetal&&mercyAt<0&&_offTargets.every(g=>isMetalHex(g.hex));
const open=(orders,trials,found,won,verify,valid)=>{
const checkMercy=mercyAt>=0&&context.walk.guardedAfter;
const neutral=T>1&&!isMetal&&two?NEUTRAL_PARTY():null;
const shut=!isMetal&&!solverFieldMetal&&!combo.some(v=>v.id===SKILL_ID.ためる||FOURCE_EL[v.id]||v.priSwap)&&(context.offShut||(context.offShut=new Map()));
const{search}=_solverDmgCache;
let setCheck;
const affordable=()=>!below&&solverGoldFound()&&search.proofCost>=5e4&&search.setCost<=(search.proofCost+search.savedCost)/2;
const hopeless=()=>{
const fresh=setCheck===undefined&&affordable();
if(fresh)setCheck=solverSetCheck(context,combo);
if(setCheck&&(fresh||search.proofCost>=setCheck.again)&&setCheck())setCheck=solverTrue;
return setCheck===solverTrue;
};
const proveBody=(c,acceptActions,initial=false,ask)=>{
if(!valid(c,acceptActions,initial))return false;
const pos=acceptActions?solverMercyIndex(c):mercyAt;
if(onlyExec&&spare!==solverRoundCost(c,T,c.some((v,i)=>i<4&&isMetalExecutionAction(v)))||checkMercy&&solverMercyBlocks(c,pos))return false;
if(!initial&&(!isMetal||metalTail)&&!c.some(_actionPri)){
let cut=0,top=-1,used=0;
for(let ci=0;ci<c.length;ci++){
const v=c[ci];let o=-1;
for(let j=0;j<combo.length&&o<0;j++)if(combo[j]===v&&!(used>>j&1))o=j;
used|=1<<o;
const hit=o>=0&&actionAtUnstable(v,0,0);
if(isSolverNonDamageRemoval(v)){top=-1;if(metalTail)cut++;}
else if(ci===c.length-1)cut++;
else if(hit&&o>top)top=o;
else if(hit){cut++;top=-1;}
}
if(cut>T||cut>context.walk.effMon&&context.walk.planType==='mercy_first'&&mercyAt>=0)return false;
}
if(singleNonMetal&&!acceptActions&&endings===undefined){
const fi=solverFinalActionIndex(c,true);
if(fi!==undefined&&!solverKillerFormOK(c[fi],hexId,null))return false;
}
const end=orders?pos:-1;
if(longProof&&end>=0&&two&&spare!==solverRoundCost(c,T,end<4))return false;
if(end>=3&&c[0].id===SKILL_ID.おうえん&&c.slice(1,4).every((v,q)=>q+1===end||!solverEggPass(v)))return false;
const state=initial?found.state:{};
let couples=null;
if(two&&(plain||mixedMetal)&&(c[c.length-1].id!==SKILL_ID.みのがす?T>1:(longProof||ask)&&!initial)){
const grade=longProof&&!solverGoldFound()&&c[c.length-1].at>0,rank=windowOK(c,end,grade);
if(!rank)return false;
if(grade)state.tailRank=rank;
const screenTail=!initial&&!ask&&fieldProof&&fieldProof.chipHits&&solverGoldFound();
const couple=couples=(plain||metalTail||mixedMetal&&!isMetal)&&(ask||!below)&&fieldProof&&!form().fEls&&(ask||metalTail||!c.some((v,i)=>i<c.length-1&&solverRandomLast(v)))&&((loose,routes)=>{
const{targets:field,choices,main,mercyAction}=fieldProof,tail=routes?null:fieldProof.suffixMasks,party=neutral||NEUTRAL_PARTY(),tables=_solverDmgCache.search.coupled||(_solverDmgCache.search.coupled=new Map());
const repeat=tail&&fieldProof.repeat;
let count=0,firstChip=-1;
if(screenTail&&repeat&&!routes&&!loose)for(let i=0;i<c.length;i++)if(c[i]===repeat){
if(!count)firstChip=i;
count++;
}
const seeds=new Map(),domains=new Map(),cached=[],chips=[],owners=[],rows=[],extra=bat-solverComboFacts(c,'at0'),round=solverRoundCost(c,field.length,true);
const lazy=multiMercy||solverGoldFound();
let decayEnd=c.length-1;
while(decayEnd>=0&&!(c[decayEnd].at>0&&atkDecay(lookupSkill(c[decayEnd].id))&&SolverActionGate.targetKind(lookupSkill(c[decayEnd].id))!=='S'))decayEnd--;
const fill=assign=>{
const basis=solverConditionVariables(c,assign,_offTargets),vars=basis.slice(),sums=[],use=[],key=assign.join();
vars.bonds=basis.bonds;
if(!basis.activeSlots){seeds.set(key,null);return lazy;}
let lost=false,rough=false,sure=false,tries=0,steps=0,seed=null,boost={},firm=multiMercy||ask&&pos<0;
for(let ci=0;ci<c.length;ci++){
if(!(basis.activeSlots>>ci&1)){use.push(-1);continue;}
const sk=lookupSkill(c[ci].id),keys=solverConditionStatKeys(sk,false,c,assign,ci),reads=solverIndicesOf(basis,x=>solverVarReads(x,assign[ci],keys));
if(reads.length>2){seeds.set(key,null);return lazy;}
if(reads.length>1){
const[a,b]=reads,x=basis[a],y=basis[b];
let u=sums.find(t=>t.a===a&&t.b===b);
if(!u){sums.push(u={s:vars.length,a,b});vars.push({index:x.index,key:sk.dmg.st,keys,legal:x.legal+y.legal,floor:x.floor+y.floor,ceiling:1998});}
reads[0]=u.s;
}
use.push(reads.length?reads[0]:-1);
}
let domain=use.join();
for(const x of vars)domain+='|'+x.key+':'+x.floor+':'+(x.ceiling||999);
if(vars.bonds)for(const p of vars.bonds)domain+='|'+p.i+','+p.j+','+p.d+','+(+p.cap);
const table=(ci,t,n)=>{
const slot=(ci*field.length+t)*6+n,hit=cached[slot];
if(hit)return hit;
const v=c[ci],x=use[ci]<0?null:vars[use[ci]],lo=x?x.floor:0,top=x?x.ceiling||999:0,mul=boost[ci]||1,lv=mul>1?actorLv(party,assign,ci):99,hits=SolverActionGate.hits(v),key=v.id+'|'+(v.equip||'')+'|'+hits+'|'+field[t].hex+'|'+n+'|'+(x?x.key+':'+lo+':'+top:'')+'|'+mul+':'+lv;
let r=tables.get(key);
if(!r){
const sk=lookupSkill(v.id),at=solverDamageSeries(v,sk,field[t].hex,n,null,mul,lv),base=party[assign[ci]].stats,stats=x?{...base}:base;
const put=i=>{if(x.keys)solverSetStat(stats,x.key,lo+i,x.floor>x.legal);else stats[x.key]=lo+i;};
r={mn:new Float64Array(top-lo+1),mx:new Float64Array(top-lo+1),hd:hits>1||mul>1?new Float64Array(top-lo+1):null};
for(let i=0;i<=top-lo;i++){
if(x)put(i);
const w=at(stats);
r.mn[i]=w.min;r.mx[i]=w.max;if(r.hd)r.hd[i]=w.head;
}
const end=r.mx.length-1,a=r.mx[end]>0?r.mn[end]/r.mx[end]:0;
r.a=a;r.b=-Infinity;for(let i=0;i<=end;i++)r.b=Math.max(r.b,r.mn[i]-a*r.mx[i]);
r.pos=r.mn.findIndex(x=>x>0||!(r.mx[end]>0));if(r.pos<0)r.pos=end+1;
r.cap=end;
if(v.equip&&SolverActionGate.targetKind(sk)==='S'&&!solverWeaponPurposeOK(v,sk,[field[t]],null,null,0))for(;r.cap>=0;r.cap--){
if(x)put(r.cap);
if(solverWeaponPurposeOK(v,sk,[field[t]],solverSkillHitRange(sk,stats,field[t].hex,null,actionPlus1(sk,v.equip),v.equip,n),null,0))break;
}
let j=r.pos+1;while(j<=end&&r.mn[j]>=r.mn[j-1]&&r.mx[j]>=r.mx[j-1]&&(!r.hd||r.hd[j]>=r.hd[j-1]))j++;r.tail=j>end;
tables.set(key,r);
}
return cached[slot]=r;
};
const limit=(rule,head)=>{
const{list,ge,most}=rule,n=list.length,cols=rule.cols=new Array(n);
rule.reads=0;rule.head=head;
for(let j=0;j<n;j++){
const{vi,r}=list[j];
cols[j]=most?r.mu||r.mx:ge?r.mn:head&&j===n-1?r.hd:r.mx;
if(vi>=0)rule.reads|=1<<vi;
}
return rule;
};
const sum=({list,cols},u,i)=>{let s=0;for(let j=0;j<list.length;j++)if(list[j].vi===u)s+=cols[j][u<0?0:i];return s;};
const whole=({list,cols},P)=>{let s=0;for(let j=0;j<list.length;j++){const u=list[j].vi;s+=cols[j][u<0?0:P[u]];}return s;};
const fits=(L,H,cons,from=0,dirty=-1)=>{
for(let changed=dirty,fresh=true;fresh||changed;fresh=false){
dirty=changed;changed=0;
if(vars.bonds)for(const{i,j,d,cap}of vars.bonds){
if(!((dirty|changed)&(1<<i|1<<j)))continue;
const gap=d+vars[j].floor-vars[i].floor,top=999-vars[j].floor;
const lo=cap?Math.min(L[i]-gap,top):L[i]-gap,hi=H[j]+gap;
if(lo>H[j])return false;
if(lo>L[j]){L[j]=lo;changed|=1<<j;}
if(hi<H[i]&&(!cap||H[j]<top)){H[i]=hi;changed|=1<<i;}
}
for(const{s,a,b}of sums){
if(!((dirty|changed)&(1<<s|1<<a|1<<b)))continue;
for(const[u,lo,hi]of[[s,L[a]+L[b],H[a]+H[b]],[a,L[s]-H[b],H[s]-L[b]],[b,L[s]-H[a],H[s]-L[a]]]){
if(lo>L[u]){L[u]=lo;changed|=1<<u;}
if(hi<H[u]){H[u]=hi;changed|=1<<u;}
if(L[u]>H[u])return false;
}
}
for(let k=0;k<cons.length;k++){
const rule=cons[k],{list,cols,rhs,ge,cap}=rule;
if(!(fresh&&k>=from||rule.reads&(dirty|changed)))continue;
if(ge&&!rule.most){
const killer=list[list.length-1];
for(let j=0;j<list.length-1;j++){
const q=list[j];
let p=j;
while(p&&chips[p-1].r.a<q.r.a){chips[p]=chips[p-1];p--;}
chips[p]=q;
}
let room=cap-(killer.r.hd?killer.r.hd[killer.vi<0?0:L[killer.vi]]:0),ub=0;
if(room<0)return false;
for(let j=0;j<list.length-1;j++){const q=chips[j],y=Math.min((q.r.mu||q.r.mx)[q.vi<0?0:H[q.vi]],room);ub+=q.r.a*y+q.r.b;room-=y;}
const need=Math.max(rhs-Math.floor(ub+1e-7),rhs-cap),u=killer.vi;
const{mn}=killer.r;
if(mn[u<0?0:L[u]]<need){
if(u<0||mn[H[u]]<need)return false;
let a=L[u]+1,b=H[u];
while(a<b){const m=(a+b)>>1;if(mn[m]>=need)b=m;else a=m+1;}
L[u]=a;changed|=1<<u;
}
if(list.length===1)continue;
}
let total=0,seen=0,twice=0,n=0;
for(let j=0;j<list.length;j++){
const u=list[j].vi;
total+=cols[j][u<0?0:ge?H[u]:L[u]];
if(u<0)continue;
if(seen>>u&1)twice|=1<<u;
else if(L[u]<H[u])owners[n++]=j;
seen|=1<<u;
}
if(ge?total<rhs:total>rhs)return false;
for(let j=0;j<n;j++){
const u=list[owners[j]].vi,col=cols[owners[j]],many=twice>>u&1,at=x=>many?sum(rule,u,x):col[x],need=rhs-(total-at(ge?H[u]:L[u]));
let a=L[u],b=H[u];
if(ge?at(a)>=need:at(b)<=need)continue;
if(ge){while(a<b){const m=(a+b)>>1;if(at(m)>=need)b=m;else a=m+1;}if(a>L[u]){L[u]=a;changed|=1<<u;}}
else{while(a<b){const m=(a+b+1)>>1;if(at(m)<=need)a=m;else b=m-1;}if(a<H[u]){H[u]=a;changed|=1<<u;}}
if(L[u]>H[u])return false;
}
}
}
return true;
};
const twin=(t,mask,hits)=>{
for(let k=0;k<t;k++)if(mask>>k&1&&field[k].groupIdx===field[t].groupIdx&&field[k].hex===field[t].hex&&hits[k].length===hits[t].length&&hits[k].every((q,i)=>q.r===hits[t][i].r&&q.vi===hits[t][i].vi))return true;
return false;
};
const aims=[];
let checking=false;
const walk=(ci,mask,L,H,hits,cons,r1,chip=0,affected=0,priorHit=0)=>{
if(lost||routes&&++routes.steps>20000||sums.length&&++steps>600)return lost=true;
if(checking)while(ci<c.length&&c[ci]===repeat){
if(ci===4&&extra!==(r1?round:0))return false;
ci++;
}
if(ci===4&&extra!==(r1?round:0))return false;
if(ci===c.length){
if(mask)return false;
if(checking)return true;
const used=[],born=[];
L=L.slice();H=H.slice();
let raised=0,lowered=0;
for(const rule of cons)for(const q of rule.list)if(q.vi>=0){
const bit=1<<q.vi;
if(!((raised|lowered)&bit)){used.push(q.vi);born[q.vi]=q.ci;}
else born[q.vi]=Math.min(born[q.vi],q.ci);
if(rule.ge)raised|=bit;else lowered|=bit;
}
if(vars.bonds)for(const b of vars.bonds){raised|=1<<b.j;lowered|=1<<b.i;}
for(const{s,a,b}of sums)if(used.includes(s)){
for(const u of[a,b])if(!used.includes(u)){used.push(u);born[u]=born[s];}
raised|=1<<s|1<<a|1<<b;lowered|=1<<s|1<<a|1<<b;
}
used.sort((a,b)=>born[a]-born[b]);
const pin=(L,H,dips)=>{
for(const i of used)if(!(dips>>i&1)){
if(!(lowered>>i&1))L[i]=H[i];
else if(!(raised>>i&1))H[i]=L[i];
}
};
if(!rough)pin(L,H,0);
let rules=cons;
const keep=(P,H=P)=>{
if(sums.length){
P=P.slice();
for(const{s,a,b}of sums){
for(const u of[b,a]){const more=Math.min(P[s]-P[a]-P[b],H[u]-P[u]);if(more>0)P[u]+=more;}
P[s]=P[a]+P[b];
}
}
if(!fits(P,P,rules))return false;
seed=P;
return sure=!rough||rules.every(({list,ge,most,head,rhs})=>{
const s=list.reduce((s,{vi,r},j)=>{const q=r.raw||r;return s+(most?q.mx:ge?q.mn:head&&j===list.length-1?q.hd:q.mx)[vi<0?0:P[vi]];},0);
return ge?s>=rhs:s<=rhs;
});
};
const lowest=(L,H,order)=>{
const P=H.slice();
for(const u of order){
let a=L[u],b=P[u];
while(a<b){const m=(a+b)>>1;P[u]=m;if(rules.every(x=>!x.ge||whole(x,P)>=x.rhs))b=m;else a=m+1;}
P[u]=a;
}
return keep(P,H);
};
const apart=(L,H)=>rules.some(g=>g.ge&&rules.some(l=>{
if(l.ge||!l.list.some(q=>q.vi>=0&&L[q.vi]<H[q.vi]&&g.list.some(p=>p.vi===q.vi)))return false;
if(whole(l,H)<=l.rhs)return false;
const hulls=[],steps=[];
for(const u of new Set(g.list.concat(l.list).map(q=>q.vi)))if(u>=0){
const pts=[];
for(let x=L[u];x<=H[u];x++)solverHullAdd(pts,-sum(l,u,x),sum(g,u,x));
for(let i=1;i<pts.length;i++)steps.push([pts[i][1]-pts[i-1][1],pts[i-1][0]-pts[i][0]]);
hulls.push(pts);
}
return steps.some(([p,q])=>{
let s=q*sum(g,-1)-p*sum(l,-1);
for(const pts of hulls){let b=-Infinity;for(const[x,y]of pts)b=Math.max(b,q*y+p*x);s+=b;}
return s<q*g.rhs-p*l.rhs;
});
}));
let parts=0;
const exact=(L,H)=>{
if(!fits(L,H,rules))return false;
const was=rules;
let u=-1,at=0,w=0,dips=0;
if((rough||sums.length)&&++tries>256||++parts>4096){seed=null;return true;}
if(rough){
rules=rules.map(rule=>{
let same=true;
const list=rule.list.map(q=>{
const{vi,r}=q,{raw,falls}=r;
if(!raw)return q;
const fall=vi<0?undefined:falls.find(i=>i>L[vi]&&i<=H[vi]);
if(fall!==undefined){u=vi;at=fall;dips|=1<<vi;return q;}
same=false;
return{...q,r:raw};
});
return same?rule:limit({...rule,list},rule.head);
});
}
const done=ok=>{rules=was;return ok;};
if(rough){
if(!fits(L,H,rules))return done(false);
pin(L,H,dips);
}
if(keep(L,H)||keep(H)||lowest(L,H,used)||lowest(L,H,used.slice().reverse()))return done(true);
if(u<0){
if(apart(L,H))return done(false);
for(const i of used)if(H[i]-L[i]>w){w=H[i]-L[i];u=i;}
if(u<0){seed=L;return done(true);}
at=(L[u]+H[u]>>1)+1;
}
const H2=H.slice();
H2[u]=at-1;
if(exact(L.slice(),H2))return done(true);
L[u]=at;
return done(exact(L,H));
};
const ok=exact(L,H);
if(!routes)return ok;
if(ok)routes.add(aims,seed&&seed.slice(0,basis.length).map((o,i)=>basis[i].floor+o));
return false;
}
const v=c[ci],states=choices.get(v)||(v.id===SKILL_ID.みのがす&&choices.get(mercyAction)),last=ci===c.length-1;
if(!states)return lost=true;
if(tail&&!(tail[ci]>>>mask&1))return false;
edges:for(const edge of states[mask]){
if(edge.random&&!last)continue;
if(edge.random&&mask&mask-1)return lost=true;
if(!(v.at>0)||isSolverNonDamageRemoval(v)){if(routes)aims[ci]=null;if(!(mask^(edge.take||0))===last&&walk(ci+1,mask^(edge.take||0),L,H,hits,cons,r1||ci<4&&!!edge.take,0,affected))return true;continue;}
const hit=edge.hit&mask,sk=lookupSkill(v.id),one=SolverActionGate.targetKind(sk)==='S'&&v.at!==sk.miss,u=use[ci];
if(!routes&&one&&ci>decayEnd&&twin(31-Math.clz32(hit),mask,hits))continue;
const raised=firm&&boost[ci]>1&&!last;
if(raised&&(!(hit&main)||(multiMercy||ask)&&ci<pos))continue;
let need=0,roof=Infinity,can=ci<4&&extra!==round?0:hit,must=0,weak=0,own,idle=false;
if(mixedMetal&&hit){
let n=0,misses=0,zero=false;
for(let t=0;t<field.length;t++)if(hit>>t&1){const{a,mx}=table(ci,t,1);n++;if(!(a>0))misses++;else if(!(mx[0]>0))zero=true;}
else if(mask>>t&1&&field[t].metal&&SolverActionGate.targetKind(sk)==='A'){n++;if(!metalChipPerHit(sk,v.equip).max)misses++;}
idle=!!SolverActionGate.atError(v,sk,n,misses,true);
if(idle&&!zero)continue;
}
for(let t=0,k=0;t<field.length;t++)if(hit>>t&1){
let r=table(ci,t,atkDecay(sk)?Math.min(++k,5):1);
if(!r.tail){
rough=!ask;
if(!r.wide){
const up=a=>{const b=a.slice();for(let i=1;i<b.length;i++)b[i]=Math.max(b[i],b[i-1]);return b;},down=a=>{const b=a.slice();for(let i=b.length-2;i>=0;i--)b[i]=Math.min(b[i],b[i+1]);return b;};
r.wide={...r,raw:r,falls:solverIndicesOf(r.mn,(x,i)=>i>r.pos&&(x<r.mn[i-1]||r.mx[i]<r.mx[i-1]||r.hd&&r.hd[i]<r.hd[i-1])),mn:up(r.mn),mx:down(r.mx),mu:up(r.mx),hd:r.hd&&down(r.hd)};
}
r=r.wide;
}
const low=idle&&r.mx[0]===0?0:r.pos;
if(low>(u<0?0:H[u])||r.cap<(u<0?0:L[u]))continue edges;
let top=r.mn[u<0?0:H[u]],chip=r.mx[u<0?0:Math.max(low,L[u])],most=loose?(r.mu||r.mx)[u<0?0:H[u]]:0;
if(can&&SolverActionGate.hitRejectReason(field[t],top))can&=~(1<<t);
for(const q of hits[t]){top+=q.r.mn[q.vi<0?0:H[q.vi]];chip+=q.r.mx[q.vi<0?0:L[q.vi]];if(loose)most+=(q.r.mu||q.r.mx)[q.vi<0?0:H[q.vi]];}
if(top<field[t].hp)can&=~(1<<t);
if(chip>=field[t].hpLow)must|=1<<t;
if(loose&&last){
if(most<field[t].hpLow||!(can>>t&1)&&weak)continue edges;
if(!(can>>t&1))weak=1<<t;
}else if(last&&can!==mask||must&~can)continue edges;
need=Math.max(need,low);roof=Math.min(roof,r.cap);
rows[t]=r;
}
if(last&&(loose?hit:can)!==mask)continue;
const ordered=(routes?routes.block&&ci>=routes.block.base&&ci+1<routes.block.repeated&&mask===fieldProof.full:tail)&&one&&u<0&&v===c[ci+1]&&use[ci+1]<0&&!boost[ci]&&!boost[ci+1];
for(let w=loose&&last?weak||mask:1;w;w&=w-1)for(let take=loose&&last?mask:can;;take=(take-1)&can){
const left=mask^take;
if(!take&&(hit<chip||v===repeat&&hit<priorHit))break;
if((!raised||take&main)&&!left===last&&!(must&~take)&&(!tail||tail[ci+1]>>>left&1)&&SolverActionGate.fall(mask,take,main)){
const fixed=!take&&u<0&&!(affected&hit);
const next=fixed?cons:cons.filter(o=>o.ge||!(hit>>o.t&1)||take>>o.t&1&&SolverActionGate.hits(v)<=1),old=next.length;
if(!own){
own=[];
for(let t=0;t<field.length;t++)own[t]=hit>>t&1?[...hits[t],{vi:u,r:rows[t],ci}]:hits[t];
}
if(!fixed)for(let t=0;t<field.length;t++)if(hit>>t&1){
const list=own[t],cap=field[t].hpLow-1;
if(!(take>>t&1)){next.push(limit({list,rhs:cap,ge:false,t}));continue;}
const most=!!loose&&last&&!!(w&-w&1<<t);
next.push(limit({list,rhs:most?cap+1:field[t].hp,ge:true,most,cap}));
if(SolverActionGate.hits(v)>1)next.push(limit({list,rhs:cap,ge:false,t},true));
}
const L2=fixed?L:L.slice(),H2=fixed?H:H.slice();
let moved=cons.length?0:-1;
if(u>=0&&L2[u]<need){L2[u]=need;moved|=1<<u;}
if(u>=0&&H2[u]>roof){H2[u]=roof;moved|=1<<u;}
if(routes)aims[ci]={hit,take,row:own};
let open=fixed||fits(L2,H2,next,old,moved);
if(open&&checking&&take){
let ready=0,spent=0,low=0,high=0;
for(let j=firstChip;j<ci;j++)if(c[j]===repeat)ready++;
for(let t=0;t<field.length;t++){
const i=vars.length+t;
if(!(left>>t&1))spent+=L2[i];
low+=L2[i];high+=H2[i];
}
open=spent<=ready&&low<=count&&high>=count;
}
if(open&&walk(ci+1,left,L2,H2,own,next,r1||ci<4&&!!take,!take&&ordered?hit:0,u<0?affected:affected|hit,take?0:v===repeat?hit:priorHit))return true;
}
if(last||!take)break;
}
}
return false;
};
const search=()=>{
tries=steps=0;
const full=(1<<field.length)-1,L=vars.map(()=>0),H=vars.map(x=>(x.ceiling||999)-x.floor);
if(count&&use[firstChip]<0&&vars.length+field.length<=32){
const wide=rough,low=L.slice(),high=H.slice(),hits=field.map((inst,t)=>{
const d=table(firstChip,t,1),min=d.mn[0],max=d.mx[0],mn=[0],mx=[0];
for(let n=1;n<=count;n++){mn.push(n*min);mx.push(n*max);}
low.push(0);high.push(count);
return[{vi:vars.length+t,ci:firstChip,r:{mn,mx,a:max?min/max:0,b:0}}];
});
checking=true;
const open=walk(0,full,low,high,hits,[],false,0,full);
checking=lost=false;rough=wide;
if(!open)return false;
}
return walk(0,full,L,H,field.map(()=>[]),[],false);
};
if(routes){routes.lost=false;boost=routes.boost;firm=plain;search();routes.lost=routes.lost||lost;return true;}
let value=false,first;
for(const{eggAssign}of buildSolverEggAssignments(c,{assign,chars:party})){
const tag=eggAssign?domain+JSON.stringify(eggAssign):domain;
let known=domains.get(tag);
if(!known){
boost=eggAssign||{};cached.length=0;
known={seed:!search()?false:lost||rough&&!sure||!seed?null:seed.slice(0,basis.length).map((o,i)=>basis[i].floor+o)};
known.ok=known.seed!==false;
if(known.ok&&!lost&&!firm&&plain&&c.some((v,ci)=>ci<c.length-1&&boost[ci]>1)){firm=true;known.ok=search();firm=false;}
domains.set(tag,known);
}
if(first===undefined&&known.seed!==false)first=known.seed;
if(known.ok){value=first;break;}
}
seeds.set(key,value);
return(lazy||ask)&&value!==false||metalTail&&value===false&&solverGoldFound()&&!vars.bonds&&!form().eggs&&vars.every((x,i)=>!x.keys&&use.indexOf(i)===use.lastIndexOf(i));
};
if(routes){routes.lost=true;fill(routes.assign);return;}
if(lazy)seeds.fill=fill;
solverNeutralLayouts(c,party,new Map(),fill);
return seeds;
});
if(ask){
if(!couple)return;
if(again&&again.add)return couple(false,again);
const none=loose=>[...couple(loose).values()].every(v=>v===false);
return none(true)?0:none(false)?1:2;
}
if(state.tailRank!==1&&plain&&!below&&!initial&&!solverGoldFound()){
const loose=fieldProof;
fieldProof=strictProof;strict=true;
const fits=windowOK(c,end,true);
strictProof=fieldProof;fieldProof=loose;strict=false;
if(fits<2){trials.push({combo:c,state,acceptActions});return won();}
}
if(couple){
const seeds=couple();
if((!initial||metalTail&&solverGoldFound())&&[...seeds.values()].every(v=>v===false)){if(solverGoldFound())return false;trials.push({combo:c,state,acceptActions});return won();}
state.seeds=seeds;
}
}
if(ask)return;
const lead=shut&&g&&!below&&solverIndicesOf(c,(v,i)=>i<4&&v.id===SKILL_ID.おうえん);
const race=lead&&solverRaceMulIndex(c,true),flag=lead&&(!lead.length||lead.length===1&&!lead[0]&&two&&!c.slice(1,4).some(v=>v.id===SKILL_ID.ザラキーマ))&&(two?0:c.length)+'|'+(c[c.length-1].id===SKILL_ID.みのがす)+'|'+(race>=0&&race<4?race:-1);
let decay=0;
if(flag)for(let i=0;i<c.length;i++)if(atkDecay(lookupSkill(c[i].id)))decay|=1<<i;
const hit=flag&&!initial&&solverShutHit(shut.get(flag),c,decay,neutral);
if(hit){if(!solverGoldFound())trials.push({combo:c,state,acceptActions,...(hit>0?{flag,decay,lead:lead.length,shut:hit}:{})});return won();}
if(hopeless()||setCheck&&affordable()&&setCheck(c))return false;
const from=solverTurns,p=verify(c,acceptActions,state,neutral);
if(!p){search.proofCost+=solverTurns-from;search.proofFails++;}
else if(couples&&plain&&p.rating==='gold'&&!below&&mercyAt<0&&!acceptActions)solverRoutesOf.set(state,routes=>couples(false,routes));
if(flag&&!p&&state.shut)solverShutNote(context,flag,c,state,decay,lead.length,0);
return won();
};
const prove=(c,acceptActions,initial=false)=>setCheck!==solverTrue&&proveBody(c,acceptActions,initial);
return{ask:(c,acceptActions)=>proveBody(c,acceptActions,false,true),prove,remaining:()=>{
if(hopeless()||orders&&plain&&two&&!below&&!(windowOK(combo,-1,true,2)>(solverGoldFound()?1:0)))return false;
if(metalTail&&two&&solverGoldFound()&&!form().eggs&&!windowOK(combo,-1,false,true))return false;
return longProof&&plain&&mercyAt<0&&solverGoldFound()&&!form().eggs&&!form().fEls?fieldProof:null;
}};
};
return again?open(solverMercyIndex(combo,context.walk)>=0?[]:null,[],{combo,state:{}},()=>false,null,()=>true).ask:solverLocalOrders(context,e,key,below,endings,open);
}
}
solverKeepOrders=({singleNonMetal,_offProofs},key,below,e,won,found,trials)=>{
if(won()||solverGoldFound()&&!below)trials.length=0;
else for(let i=0;i<trials.length;i++){
const trial=trials[i],c=trial.combo,s=trial.state;
if(trial.flag||c.length!==e.combo.length||c.length>8||trial.acceptActions&&trial.acceptActions!==solverMercyChipPrefixOK)continue;
let packed=0;
for(let j=0;j<c.length;j++){
const slot=e.combo.indexOf(c[j]);
if(slot<0){packed=-1;break;}
packed|=slot<<(j*3);
}
if(packed>=0)trials[i]=packed|(+!!trial.acceptActions<<24)|(+!!s.done<<25)|(+!!s.fixed<<26)|((s.tailRank||0)<<28)|(+!!s.maybeOrange<<30);
}
const work={gold:found,trials};
if(singleNonMetal&&below)work.below=true;
_offProofs.set(key,work);
};
function solverRetryOrders(context,work,low,screen){
const{_offTargets,hexId,bat}=context,source=work.gold.combo,{search}=_solverDmgCache;
let kept=0,ask;
for(const trial of work.trials){
const packed=typeof trial==='number';
const combo=packed?source.map((v,j)=>source[trial>>>(j*3)&7]):trial.combo;
const state=packed?{done:!!(trial&33554432),fixed:!!(trial&67108864),tailRank:trial>>>28&3||undefined,maybeOrange:!!(trial&1073741824)}:trial.state;
const accept=packed?trial&16777216?solverMercyChipPrefixOK:undefined:trial.acceptActions;
const flag=!packed&&trial.flag&&(low?'B':'O')+trial.flag;
if(!flag||!solverShutHit(context.offShut.get(flag),combo,trial.decay)){
const done=state.done;
if(!done&&screen&&(low?search.retryCost>=256:state.tailRank===1)){
const fit=(ask||(ask=screen()))(combo,accept);
if(fit===0)continue;
if(low){
if(fit===1){work.trials[kept++]=trial;continue;}
screen=null;
}
}
const from=search.cuts.serial,p=findSolverConditionProof(combo,_offTargets,hexId,bat,accept,low,state);
if(low&&!done)search.retryCost+=search.cuts.serial-from;
if(flag&&!p&&state.shut&&!state.cover&&!done)solverShutNote(context,flag,combo,state,trial.decay,trial.lead,low?trial.shut:0);
if(p){work[low?'gold':'orange']={combo,proof:p,kills:work.gold.kills,state};break;}
}
if(low&&state.tailRank!==0&&(!state.done||state.maybeOrange))work.trials[kept++]=packed?(trial&~33554432)|(+!!state.done<<25)|(+!!state.maybeOrange<<30):trial;
}
work.trials.length=kept;
}
solverOffProveStep=(context,e,orange,peek,below,shield,screen,paper)=>{
const key=e.offKey||(e.offKey=solverComboActionSignature(e.combo));
const{_offProofs}=context,g=_solverGoldState;
const longProof=!!g&&(shield||context.walk.longBat||context.walk.blockMercy||context.walk.splitKill&&solverGoldFound()&&e.combo.some(solverEggSource));
let work=_offProofs.get(key),tag,received=false;
if(!work&&(!context.remote||!(context.clearance&&context.clearance.has(e.combo))&&
(shield||screen||(solverFieldMetal?context.isMetal&&e.combo.some(v=>v.metalFirst):longProof&&e.combo.length>4)))){
const failed=solverScreenOrders(context,e,orange,key,longProof,below,screen,paper);
if(failed)return failed;
work=_offProofs.get(key);
}
const due=work&&!work.gold.proof&&(orange?!('orange'in work):below&&!work.below);
if(context.remote){
tag=solverProofTag('P',orange?'1':'');
if(!work||due){
const ask=work||{remote:context.remote,key,combo:e.combo,hist:[],handles:{}},local=!peek||(work?work.self:context.stop&&context.stop.on||!(solverProof.idle>0));
if(work&&!work.trials){
if(peek)return true;
if(orange)work.orange=work.gold;else work.below=true;
return work.gold;
}
const got=solverProofAsk(ask,tag,local,peek);
if(!got)return;
if(peek)return true;
if(!work){_offProofs.set(key,work=ask);work.self=!!got.self;}
const take=(f,which)=>f&&{combo:f.combo||e.combo,proof:f.proof,kills:new Set(f.kills),state:f.proof&&Object.assign(work.handles[which]||(work.handles[which]={work,which}),{carry:f.carry})};
work.gold=take(got.gold,'g');if(got.orange)work.orange=take(got.orange,'o');work.below=got.below;work.trials=got.trials;
if(got.noted&&!g.gold){solverNoteGold('gold');g.goldAt=below?'B':'A';}
received=true;
}else if(peek)return true;
}else if(due){
if(orange)work.orange={combo:e.combo,proof:null,kills:work.gold.kills};
else work.below=true;
solverRetryOrders(context,work,!orange,e.combo.length>4&&context.T>1&&(()=>solverScreenOrders(context,e,orange,key,longProof,below,screen,paper,true)));
}
if(!received&&solverGoldFound()&&(work.below||work.gold.proof||!below)){
if(!context.remote)work.trials=[];
else if(work.trials){work.trials=0;work.hist=work.hist.concat(tag);}
}
return!orange||work.gold.proof?work.gold:work.orange;
};
function solverPartLost(root,constraints,limits,find,copyBox,limit){
const wide=d=>(d|d>>>1)&0x55555555,all=constraints.slice(),masks=all.map(c=>wide(anyAxes(c)));
const parts=[...new Set(masks)].filter(m=>m&m-1);
let lost=false;
for(const part of parts){
const rows=all.filter((c,i)=>!(masks[i]&~part));
let options;
if(rows.length===all.length)continue;
const at=rows.findIndex(c=>c.any&&(options=c.any.filter(o=>limits(o,root))).length>1);
lost=(at<0?[null]:options).every(o=>{
constraints.length=0;
for(let i=0;i<rows.length;i++)constraints.push(i===at?o:rows[i]);
const sub={nodes:0,path:[],cut:-1,limit,plain:true,part:true};
return!find(copyBox(root),sub)&&!sub.over;
});
if(lost)break;
}
constraints.length=0;
for(const c of all)constraints.push(c);
return lost;
}
function solverSplitConstraint(run,constraints,limits,box,find,copyBox){
let options;
const at=constraints.findIndex(c=>c.any&&(options=c.any.filter(o=>limits(o,box))).length>1);
if(at<0)return;
const c=constraints[at],done=new Set(),dones=options.map(()=>new Set()),{points}=constraints,own=options.map(()=>new Map());
for(let size=4096;;size*=2){
for(let i=-1;i<options.length;i++){
const whole=i<0;
if(!whole&&!dones[i])continue;
if(run.nodes>=run.limit){run.over=true;return null;}
if(!whole){constraints[at]=options[i];constraints.points=own[i];}
const sub={nodes:run.nodes,path:whole?run.path:[],cut:-1,reach:run.reach,limit:Math.min(run.nodes+(whole?size:size>>3),run.limit),plain:true,next:run.next,done:whole?done:dones[i]};
const hit=find(whole?box:copyBox(box),sub);
if(!whole){constraints[at]=c;constraints.points=points;}
run.nodes=sub.nodes;
if(hit)return hit;
if(sub.over)continue;
if(whole){run.cut=sub.cut<run.path.length?sub.cut:-1;return null;}
dones[i]=null;
}
if(!dones.some(Boolean)){run.cut=-1;return null;}
}
}
solverRankOnce=(e,rank)=>{return e.ruleChip===undefined?e.ruleChip=rank():e.ruleChip;};
function solverProofRanks(args,context,fresh,start,hp){
const{hexId,ruleTop:rule}=context,byKey=args?null:new Map(),memo=args?args.chips:new Map();
const two=!args&&fresh.length&&fresh[0].length>4,cache=two&&(rule.singleHits||(rule.singleHits=new Map()));
if(two)context.endings=(c,loose)=>solverFinisherMask(context,c,loose,loose?v=>memo.get(v):v=>cache.get(solverVariantId(v)));
let least;
const chip=v=>{
let f=memo.get(v);
if(!f&&args){
f={chip:solverMinimumDamageBound(v,hexId,null,undefined,true).chip,low:solverMinimumDamageBound(v,hexId,null,undefined,false).chip};
memo.set(v,f);
}else if(!f){
const forms=v.at>0?getSkillEquipOpts(v.id,hexId,'multiplier',v,true):[v];
f={r:5242879,chip:Infinity,low:Infinity,cost:Infinity,gap:Infinity,head:Infinity,peak:0,last:true,hits:SolverActionGate.hits(v)};
for(const u of forms){
f.r=Math.min(f.r,solverOrder.rank(u,hexId,null,false,false));
if(f.chip)f.chip=Math.min(f.chip,solverMinimumDamageBound(u,hexId,null,undefined,true).chip);
if(f.low)f.low=Math.min(f.low,solverMinimumDamageBound(u,hexId,null,undefined,false).chip);
if(!two||!(u.at>0)||isSolverNonDamageRemoval(u))continue;
const id=solverVariantId(u);
let row=cache.get(id);
if(!row)cache.set(id,row=solverFinisherDamage(u,hexId,hp));
f.cost=Math.min(f.cost,row.cost);f.gap=Math.min(f.gap,row.gap);f.head=Math.min(f.head,row.head);f.peak=Math.max(f.peak,row.peak);f.last=f.last&&row.last;
}
memo.set(v,f);
}
least+=f.low;
return f.chip;
};
const filtered=args&&args.filtered,low=args&&args.groupLow;
for(const i of fresh){
if(args&&i<start)continue;
const e=args&&filtered[i],c=args?e.combo:i;
least=0;
const live=solverPriorityFloor(c,hp,chip);
let moves=0,lo=5242879,hi=-1;
for(const v of c){
if(!(v.at>0)&&!isSolverNonDamageRemoval(v))continue;
moves++;
const f=memo.get(v);
if(least-f.low>=hp)continue;
const r=args?args.rank(v,!live):f.r;
if(r<lo)lo=r;
if(args&&r<4194304&&r>hi)hi=r;
}
const base=moves*268435456+c.length*16777216,one=c.length===1,lb=base+(one?0:lo),at=solverOrder.cluster(c);
if(!args){
let cluster=byKey.get(at);
if(!cluster)byKey.set(at,cluster={key:at,lb,live:[],dead:[],held:[],liveLB:Infinity});
else if(lb<cluster.lb)cluster.lb=lb;
if(!live)cluster.dead.push(c);
else{cluster.live.push(c);if(lb<cluster.liveLB)cluster.liveLB=lb;}
continue;
}
e.floorDead=!live;
e.ruleLB=lb;
e.ruleUB=base+(one?16777215:hi<0?5242879:hi);
const id=solverPlanIdentityKey(c);
e.ruleGroup=id;e.ruleCluster=context.clusterOf.get(at);rule.cluster.set(id,at);
const g=low.get(id),r=rule.low.get(id);
if(!(g<=e.ruleLB))low.set(id,e.ruleLB);
if(!(r<=e.ruleLB))rule.low.set(id,e.ruleLB);
}
if(!args)return byKey;
const key=new Map(),pos=new Map();
fresh.forEach((i,k)=>{const id=filtered[i].ruleGroup;if(!key.has(id))key.set(id,k);pos.set(i,k);});
fresh.sort((i,j)=>{const a=filtered[i].ruleGroup,b=filtered[j].ruleGroup;return a===b?pos.get(i)-pos.get(j):low.get(a)-low.get(b)||key.get(a)-key.get(b);});
let rest=null;
for(let k=fresh.length-1;k>=0;k--){const e=filtered[fresh[k]];if(k===fresh.length-1||filtered[fresh[k+1]].ruleGroup!==e.ruleGroup||e.ruleLB<rest)rest=e.ruleLB;e.ruleRest=rest;}
}
solverRawGroups=(context,raw)=>{
const{useStats,singleNonMetal,assignmentSearch}=context;
if(singleNonMetal&&!useStats){
if(!context.clusters){
const byKey=solverProofRanks(null,context,raw,0,monHpMin(context.mon.s[0]));
const all=Array.from(byKey.values());
context.clusterOf=byKey;context.cluster=0;
context.clusters=all.filter(c=>c.live.length).sort((a,b)=>a.liveLB-b.liveLB);
context.clustersB=all.sort((a,b)=>a.lb-b.lb);
}
const clusters=context.below?context.clustersB:context.clusters;
raw=[];context.held=[];
while(context.cluster<clusters.length&&raw.length<4096){
const cluster=clusters[context.cluster++];
if(context.only&&!context.only.has(cluster.key))continue;
for(const c of cluster.live)raw.push(c);
cluster.live=[];
if(context.below){for(const c of cluster.dead)raw.push(c);for(const i of cluster.held)context.held.push(i);cluster.dead=cluster.held=null;}
}
context.nextLB=context.cluster<clusters.length?context.below?clusters[context.cluster].lb:clusters[context.cluster].liveLB:null;
if(context.endings)solverKeep(raw,c=>context.endings(c,true)!==0);
}
if(useStats&&solverFieldMetal&&assignmentSearch.chars){
const able=new Map(),usable=v=>solverMapEntry(able,v,()=>{const lock=getSkillClassLock(v);return assignmentSearch.chars.some(c=>solverActorMayUse(v,c,lock));});
solverKeep(raw,c=>c.every(usable));
const due=c=>c.length>4&&(c.length===8||solverGoldFound());
for(const c of raw)if(due(c))for(const v of c)solverSlotKind(v,solverSlotState(assignmentSearch),assignmentSearch);
solverKeep(raw,c=>!due(c)||!solverKindLost(c,context));
}
const grouped=useStats&&((context.isMetal||context.walk.nextDepth)&&context.band||!solverFieldMetal&&context.planType==='mercy_first'&&(raw.length>4096||(context.walk.onlyMain||assignmentSearch.multiMercy)&&raw.length>1024&&context.secured&&raw[0].length<7)&&raw[0].length>4);
if(grouped&&solverGoldFound()&&(assignmentSearch.multiMercy||!solverFieldMetal&&context.walk.onlyMain&&assignmentSearch.chars.length===4))assignmentSearch.trackMercy=true;
if(grouped){
if(!context.band)context.band=30-(context.secured||0);
context.delayEgg=!!context.walk.nextDepth||context.secured>0&&solverGoldFound()&&!solverFieldMetal&&context.planType==='mercy_first'&&raw[0].length<8;
if(!context.walk.nextDepth)solverKeep(raw,c=>{
if(solverGoldFound()&&c.finishRank!==undefined||!solverPartyCannotClear(c,assignmentSearch,1,null,'rank'))return true;
if(solverGoldFound())return false;
c.finishRank=Infinity;
return true;
});
}else if(useStats&&singleNonMetal)solverKeep(raw,c=>c.length<4||!solverPartyCannotClear(c,assignmentSearch,1,null,true)||
c.length%4&&makeEggOnPrefix(null,c,-1,8).some(({eggs,mul})=>makeEggOnPrefix(eggs,c).some(o=>!solverPartyCannotClear(o,assignmentSearch,mul,null,true))));
if(!useStats&&!solverFieldMetal&&context.planType==='kill_all'&&context.T>1&&context._offTargets.length===1&&raw.length&&raw[0].length<=4){
const costs=new Map();
solverKeep(raw,c=>solverCertainEarlyClear(c,context._offTargets,0,undefined,null,costs)<0);
}
if(context.band&&context.walk.guardedAfter&&context.walk.onlyMain&&!solverFieldMetal)solverQueueSplit(context,raw,false,true);
if(!useStats&&context.T>1&&context.planType==='kill_all'){
const tables=new Map();
solverKeep(raw,c=>{
const spare=8-c.filter(v=>v.at>0).length;
if(c.length<5||solverFieldMetal&&!(context.isMetal&&c.some(v=>v.metalFirst))||!solverComboFacts(c,'plain'))return true;
const fEls=getFourceEls(c),table=solverMapEntry(tables,spare+'|'+fEls,()=>new Map());
return!solverPaperShort(c,context._offTargets,solverMercyIndex(c),solverFieldMetal?2:3,(v,hex,g,i)=>solverMapEntry(solverMapEntry(table,v),i,()=>{
const most={min:0,max:0};
for(const u of getSkillEquipOpts(v.id,context.hexId,'screen',v))if(solverMayHit(u,lookupSkill(u.id),g,i,!solverBlockRuleEnabled()||solverActionAntiBlock(u))){
const d=solverPaperDamageUpperBound([u],hex,spare?getTensionTier(spare).mul:1,fEls,0);
most.min=Math.max(most.min,d.min);most.max=Math.max(most.max,d.max);
}
return most;
}));
});
}
return{raw,grouped};
};
solverQueueSplit=(context,combos,grouped,raw)=>{
if(!context.band)return false;
const{useStats,hexId,walk,assignmentSearch}=context;
const groups=useStats?walk.killTargets:context._offTargets,one=!useStats&&!solverFieldMetal&&walk.onlyMain;
const panel=grouped&&context.delayEgg&&assignmentSearch.killTargets&&(walk.nextDepth||assignmentSearch.trackMercy);
const reachable=(useStats?panel:!one&&!solverFieldMetal)&&
(walk.nextDepth||context.planType==='mercy_first'&&walk.mercyCertain&&walk.mercyCertain.every((ok,i)=>ok===(groups[i].death>0)))&&
solverWalkPruning([],walk,true,context.bat,true,{band:true});
if(panel&&reachable)reachable.panel=assignmentSearch;
let costs,finishers;
if(one){
const{transitions,masks:fields,full,targets,room}=solverStructureStep(groups,true);
costs=new Map();if(!raw)finishers=new WeakMap();
let kept=0;
outer:for(const c of combos){
let finish,possible=false;
let before=0,after=0,damage=0,largest=0,total=0,main=0,most=0;
for(const v of c){
if(!(v.at>0))continue;
total+=v.at;
let q=costs.get(v);
if(!q){
q={before:false,after:false,finish:false,cost:Infinity,main:Infinity};
const forms=getSkillEquipOpts(v.id,hexId,raw?undefined:'multiplier',v);
for(const form of forms){
const id=solverVariantId(form),key='1||1|'+id;
let states=transitions.get(key);
if(!states){states=solverMaskHits([form],0,1,null,targets,fields,false,true);transitions.set(key,states);}
for(const mask of[full,1])for(const edge of states[mask]){
const d=edge.damage[0];
if(mask===1&&d&&d.head<targets[0].hpLow)q.finish=true;
if(v.earlyKill||edge.random)continue;
let cost=0,ok=true;
for(let t=0;t<targets.length;t++)if(edge.hit>>t&1){
const chip=edge.damage[t].chip;
if(chip>=targets[t].hpLow){ok=false;break;}
cost+=chip;
}
if(!ok)continue;
if(mask===full)q.before=true;else q.after=true;
q.cost=Math.min(q.cost,cost);q.main=Math.min(q.main,d?d.chip:0);
}
}
costs.set(v,q);
}
if(q.finish)possible=true;
if(!q.before&&!q.after){
if(finish||!q.finish)continue outer;
finish=v;
}else{
if(!q.after&&!q.finish)before++;
damage+=q.cost;main+=q.main;
if(q.finish){largest=Math.max(largest,q.cost);most=Math.max(most,q.main);}
}
if(!q.before)after++;
}
if((total===context.bat?after:before)>=4)continue;
if(!possible||damage-(finish?0:largest)>room||main-(finish?0:most)>=targets[0].hpLow)continue;
if(finish&&!raw)finishers.set(c,finish);
combos[kept++]=c;
}
combos.length=kept;
if(raw)return;
}
const ranks=new Map(),bands=new Map(),position=new WeakMap(),show={keys:new Map(),top:[]};
const spear=panel&&reachable&&lookupSkill(SKILL_ID.しっぷうづき).at[0];
const rest=spear&&[];
const rank=v=>{
let value=ranks.get(v);
if(value===undefined){
value=solverOrder.rank(v,hexId,null,false,true);
if(v.at>0&&solverGenericForm(v))for(const o of getSkillEquipOpts(v.id,hexId,'multiplier'))value=Math.min(value,solverOrder.rank({...v,...o},hexId,null,false,true));
ranks.set(v,value);
}
return value;
};
for(let i=0;i<combos.length;i++){
const c=combos[i],finish=one&&finishers.get(c);
let key;
if(spear){
rest.length=0;
for(const v of c)if(v.at!==spear)rest.push(v);
key=(c.length-rest.length)+':'+solverPlanIdentityKey(rest,true);
}else key=useStats&&!context.isMetal?solverOrder.cluster(c):solverPlanIdentityKey(c,true);
const list=solverMapEntry(bands,key,()=>Object.assign([],{lb:Infinity,best:Infinity}));
if(grouped)c.sourceIndex=i;else position.set(c,i);
let best=c.finishRank;
if(reachable&&(useStats?!(best>=16777216)&&!c.some(v=>isSolverNonDamageRemoval(v,solverFieldMetal,true)):best===undefined&&c.every(v=>v.at>0||v.id===SKILL_ID.みのがす))){
const r=solverFinishRank(reachable,c,solverComboFacts(c,'at')===context.bat);
best=useStats?(c.finishRank=Math.max(best||0,Math.min(r,16777216))):r;
}
if(best!==undefined)list.lb=Math.min(list.lb,best);
else if(finish)list.lb=Math.min(list.lb,rank(finish));
else for(const v of c)if(v.at>0&&(!one||costs.get(v).finish))list.lb=Math.min(list.lb,rank(v));
list.push(c);
}
context.queues=Array.from(bands.values()).sort((a,b)=>a[0].length-b[0].length||a.lb-b.lb);
context.position=position;
context.size=combos.length*(grouped?9:1);
if(grouped)combos.length=0;
context.edge=Infinity;
context.secure=(entry,found,settled)=>{
const proof=found&&(useStats?found.battleProof:found.proof);
if(!proof||proof.rating!=='gold')return;
const c=found.combo,queue=context.queues[context.qi];
let score=settled;
if(!settled){
const end=solverFinalActionIndex(c,true,true);
score=c.length*16777216+solverOrder.rank(c[end],hexId,useStats?context.chars:null,false,true);
queue.best=Math.min(queue.best,score);
entry.solved=true;
if(proof.fallbackKind)return;
if(one){
if(queue[0].length*16777216+queue.lb>=context.edge)return;
const peers=queue.peers||(queue.peers=[]);
peers.push({entry,found,score,combo:c,conditionProof:proof,actionSig:solverComboActionSignature(c)});
return;
}
if(!context.isMetal&&solverMainKillRivals(c,context.bat,context.T,context.walk.onlyMain,null,false,(context.delayEgg||context.assignmentSearch.multiMercy)&&proof)){
if(useStats||!walk.releaseKill||!groups[1]||context.planType!=='kill_all'||end!==c.length-1||!solverRandomLast(c[end])||solverBasicSkillOf(c[end],'tmul'))return;
for(let i=0;i<c.length;i++)if(!(c[i].at>0)||isSolverNonDamageRemoval(c[i])||i!==end&&solverBasicSkillOf(c[i]))return;
}
}
const swap=solverGenericSwapKey(context,entry.combo,!useStats||context.delayEgg);
if(swap.parts.length&&!swap.fixedHits)return;
solverShowPlan(context,show,c,null,score);
};
return true;
};
function solverBoostAll(c,context,whole){
const known=solverBoostLost(c,context,whole);
return!!known&&[...known.values()].every(Boolean);
}
function solverKindOf(c,context){
const{walk,assignmentSearch:search}=context,slots=solverSlotState(search),at=solverSlotMercy(c,walk,slots),name=v=>{const k=solverSlotKind(v,slots,search);return k?k.no:0;};
return solverKept.verdict(context,(c.length<8?at:at>>2)+'|'+solverRoundFall(c,slots.field.length,search.bat)+'|'+c.minEggs+'|'+c.map((v,i)=>i===at?0:name(v)).sort().join(),()=>{
const splits=solverSplitsOf(c,at,name);
return{splits:solverSlotLost(c,context,4*SOLVER_SLOT_STEPS,solverSlotKindForm,undefined,null,splits)?null:splits,boost:undefined};
});
}
function solverKindLost(c,context,kind=solverKindOf(c,context),bare=c.length===8||c.some(_actionPri)){
return kind.splits===null&&(bare||(kind.boost===undefined?kind.boost=solverBoostAll(c,context,solverSlotKindForm):kind.boost));
}
function solverWholeLost(c,context){
if(c.length<5||c.length<8&&!solverGoldFound())return false;
const kind=solverKindOf(c,context),bare=c.length===8||c.some(_actionPri);
if(solverKindLost(c,context,kind,bare))return true;
const splits=solverSplitsOf(c,solverSlotMercy(c,context.walk,solverSlotState(context.assignmentSearch)),v=>v.id+'|'+v.tgtGroup);
if((kind.splits===null||solverSlotLost(c,context,4*SOLVER_SLOT_STEPS,solverSlotForms,undefined,kind.splits,splits))&&(bare||solverBoostAll(c,context,solverSlotForms)))return true;
solverKept.note(context,c,splits);
return false;
}
{const base=evaluateSolverCandidate;evaluateSolverCandidate=(c,context,boostOnly)=>{
const{raceMulQueue:{queue}}=context,n=queue?queue.length:0;
solverSplits=solverKept.find(context,c);
base(c,context,boostOnly);
if(solverSplits&&queue)for(let k=n;k<queue.length;k++)solverKept.pass(context,queue[k],solverSplits);
solverSplits=null;
};}
solverQueueOf=(context,queue)=>{
if(!context.band||queue.lb===undefined){solverTrialStep(context,queue);return queue;}
const{queues,assignmentSearch,filtered,hexId}=context;
if(queue[0].length*16777216+queue.lb>context.edge)return null;
if(!context.useStats)return queue;
if(queue.lb===Infinity&&solverGoldFound())return null;
const trial=solverTrialStep(context,queue);
if(!trial&&solverGoldFound())solverKeep(queue,c=>c.finishRank!==Infinity);
context.begin=filtered.length;
const bare=queue.lb<16777216&&(context.isMetal&&context.planType==='kill_all'||context.delayEgg);
solverKept.batch(context);
if(solverGoldFound()||queue.length&&queue[0].length===8)for(const c of queue)for(const v of c)solverSlotKind(v,solverSlotState(assignmentSearch),assignmentSearch);
queue=(trial?solverTrialLeft(trial,queue):queue).filter(c=>!solverWholeLost(c,context));
queue=context.combos=queues[context.qi]=expandComboEquipVariants(queue,hexId);
if(bare)queue.bare=true;
if(!solverFieldMetal)solverKeep(queue,c=>!solverPartyCannotClear(c,assignmentSearch,1,null,'near'));
for(const c of queue){
if(context.delayEgg&&c.finishRank>=16777216)c.minEggs=Math.floor(c.finishRank/16777216);
const n=solverComboFacts(c,assignmentSearch.forms).slots.length;
context.position.set(c,c.sourceIndex+n*(context.size/9));
}
queue.sort(solverOrder.slots(assignmentSearch.forms));
queue.best=Infinity;
return queue;
};
function solverProofFull(){const{inbox,width,open=inbox.size}=solverProof;return open>=width;}
function solverProofWaiting(context,args,orange,e,order,next,stop=context.stop,count){
if(orange||stop&&stop.on||!(solverProof.idle>0))return true;
if(e)count=e.genericSwap.parts.length;
let k=Math.max(next+1,args.ahead||0);
for(;k<order.length;k++){
const row=e?args.filtered[order[k]]:null,swap=row?row.genericSwap:solverGenericSwapKey(context,order[k]);
if(swap.parts.length!==count)break;
if(solverProofFull()){solverProof.more=true;args.ahead=k;return true;}
if(solverGenericSwapRank(swap,e?args.ranks:context.genericSwapRanks)!==2)solverOffProve(context,row||{combo:order[k]},orange,true);
}
args.ahead=k;solverProof.more=false;
return true;
}
solverHoldQueue=(context,queue,stop)=>{
if(solverPaused())return true;
if(!context.remote)return!!context.trial&&!!solverProof&&solverProof.need.length>0;
const c=queue[context.ci],swap=solverGenericSwapKey(context,c);
return solverGenericSwapRank(swap,context.genericSwapRanks)!==2&&solverOffProve(context,{combo:c},undefined,true)===undefined&&solverProofWaiting(context,context,undefined,null,queue,context.ci,stop,swap.parts.length);
};
solverAfterCandidate=(context,c,queue,end,before)=>{
if(context.source)solverTrialSource(context,c,queue,end,before);
if(!context.band)return;
const{useStats,filtered}=context;
const pos=context.position.get(c);
for(let k=end;k<queue.length;k++){
if(c.minEggs)queue[k].minEggs=c.minEggs;
context.position.set(queue[k],pos+context.size);
}
for(let k=before;k<filtered.length;k++){const row=filtered[k];row.position=pos;row.band=context.qi;if(useStats)context.secure(row,row);}
};
function solverReleaseBand(context){
const{filtered,assignmentSearch,raceMulQueue,queues}=context;
const gold=solverGoldFound();
let kept=gold&&!context.settled?0:context.begin;
for(let i=kept;i<filtered.length;i++){
const row=filtered[i];
if(!row.battleProof&&(gold||!row.resume))continue;
if(!row.solved&&context.delayEgg)context.secure(row,row);
row.pendingOrders=null;
if(gold)row.resume=null;
filtered[kept++]=row;
}
context.settled=gold;
filtered.length=context.improveIndex=kept;
assignmentSearch.byTension.clear();
raceMulQueue.seen.clear();
const q=queues[context.qi];
if(context.trial)solverTrialBoost(context,q);
if(q.boost){
q.boost.best=Math.min(q.best,(q.boost[0].length+1)*16777216);
if(context.source||q.boost.best<=context.edge)(context.pendingBoosts||(context.pendingBoosts=[])).push(q.boost);
}
queues[context.qi]=null;
}
solverMergeQueues=(context)=>{
if(!context.band)return;
const{useStats,filtered}=context;
if(context.pendingBoosts){
const keep=context.delayEgg&&context.edge<(context.pendingBoosts[0][0].length+1)*16777216&&new Set();
if(keep)for(const row of filtered)if(row.battleProof&&row.battleProof.rating==='gold')keep.add(solverPlanIdentityKey(row.combo,true));
for(const q of context.pendingBoosts){
if(q.best>context.edge)continue;
for(const c of q){
if(keep&&!keep.has(solverPlanIdentityKey(c,true)))continue;
const start=filtered.length;
evaluateSolverCandidate(c,context,true);
for(let i=start;i<filtered.length;i++)filtered[i].position=context.position.get(c);
}
context.assignmentSearch.byTension.clear();
}
context.pendingBoosts=null;
}
context.position=context.secure=null;
if(!useStats)solverKeep(filtered,e=>!context.isMetal&&e.combo.length<8&&context.planType==='kill_all'||context.queues[e.band].best<=context.edge);
filtered.sort((a,b)=>a.position-b.position);
if(!useStats){
const bases=filtered.slice();
filtered.length=0;
for(const e of bases){
if(e.solved)filtered.push(e);
else if(e.boost)evaluateSolverCandidate(e.combo,context,true);
}
}
};
solverProofStart=(args,context)=>{
args.groupLow=new Map();args.top=context.ruleTop.top;args.group=null;args.groupUB=null;args.groupExact=true;args.defer=new Map();args.chips=new Map();
const memo=[new Map(),new Map()];
args.rank=(v,dead)=>{
const table=memo[+!!dead];
let r=table.get(v);
if(r===undefined)table.set(v,r=solverOrder.rank(v,context.hexId,null,dead,false));
return r;
};
};
solverProofBounds=(args,context,orange)=>{
if(orange||!args.top)return;
const{filtered,top}=args,rule=context.ruleTop;
const close=()=>{
const ub=args.groupUB;
if(ub!==null){
let g=rule.keys.get(args.group);
if(!g)rule.keys.set(args.group,g={id:args.group,key:ub,exact:args.groupExact});
else{g.exact=g.exact&&args.groupExact;if(ub<g.key)g.key=ub;}
const at=top.indexOf(g);
if(at>=0)top.splice(at,1);
let k=top.length;while(k>0&&top[k-1].key>g.key)k--;
if(k<30){top.splice(k,0,g);if(top.length>30)top.pop();}
}
args.group=null;args.groupUB=null;args.groupExact=true;
};
const full=lb=>top.length>=30&&top[29].key<lb;
return{
skip(e,next,order){
if(args.fill&&!args.shown.has(e.ruleGroup)){args.next=next+1;return true;}
if(!args.fill){
if(e.ruleGroup!==args.group){
close();
args.group=e.ruleGroup;
if(full(args.groupLow.get(e.ruleGroup))&&(!context.nextLB||full(context.nextLB))){args.cutAt=next;args.next=order.length;args.cut=true;return true;}
}else if(args.groupUB!==null&&args.groupUB<e.ruleRest){
const rest=[];
while(next<order.length&&filtered[order[next]].ruleGroup===e.ruleGroup)rest.push(order[next++]);
args.defer.set(e.ruleGroup,rest);args.next=next;return true;
}
}
},
note(e,found,proof,rank){
if(!args.fill&&rank===2){
const fin=found.combo[proof.finIdx];let ub=e.ruleUB;
if(fin&&!found.combo.some(v=>isSolverNonDamageRemoval(v)))ub=ub-ub%16777216+args.rank(fin,e.floorDead);else args.groupExact=false;
if(args.groupUB===null||ub<args.groupUB)args.groupUB=ub;
}
},
finish(){
close();
if(context.done!==false){
const clusters=context.below?context.clustersB:context.clusters;
if(!args.fill){
if(!args.cut&&context.nextLB&&full(context.nextLB))args.cut=true;
if(args.cut||!context.nextLB){
if(args.hold)return;
const edge=top.length>=30?top[29].key:null,shown=args.shown=new Set(),near=new Set(),end=args.order.length;
for(const g of rule.keys.values())if(edge===null||(g.exact?g.key:rule.low.get(g.id))<=edge){shown.add(g.id);near.add(rule.cluster.get(g.id));}
args.fill=true;
for(const id of shown){const rest=args.defer.get(id);if(rest)for(const i of rest)args.order.push(i);}
if(args.cutAt!==undefined)for(let k=args.cutAt;k<end;k++)if(shown.has(filtered[args.order[k]].ruleGroup))args.order.push(args.order[k]);
args.defer.clear();
if(!clusters||!(context.cluster<clusters.length))return null;
context.only=near;
}
}else if(!context.only)return;
else if(!(context.cluster<clusters.length)){context.only=null;return;}
context.done=false;context.queues=null;
}
return evaluateSolverCandidates(context)||proveSolverEntries(args,context);
}
};
};
solverCarryProof=(context,e,found)=>{
if(!context.detail||found.state.work||!context.singleNonMetal&&found.combo.length<=4)return;
const carry=solverCarryOf(found);
if(carry)found.state={work:{remote:context.detail,key:e.offKey||solverComboActionSignature(e.combo),combo:e.combo,hist:[],self:true},which:'g',carry};
};
function solverTrialPick({bat,chars,monGroups,useStats,multiPlayer,T,hexId,isMetal,planType,killTargets,walk,fource,preferredFourceEls,canFilter,singleNonMetal,metalFallback,_offTargets,band,size,delayEgg}){
return{bat,chars,monGroups,useStats,multiPlayer,T,hexId,isMetal,planType,killTargets,walk,fource,preferredFourceEls,canFilter,singleNonMetal,metalFallback,_offTargets,band,size,delayEgg};
}
function solverTrialSpec(context){
const{bat,chars,hexId,killTargets}=context,{mercyLv,targets,trackMercy}=context.assignmentSearch,{mode,padOffset}=_solverGoldState;
return{actions:[],build:solverApplyBuildContext(),state:{mode,padOffset},search:{hexId,killTargets,targets,chars,bat,mercyLv,trackMercy},ctx:solverTrialPick(context)};
}
function solverTrialNext(context,trial){
const{queues,qi,ci,edge,band}=context;
while(trial.todo.length){
const part=trial.todo.pop();
if(part.qi>=qi)return part;
}
if(!trial.queue||trial.qi<qi||trial.at<=(band?0:ci)){
const at=band?Math.max(trial.qi,qi)+1:qi,queue=queues[at];
if(!queue||!band&&trial.queue||band&&(queue[0].length*16777216+queue.lb>edge||queue.lb===Infinity&&solverGoldFound()))return null;
trial.qi=at;trial.queue=queue;trial.at=band?queue.length:trial.dead.length;
}
if(solverShowLimit(context))while(trial.at>ci&&solverShowOver(context,context.show,trial.queue[trial.at-1]))trial.at--;
if(!band&&trial.at<=ci)return null;
const n=Math.min(Math.max(1,Math.min(32,trial.size>>2)),trial.at-(band?0:ci));
trial.at-=n;
return{qi:trial.qi,queue:trial.queue,at:trial.at,n};
}
function solverTrialPack({spec,codes},{queue,at,n}){
const list=queue.slice(at,at+n);
return{lb:queue.lb,ranks:list.map(c=>c.finishRank),sources:list.map(c=>c.sourceIndex),combos:list.map(c=>c.map(action=>solverMapEntry(codes,action,()=>spec.actions.push(action)-1)))};
}
function solverTrialSend(context,trial){
const{idle,need,inbox,base,stores}=solverProof;
while(trial.tasks.length<2*idle){
if(context.band&&trial.qi<=context.qi)trial.lead=3;
const parts=[],own=context.band&&!trial.todo.length&&(trial.lead>0?trial.lead--:trial.turn++%(idle+1)===0);
let n=0;
for(let part;n<trial.size&&(part=solverTrialNext(context,trial));n+=part.n)parts.push(part);
if(!n)return;
if(own)continue;
if(!trial.spec){
trial.spec=solverTrialSpec(context);trial.codes=new Map();
trial.ctx=base+':try'+(stores.trials=(stores.trials||Date.now())+1);
}
const id=trial.ctx+'\x1e'+(++trial.sent);
inbox.set(id,null);trial.tasks.push({id,parts});
need.push({id,ctx:trial.ctx,key:id,tag:'T',hist:[],spec:trial.spec,gold:solverGoldFound(),edge:context.edge,
lists:parts.map(part=>solverTrialPack(trial,part))});
}
}
function solverTrialCollect(context,trial){
const{inbox}=solverProof;
solverKeep(trial.tasks,({id,parts})=>{
const got=inbox.get(id);
if(!got)return true;
inbox.delete(id);
trial.size=Math.max(4,Math.min(4*trial.size,Math.round(got.count*150/Math.max(1,got.ms))));
parts.forEach((part,i)=>{
const{qi,queue,at,n}=part,live=got.rows[i];
if(!live){trial.todo.push(part);return;}
for(let k=0;k<n;k++)if(!live.includes(k)){
const index=context.band?queue[at+k].sourceIndex:at+k;
if(!trial.dead[index])trial.dead[index]=1;
}
if(got.boosts[i]&&qi>=context.qi)solverMapEntry(trial.boost,qi,()=>[]).push(...got.boosts[i]);
});
return false;
});
}
function solverTrialStep(context,queue){
const{band,qi,ci}=context;
if(!solverProof||!context.useStats||context.stop&&context.stop.on)return context.trial;
let{trial}=context;
if(trial&&!band&&trial.own!==queue){solverTrialStop(trial);trial=context.trial=undefined;}
if(!trial){
if(!context.began)context.began=performance.now();
if(!(solverProof.idle>0)||performance.now()-context.began<1500||!band&&queue.length-ci<64)return;
trial=context.trial={size:32,turn:0,tasks:[],todo:[],sent:0,qi:band?qi:-1,own:queue,queue:null,at:0,dead:new Uint8Array(band?context.size/9:queue.length),boost:new Map(),spec:null,ctx:null};
}
if(!solverProof.tried){solverProof.tried=true;solverTrialCollect(context,trial);}
if(band&&queue.lb!==undefined&&trial.qi<=qi&&trial.queue!==queue&&queue.length>=64)Object.assign(trial,{qi,queue,at:queue.length});
solverTrialSend(context,trial);
if(trial.tasks.length)solverProof.until=Math.min(solverProof.until,Date.now()+100);
return trial;
}
function solverTrialStop({ctx}){solverKeep(solverProof.need,task=>task.ctx!==ctx);}
function solverTrialLeft({dead},queue){
if(solverGoldFound())for(const c of queue)if(c.finishRank===Infinity)dead[c.sourceIndex]=2;
return queue.filter(c=>!dead[c.sourceIndex]);
}
function solverTrialBoost({trial,qi,position,size,assignmentSearch},q){
const tried=trial.boost.get(qi),seen=new Set();
if(!tried)return;
trial.boost.delete(qi);
for(const c of q.boost||[])tried.push([c,position.get(c)]);
q.boost=[];
for(const[c,pos]of tried.sort((a,b)=>a[1]-b[1])){
const key=(pos<size?pos:'')+'|'+solverComboSig(c,assignmentSearch.forms);
if(trial.dead[pos%(size/9)]===2||seen.has(key))continue;
seen.add(key);
position.set(c,pos);
q.boost.push(c);
}
if(!q.boost.length)q.boost=null;
}
function solverTrialState({ctx:id,spec},stores){
let st=stores.get(id);
if(!st){
const base=id.slice(0,id.lastIndexOf(':')),ctx=Object.assign(solverTrialPick(spec.ctx),{mon:MONSTER_DB[spec.ctx.hexId],assignmentSearch:{...spec.search}});
let cache;
for(const[key,prior]of stores)if(prior.base===base&&prior.trial){cache=prior.cache;stores.delete(key);}
solverApplyBuildContext(spec.build);
if(cache)_solverDmgCache=cache;
else resetSolverDamageCache(true,ctx.chars,(ctx.monGroups[0]||{}).hex);
solverPlanSetup(ctx,spec.state.mode);
st={base,ctx,trial:true,actions:[],build:spec.build,cache:_solverDmgCache,keys:new Map(),shared:{simFields:new WeakMap(),damageOrders:new Map()}};
}
solverCachePut(stores,id,st);
solverApplyBuildContext(st.build);_solverDmgCache=st.cache;
st.actions.push(...spec.actions.slice(st.actions.length));
return st;
}
function solverTrialUnpack({lb,ranks,sources,combos},actions){
return Object.assign(combos.map((codes,i)=>Object.assign(codes.map(k=>actions[k]),{finishRank:ranks[i],sourceIndex:sources[i]})),{lb});
}
function solverTrialSource({source,filtered},c,queue,end,before){
const from=source.get(source.has(c)?c:c.sourceIndex);
for(let k=end;k<queue.length;k++)source.set(queue[k],from);
for(let k=before;k<filtered.length;k++)filtered[k].source=from;
}
function solverTrialList(t,list,stores){
const live=new Set();
let boost=null,rest=list.map((c,i)=>i),count=0;
for(let found=true;found&&rest.length;rest=rest.filter(i=>!live.has(i))){
const{ctx,shared}=solverTrialState(t,stores),queue=rest.map(i=>list[i]);
const g=_solverGoldState=Object.assign({gold:t.gold,orange:false,walk:ctx.walk},t.spec.state,shared);
queue.lb=list.lb;
_solverSearchIncomplete=false;_solverSearchLimited=false;raceMulKills=null;
const e={...ctx,combos:queue,queues:[queue],qi:0,ci:0,edge:t.edge,filtered:[],improveIndex:0,position:new WeakMap(),secure:solverNoop,genericSwapRanks:new Map(),raceMulQueue:{queue:null,seen:new Set()},
source:new Map(rest.map(i=>[ctx.band?list[i].sourceIndex:list[i],i]))};
count+=rest.length;
evaluateSolverCandidates(e);
if(!e.band)improveSolverEntries(e);
found=false;
for(const row of e.filtered)if(row.kill||row.battleProof||row.resume){live.add(row.source);found=true;}
boost=!found&&e.pendingBoosts?e.pendingBoosts[0].map(c=>[c,e.position.get(c)]):null;
if(_solverSearchIncomplete||_solverSearchLimited){boost=null;for(const i of rest)live.add(i);}
if(g.gold!==t.gold)stores.delete(t.ctx);
}
return{rows:[...live].sort((a,b)=>a-b),boost,count};
}
function solverTrialRun(t,stores){
const began=performance.now(),lists=[];
for(const list of t.lists)if(!lists.length||performance.now()-began<200)lists.push(solverTrialList(t,solverTrialUnpack(list,solverTrialState(t,stores).actions),stores));
return{id:t.id,learned:[],released:true,rows:lists.map(r=>r.rows),boosts:lists.map(r=>r.boost),count:lists.reduce((n,r)=>n+r.count,0),ms:performance.now()-began};
}
solverLayerBandOf=(context,combos,walk,depth,secured)=>{
const{singleNonMetal,metalFallback,useStats}=context;
if(walk.nextDepth&&depth<walk.nextDepth&&combos.length>30)return 30;
if(secured&&useStats&&walk.planType==='mercy_first'&&!solverFieldMetal)context.secured=secured.size;
return!singleNonMetal&&combos.length>30&&solverGoldFound()&&(walk.planType==='kill_all'?depth&&metalFallback||!useStats&&combos.some(c=>c.finishRank!==undefined):!useStats&&depth&&walk.planType==='mercy_first')?30-(secured?secured.size:0):0;
};
solverPlanSetup=(context,mode)=>{
const{useStats,hexId,_offTargets:targets,monGroups,isMetal,singleNonMetal,T,walk,planType,bat,assignmentSearch}=context;
if(!useStats&&!solverFieldMetal&&T>1){
if(planType==='mercy_first'&&!walk.onlyMain&&solverBlockRuleEnabled()&&targets.some((t,i)=>!walk.mercyCertain[i]&&MONSTER_DB[t.hex].s[4]>0))walk.blockMercy=true;
if(planType==='kill_all'&&(targets.some(t=>solverHexImmune(t.hex))||solverBlockRuleEnabled()&&solverStructureStep(targets).guardedOther&&targets.every(t=>!t.death)))walk.splitKill=true;
}
if(mode==='kill'&&walk.longBat&&!solverFieldMetal&&targets[0].count===1&&targets.every(t=>t.death>0))walk.releaseKill=true;
if(!useStats&&solverFieldMetal&&!isMetal&&walk.planType==='kill_all'&&targets[0].count===1&&
targets.every((target,index)=>!index||isMetalHex(target.hex)))walk.shortPair=true;
walk.multiMercy=!solverFieldMetal&&planType==='mercy_first'&&walk.effMon>1&&(!solverBlockRuleEnabled()||!MONSTER_DB[hexId].s[4])&&
walk.mercyCertain&&walk.mercyCertain.every((ok,i)=>ok===(targets[i].death>0));
assignmentSearch.multiMercy=walk.multiMercy&&useStats&&assignmentSearch.chars&&assignmentSearch.chars.length===4;
assignmentSearch.lone=context.canFilter&&T===1;
assignmentSearch.forms=new WeakMap();
if(useStats)assignmentSearch.byTension=new Map();
Object.assign(context,{genericSwapOf:new WeakMap(),_offProofs:useStats?null:new Map(),ruleTop:singleNonMetal&&!useStats?{top:[],keys:new Map(),low:new Map(),cluster:new Map()}:null,remote:solverProof&&!useStats&&(!isMetal||planType!=='mercy_first'||solverProof.idle>0)?{id:solverProof.base+':'+mode,spec:{ctx:{bat,hexId,isMetal,T,_offTargets:targets,singleNonMetal,walk,planType,mode},build:solverApplyBuildContext(),hex:(monGroups[0]||{}).hex}}:null});
if(context.remote&&(singleNonMetal||planType==='kill_mercy_clear'&&targets.length===1&&!solverFieldMetal&&!walk.longBat)){context.detail=context.remote;context.remote=null;}
};
solverPauseAt=(finish,stop,current,g)=>{
_solverResume={finish,stop,options:current.build,gold:g,flags:[_solverSearchIncomplete,_solverSearchLimited],cache:_solverDmgCache,build:solverApplyBuildContext(),fallback:window._solverFallback,needsKillAll:window._solverNeedsKillAll&&{kind:window._solverNeedsKillAll.kind,stage:window._solverNeedsKillAll.stage},solvable:window._solverSolvable};
return null;
};
function solverWorkerState(m,progress,inbox){
if(m.type==='solveScreen')return m.checks.map(check=>{
if(!check)return null;
const{render,chars,size}=check;
if(solverBatUnreachable(render,chars))return-1;
if(chars&&!render.metal&&render.monGroups.length>1&&render.canRound2&&
render.monGroups.every(g=>!g.death)&&render.monGroups.some(g=>solverHexImmune(g.hex)))return 2;
return+(!chars&&render.canRound2&&solverLongBat(size,render.bat));
});
progress.spec='spec'in m?m.spec||progress.spec:null;
solverProof=m.proveKey?{base:m.proveKey,width:m.proveWidth||2,need:[],wanted:new Set(),inbox:inbox||new Map(),learned:[],stores:progress.stores}:null;
return progress.spec;
}
function solverProofStep(t,st,k,n,tag){
const[kind,g,b,o,x]=tag.split('|'),H=k.gold;_solverGoldState=H;if(g!=='0'&&!H.gold){H.below=g==='B';solverNoteGold('gold');}
const was=H.gold;
H.below=b==='1';H.orange=o==='1';
_solverSearchIncomplete=false;_solverSearchLimited=false;raceMulKills=null;
const step=k.hist.push(tag)-1;
if(kind==='P'){
solverOffProve(st.ctx,k.e,!!x);
const work=st.ctx._offProofs.get(t.key),pack=f=>{
if(!f)return f;
const p=f.proof,proof=p&&st.ctx.T>1&&!st.ctx.isMetal?{rating:p.rating,assign:p.assign,eggAssign:p.eggAssign,fallbackKind:p.fallbackKind}:p;
return{combo:p&&f.combo!==k.e.combo?f.combo:undefined,proof,kills:f.kills?[...f.kills]:[],carry:p&&solverCarryOf(f)};
};
if(t.confirmed&&step===n&&(t.confirmed!=='B'||work.below))work.trials.length=0;
return k.res[step]={gold:pack(work.gold),orange:pack(work.orange),below:!!work.below,trials:work.trials.length,noted:H.gold&&!was,...solverSearchFlags()};
}
let fin=k.fin.get(x);
if(!fin){const work=st.ctx._offProofs.get(t.key),found=x==='o'?work.orange:work.gold;fin={combo:found.combo,conditionState:found.state};k.fin.set(x,fin);}
solverFinalizeProofStep(fin,st.ctx._offTargets,st.ctx.hexId,st.ctx.bat,kind==='O');
return k.res[step]={proof:fin.conditionProof,cleared:!fin.conditionState,...solverSearchFlags()};
}
function solverProveTask(t,chars,stores,cache){
if(t.lists)return solverTrialRun(t,stores);
let st=stores.get(t.ctx);
if(!st){
const base=t.ctx.slice(0,t.ctx.lastIndexOf(':')),spec=t.spec.ctx;
let field;
for(const prior of stores.values())if(prior.base===base){field=prior;break;}
const ctx={...spec,_offTargets:field?field.ctx._offTargets:spec._offTargets,dispatched:true,mon:MONSTER_DB[spec.hexId],_offProofs:new Map(),shutLog:[]};
st={base,ctx,build:t.spec.build,cache:field&&field.cache,keys:new Map(),shared:field?field.shared:{simFields:new WeakMap(),damageOrders:new Map()}};
}
if(t.spec.ctx.planType==='kill_all'&&t.spec.ctx.walk.longBat)for(const[id,prior]of stores)if(prior.base!==st.base&&!prior.keys.size)stores.delete(id);
solverCachePut(stores,t.ctx,st);
if(t.shut&&t.shut.length)solverShutApply(st.ctx,t.shut);
solverApplyBuildContext(st.build);
if(cache&&!st.cache)st.cache=cache;
if(st.cache)_solverDmgCache=st.cache;else{resetSolverDamageCache(false,chars,t.spec.hex);st.cache=_solverDmgCache;}
let k=st.keys.get(t.key);
const n=t.hist.length,same=k&&k.hist.every((tag,i)=>i>=n||tag===t.hist[i]);
if(same&&k.hist[n]===t.tag&&k.res[n])return Object.assign({id:t.id,learned:[]},k.res[n]);
if(!same||k.hist.length>n){
const c=t.carry,state=c&&{raw:c.raw,tension:c.tension,fEls:c.fEls,accept:c.mercy?solverMercyChipPrefixOK:undefined};
if(c&&!c.mercy&&c.raw.rating==='gold'&&t.tag.split('|')[2]!=='1'&&!solverFieldMetal&&solverMercyIndex(c.combo)<0&&solverComboFacts(c.combo,'plain'))solverRoutesOf.set(state,routes=>{routes.lost=true;solverScreenOrders(st.ctx,c,false,'',false,false,false,undefined,routes)(c.combo);});
st.ctx._offProofs.delete(t.key);st.keys.set(t.key,k={e:{combo:k?k.e.combo:t.combo,offKey:t.key},hist:c?t.hist.slice():[],res:[],gold:Object.assign({gold:false,mode:st.ctx.mode,walk:st.ctx.walk},st.shared),fin:new Map(c?[[t.tag.split('|')[4],{combo:c.combo,conditionState:state}]]:[])});
}
while(k.hist.length<n)solverProofStep(t,st,k,n,t.hist[k.hist.length]);
if(t.tag[0]==='P')st.proving=true;
else if(st.proving){st.proving=false;solverReleaseCandidates(st.ctx);}
const r=solverProofStep(t,st,k,n,t.tag);
if(r.cleared||r.gold&&(r.gold.carry||r.orange&&r.orange.carry||!r.gold.proof&&!r.trials&&!(r.orange&&r.orange.proof))){st.keys.delete(t.key);st.ctx._offProofs.delete(t.key);if(!cache)r.released=true;}
return Object.assign({id:t.id,learned:st.ctx.shutLog.splice(0)},r);
}
function solverRestoreStep(m,live,idle,width,resumes,solo){
const p=solverProof;
if(p){
p.width=Math.max(p.width,width||0,(idle||0)+1);p.idle=idle;
if(solo){p.open=0;for(const got of p.inbox.values())if(!got)p.open++;}
p.until=Date.now()+500;
}
const kept=live||(m.resume?resumes.get(m.resume):null);
if(!kept)return;
resumes.delete(m.resume);
_solverGoldState=kept.gold;
[_solverSearchIncomplete,_solverSearchLimited]=kept.flags;
_solverDmgCache=kept.cache;solverApplyBuildContext(kept.build);
Object.assign(window,{_solverFallback:kept.fallback,_solverSolvable:live?kept.solvable:true,_solverNeedsKillAll:m.round2&&!live?null:kept.needsKillAll});
if(!live){
if(!m.round2)kept.stop.on=false;
else{
const payload=mergeSolverShardPayloads(kept.gold.shards,m.shards);
kept.gold.shards=null;
kept.options.prepared=payload;
_solverRoundPrepared.set(kept.options.walk,payload);
solverSearchFlags(payload);
}
}
return kept;
}
function solverPauseStep(m,stopped,key,store,runs){
const gold=solverProof&&stopped&&stopped.gold,confirmed=gold&&gold.gold&&!gold.confirmed&&(gold.goldAt||(gold.below?'B':'A'));
if(confirmed)gold.confirmed=true;
if(solverProof&&(stopped||!_solverUseStats)&&(solverProof.need.length||solverProof.pause)){solverProof.live=stopped;return{type:'solveDone',needsProofs:solverProof.need,learned:solverProof.learned,waitAll:!stopped||!!solverProof.settle&&!solverProof.deferred,confirmed,more:solverProof.more&&solverProofFull()&&solverProof.inbox.size};}
const nextStage=window._solverNeedsKillAll;
if(nextStage){
const open=!solverBlockRuleEnabled()&&(nextStage.spec&&nextStage.spec.pruning||m.render.monGroups.every(g=>MONSTER_DB[g.hex].s[4]>0));
nextStage.key=nextStage.kind+':'+nextStage.stage+(nextStage.spec.walk.nextDepth?':'+nextStage.spec.walk.nextDepth:'')+(stopped&&stopped.gold.gold?stopped.gold.below?':below':':gold':'')+(open?':open':'');
}
if(!stopped)return null;
solverCachePut(store,key,Object.assign(stopped,{proveKey:m.proveKey}),gone=>{if(gone.proveKey)runs.delete(gone.proveKey);});
return{resumeKey:key,confirmed};
}
function solverDropProofs(m,stores,runs,resumes){
if(m.confirmed){
for(const st of stores.values())if(st.base===m.confirmed){
for(const key of st.keys.keys()){
const work=st.ctx._offProofs.get(key);
if(work&&(!m.below||work.below||work.gold.proof)){
if(!work.gold.proof&&!(work.orange&&work.orange.proof)){st.keys.delete(key);st.ctx._offProofs.delete(key);continue;}
work.trials.length=0;
}
}
}
return;
}
const keys=new Set(m.keys);
for(const key of keys)runs.delete(key);
for(const[key,entry]of resumes)if(keys.has(key)||keys.has(entry.proveKey))resumes.delete(key);
let release=m.idle;
for(const[ctx,st]of stores)if(keys.has(st.base)){if(st.cache===_solverDmgCache)release=true;stores.delete(ctx);}
if(runs.size||stores.size||resumes.size){
if(!release)return;
for(const st of stores.values())if(st.cache===_solverDmgCache)return;
for(const kept of resumes.values())if(kept.cache===_solverDmgCache)return;
for(const run of runs.values())if(run.live&&run.live.kept.cache===_solverDmgCache)return;
}
resetSolverDamageCache();
}
function solverProveSelf(t){
const keep=[_solverGoldState,_solverSearchIncomplete,_solverSearchLimited,raceMulKills,_solverDmgCache,solverApplyBuildContext()];
try{const r=solverProveTask(t,readCharStatsFromDom(),solverProof.stores,_solverDmgCache);r.self=true;if(r.learned.length){solverProof.learned.push([t.ctx,r.learned]);r.learned=null;}return r;}
finally{[_solverGoldState,_solverSearchIncomplete,_solverSearchLimited,raceMulKills,_solverDmgCache]=keep;solverApplyBuildContext(keep[5]);}
}
function solverProofChain(m,progress,solve){
const{runs,stores,resumes}=progress;
let run=m.proveKey&&runs.get(m.proveKey),out,at=0;
if(m.rerun?!run&&m.restore:m.proveKey&&(!run||!m.resume)){
run={chain:m.restore||[],inbox:new Map()};
}
if(run)solverCachePut(runs,m.proveKey,run);
const step=(msg,live)=>{
return solve(msg,render=>{
solverLocalKmc=msg.localKmc===true;
solverWorkerState(msg,progress,run&&run.inbox);
const kept=solverRestoreStep(msg,live,m.proveIdle,m.proveWidth,resumes,m.proveSolo);
let html;
if(kept){
try{html=kept.finish()||'';}
catch(e){html=solverRenderFailed(e);}
finally{_solverGoldState=null;}
}else html=render();
const stopped=_solverResume,key=msg.resumeKey||msg.proveKey||'r2#'+msg.solveId;
_solverResume=null;
const paused=solverPauseStep(msg,stopped,key,resumes,runs);
if(paused&&paused.needsProofs)return paused;
const nextStage=window._solverNeedsKillAll;
window._solverNeedsKillAll=null;
return{html,...paused,...(nextStage?{shard:nextStage}:paused?{verdictOnly:true}:{})};
});
};
if(m.rerun){
if(!run)throw new Error('Solver proof run lost');
if(m.inFlight)for(const id of m.inFlight)if(!run.inbox.has(id))run.inbox.set(id,null);
for(const r of m.proofs)if(!run.inbox.get(r.id))run.inbox.set(r.id,r);
for(const[ctx,events]of m.shut||[]){const st=stores.get(ctx);if(st)solverShutApply(st.ctx,events);}
at=run.live?run.live.at:0;
out=step(run.chain[at],run.live&&run.live.kept);
while(!out.needsProofs&&at<run.chain.length-1)out=step(run.chain[++at],null);
}else{
if(run)at=run.chain.push(m)-1;
out=step(m,null);
}
if(run&&!out.needsProofs&&!out.resumeKey)runs.delete(m.proveKey);
else if(run){
run.live=out.needsProofs&&solverProof.live?{at,kept:solverProof.live}:null;
if(!out.needsProofs){
run.chain.length=0;
for(const[id,item]of run.inbox)if(!item)run.inbox.delete(id);
}
}
return out;
}
const solverFamilies=new Map();
let solverFamily=null;
solverShared=(key,value)=>!!solverFamily&&(key===undefined||(value===undefined?solverFamily.get(key):(solverFamily.set(key,value),value)));
solverWorkerSpeed=(m,setup,solve,progress)=>{
const family=Number.isSafeInteger(m.family)&&m.family>0?m.family:0;
if(m.type==='solveFamilyDrop'){solverFamilies.delete(family);return;}
solverFamily=family?solverMapEntry(solverFamilies,family):null;
try{
const{runs,stores,resumes}=progress,began=performance.now();
switch(m.type){
case'solveScreen':
return{type:'solveScreenDone',flags:solverWorkerState(m,progress)};
case'solve':
try{
const out=solverProofChain(m,progress,solve);
if(out.needsProofs)out.took=performance.now()-began;
return out;
}finally{solverProof=null;solverLocalKmc=false;}
case'solveProve':
try{
setup(m);
solverWorkerState(m,progress);
const out={type:'solveProveDone'},chars=m.chars||[];
if(m.batch)out.results=m.batch.map(t=>solverProveTask(t,chars,stores));
else out.result=solverProveTask(m.task,chars,stores);
out.took=performance.now()-began;
return out;
}finally{_solverGoldState=null;}
case'solveProveDrop':
if(!m.confirmed)progress.spec=null;
solverDropProofs(m,stores,runs,resumes);
return;
case'solveKmcShard':
case'solveKillAllShard':{
setup(m);
const spec=solverWorkerState(m,progress);
resetSolverDamageCache(spec.useStats,m.chars||[],spec.fieldHexes[0]);
_solverGoldState=spec.found;
try{return{type:m.type+'Done',payload:buildSolverShardPayload(spec,m.roots)};}
finally{_solverGoldState=null;}
}
}
}finally{solverFamily=null;}
};
solverSpend=solverListStart=solverListRoot=solverNoop;solverFinalizeEntry=solverFinalizeProofStep;solverTurnOver=solverListOver=solverFalse;solverListKeep=solverTrue;solverListGuard=(visit,stop)=>[visit,stop];
solverRunLayer=solverFinishLayer=function*({e,proof},quota){
const run=quota!==undefined;
while(run&&(evaluateSolverCandidates(e)||improveSolverEntries(e))||proveSolverEntries(proof,e))yield;
if(run)return true;
};
solverKillLayers=(canFilter,walk)=>canFilter||walk.splitKill?2:0;
solverMemo=(store,key,make)=>store?solverMapEntry(store,key,make):make();
solverRemember=(store,key,value)=>{if(store)store.set(key,value);};
solverOnceOf=(v,once)=>once.get(v);
solverGenericChoices=solverEquipmentIndex(solverGenericChoices);
{const base=buildSimInstances;buildSimInstances=(targets,details,fieldMetal)=>{
if(!_solverGoldState||fieldMetal!==undefined)return base(targets,details,fieldMetal);
const field=solverMapEntry(_solverGoldState.simFields||(_solverGoldState.simFields=new WeakMap()),targets,()=>base(targets,true));
return details==='hexes'?field.uniqueHexes:details?field:field.instances;
};}
{const base=solverReplayPlan;solverReplayPlan=(phase,combo,skillDmg,lastCI,mercyFinal,killTargets,total,hasFource,evaluation)=>{
const plan=base(phase,combo,skillDmg,lastCI,mercyFinal,killTargets,total,hasFource,evaluation);
if(evaluation.pairs&&phase==='kill'&&_solverGoldState.walk&&_solverGoldState.walk.releaseKill&&total>1&&!mercyFinal&&Number.isInteger(evaluation.bat)&&!(raceMulKills&&raceMulKills.c===combo))
plan.removal=solverRoundFall(combo,total,evaluation.bat);
return plan;
};}
solverForkStart=fork=>fork.shared?snapshot(fork.st):fork.st;
solverRejectAtOnce=solverReplayReject;
solverForkPush=(forks,ci,k,fork,picked,s,branch)=>{forks.push({ci,targets:picked.options[k],reason:null,shared:!!branch,st:branch||(branch=snapshot(s))});return branch;};
{const base=solverReplayFates;
solverReplayFates=(fates,ci,index,ahead,target,mainKilled,stepReason)=>{
const key=index<<4|ahead.solo<<3|(ahead.left===1)<<2|mainKilled<<1|+solverGoldFound();
return fates[ci][key]||(fates[ci][key]=base(fates,ci,index,ahead,target,mainKilled,stepReason));
};}
solverFateTable=(shaky,evaluation,skillDmg)=>shaky&&(evaluation.fates||skillDmg.map(()=>[]));
{const base=solverMaximumDamageBound;
solverMaximumDamageBound=(action,hexId,mul,fEls,position,checkPurpose,ci)=>{
const bounds=solverMapEntry(solverMapEntry(solverMapEntry(solverMapEntry(_solverDmgCache.search.paper,hexId),fEls),position),mul),id=solverVariantId(action);
return solverMapEntry(bounds,checkPurpose?id+'|purpose':id,()=>base(action,hexId,mul,fEls,position,checkPurpose,ci));
};}
{const base=solverDamageLow;
solverDamageLow=(action,sk,hexId,chars,fource,priority,position)=>{
const party=sk.dmg&&!sk.dmg.st?null:chars;
let statsKey=party?solverMapEntry(_solverPartyKeys,party,()=>JSON.stringify(party.map(c=>c.stats))):priority||null;
if(position>1)statsKey=position+'|'+statsKey;
const lows=solverMapEntry(_solverDmgCache.search.guaranteed,statsKey),lowKey=sk.id+'|'+hexId+'|'+(action.equip||'')+'|'+(action.needle?1:0)+'|'+(fource===undefined?'*':fource||'')+(priority===undefined?'':'|fixed');
return solverMapEntry(lows,lowKey,()=>base(action,sk,hexId,chars,fource,priority,position));
};}
solverFormsIndex=solverEquipmentIndex;solverReachedOf=()=>new Map();
solverNoteOpening=(T,onlySecond)=>{if(T>1)_solverGoldState.onlySecond=onlySecond;};
solverKmcHead=(spec,search)=>{spec.table=search.table;};
solverSpaceFull=space=>out=>out.length>space.cap;
solverSpareWithin=(space,combo,head)=>!space.within||space.within(combo,head);
solverBuffsKnown=buffs=>buffs!==undefined;
solverMercyPlaceCut=(trial,limits)=>{
if(!limits)return false;
if(limits.search)limits.search.tried=(limits.search.tried||0)+1;
if(limits.clear)return trial.every(v=>v.at>0&&!isSolverNonDamageRemoval(v)||v.id===SKILL_ID.みのがす)&&solverFinishRank(limits.clear,trial,limits.same)===Infinity;
const party=limits.screen,cut=!!party&&solverPartyCannotClear(trial,party,1,null,true);
if(cut)party.lost=(party.lost||0)+1;
return cut;
};
solverNoteSwap=solverNoop;
solverSecureProof=(context,entry,found)=>{if(context.band)context.secure(entry,found);};
solverDeferBoost=(context,entry,combo)=>{
if(entry){entry.boost=true;return true;}
if(!context.combos.bare||!context.delayEgg&&(combo.length!==7||!combo[0].metalFirst))return false;
const q=context.combos;
(q.boost||(q.boost=[])).push(combo);
return true;
};
solverDropFields=context=>{_solverDmgCache.search.blockFields.delete(context._offTargets);};
solverQueueDone=(context,useStats)=>{
if(!context.band)return false;
if(useStats){
if(!context.source&&!context.combos.length&&solverHoldQueue(context))return true;
if(improveSolverEntries(context))return true;
solverReleaseBand(context);
return!!context.source;
}else{
const queue=context.queues[context.qi],peers=queue.peers;
if(peers){
if(peers.length>1)solverRivalIndex(peers,false,context.bat,context.T,true,true);
for(const row of peers)if(!row.rivals)context.secure(row.entry,row.found,row.score);
queue.peers=null;
}
}
return false;
};
solverMercyATList=(useStats,context)=>{const list=[];if(useStats&&!solverFieldMetal)list.search=context.assignmentSearch;return list;};
solverLayerDone=(e,layered,useStats)=>{
if(layered&&useStats)e.assignmentSearch.byTension.clear();
if(e.trial&&solverProof)solverTrialStop(e.trial);
};
solverResetCache=resetSolverDamageCache;
solverRunSteps=steps=>steps.next();
solverFateRows=combo=>combo.map(()=>[]);
solverStructureKnown=state=>!!state.done;
solverLayoutSeed=(state,assign,goldOnly,below)=>{
const seeds=state.seeds;
if(!goldOnly||below||!seeds)return;
const key=assign.join();
if(seeds.fill&&!seeds.has(key))seeds.fill(assign);
return seeds.get(key);
};
solverLayoutReach=reach=>Math.max(reach,solverProofReach);
solverLayoutSure=(sure,vars,assign,combo,below,reach=3,tops)=>{
if(sure||!vars.length)return true;
if(tops)tops.length=0;
for(let ci=0;ci<=reach&&ci<combo.length;ci++){
if(!(vars.activeSlots>>ci&1))continue;
const v=combo[ci],keys=solverConditionStatKeys(lookupSkill(v.id),false,combo,assign,ci);
for(let i=0;i<vars.length;i++){
const x=vars[i];
if(!solverVarReads(x,assign[ci],keys))continue;
const min=solverStatMin(x.key,v.equip,!below);
if(tops)tops[i]=Math.max(tops[i]||0,min);
else if(x.floor!==min)return false;
}
}
return!tops||tops.every((n,i)=>vars[i].floor===n);
};
solverTermCache=combo=>{
const walk=_solverGoldState&&_solverGoldState.walk;
if(!walk||!walk.releaseKill||combo.length<=4||!solverGoldFound()||_solverGoldState.below)return{rows:combo.map(()=>Object.create(null)),inputs:[],values:[]};
const rows=[];
for(let i=0;i<combo.length;i++){
const v=combo[i];
let j=-1;
if(i&&!v.equip){
const sk=lookupSkill(v.id);
if(sk.dmg&&!sk.dmg.st)for(j=i-1;j>=0;j--)if(combo[j].id===v.id&&!combo[j].equip&&SolverActionGate.hits(combo[j])===SolverActionGate.hits(v))break;
}
rows.push(j<0?Object.create(null):rows[j]);
}
return{rows,inputs:[],values:[],repeat:true};
};
solverRegionTablesDone=tables=>{tables.clear();tables.layout=null;};
solverRegionRun=()=>({nodes:0,path:[],cut:-1,limit:Infinity});
solverRegionOver=run=>{if(++run.nodes>run.limit){run.over=true;return true;}return false;};
solverRegionContour=(run,seek,box,contour)=>seek&&run.nodes===1?box:contour;
solverRegionCut=(run,seek,box,tables,contour,constraints,vars,tag,meets,limits,find,copyBox)=>{
if(run.reach===undefined)run.reach=box.reduce((n,b)=>n+Math.ceil(Math.log2(b.hi-b.lo+1)),0);
if((run.nodes>run.reach||!seek&&run.nodes===1&&tables.layout&&tables.layout.contour===contour)&&solverRegionFeasible(box,tables,constraints,contour,vars,tag,meets,limits,run.path[0]||box)===false){let k=run.path.length;while(k>0&&solverRegionFeasible(run.path[k-1],tables,constraints,contour,vars,tag,meets,limits,run.path[0])===false)k--;run.cut=k<run.path.length?k:-1;return null;}
if(seek&&!run.part&&run.nodes>(run.next||run.reach)){
run.next=4*run.nodes;
if(solverPartLost(run.path[0]||box,constraints,limits,find,copyBox,Math.max(32,run.nodes>>3))){run.cut=0;return null;}
}
if(run.nodes>run.reach&&!run.plain)return solverSplitConstraint(run,constraints,limits,box,find,copyBox);
return undefined;
};
solverRegionEnter=(run,box)=>{run.path.push(box);};
solverRegionStopped=run=>run.over||run.cut>=0&&run.cut<run.path.length;
solverRegionResume=run=>{run.cut=-1;};
solverRegionLeave=run=>{run.path.pop();};
solverKeepOpposite=(rule,opposite)=>{rule.no=opposite;opposite.singles=rule.singles;};
solverSumNextOf=()=>[];
solverVerifiedOf=reference=>new Set([reference.join()]);
solverSeedOf=(seek,verified,bonds,limits)=>seek.seed&&!verified.has(seek.seed.join())&&bonds.every(c=>limits(c,null,seek.seed))&&seek.seed;
solverChecksOf=(combo,pending,fource)=>{
const checks=[];
if(pending||fource||combo.length<8||solverFieldMetal)return checks;
const choices=new WeakMap();
checks.slot=(pre,row,sums,run,point)=>{
if(run.egg||!row||row.steps.length!==1||pre.targets.length!==1||row.steps[0].execute)return;
const s=row.steps[0],id=sums[s.index]*3+pre.pre;
let keys=choices.get(s.fate);
if(!keys)choices.set(s.fate,keys=[]);
const slot=keys[id]||(keys[id]={index:s.index,buffer:[],list:[]});
slot.known=slot.point===point;
slot.point=point;
return slot;
};
return checks;
};
solverStepsReset=solverNoop;
solverStepsShare=runs=>runs.length>1;
solverWalkTurn=(d,rule,opposite,turn,held,gold,todo,trail,node,span,limits,pending)=>{
solverTurns++;
const open=c=>c.open===undefined?c.open=limits(c,span):c.open;
if(gold&&open(turn)&&(!d.also||open(d.also)))todo.push({trail,turn,also:d.also,node});
if(turn.open===false)(held?rule:opposite).all=true;
if(d.maybe&&turn.open!==false)pending.maybeOrange=true;
};
solverRunReset=solverNoop;
solverKnownConstraintsOf=()=>new Set();
solverSpanCovered=(vi,root,spans,find,copyBox)=>{
let{lo,hi}=root[vi];
for(const s of spans[vi]){
if(lo<s.lo&&find(copyBox(root,vi,lo,Math.min(hi,s.lo-1)),undefined,3<<2*vi))return false;
if(s.hi>=hi)return true;
lo=Math.max(lo,s.hi+1);
}
return!find(copyBox(root,vi,lo,hi),undefined,3<<2*vi);
};
solverDeferSlices=(defer,vars,verified,slices)=>{if(!defer||!vars.length||!verified)return false;defer.slices=slices;return true;};
solverProofDone=(state,below)=>{state.done=true;state.below=below;state.seeds=null;};
solverProofQueued=state=>!!state.work;
solverProofKept=state=>'proof'in state;
solverProofSlices=(state,forOrder)=>{if(state.slices&&!forOrder){state.proof={...state.proof,conditionalBounds:state.slices()};delete state.slices;}};
solverProofSliced=state=>!!state.slices;
solverTrialsOf=()=>[];
solverEndingsGiven=solverTrue;
solverNoteTrial=(trials,p,state,c,acceptActions,below,singleNonMetal)=>{if(!p&&state.tailRank!==0&&(!solverGoldFound()||below&&!singleNonMetal)&&(!state.fixed||state.maybeOrange))trials.push({combo:c,state,acceptActions});};
solverProofFloors=solverProofRanks;
solverProofPaused=solverPaused;
solverProofRemote=(context,e,orange)=>!!context.remote&&solverOffProve(context,e,orange,true)===undefined;
solverProofWait=solverProofWaiting;
}
