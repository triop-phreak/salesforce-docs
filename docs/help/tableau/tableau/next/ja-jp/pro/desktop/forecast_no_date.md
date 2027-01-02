---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 05f68754faef63ca6a6fe8e8c95a783c1b171d8356e368a4e6a88ea8538f77a7
title: ビューに日付がない場合の予測
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/pro/desktop/forecast_no_date.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/ja-jp/forecast_no_date.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 043f2ddf773b215053dfef793658992e35d3bca2275ddd54f660eba2eb33d8ed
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

![予測期間、ソース データの集計、予測モデルを設定するオプションを含むダイアログ ボックス。](/tableau/next/ja-jp/pro/desktop/ja-jp/Img/forecast_integer1.png)