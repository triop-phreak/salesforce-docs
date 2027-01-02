---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c52c3c35038476f9dc6993a92cbeb461a19cc2e8ad37949aa1040e1e06e229ab
title: 日付のプロパティ
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/date_properties.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/date_properties.htm
source_site: help.tableau.com
content_type: documentation
content_hash: af28ee8c1db7e5634329466ad9dc561b59cce611be0b84194b89949dd1140217
description: Set date properties for a data source, including calendar, week start, and fiscal year start.
products:
  - Tableau Desktop
  - Tableau Public
---
[メイン コンテンツに進む](#main-content)

# データ ソースの日付のプロパティ

データ ソースの日付のプロパティを設定できます。設定するには、\[データ\] ペインでデータ ソースを右クリック (Mac では Control を押しながらクリック) し、\[日付のプロパティ\] を選択します。

## 日付のプロパティのオプション

### 既定のカレンダー

使用するカレンダーの体系を、\[標準グレゴリオ暦\] または \[週ベース (ISO-8601)\] のいずれかから指定します。既定のカレンダーを設定すると、ビューで日付が既定でどのように使用されるかが決まります。[日付関数](https://help.tableau.com/current/public/desktop/ja-jp/functions_functions_date.htm)を参照してください。

![既定のカレンダー タイプ、週の開始日、会計年度の開始月、日付の形式など、日付を設定するためのオプションを表示する日付プロパティ ウィンドウ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/date_properties.png)

### 週の開始

週の初日と見なす曜日を指定します。特定の日付関数について、データ ソース レベルの週の開始を上書きするには、`start_of_week` パラメーターを含めます。[日付関数](https://help.tableau.com/current/public/desktop/ja-jp/functions_functions_date.htm)を参照してください。

この設定の初期値は、ユーザーのデータ ソースによって決まる場合があります。データ ソースが週の開始日を初期化しない場合、Tableau はシステムのロケール設定を参照します。週の初日とみなされる日は地域によって異なります。たとえば、米国では日曜日が週の最初の日ですが、欧州では月曜日です。

この情報はキューブ デザイナーが日付時刻ディメンションを作成するときに定義されるため、多次元データ ソースではこの設定を利用できません。

データ ソースの作成後、週の開始値はホストのオペレーティング システムとの同期を保つために自動的に更新されません (たとえば、パブリッシュされたデータ ソースが別の国で使用されている場合)。カレンダー コントロールには、データ ソースの \[週の開始\] 設定ではなく、ワークブック ロケールが反映されます。

**注**: 例外は、週番号を表示する週の切り捨てです。この関数は、データ ソースの週の開始設定を使用して、カレンダーに一貫した週番号の値を提供します。

### 会計年度の開始

会計年度の最初の月と見なす日を指定します。この設定はデータ ソース全体に適用されます。

#### 特定の日付フィールド

特定のフィールドで標準カレンダー (1 月 1 日から 12 月 31 日) を使用するか、会計カレンダーを使用するかを指定するには、次の手順を実行します。 

1. \[データ\] ペインでそのフィールドを右クリックします。
2. \[既定のプロパティ\]、\[会計年度の開始\] の順に選択します。

ビューの任意の日付フィールドで、標準カレンダーまたは会計年度カレンダーを使用するかを指定できます。詳細については、[会計年度の日付](https://help.tableau.com/current/public/desktop/ja-jp/dates_fiscal.htm) を参照してください。

### 日付形式

ツールヒントやラベルなどの場所にある日付フィールドの既定の形式を指定します。既定の日付形式を上書きするには、\[データ\] ペインでそのフィールドを右クリックし、\[既定のプロパティ\]、\[日付形式\] の順に選択して、形式を設定します。

## 曜日の並べ替え

Tableau が曜日の名前をアルファベット順に並べ替える場合は、ワークブックのロケールを確認してください。ローカル設定は、正しい時系列で曜日を並べ替える方法を Tableau に指示します。ロケールの設定に関する詳細については、[言語とロケール](https://help.tableau.com/current/public/desktop/ja-jp/workbook_language.htm)を参照してください。

サポートされるロケールのいずれも適切でない場合、手動で曜日を並べ替えることができます。[視覚化内でのデータの並べ替え](https://help.tableau.com/current/public/desktop/ja-jp/sortgroup_sorting_computed_howto.htm)を参照してください。

## サポートされている日付形式

日付で作業を行うと、Tableau はデータ ソースから自動的に日付形式を取得します。

サポートされる日付形式のリストについては、[カスタム日付形式](https://help.tableau.com/current/public/desktop/ja-jp/dates_custom_date_formats.htm)でサポートされる日付形式記号の表を参照してください。