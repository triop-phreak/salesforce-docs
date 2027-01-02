---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ea797eeee4821e1af8e6669273d22a5d430037dfa6cbca770bd716e26a695345
title: マップ ビューの作成において Tableau でサポートされる場所データ
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/maps_data.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/maps_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 09ef6118d2e3a83296d7c397e655f138a501961cae78efcc29be8518be760cc9
description: Understand the location data Tableau supports for building map views.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# マップ ビューの作成において Tableau でサポートされる場所データ

Tableau は世界中の空港コード、市区町村、国、地域、領域、州、郡、および一部の郵便番号と二級行政区画 (郡相当) をサポートしています。米国エリア コード、コアベース統計地域 (CBSA)、大都市圏 (MSA)、選挙区、および郵便番号も Tableau によってサポートされています。さらに、緯度や経度の座標は、10 進数形式になっている限りサポートされます。

**注:** Tableau がサポートする国別の場所データ一覧については、Tableau Web サイトの[「Tableau のマップについて」](https://www.tableau.com/ja-jp/mapdata#data)を参照してください。

  

## Tableau が場所データを認識しない場合にするべきこと

- **Tableau がユーザーの位置データを認識し、フィールドに地理的役割を自動的に割り当てると** (**\[データ\]** ペインの横にある地球儀アイコン ![フィールドに地理的役割が適用されていることを示す地球儀アイコン。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/geoicon.png) はこれが行われたことを示します)、マップ ビューを構築する準備が整います。これらの地理的フィールドをダブルクリックするだけでマップが表示されます。
- **Tableau がデータを直ちに地理的データとして認識せず**、マップ ビューを構築できない場合、フィールドに地理的役割を割り当てる必要があります。詳細については、[地理的役割をフィールドに割り当てる](https://help.tableau.com/current/pro/desktop/ja-jp/maps_geographicroles.htm#AssignRole)セクションを参照してください。
    
    **注**: この手順は、位置データが Tableau でサポートされている場合にのみ機能します。データが Tableau でサポートされていない場合、その間、そのデータを Tableau にマッピングするため、いくつかの操作を試すことができます。
    
    - [データ ソースに含まれる場所名を、Tableau の場所名と一致するように編集する](https://help.tableau.com/current/pro/desktop/ja-jp/maps_editlocation.htm)
    - [データのカスタム ジオコード](https://help.tableau.com/current/pro/desktop/ja-jp/custom_geocoding.htm)
    - [地理的データのブレンド](https://help.tableau.com/current/pro/desktop/ja-jp/maps_customgeocode_ex_datablend.htm)
    - [空間データを使用してマップ ビューを構築する](https://help.tableau.com/current/pro/desktop/ja-jp/maps_shapefiles.htm)
    
    **注**: 空間データへの接続は、Tableau Desktop バージョン 10.2 以降でのみサポートされます。

## 関連項目

[Tableau のマップ データについて](https://www.tableau.com/ja-jp/mapdata#data)

[Tableau のマップ パートナーについて](https://www.tableau.com/ja-jp/mapdata#vendors)

## このセクションの他の記事