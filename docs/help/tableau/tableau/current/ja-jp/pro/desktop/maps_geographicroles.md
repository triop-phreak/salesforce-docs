---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8605648a53585386b29a0aea7afbffb86371bfadc74115e977cfe45e01daf799
title: Tableau での地理的フィールドの書式設定
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/maps_geographicroles.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/maps_geographicroles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f4ec126e77925894dba404cb1139270b9111d6821e881d6e9e37ca107985d78c
description: Assign geographic roles to fields so you can use them to create map views.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# 地理的役割の割り当て

この記事では、Tableau で地理的役割をフィールドに割り当て、それを使用してマップ ビューを作成する方法について説明します。

_地理的役割_は、フィールドの各値に緯度と経度の値を関連付けます。フィールドに地理的役割を割り当てると、Tableau は Tableau マップ サーバー内で既に構築されているデータに基づき、各場所に緯度と経度の値を割り当てます。

## 地理的役割をフィールドに割り当てる

場所のタイプに基づいて地理的役割を割り当てる (州と郵便番号など) ことで、マップ ビューにデータを正しくプロットすることができます。たとえば、市区町村名のリストを含むフィールドに市区町村の地理的役割を割り当てることができます。

フィールドに地理的役割が割り当てられている場合、フィールドを **\[マーク\]** カードの **\[詳細\]** に追加すると Tableau によってマップ ビューが作成されます。つまり、Tableau によってそのフィールド内の情報に_ジオコーディング_されます。

**地理的役割をフィールドに割り当てるには:**

- \[データ\] ペインのフィールドの隣にあるデータ型アイコンをクリックし、\[地理的役割\] を選択してフィールドに割り当てる地理的役割を選択します。

![地理的役割の種類を選択するための \[地理的役割\] メニュー。](Img/georoles1.png)

フィールドに地理的役割を割り当てると、次の 2 つのフィールドが \[データ\] ペインの \[メジャー\] 領域に追加されます。\[緯度 (生成)\] と \[経度 (生成)\] という 2 つの自動フィールドが追加されます。

これらのフィールドには緯度と経度の値が含まれ、緯度と経度の地理的役割が割り当てられます。これらの各フィールドをダブルクリックすると、\[列\] および \[行\] シェルフに追加され、Tableau 背景マップを使用してマップ ビューを作成します。  
![Tableau によって生成された緯度と経度のメジャー。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/georoles2.png)

## Tableau の地理的役割のタイプ

次の表は、Tableau で利用可能な地理的役割を示しています。役割の多くは国際的なものですが、米国のみに限定されるものもあります。

フィールドに含まれている地理的データのタイプに基づいて、そのフィールドに地理的役割を割り当てることができます。たとえば、国際航空運送協会 (IATA) コードを含むフィールドに "Airport (空港)" 地理的役割を割り当てることができます。

位置データがこれらの役割のいずれかに合わない場合、カスタム ジオコーディングをインポートしてそのデータを地図上にプロットしなければならないことがあります。詳細については、「[Tableau が認識しない場所をジオコーディングし、マップ上にプロットする](https://help.tableau.com/current/pro/desktop/ja-jp/custom_geocoding.htm)」を参照してください。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"> <col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>地理的役割</b></td><td class="BodyD-Column1-Body1"><b>次を含む場合はこの役割をフィールドに割り当てます。</b></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">空港</td><td class="BodyD-Column1-Body2">国際航空運送協会 (IATA) または国際民間航空機関 (ICAO) 空港コード。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">市外局番 (米国)</td><td class="BodyD-Column1-Body1">米国の市外局番 (番号のみ)</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">コアベース統計地域/大都市統計地域 (CBSA/MSA) (米国)</td><td class="BodyD-Column1-Body2">米国行政管理予算局が定義している、大都市統計地域 (MSA) を含む米国のコアベース統計地域 (CBSA)CBSA/MSA コードおよび名前が認識されます。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">市区町村</td><td class="BodyD-Column1-Body1">人口が 15,000 人以上の世界の市区町村。それぞれの名前は、英語 (英国または米国)、フランス語、ドイツ語、スペイン語、ブラジルポルトガル語、日本語、韓国語、および中国語 (簡体字および繁体字) で表すことができます。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">下院議員選挙区 (米国)</td><td class="BodyD-Column1-Body2">下院議員選挙区 (米国)</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">国/地域</td><td class="BodyD-Column1-Body1">世界の国、地域、および領域。名称は、英語 (英国または米国)、フランス語、ドイツ語、スペイン語、ブラジルポルトガル語、日本語、韓国語、中国語 (簡体字および繁体字)、スウェーデン語、タイ語、オランダ語に対応しています。Tableau は FIPS 10、ISO 3166-1 アルファ 2、および ISO 3166-1 アルファ 3 も認識します。名前は、ロング、ショート、さまざまな省略形など、さまざまなフォームに含まれています。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">郡</td><td class="BodyD-Column1-Body2">国の選択で使用される第 2 レベルの行政区画。たとえば、米国の counties、フランスの départements、ドイツの kriese など。<br><br><b>注: </b>二級行政区画の定義は郡ごとに異なります。Tableau では、すべての二級行政区画が郡の地理的役割でジオコーディングされます。詳細については、<a href="https://help.tableau.com/current/pro/desktop/ja-jp/maps_data.htm#Counties" class="xref">マップ ビューの作成において Tableau でサポートされる場所データ</a>セクションを参照してください。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">NUTS ヨーロッパ</td><td class="BodyD-Column1-Body1">NUTS (地域統計分類単位) レベル 1 – 3 コードコードや名前 (同義語を含む) がサポートされます。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">緯度</td><td class="BodyD-Column1-Body2">10 進角による緯度。数値フィールドでのみ使用可能。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">経度</td><td class="BodyD-Column1-Body1">10 進角による経度。数値フィールドでのみ使用可能。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">都道府県/州</td><td class="BodyD-Column1-Body2">世界の国の州名、県名、およびその他の一級行政区画。それぞれの名前は、英語 (英国または米国)、フランス語、ドイツ語、スペイン語、ブラジルポルトガル語、日本語、韓国語、および中国語 (簡体字および繁体字) で表すことができます。<b>注: </b>地元の書式でのみ利用できる名前もあります。</td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1">郵便番号</td><td class="BodyA-Column1-Body1">選択した国の郵便番号。たとえば、米国の 5 桁の郵便番号、オーストラリアの 4 桁の郵便番号、ドイツの 5 桁の郵便番号など。詳細については、「<a href="https://help.tableau.com/current/pro/desktop/ja-jp/maps_data.htm#ZIP" target="_blank" class="xref">マップ ビューの作成において Tableau でサポートされる場所データ</a>」セクションを参照してください。</td></tr></tbody></table>

## 関連項目:

[マップ ビューの作成において Tableau でサポートされる場所データ](https://help.tableau.com/current/pro/desktop/ja-jp/maps_data.htm)

[Tableau が認識しない場所をジオコーディングし、マップ上にプロットする](https://help.tableau.com/current/pro/desktop/ja-jp/custom_geocoding.htm)

[地理的データのブレンド](https://help.tableau.com/current/pro/desktop/ja-jp/maps_customgeocode_ex_datablend.htm)

[空間ファイルから Tableau マップを作成する](https://help.tableau.com/current/pro/desktop/ja-jp/maps_shapefiles.htm)

[不明な場所またはあいまいな場所の編集](https://help.tableau.com/current/pro/desktop/ja-jp/maps_editlocation.htm)