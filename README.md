# 地理ラボ 日本版

地理ラボは、個人の学習用に作成した日本地理の教材です。統計の年度や出典は、アプリ内の「設定と出典」で確認できます。

## 公開と起動
GitHub Pages では main ブランチ直下に index.html、style.css、app.js、data フォルダを同じコミットで配置します。README.md は任意です。Geography_Lab フォルダ自体をもう一段作る必要はありません。ローカルではフォルダ構成を保って index.html を開きます。

## 教材の更新
data/prefectures.js は JavaScript として読み込む教材です。先頭の const materials = と末尾のセミコロンを残し、引用符・カンマ・括弧に注意して編集します。信頼できるファイルだけを配置してください。

- code は 01〜47 の2桁の文字列です。地図との対応に使うため変更しません。
- description が解説、industries が分類別の品目です。例として「農業・畜産」の配列に品目名を加えると検索・逆引きにも反映されます。空欄は [] です。同一の品目は表記を統一します。
- categories に分類名を加えると、同じ名前の項目を industries に持つ県で表示されます。featured は最初の画面に載せる品目です。
- populationThousands は千人、areaKm2 は平方キロメートルです。更新時は全県の年度をそろえ、populationYear、areaYear、sourceNote、sources も更新します。
- officialUrl と farmUrl は自治体と農林水産省の HTTPS リンクです。
- data/map.js は地図形状とラベル位置です。通常の教材編集には使いません。Natural Earth 1:10m Admin 1 を簡略化・加工。沖縄は別枠、一部離島は省略しています。

## 今後の問題集
現在は調べ学習用です。クイズを追加する際は、問題ごとの固定IDと正答の都道府県コードを別ファイルに持たせれば、県名と解説を再利用できます。GitHub Pages 上のデータは正答も含めて一般公開されます。
