---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d649c9904f8289628644df11752ed16b3530e727cfe6a99010cb33010d270c61
title: Tableau データ ストーリーのパラメーターを更新する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/data_stories_parameter_refresh.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/data_stories_parameter_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f312877bc18d763249da7065f6904fe1d8661148b06879e8b9172426dbc41ee8
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# Tableau データ ストーリーのパラメーターを更新する

**Tableau データ ストーリーの重要な変更**

Tableau データ ストーリーは、2025 年 1 月 (2025.1) の Tableau Desktop、Tableau Cloud、Tableau Server で廃止されます。自然言語技術の進歩に伴い、Tableau は、データに関する質問や変更点の把握をより簡単に行えるように、インターフェイスの改善に取り組んでいます。詳細については、[「Tableau AI を搭載した Tableau Pulse がデータ エクスペリエンスを刷新」](https://www.tableau.com/ja-jp/blog/tableau-pulse-and-tableau-ai)を参照してください。

ダッシュボードにパラメーターを追加し、データ ストーリーを使用している場合、パラメーターをクリックするとビジュアライゼーションが更新されますが、ストーリーは更新されません。これは、パラメーターがフィルターのように参照元データを更新しないためです。

パラメーター データを使用して Tableau データ ストーリーを更新するには、ダッシュボードに \[更新\] ボタンを追加して、パラメーターに合わせてストーリーを更新します。

1. ワークブックに新しいシートを作成します。
2. 次の情報を使用して、新しいシートに計算フィールドを作成します。

> > 名前: 更新
> > 
> > コンテンツ: "更新"

!["更新" という名前で、"更新" という単語を含む計算フィールド](/tableau/current/ja-jp/public/desktop/ja-jp/Img/data_stories_parameter_calcfield.png)

1. \[OK\] をクリックし、新しい計算フィールド (更新) を新しいシートにドラッグします。
2. フィールドを右クリックし、\[ヘッダーの表示\] をクリックしてヘッダーを非表示にします。

![\[ヘッダーの表示\] を選択した状態で更新のメニューを開きます。](Img/data_stories_parameter_showheader.png)

1. ボタンの形状を選択します。

![四角が選択されているマークのオープン メニュー。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/data_stories_parameter_shape.png)

1. ダッシュボードに戻り、更新ボタンを含むシートをパラメーターの横のダッシュボードにドラッグします。
2. ボタンにカーソルを合わせ、\[その他のオプション\] を選択し、\[タイトル\] をクリックしてタイトルを非表示にします。
3. ボタンにカーソルを合わせ、\[フィルターとして使用\] をクリックします。

![オブジェクトを選択し、フィルター アイコンをクリックして、\[フィルターとして使用\] を選択します。](Img/data_stories_parameter_refreshfilter.png)

1. パラメーターを調整してから、新しい更新ボタンをクリックします。ボタンをクリックすると、パラメーターに合わせてストーリーが更新されます。