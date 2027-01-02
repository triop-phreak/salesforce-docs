---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 188f7b128b5cfc1373d143eb98fcf9ee1ead01a9fbf6b9b237db0f899e9b5e74
title: キューブ データ ソース
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/datasource_cube.md
canonical_url: https://help.tableau.com/current/server/ja-jp/datasource_cube.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ac4fd98e2449a76ea932c4e3fb25c237dd2cde4df6857ebf07f2fc1e36b8a7a
description: Understand the limitations of publishing cube (multidimensional) data sources to Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# キューブ データ ソース

キューブ (多次元) データ ソースには独特な特性があるため、Tableauでユニークなものとなっています。

キューブ データ ソースはパススルー接続をサポートしていません。つまり、キューブ データ ソースがパブリッシュされる場合、そのデータ ソースを使用して Tableau Server からの接続を作成することはできません。また、Tableau Server でデータ ソースを使用してワークブックを作成することもできません。

キューブ データ ソースを Tableau Server にパブリッシュすると、サーバーにデータ ソースを保存することができます。ただし、データ ソースを使用するには、データ ソースを Tableau Desktop にダウンロードし、それをローカルで使用する必要があります。パブリッシュされたデータ ソースをダウンロードするには、次が必要です。

- データ ソースに対する \[ダウンロード/名前を付けて保存\] パーミッション。詳細については、[パーミッション](https://help.tableau.com/current/server/ja-jp/permissions.htm#permissioncapabilities)を参照してください。
- Tableau Desktop を実行しているコンピューターで正しいドライバーがインストールされ、ポートが開かれていること。

Tableau Desktop でのキューブ データ ソースの使用の詳細については、[「キューブ データ ソース」](https://help.tableau.com/current/pro/desktop/ja-jp/cubes.htm)を参照してください。