---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 469eb6888db85a1b34fee43e151371403e26efb3a36c497b57466a0d78514237
title: スペル チェック (Tableau Cloud および Tableau Server のみ)
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/spellcheck.md
canonical_url: https://help.tableau.com/current/online/ja-jp/spellcheck.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5246c6540a553fe52b948965140dda2d4eadbe5058ac386935322cf9fe62a7c1
description: Use your browser's spell check on rich text content in Tableau.
products:
  - Tableau Server
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# スペル チェック (Tableau Cloud および Tableau Server のみ)

Tableau 2024.2 以降では、Web ブラウザーの組み込みスペル チェック機能を使用して、Tableau の次のリッチ テキスト作成コンポーネントのテキスト コンテンツのスペル エラーを特定し、正しいスペルの候補を見つけることができます。

- ツールヒント
- キャプション
- ワークシートのタイトル
- ダッシュボードのタイトル
- ダッシュボードの説明
- 凡例のタイトル
- フィルター コントロールのタイトル
- パラメーター コントロールのタイトル
- 注釈
- ハイライター コントロールのタイトル
- ページ コントロールのタイトル
- ストーリーのタイトル
- ストーリーの説明
- マークのラベル
- Viz の代替テキスト
- フィールドのコメント
- \[Edit Groups and Alias (グループと別名の編集)\] ダイアログ

これらのリッチ テキスト作成コンポーネントにテキストを入力すると、スペル エラーの可能性があると特定された単語にフラグが付けられます。たとえば、Google Chrome または Safari を使用している場合、単語に赤い波線の下線が引かれます。単語を右クリックすると、Web ブラウザーからスペル候補のリストが表示されます。

SQL 要素を使用したカスタム フィールド名の作成など、Tableau 属性に対しては、スペル チェックは現在サポートされていません。

この機能は Web ブラウザーを利用しているため、ブラウザーが提供する外観やスペルの推奨事項には若干の違いが生じる場合があります。テキストに誤ったフラグが付けられている場合は、Web ブラウザーのローカル単語ライブラリに単語を追加できます。

使用している Web ブラウザーによって、この機能が有効になるかどうか、およびどの言語がサポートされるかが決まります。スペル チェックをオフにしたい場合は、Web ブラウザーのスペル チェック設定でオフにすることができます。

## サポートされているブラウザーと言語

Tableau は、英語 (米国)、英語 (英国)、オランダ語、フランス語 (フランス)、フランス語 (カナダ)、ドイツ語、イタリア語、スペイン語、ブラジル ポルトガル語、スウェーデン語、日本語、韓国語、中国語 (繁体字)、中国語 (簡体字)、タイ語でご利用いただけます。

この機能は Web ブラウザーによって提供されるため、ブラウザーのドキュメントをチェックして、ブラウザーが選択した言語のスペル チェックをサポートしていることを確認してください。