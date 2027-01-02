---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 37e5a0838176e672382de6b55c61099657077af3b2a45f00482fbe31501ae126
title: キューブ データ ソース
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/datasource_cube.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/datasource_cube.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0c060926d706d5a441728993ed2fb78756448425b11408e5408ad3ddb5f5079c
description: Understand the limitations of publishing cube (multidimensional) data sources to Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# キューブ データ ソース

キューブ (多次元) データ ソースには独特な特性があるため、Tableauでユニークなものとなっています。

キューブ データ ソースはパススルー接続をサポートしていません。つまり、キューブ データ ソースがパブリッシュされる場合、そのデータ ソースを使用して Tableau Server からの接続を作成することはできません。また、Tableau Server でデータ ソースを使用してワークブックを作成することもできません。

キューブ データ ソースを Tableau Server にパブリッシュすると、サーバーにデータ ソースを保存することができます。ただし、データ ソースを使用するには、データ ソースを Tableau Desktop にダウンロードし、それをローカルで使用する必要があります。パブリッシュされたデータ ソースをダウンロードするには、次が必要です。

- データ ソースに対する \[ダウンロード/名前を付けて保存\] パーミッション。詳細については、[パーミッション](https://help.tableau.com/v0.0/server/ja-jp/permissions.htm#permissioncapabilities)を参照してください。
- Tableau Desktop を実行しているコンピューターで正しいドライバーがインストールされ、ポートが開かれていること。

Tableau Desktop でのキューブ データ ソースの使用の詳細については、[「キューブ データ ソース」](https://help.tableau.com/current/pro/desktop/ja-jp/cubes.htm)を参照してください。