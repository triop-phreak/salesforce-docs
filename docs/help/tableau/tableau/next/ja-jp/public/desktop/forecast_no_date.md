---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e7bb20b821b14d617bcb46d926a0e0f99e65c5f3808d50daea303264ed8f6ae8
title: ビューに日付がない場合の予測
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/public/desktop/forecast_no_date.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/ja-jp/forecast_no_date.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 475e23df2b647bc596790a49f539bde6cefdbcbbd362935aec34352d74c5f5d5
description: Understand how Tableau forecasts when no date dimension is in the view.
products:
  - Tableau Desktop
  - Tableau Public
---
[メイン コンテンツに進む](#main-content)

# ビューに日付がない場合の予測

有効な日付がビューにない場合は、Tableau はビューの中から整数値を持つディメンションを探します。そのようなディメンションを発見した場合、それを使用してビュー内のメジャー用の追加の値を予測します。日付に関しては、予測されるメジャーを並べるのに整数ディメンションが選択されると、データを分割するのに日付が使用されなくなります。そのような整数ディメンションが複数ある場合、Tableau はその順に従います。

- \[列\] シェルフの整数ディメンション。そのような整数ディメンションが複数ある場合、最初のディメンションが使用されます (シェルフの最も左側のもの)。
- \[行\] シェルフの整数ディメンション。
- \[ページ\] シェルフの整数ディメンション。
- \[マーク\] カードの整数ディメンション。

Tableau が予測に整数ディメンションを使用している場合、\[予測のオプション\] と \[予測の説明\] ダイアログボックスは、予測が期間によって自動的に集計されることを示します。

![予測期間、ソース データの集計、予測モデルを設定するオプションを含むダイアログ ボックス。](/tableau/next/ja-jp/public/desktop/ja-jp/Img/forecast_integer1.png)