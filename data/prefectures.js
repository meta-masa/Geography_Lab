const materials = {
  "regions": [
    "北海道",
    "東北",
    "関東",
    "中部",
    "近畿",
    "中国",
    "四国",
    "九州・沖縄"
  ],
  "categories": [
    "農業・畜産",
    "水産業",
    "工業",
    "工芸・郷土の品"
  ],
  "featured": [
    "りんご",
    "みかん",
    "米",
    "茶",
    "自動車"
  ],
  "populationYear": 2024,
  "areaYear": 2025,
  "sourceNote": "総務省統計局「人口推計」2024年10月1日 第2表を万人に換算。「第75回日本統計年鑑」表1-1の2025年面積を整数に丸めました。産物は農林水産省「都道府県の農林水産業の概要」令和8年版などを参考にした例です。工芸と地域の特色は学習用の独自解説です。",
  "sources": [
    [
      "地図",
      "https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-1-states-provinces/"
    ],
    [
      "人口",
      "https://www.stat.go.jp/data/jinsui/2024np/index.html"
    ],
    [
      "面積",
      "https://www.stat.go.jp/data/nenkan/75nenkan/01.html"
    ]
  ],
  "prefectures": [
    {
      "code": "01",
      "name": "北海道",
      "reading": "ほっかいどう",
      "region": "北海道",
      "capital": "札幌市",
      "populationThousands": 5043,
      "areaKm2": 83422,
      "industries": {
        "農業・畜産": [
          "じゃがいも",
          "牛乳",
          "小麦"
        ],
        "水産業": [
          "ほたて"
        ],
        "工業": [
          "食品加工"
        ],
        "工芸・郷土の品": [
          "木彫り"
        ]
      },
      "description": "十勝平野には広い畑が広がります。大型の機械で畑をたがやし、年ごとに作物を替えて土の力を保ちます。",
      "officialUrl": "https://www.pref.hokkaido.lg.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-01.pdf"
    },
    {
      "code": "02",
      "name": "青森県",
      "reading": "あおもりけん",
      "region": "東北",
      "capital": "青森市",
      "populationThousands": 1165,
      "areaKm2": 9645,
      "industries": {
        "農業・畜産": [
          "りんご",
          "にんにく"
        ],
        "水産業": [
          "ほたて"
        ],
        "工業": [
          "食品加工"
        ],
        "工芸・郷土の品": [
          "津軽塗"
        ]
      },
      "description": "本州の最北にあり、夏も比較的涼しい津軽地方はりんごの産地。陸奥湾ではほたてを育てています。",
      "officialUrl": "https://www.pref.aomori.lg.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-02.pdf"
    },
    {
      "code": "03",
      "name": "岩手県",
      "reading": "いわてけん",
      "region": "東北",
      "capital": "盛岡市",
      "populationThousands": 1145,
      "areaKm2": 15275,
      "industries": {
        "農業・畜産": [
          "牛乳",
          "米",
          "りんご"
        ],
        "水産業": [
          "わかめ"
        ],
        "工業": [
          "食品加工"
        ],
        "工芸・郷土の品": [
          "南部鉄器"
        ]
      },
      "description": "三陸海岸には細い湾が入り組んでいます。波がおだやかな湾の中を利用して、わかめを育てます。",
      "officialUrl": "https://www.pref.iwate.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-03.pdf"
    },
    {
      "code": "04",
      "name": "宮城県",
      "reading": "みやぎけん",
      "region": "東北",
      "capital": "仙台市",
      "populationThousands": 2248,
      "areaKm2": 7282,
      "industries": {
        "農業・畜産": [
          "米",
          "大豆"
        ],
        "水産業": [
          "かき",
          "のり"
        ],
        "工業": [
          "水産加工"
        ],
        "工芸・郷土の品": [
          "こけし"
        ]
      },
      "description": "広い仙台平野では米づくりが盛んです。海沿いには魚を水揚げする港と、魚を加工する工場が集まります。",
      "officialUrl": "https://www.pref.miyagi.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-04.pdf"
    },
    {
      "code": "05",
      "name": "秋田県",
      "reading": "あきたけん",
      "region": "東北",
      "capital": "秋田市",
      "populationThousands": 897,
      "areaKm2": 11637,
      "industries": {
        "農業・畜産": [
          "米",
          "枝豆"
        ],
        "水産業": [
          "ハタハタ"
        ],
        "工業": [
          "木材加工"
        ],
        "工芸・郷土の品": [
          "大館曲げわっぱ"
        ]
      },
      "description": "雄物川が運んだ土が積もった秋田平野。川から水を引いて田んぼをうるおし、米を育てます。",
      "officialUrl": "https://www.pref.akita.lg.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-05.pdf"
    },
    {
      "code": "06",
      "name": "山形県",
      "reading": "やまがたけん",
      "region": "東北",
      "capital": "山形市",
      "populationThousands": 1011,
      "areaKm2": 9323,
      "industries": {
        "農業・畜産": [
          "さくらんぼ",
          "西洋なし",
          "米"
        ],
        "水産業": [],
        "工業": [
          "食品加工"
        ],
        "工芸・郷土の品": [
          "山形鋳物"
        ]
      },
      "description": "山に囲まれた盆地は昼夜の気温の差が大きく、果樹栽培が盛ん。さくらんぼは雨で割れないよう屋根をかけます。",
      "officialUrl": "https://www.pref.yamagata.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-06.pdf"
    },
    {
      "code": "07",
      "name": "福島県",
      "reading": "ふくしまけん",
      "region": "東北",
      "capital": "福島市",
      "populationThousands": 1743,
      "areaKm2": 13784,
      "industries": {
        "農業・畜産": [
          "もも",
          "きゅうり",
          "米"
        ],
        "水産業": [],
        "工業": [
          "電子部品"
        ],
        "工芸・郷土の品": [
          "会津塗"
        ]
      },
      "description": "山地を境に会津・中通り・浜通りに分かれます。夏に気温が高くなる福島盆地では、ももがよく育ちます。",
      "officialUrl": "https://www.pref.fukushima.lg.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-07.pdf"
    },
    {
      "code": "08",
      "name": "茨城県",
      "reading": "いばらきけん",
      "region": "関東",
      "capital": "水戸市",
      "populationThousands": 2806,
      "areaKm2": 6098,
      "industries": {
        "農業・畜産": [
          "れんこん",
          "さつまいも",
          "メロン"
        ],
        "水産業": [
          "しらす"
        ],
        "工業": [
          "鉄鋼"
        ],
        "工芸・郷土の品": [
          "結城紬"
        ]
      },
      "description": "霞ヶ浦のまわりには水が豊かな低い土地が広がり、泥の中で育つれんこんの栽培に向いています。",
      "officialUrl": "https://www.pref.ibaraki.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-08.pdf"
    },
    {
      "code": "09",
      "name": "栃木県",
      "reading": "とちぎけん",
      "region": "関東",
      "capital": "宇都宮市",
      "populationThousands": 1885,
      "areaKm2": 6408,
      "industries": {
        "農業・畜産": [
          "いちご",
          "牛乳",
          "かんぴょう"
        ],
        "水産業": [],
        "工業": [
          "自動車"
        ],
        "工芸・郷土の品": [
          "益子焼"
        ]
      },
      "description": "冬に晴れる日が多く、ハウスでいちごを育てます。東京に近く、とれたてを運べるのも強みです。",
      "officialUrl": "https://www.pref.tochigi.lg.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-09.pdf"
    },
    {
      "code": "10",
      "name": "群馬県",
      "reading": "ぐんまけん",
      "region": "関東",
      "capital": "前橋市",
      "populationThousands": 1890,
      "areaKm2": 6362,
      "industries": {
        "農業・畜産": [
          "キャベツ",
          "こんにゃくいも"
        ],
        "水産業": [],
        "工業": [
          "自動車"
        ],
        "工芸・郷土の品": [
          "桐生織"
        ]
      },
      "description": "嬬恋村は標高が高く、夏も涼しい高原です。平地では暑くて育てにくい時期にキャベツを出荷できます。",
      "officialUrl": "https://www.pref.gunma.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-10.pdf"
    },
    {
      "code": "11",
      "name": "埼玉県",
      "reading": "さいたまけん",
      "region": "関東",
      "capital": "さいたま市",
      "populationThousands": 7332,
      "areaKm2": 3798,
      "industries": {
        "農業・畜産": [
          "ねぎ",
          "ほうれんそう",
          "茶"
        ],
        "水産業": [],
        "工業": [
          "食品加工"
        ],
        "工芸・郷土の品": [
          "岩槻人形"
        ]
      },
      "description": "関東平野に広い農地があり、東京に近いことを生かして、新鮮な野菜を都市に届ける近郊農業が盛んです。",
      "officialUrl": "https://www.pref.saitama.lg.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-11.pdf"
    },
    {
      "code": "12",
      "name": "千葉県",
      "reading": "ちばけん",
      "region": "関東",
      "capital": "千葉市",
      "populationThousands": 6251,
      "areaKm2": 5156,
      "industries": {
        "農業・畜産": [
          "落花生",
          "梨",
          "ねぎ"
        ],
        "水産業": [
          "いわし"
        ],
        "工業": [
          "鉄鋼"
        ],
        "工芸・郷土の品": [
          "房州うちわ"
        ]
      },
      "description": "房総半島の東は太平洋、西は東京湾。大きな船が入れる東京湾沿いには、原料を輸入する工場が並びます。",
      "officialUrl": "https://www.pref.chiba.lg.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-12.pdf"
    },
    {
      "code": "13",
      "name": "東京都",
      "reading": "とうきょうと",
      "region": "関東",
      "capital": "新宿区",
      "populationThousands": 14178,
      "areaKm2": 2200,
      "industries": {
        "農業・畜産": [
          "小松菜",
          "ブルーベリー"
        ],
        "水産業": [
          "のり"
        ],
        "工業": [
          "印刷"
        ],
        "工芸・郷土の品": [
          "江戸切子"
        ]
      },
      "description": "多くの人や会社が集まり、情報やサービスを扱う仕事が盛んです。遠く離れた伊豆諸島や小笠原諸島も東京都です。",
      "officialUrl": "https://www.metro.tokyo.lg.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-13.pdf"
    },
    {
      "code": "14",
      "name": "神奈川県",
      "reading": "かながわけん",
      "region": "関東",
      "capital": "横浜市",
      "populationThousands": 9225,
      "areaKm2": 2417,
      "industries": {
        "農業・畜産": [
          "大根",
          "キャベツ"
        ],
        "水産業": [
          "しらす"
        ],
        "工業": [
          "自動車"
        ],
        "工芸・郷土の品": [
          "鎌倉彫"
        ]
      },
      "description": "横浜港や川崎港の周辺は、海外から原料を運び込み、製品を送り出すのに便利な京浜工業地帯です。",
      "officialUrl": "https://www.pref.kanagawa.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-14.pdf"
    },
    {
      "code": "15",
      "name": "新潟県",
      "reading": "にいがたけん",
      "region": "中部",
      "capital": "新潟市",
      "populationThousands": 2099,
      "areaKm2": 12584,
      "industries": {
        "農業・畜産": [
          "米",
          "枝豆"
        ],
        "水産業": [
          "さけ"
        ],
        "工業": [
          "金属加工"
        ],
        "工芸・郷土の品": [
          "燕の金属洋食器"
        ]
      },
      "description": "信濃川と阿賀野川が流れる越後平野。山に積もった雪が春にとけ、米づくりに使う水になります。",
      "officialUrl": "https://www.pref.niigata.lg.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-15.pdf"
    },
    {
      "code": "16",
      "name": "富山県",
      "reading": "とやまけん",
      "region": "中部",
      "capital": "富山市",
      "populationThousands": 997,
      "areaKm2": 4248,
      "industries": {
        "農業・畜産": [
          "米",
          "チューリップ"
        ],
        "水産業": [
          "ほたるいか"
        ],
        "工業": [
          "医薬品"
        ],
        "工芸・郷土の品": [
          "高岡銅器"
        ]
      },
      "description": "高い山から海までの距離が短く、川が急です。水の勢いを利用する水力発電が工業の発達を支えました。",
      "officialUrl": "https://www.pref.toyama.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-16.pdf"
    },
    {
      "code": "17",
      "name": "石川県",
      "reading": "いしかわけん",
      "region": "中部",
      "capital": "金沢市",
      "populationThousands": 1098,
      "areaKm2": 4186,
      "industries": {
        "農業・畜産": [
          "米",
          "さつまいも"
        ],
        "水産業": [
          "ぶり"
        ],
        "工業": [
          "機械"
        ],
        "工芸・郷土の品": [
          "輪島塗",
          "九谷焼"
        ]
      },
      "description": "日本海に能登半島が突き出しています。城下町の金沢では、工芸を大切にした加賀藩のもとで職人の技が育ちました。",
      "officialUrl": "https://www.pref.ishikawa.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-17.pdf"
    },
    {
      "code": "18",
      "name": "福井県",
      "reading": "ふくいけん",
      "region": "中部",
      "capital": "福井市",
      "populationThousands": 739,
      "areaKm2": 4191,
      "industries": {
        "農業・畜産": [
          "米",
          "そば"
        ],
        "水産業": [
          "越前がに"
        ],
        "工業": [
          "眼鏡",
          "繊維"
        ],
        "工芸・郷土の品": [
          "越前和紙"
        ]
      },
      "description": "鯖江周辺では雪の多い冬にもできる仕事として眼鏡づくりが広まり、部品ごとに得意な工場が集まりました。",
      "officialUrl": "https://www.pref.fukui.lg.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-18.pdf"
    },
    {
      "code": "19",
      "name": "山梨県",
      "reading": "やまなしけん",
      "region": "中部",
      "capital": "甲府市",
      "populationThousands": 791,
      "areaKm2": 4465,
      "industries": {
        "農業・畜産": [
          "ぶどう",
          "もも"
        ],
        "水産業": [
          "ニジマス"
        ],
        "工業": [
          "精密機械"
        ],
        "工芸・郷土の品": [
          "甲州印伝"
        ]
      },
      "description": "甲府盆地は日照時間が長く、斜面は水はけがよいので、ぶどうやももの栽培に向いています。",
      "officialUrl": "https://www.pref.yamanashi.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-19.pdf"
    },
    {
      "code": "20",
      "name": "長野県",
      "reading": "ながのけん",
      "region": "中部",
      "capital": "長野市",
      "populationThousands": 1987,
      "areaKm2": 13562,
      "industries": {
        "農業・畜産": [
          "レタス",
          "りんご",
          "ぶどう"
        ],
        "水産業": [],
        "工業": [
          "精密機械"
        ],
        "工芸・郷土の品": [
          "木曽漆器"
        ]
      },
      "description": "日本アルプスなどの高い山に囲まれています。夏も涼しい高原では、レタスなどの高原野菜を育てます。",
      "officialUrl": "https://www.pref.nagano.lg.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-20.pdf"
    },
    {
      "code": "21",
      "name": "岐阜県",
      "reading": "ぎふけん",
      "region": "中部",
      "capital": "岐阜市",
      "populationThousands": 1916,
      "areaKm2": 10621,
      "industries": {
        "農業・畜産": [
          "柿",
          "トマト"
        ],
        "水産業": [
          "あゆ"
        ],
        "工業": [
          "輸送機械"
        ],
        "工芸・郷土の品": [
          "美濃焼",
          "美濃和紙"
        ]
      },
      "description": "北は山が多い飛騨、南は濃尾平野に続く美濃。東濃地方では焼き物に適した土がとれるため、窯が集まりました。",
      "officialUrl": "https://www.pref.gifu.lg.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-21.pdf"
    },
    {
      "code": "22",
      "name": "静岡県",
      "reading": "しずおかけん",
      "region": "中部",
      "capital": "静岡市",
      "populationThousands": 3527,
      "areaKm2": 7777,
      "industries": {
        "農業・畜産": [
          "茶",
          "みかん"
        ],
        "水産業": [
          "かつお"
        ],
        "工業": [
          "楽器",
          "自動車"
        ],
        "工芸・郷土の品": [
          "駿河竹千筋細工"
        ]
      },
      "description": "牧之原台地は水はけがよく、水をためる田んぼよりも茶畑に向いています。南には深い駿河湾があります。",
      "officialUrl": "https://www.pref.shizuoka.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-22.pdf"
    },
    {
      "code": "23",
      "name": "愛知県",
      "reading": "あいちけん",
      "region": "中部",
      "capital": "名古屋市",
      "populationThousands": 7460,
      "areaKm2": 5173,
      "industries": {
        "農業・畜産": [
          "キャベツ",
          "菊"
        ],
        "水産業": [
          "うなぎ"
        ],
        "工業": [
          "自動車"
        ],
        "工芸・郷土の品": [
          "瀬戸焼"
        ]
      },
      "description": "豊田市の周辺には車を組み立てる工場と部品工場が集まり、必要な部品を短時間で届けられます。",
      "officialUrl": "https://www.pref.aichi.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-23.pdf"
    },
    {
      "code": "24",
      "name": "三重県",
      "reading": "みえけん",
      "region": "近畿",
      "capital": "津市",
      "populationThousands": 1711,
      "areaKm2": 5774,
      "industries": {
        "農業・畜産": [
          "茶",
          "牛肉"
        ],
        "水産業": [
          "真珠",
          "伊勢えび"
        ],
        "工業": [
          "化学"
        ],
        "工芸・郷土の品": [
          "伊賀焼"
        ]
      },
      "description": "志摩半島には湾が入り組んだリアス海岸があり、波がおだやかな入り江で真珠の養殖が発達しました。",
      "officialUrl": "https://www.pref.mie.lg.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-24.pdf"
    },
    {
      "code": "25",
      "name": "滋賀県",
      "reading": "しがけん",
      "region": "近畿",
      "capital": "大津市",
      "populationThousands": 1402,
      "areaKm2": 4017,
      "industries": {
        "農業・畜産": [
          "米",
          "牛肉"
        ],
        "水産業": [
          "あゆ"
        ],
        "工業": [
          "電気機械"
        ],
        "工芸・郷土の品": [
          "信楽焼"
        ]
      },
      "description": "中央に琵琶湖があり、湖の水は川を通って京都や大阪にも届きます。湖ではあゆなどをとる漁業もあります。",
      "officialUrl": "https://www.pref.shiga.lg.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-25.pdf"
    },
    {
      "code": "26",
      "name": "京都府",
      "reading": "きょうとふ",
      "region": "近畿",
      "capital": "京都市",
      "populationThousands": 2520,
      "areaKm2": 4612,
      "industries": {
        "農業・畜産": [
          "茶",
          "ねぎ"
        ],
        "水産業": [
          "ぶり"
        ],
        "工業": [
          "電子部品"
        ],
        "工芸・郷土の品": [
          "西陣織",
          "京友禅"
        ]
      },
      "description": "長く都が置かれ、着物や道具を作る職人が集まりました。南の宇治周辺は茶の産地です。",
      "officialUrl": "https://www.pref.kyoto.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-26.pdf"
    },
    {
      "code": "27",
      "name": "大阪府",
      "reading": "おおさかふ",
      "region": "近畿",
      "capital": "大阪市",
      "populationThousands": 8757,
      "areaKm2": 1905,
      "industries": {
        "農業・畜産": [
          "なす",
          "ぶどう"
        ],
        "水産業": [
          "いわし"
        ],
        "工業": [
          "金属加工"
        ],
        "工芸・郷土の品": [
          "堺打刃物"
        ]
      },
      "description": "大阪湾と川を使って各地から品物が集まり、商業が発達しました。東大阪には部品を作る町工場が集まります。",
      "officialUrl": "https://www.pref.osaka.lg.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-27.pdf"
    },
    {
      "code": "28",
      "name": "兵庫県",
      "reading": "ひょうごけん",
      "region": "近畿",
      "capital": "神戸市",
      "populationThousands": 5337,
      "areaKm2": 8401,
      "industries": {
        "農業・畜産": [
          "たまねぎ",
          "米"
        ],
        "水産業": [
          "のり"
        ],
        "工業": [
          "鉄鋼"
        ],
        "工芸・郷土の品": [
          "丹波立杭焼"
        ]
      },
      "description": "北は日本海、南は瀬戸内海に面します。神戸や姫路の海沿いでは船で原料を運べるため重工業が発達しました。",
      "officialUrl": "https://web.pref.hyogo.lg.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-28.pdf"
    },
    {
      "code": "29",
      "name": "奈良県",
      "reading": "ならけん",
      "region": "近畿",
      "capital": "奈良市",
      "populationThousands": 1285,
      "areaKm2": 3691,
      "industries": {
        "農業・畜産": [
          "柿",
          "いちご"
        ],
        "水産業": [],
        "工業": [
          "木材加工"
        ],
        "工芸・郷土の品": [
          "奈良筆"
        ]
      },
      "description": "南の吉野地方は山が深く、雨が多い地域です。長い年月をかけて杉やひのきを育てる林業が続いています。",
      "officialUrl": "https://www.pref.nara.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-29.pdf"
    },
    {
      "code": "30",
      "name": "和歌山県",
      "reading": "わかやまけん",
      "region": "近畿",
      "capital": "和歌山市",
      "populationThousands": 880,
      "areaKm2": 4725,
      "industries": {
        "農業・畜産": [
          "みかん",
          "梅"
        ],
        "水産業": [
          "まぐろ"
        ],
        "工業": [
          "食品加工"
        ],
        "工芸・郷土の品": [
          "紀州漆器"
        ]
      },
      "description": "暖かく日当たりのよい斜面を段々畑にして、みかんを育てます。梅を梅干しに加工する産業も盛んです。",
      "officialUrl": "https://www.pref.wakayama.lg.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-30.pdf"
    },
    {
      "code": "31",
      "name": "鳥取県",
      "reading": "とっとりけん",
      "region": "中国",
      "capital": "鳥取市",
      "populationThousands": 531,
      "areaKm2": 3507,
      "industries": {
        "農業・畜産": [
          "梨",
          "らっきょう"
        ],
        "水産業": [
          "かに"
        ],
        "工業": [
          "水産加工"
        ],
        "工芸・郷土の品": [
          "因州和紙"
        ]
      },
      "description": "日本海沿いに砂丘が広がります。水がすぐにしみこむ砂地を生かして、らっきょうを栽培しています。",
      "officialUrl": "https://www.pref.tottori.lg.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-31.pdf"
    },
    {
      "code": "32",
      "name": "島根県",
      "reading": "しまねけん",
      "region": "中国",
      "capital": "松江市",
      "populationThousands": 642,
      "areaKm2": 6708,
      "industries": {
        "農業・畜産": [
          "ぶどう",
          "米"
        ],
        "水産業": [
          "しじみ"
        ],
        "工業": [
          "金属加工"
        ],
        "工芸・郷土の品": [
          "石州和紙"
        ]
      },
      "description": "宍道湖には川の水と海水が混ざる場所があり、そこで育つヤマトシジミをとる漁が盛んです。",
      "officialUrl": "https://www.pref.shimane.lg.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-32.pdf"
    },
    {
      "code": "33",
      "name": "岡山県",
      "reading": "おかやまけん",
      "region": "中国",
      "capital": "岡山市",
      "populationThousands": 1831,
      "areaKm2": 7114,
      "industries": {
        "農業・畜産": [
          "もも",
          "ぶどう"
        ],
        "水産業": [
          "かき"
        ],
        "工業": [
          "自動車",
          "鉄鋼"
        ],
        "工芸・郷土の品": [
          "備前焼"
        ]
      },
      "description": "瀬戸内海側は雨が少なく晴れの日が多い地域です。果物の栽培が盛んで、ももを袋で包み、傷から守ります。",
      "officialUrl": "https://www.pref.okayama.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-33.pdf"
    },
    {
      "code": "34",
      "name": "広島県",
      "reading": "ひろしまけん",
      "region": "中国",
      "capital": "広島市",
      "populationThousands": 2714,
      "areaKm2": 8478,
      "industries": {
        "農業・畜産": [
          "レモン",
          "みかん"
        ],
        "水産業": [
          "かき"
        ],
        "工業": [
          "自動車",
          "造船"
        ],
        "工芸・郷土の品": [
          "熊野筆"
        ]
      },
      "description": "島々が波をやわらげる広島湾には川から栄養が届きます。かきのえさになるプランクトンが育ちやすい海です。",
      "officialUrl": "https://www.pref.hiroshima.lg.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-34.pdf"
    },
    {
      "code": "35",
      "name": "山口県",
      "reading": "やまぐちけん",
      "region": "中国",
      "capital": "山口市",
      "populationThousands": 1281,
      "areaKm2": 6113,
      "industries": {
        "農業・畜産": [
          "米",
          "夏みかん"
        ],
        "水産業": [
          "ふぐ"
        ],
        "工業": [
          "化学"
        ],
        "工芸・郷土の品": [
          "萩焼"
        ]
      },
      "description": "本州の西の端にあり、関門海峡をはさんで九州と向き合います。下関には各地からふぐが集まります。",
      "officialUrl": "https://www.pref.yamaguchi.lg.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-35.pdf"
    },
    {
      "code": "36",
      "name": "徳島県",
      "reading": "とくしまけん",
      "region": "四国",
      "capital": "徳島市",
      "populationThousands": 685,
      "areaKm2": 4147,
      "industries": {
        "農業・畜産": [
          "すだち",
          "さつまいも"
        ],
        "水産業": [
          "わかめ"
        ],
        "工業": [
          "医薬品"
        ],
        "工芸・郷土の品": [
          "阿波しじら織"
        ]
      },
      "description": "吉野川が流れる平野では、洪水で運ばれる肥えた土を生かして、青い染料のもとになる藍を育ててきました。",
      "officialUrl": "https://www.pref.tokushima.lg.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-36.pdf"
    },
    {
      "code": "37",
      "name": "香川県",
      "reading": "かがわけん",
      "region": "四国",
      "capital": "高松市",
      "populationThousands": 917,
      "areaKm2": 1877,
      "industries": {
        "農業・畜産": [
          "オリーブ",
          "レタス"
        ],
        "水産業": [
          "はまち"
        ],
        "工業": [
          "食品加工"
        ],
        "工芸・郷土の品": [
          "讃岐うどん"
        ]
      },
      "description": "雨が少なく、大きな川も少ないため、農業に使う水をためておくため池が数多く作られました。",
      "officialUrl": "https://www.pref.kagawa.lg.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-37.pdf"
    },
    {
      "code": "38",
      "name": "愛媛県",
      "reading": "えひめけん",
      "region": "四国",
      "capital": "松山市",
      "populationThousands": 1276,
      "areaKm2": 5676,
      "industries": {
        "農業・畜産": [
          "みかん",
          "キウイ"
        ],
        "水産業": [
          "まだい"
        ],
        "工業": [
          "造船"
        ],
        "工芸・郷土の品": [
          "砥部焼"
        ]
      },
      "description": "海に面した日当たりのよい斜面でみかんを栽培します。宇和海の入り江では、まだいを育てています。",
      "officialUrl": "https://www.pref.ehime.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-38.pdf"
    },
    {
      "code": "39",
      "name": "高知県",
      "reading": "こうちけん",
      "region": "四国",
      "capital": "高知市",
      "populationThousands": 656,
      "areaKm2": 7102,
      "industries": {
        "農業・畜産": [
          "なす",
          "しょうが",
          "ピーマン"
        ],
        "水産業": [
          "かつお"
        ],
        "工業": [
          "製紙"
        ],
        "工芸・郷土の品": [
          "土佐和紙"
        ]
      },
      "description": "太平洋側の暖かさと冬の日差しを利用し、ハウスで野菜の育ちを早める促成栽培が盛んです。",
      "officialUrl": "https://www.pref.kochi.lg.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-39.pdf"
    },
    {
      "code": "40",
      "name": "福岡県",
      "reading": "ふくおかけん",
      "region": "九州・沖縄",
      "capital": "福岡市",
      "populationThousands": 5092,
      "areaKm2": 4988,
      "industries": {
        "農業・畜産": [
          "いちご",
          "茶"
        ],
        "水産業": [
          "のり"
        ],
        "工業": [
          "自動車",
          "鉄鋼"
        ],
        "工芸・郷土の品": [
          "博多織"
        ]
      },
      "description": "古くからアジアとの交通の窓口です。北九州では港と近くの炭田を生かして鉄鋼業が発達しました。",
      "officialUrl": "https://www.pref.fukuoka.lg.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-40.pdf"
    },
    {
      "code": "41",
      "name": "佐賀県",
      "reading": "さがけん",
      "region": "九州・沖縄",
      "capital": "佐賀市",
      "populationThousands": 788,
      "areaKm2": 2441,
      "industries": {
        "農業・畜産": [
          "米",
          "たまねぎ",
          "小麦"
        ],
        "水産業": [
          "のり"
        ],
        "工業": [
          "食品加工"
        ],
        "工芸・郷土の品": [
          "有田焼"
        ]
      },
      "description": "有明海は潮の満ち引きの差が大きく、広い干潟が現れます。川が運ぶ栄養を生かしたのりの養殖が盛んです。",
      "officialUrl": "https://www.pref.saga.lg.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-41.pdf"
    },
    {
      "code": "42",
      "name": "長崎県",
      "reading": "ながさきけん",
      "region": "九州・沖縄",
      "capital": "長崎市",
      "populationThousands": 1252,
      "areaKm2": 4131,
      "industries": {
        "農業・畜産": [
          "じゃがいも",
          "びわ"
        ],
        "水産業": [
          "あじ",
          "ぶり"
        ],
        "工業": [
          "造船"
        ],
        "工芸・郷土の品": [
          "波佐見焼"
        ]
      },
      "description": "島や入り江が多く、海岸線が長い県です。奥まで深い長崎港には大きな船が入れ、造船業が発達しました。",
      "officialUrl": "https://www.pref.nagasaki.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-42.pdf"
    },
    {
      "code": "43",
      "name": "熊本県",
      "reading": "くまもとけん",
      "region": "九州・沖縄",
      "capital": "熊本市",
      "populationThousands": 1697,
      "areaKm2": 7409,
      "industries": {
        "農業・畜産": [
          "トマト",
          "すいか",
          "い草"
        ],
        "水産業": [
          "のり"
        ],
        "工業": [
          "半導体"
        ],
        "工芸・郷土の品": [
          "肥後象がん"
        ]
      },
      "description": "阿蘇周辺には雨を通しやすい火山の地層があります。しみこんだ水は地下水となり、生活や工業を支えます。",
      "officialUrl": "https://www.pref.kumamoto.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-43.pdf"
    },
    {
      "code": "44",
      "name": "大分県",
      "reading": "おおいたけん",
      "region": "九州・沖縄",
      "capital": "大分市",
      "populationThousands": 1085,
      "areaKm2": 6341,
      "industries": {
        "農業・畜産": [
          "しいたけ",
          "かぼす"
        ],
        "水産業": [
          "あじ",
          "さば"
        ],
        "工業": [
          "鉄鋼"
        ],
        "工芸・郷土の品": [
          "竹細工"
        ]
      },
      "description": "火山の熱で地下の水が温まり、別府や由布院には温泉が湧きます。地下の蒸気を使う地熱発電も行われます。",
      "officialUrl": "https://www.pref.oita.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-44.pdf"
    },
    {
      "code": "45",
      "name": "宮崎県",
      "reading": "みやざきけん",
      "region": "九州・沖縄",
      "capital": "宮崎市",
      "populationThousands": 1033,
      "areaKm2": 7734,
      "industries": {
        "農業・畜産": [
          "ピーマン",
          "きゅうり",
          "牛肉"
        ],
        "水産業": [
          "かつお"
        ],
        "工業": [
          "食品加工"
        ],
        "工芸・郷土の品": [
          "宮崎の炭火焼"
        ]
      },
      "description": "冬でも暖かく日差しが豊かな宮崎平野では、ハウスを使い、寒い時期にも野菜を出荷します。",
      "officialUrl": "https://www.pref.miyazaki.lg.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-45.pdf"
    },
    {
      "code": "46",
      "name": "鹿児島県",
      "reading": "かごしまけん",
      "region": "九州・沖縄",
      "capital": "鹿児島市",
      "populationThousands": 1532,
      "areaKm2": 9186,
      "industries": {
        "農業・畜産": [
          "さつまいも",
          "茶",
          "豚肉"
        ],
        "水産業": [
          "ぶり",
          "うなぎ"
        ],
        "工業": [
          "食品加工"
        ],
        "工芸・郷土の品": [
          "薩摩焼"
        ]
      },
      "description": "火山の噴出物が積もったシラス台地は水がしみこみやすく、乾燥に強いさつまいもの栽培が広がりました。",
      "officialUrl": "https://www.pref.kagoshima.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-46.pdf"
    },
    {
      "code": "47",
      "name": "沖縄県",
      "reading": "おきなわけん",
      "region": "九州・沖縄",
      "capital": "那覇市",
      "populationThousands": 1466,
      "areaKm2": 2282,
      "industries": {
        "農業・畜産": [
          "さとうきび",
          "パイナップル",
          "ゴーヤー"
        ],
        "水産業": [
          "もずく"
        ],
        "工業": [
          "製糖"
        ],
        "工芸・郷土の品": [
          "琉球びんがた",
          "琉球ガラス"
        ]
      },
      "description": "暖かな海に島々が連なります。強い日差しを受けて育つさとうきびを、島の工場で砂糖に加工します。",
      "officialUrl": "https://www.pref.okinawa.jp/",
      "farmUrl": "https://www.maff.go.jp/j/kanbo/tiho/15sonota/2026PDF/todouhuken_gaiyou2026-47.pdf"
    }
  ]
};
