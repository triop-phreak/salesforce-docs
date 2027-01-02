---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5f43725e384faae85fe15dc8318ba146e004b612eb87f5465c69d9437878879a
title: データ ブレンドとカスタム ジオコーディング
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/maps_customgeocode_datablend.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/maps_customgeocode_datablend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c7c719cf17302e4a35aaa464a30ffe01a6f87f71fd5472aeae16e39593ffda30
description: Compare data blending and custom geocoding for plotting your own locations on a map.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# データ ブレンドとカスタム ジオコーディング

データ内に、Tableau 内に自動的にジオコードが付けられていない地理的な場所がある場合は、データ ブレンドとカスタム ジオコーディングの 2 つの方法でそれらをマップ ビュー上にプロットできます。データ ブレンドとカスタム ジオコーディングではいずれも地図上に独自の場所をプロットできます。データ ブレンドは簡単に設定でき、どのデータ ソースからでもデータを操作できます。カスタム ジオコーディングを使用すると、既存の役割へ追加、階層の作成ができます。カスタム ジオコーディングは、設定とインポートが完了すると簡単に使用できます。

このトピックでは、地理情報と別のデータ ソースをブレンドする処理と、カスタム ジオコーディング データを Tableau にインポートする処理の違いについて説明します。

次にデータ ブレンドとカスタム ジオコーディングの簡単な比較を示します。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"> <col class="Column-Column1"> <col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>機能</b></td><td class="BodyE-Column1-Body1"><b>データ ブレンド</b></td><td class="BodyD-Column1-Body1"><b>カスタム ジオコーディング</b></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">マップ ビューに独自のロケーションをプロットする</td><td class="BodyE-Column1-Body2">はい</td><td class="BodyD-Column1-Body2">はい</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">任意のデータを使用する</td><td class="BodyE-Column1-Body1">はい</td><td class="BodyD-Column1-Body1">いいえ、テキスト ファイルのみ</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">新しい地理的役割を追加する</td><td class="BodyE-Column1-Body2">いいえ</td><td class="BodyD-Column1-Body2">はい</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">既存の地理的役割に追加する</td><td class="BodyE-Column1-Body1">いいえ</td><td class="BodyD-Column1-Body1">はい</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">新しい地理的階層を作成する</td><td class="BodyE-Column1-Body2">いいえ</td><td class="BodyD-Column1-Body2">はい</td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1">他のワークブックに再使用できる</td><td class="BodyB-Column1-Body1">いいえ</td><td class="BodyA-Column1-Body1">はい</td></tr></tbody></table>

## データ ブレンド

データ ブレンドは地図ビュー上にデータをプロットする最も簡単な方法です。データ ブレンドは緯度と経度がある単一レベルの地理情報を追加する場合に適しています。テキスト ファイルのみを使用できるカスタム ジオコーディングとは異なり、任意のデータ ソースを使用できます。Tableau Server 上の地理的データ ソースは他のワークブックと共有できます。ジオコーディング データのみを含む抽出を作成することで、マップのパフォーマンスを高速化することもできます。

次に地理的データをブレンドするための概要の手順を示します。詳細な例については、[地理的データのブレンド](https://help.tableau.com/current/public/desktop/ja-jp/maps_customgeocode_ex_datablend.htm)を参照してください。

### 地理データをブレンドするには

1. 地理的データを定義するデータ ソースを作成します。
2. Tableau Desktop で、マップする元データに接続してから、地理的データを定義するデータ ソースに接続します。
3. 2 つのデータ ソースをブレンドします。詳細については、[データのブレンド](https://help.tableau.com/current/public/desktop/ja-jp/multiple_connections.htm)を参照してください。
4. データをマップ ビュー上にプロットします。

## カスタム ジオコーディング

カスタム ジオコーディングを使用すると、より柔軟にマップ上でデータをプロットできます。インポートが完了すると、カスタム ジオコーディング データはコンピューター上のすべてのワークブックで使用できるようになります。カスタム ジオコーディング データは、パッケージド ワークブック (.twbx)、あるいはカスタムの地理的役割を使用するパブリッシュされたワークブックにコピーされます。これにより、ワークブックの容量は約 40MB 大きくなります。

Tableau Desktop をアップグレードする場合、Tableau のジオコーディング データに対する修正を利用するには、カスタム ジオコーディングの更新が必要となる場合があります。

カスタム ジオコーディングでは、追加の列を使用してより大きな地理的場所を定義できます。たとえば、米国の人口調査地域セットを作成する場合、対象となる米国内の群を定義する必要が生じることがあります。インポート ファイルに追加の列を含めて、より大きな地理的場所を定義できます。

また、リレーションシップが一致する複数の地理的役割に対し、複数のファイルを使用することもできます。つまり、国または都道府県/州などのより大きな地理的データを共有します。カスタム ジオコーディング データがインポートされると、地理的データに割り当てることができる追加の地理的役割が表示されます。

さらに、カスタム ジオコーディングを使用すると、市区町村の役割に新しい市区町村を追加するなど、場所に対して既存の地理的役割に場所を追加することもできます。また、ビルドイン階層 (例: 国内の人口調査標準地域など) を拡張する地理的役割の階層を定義したり、新しい階層 (例: 領域内のサブ領域など) を定義することができます。

カスタム ジオコーディングの詳細については、[Tableau が認識しない場所をジオコーディングし、マップ上にプロットする](https://help.tableau.com/current/public/desktop/ja-jp/custom_geocoding.htm)を参照してください。

## 関連項目

[地理的役割の割り当て](https://help.tableau.com/current/public/desktop/ja-jp/maps_geographicroles.htm)