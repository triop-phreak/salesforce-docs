---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e79721081fe0e2c94a0037ca3ceb03cc0b3f0589ef12f55ebfb2b830388612b4
title: マップ内のデータ ポイントおよび位置間の距離の測定
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/maps_measure_distance.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/maps_measure_distance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 148b3237739d6c6203bd35cd10801d139958ed00bc20369b2d3f3494ea0de11b
description: Use the Radial tool to measure approximate distances between points on a map.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# マップ内のデータ ポイントおよび位置間の距離の測定

マップ ビューでデータを探索する際、周囲の地形、場所、またはランドマークとデータとの関係について疑問が生じる場合があります。そのようなタイプの質問には、ラジアル ツールを使用して、マップ ビュー内のおよその距離を測定することで答えることができます。

次のビューは、世界中で 1994 年 1 月から 2014 年 2 月の間に発生した、マグニチュード 6.0 以上の地震の回数を示しています。

![アメリカ合衆国のポイント マップ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/maps_measure_distance1.png)

世界規模で見るとこのビューは非常に強力ですが、ズームして特定のエリアをより詳しく見たいという可能性があります。たとえば、インドネシアの首都ジャカルタから 100 マイルの範囲内で、過去 10 年間に発生した地震の回数を確認したい場合です。

これを行うには、ラジアル ツールを使用して首都から半径約 100 マイル圏内のすべての地震を検索できます。

以下の手順に従って、ラジアル ツールで距離を測定する方法を学習してください。

## ステップ 1: エリアまたは場所へのズーム イン

ラジアル ツールを使用してマップ内の距離を測定する最初のステップは、マップ ビューのエリアまたは場所へズーム インすることです。ビューにズーム インしたり、ビューからズーム アウトする方法の詳細については、[ビューのズームとパン、マークの選択](https://help.tableau.com/current/public/desktop/ja-jp/inspectdata_pan_zoom.htm)を参照してください。

また、マップ検索を使用してマップ内の場所へすばやく移動することもできます。マップ検索の使用方法の詳細については、[マップ内の場所の検索](https://help.tableau.com/current/public/desktop/ja-jp/maps_mapsearch.htm)を参照してください。

**注**: ラジアル ツールを使用して距離を測定するには、何回かマップにズーム インする必要があります。マップからズームアウトし過ぎると、測定された距離が表示されません。詳細については、[測定精度](#MeasurementAccuracy)セクションを参照してください。

![地図検索後、東京を拡大した米国のポイント マップ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/maps_measure_distance2.png)

## ステップ 2: ラジアル ツールの選択

ビューで特定の領域または場所にズームインした後、ビュー ツールバーのラジアル ツールを選択し、ビュー内をクリックしてドラッグします。測定された距離は、ビューをドラッグしたときに描かれる円の右側に表示されます。

ラジアル ツールの使用方法の詳細については、[マークの選択](https://help.tableau.com/current/public/desktop/ja-jp/inspectdata_pan_zoom.htm#Select)を参照してください。

**注:** 測定された距離が表示されない場合、ビュー内の場所またはエリアにさらにズーム インする必要があります。

![中心から半径 20 マイルの円を囲んだ東京の地図。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/maps_measure_distance3.png)

**注:** ビューのツールバーが非表示になっている場合、キーボードの **S** キーを押してラジアル ツールを使用します。

ドラッグすると、ラジアル ツールは円の半径内にあるマークを選択します。この例では、半径は 100 マイルで、中心はジャカルタです。このデータから、選択された地震のすべて (25 個) が過去 10 年間にジャカルタの半径約 100 マイル以内で発生していたことがわかります。

![3 つの興味深い場所が記された日本の東京の地図。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/maps_measure_distance4.png)

## 測定精度

マップの投影内では赤道から離れるに従って距離が誇張され伸びるため、既定では、ラジアル ツールの測定値にはわずかな誤差の範囲が含まれます。つまり、ラジアル ツールはおおよその距離のみ測定できることを意味します。

ラジアル ツールは、赤道に近ければ近いほど、またビューをズームインすればするほど、より正確に距離を測定できます。

**注:** 測定が不正確になる可能性があるため、設計上、ビューからズームアウトしすぎると、ラジアル ツールには測定された距離は表示されません。

## 測定単位の変更

既定では、ラジアル ツールが距離の測定に使用する単位は、お使いのワークブックのロケールによって決まります。お使いのワークブックのロケールが、英ポンド・ヤード単位を使用する国に設定されている場合、ラジアル ツールは距離をフィートやマイルで測定します。お使いのワークブックのロケールが、メートル法を使用する国に設定されている場合、ラジアル ツールは距離をメートルやキロメートルで測定します。

ワークブック内の任意のマップ ビューにおいて、距離の測定のためにラジアル ツールが使用する単位を変更することができます。

そのためには、\[マップ\] > \[地図のオプション\] の順に選択します。次に、\[単位\] の下にあるドロップダウン メニューをクリックして、次の選択肢から選びます。

- メートルやキロメートルで距離を測定する場合、\[メートル法\] を選択します。
- フィートとマイルで距離を測定する場合、\[米国\] を選択します。
- 測定単位をワークブックのロケールによって決定する場合、\[自動\] を選択してください。

選ばれた単位はワークブックとともに保存され、マップ ビューを Tableau Server、Tableau Cloud または Tableau Public にパブリッシュすれば単位は残ります。

## 関連項目:

[マップ スケールの表示](https://help.tableau.com/current/public/desktop/ja-jp/maps_customize_interaction.htm#scale)