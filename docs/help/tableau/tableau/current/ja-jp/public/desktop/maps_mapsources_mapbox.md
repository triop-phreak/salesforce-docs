---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8aa20d856413be25daed9a42ca049db35feaf4fcbec8926ac213132129285208
title: Mapbox マップの使用
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/maps_mapsources_mapbox.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/maps_mapsources_mapbox.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 62d2cff7fcbc00255d1cf23a452b2fa1af15f2ac1e15beb7ceab74bcc5aac80f
description: Add and use Mapbox maps in your Tableau workbooks and map views.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# Mapbox マップの使用

Mapbox マップにアクセスできる場合は、それらをワークブックに追加したり、Tableau Desktop でマップ ビューを作成できます。使用可能な国別データの一覧については、「[サポートされているマップ データ](https://www.tableau.com/ja-jp/mapdata)」を参照してください。

Mapbox マップを使用するビューを Tableau Server、Tableau Cloud、Tableau Public にパブリッシュすると、オーディエンスは Mapbox アカウントを持っていなくてもデータと Mapbox マップを表示できます。

Tableau Desktop 2019.2 より、既定で Mapbox スタイルの \[ストリート\]、\[アウトドア\]、\[サテライト\] を Tableau の \[マップ レイヤー\] ペインで使用できます。マップ スタイルとマップ レイヤーの詳細については、[マップの外観のカスタマイズ](https://help.tableau.com/current/public/desktop/ja-jp/maps_options.htm)を参照してください。

## ワークブックに Mapbox マップを追加する

Tableau Desktop では、ワークブックに Mapbox マップを追加し、バックグラウンド マップとして使用できます。

Mapbox マップをワークブックに追加した後、マップは、ワークブックと共に保存され、ワークブックを共有するユーザー全員が使用できます。他のユーザーがソースにすばやく接続して自分たちのワークブックで使用できるように、Mapbox マップを Tableau マップ ソース (.tms) ファイルとして保存して他のユーザーと共有することもできます。詳細については、[マップ ソースの保存](https://help.tableau.com/current/public/desktop/ja-jp/maps_mapsources_export.htm)を参照してください。Mapbox マップを追加するには、次のようにします。

1. Tableau Desktop で、\[マップ\] > \[バックグラウンド マップ\] > \[Mapbox マップ\] の順に選択します。
2. \[Mapbox マップの追加\] ダイアログ ボックスで、次の情報を追加します。
    
    - \[スタイル名\]: Mapbox マップの名前を入力します。これには希望する名前を使用できます。マップを追加後、この名前は \[バックグラウンド\] マップ メニューに表示されます。
    - \[URL\]: 追加する Mapbox マップのスタイル URL を入力します。
        
        この URL には Mapbox マップのスタイル ID、アクセス トークン、ユーザー名が含まれます。次のようになります。
        
        `https://api.mapbox.com/styles/v1/<username>/<styleid>?access_token=<access token>`
    
    ![\[Mapbox マップの追加\] ダイアログ ボックス。](Img/map_mapsources_mapbox4.png)
    
    上記のアイテムの詳細については、Mapbox API ヘルプの「[アクセス トークン](https://docs.mapbox.com/api/overview/#access-tokens-and-token-scopes)」、「[マップ](https://docs.mapbox.com/api/maps/)」、および「[スタイル](https://docs.mapbox.com/api/maps/styles/)」セクションを参照してください。
3. 完了したら、\[OK\] をクリックして \[Mapbox マップの追加\] ダイアログ ボックスを終了し、\[閉じる\] をクリックしてビューに戻ります。

## Mapbox マップを使用したマップ ビューの作成

Mapbox マップを使用してマップ ビューを作成するには、\[マップ\] \> \[バックグラウンド マップ\] の順に選択し、使用する Mapbox マップを選択します。次に、マップ ビューを作成します。詳細については、「[Tableau でのマッピングの概念](https://help.tableau.com/current/public/desktop/ja-jp/maps_build.htm)」を参照してください。

![「背景マップ」と「マップボックス マップ」を選択して展開されたマップ メニュー。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/map_mapsources_mapbox3.png)

Mapbox Studio でカスタム マップを作成する場合は、マップでメルカトル図法を使用する必要があります。Tableau は、この投影法を使用して、データ ポイントが背景マップに正しく配置されるようにします。マップの投影法を調整する方法の詳細については、以下を参照してください。

Mapbox ドキュメント サイトの「[マップの投影法を調整する](https://docs.mapbox.com/help/tutorials/create-a-custom-style/?step=5)」(英語)

### ビューからのマップ レイヤーの追加または抽出

Mapbox Studio マップを Tableau に追加すると、マップのすべてのレイヤーも追加されます。Mapbox Studio のレイヤー グループと単一レイヤーは、Tableau の \[マップ レイヤー\] ペインで個々のレイヤーとして表示され、Mapbox Studio で設定されたレイヤー構成を保持します。

Mapbox Studio のレイヤー グループに含まれているサブレイヤーがオフになっている場合、それらのサブレイヤーはマップが Tableau に追加されるときもオフになり、そのレイヤー グループは \[マップ レイヤー\] ペインで単一レイヤーとして表示されます。Tableau でオフになっているレイヤー グループをオンに戻すと、そのレイヤー グループのすべてのサブレイヤーもオンになります。

マップ レイヤーは Tableau のデータ レイヤーとは異なります。Tableau におけるデータ レイヤーは、州や国などのさまざまなレベル別の人口統計情報を含む組み込みのタイルです。Tableau ではデータ レイヤーと Mapbox は相互に独立しています。データ レイヤーのしくみの詳細については、[マップの外観のカスタマイズ](https://help.tableau.com/current/public/desktop/ja-jp/maps_options.htm)を参照してください。

**注:** カスタム マップを Mapbox Studio から Tableau に追加すると、レイヤーがオフになっている場合でも、すべてのレイヤーのデータがインポートされます。マップに多くのレイヤーやサブレイヤーが含まれている場合は、パフォーマンスに影響する可能性があります。パフォーマンスを向上させるため、レイヤーとサブレイヤーの追加と削除は、マップを Tableau に追加する前に Mapbox Studio で行ってください。

## 関連項目:

[Web Map Service (WMS) サーバーの使用](https://help.tableau.com/current/public/desktop/ja-jp/maps_mapsources_wms.htm)

[マップ ソースの保存](https://help.tableau.com/current/public/desktop/ja-jp/maps_mapsources_export.htm)

[マップ ソースのインポート](https://help.tableau.com/current/public/desktop/ja-jp/maps_mapsources_import.htm)

[バックグラウンド マップの選択](https://help.tableau.com/current/public/desktop/ja-jp/maps_mapsources.htm)

[マップの外観のカスタマイズ](https://help.tableau.com/current/public/desktop/ja-jp/maps_options.htm)