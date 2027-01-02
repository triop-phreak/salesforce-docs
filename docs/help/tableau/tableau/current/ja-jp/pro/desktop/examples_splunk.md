---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0e454d419c918b8b5bdd6000f2ab96d1e895256d5ddd28aca8312038eac50da0
title: Splunk (廃止)
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/examples_splunk.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/examples_splunk.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c784487dcbf99a6cd8196df8bce93a81e642a2a3dccb9ce8b638eb6f4f30987a
description: Connect Tableau to Splunk data using the ODBC connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[メイン コンテンツに進む](#main-content)

# Splunk (廃止)

**注:** Splunk コネクタは廃止されました。このコネクタの代わりに、[Tableau Exchange の Splunk コネクタ](https://exchange.tableau.com/Products/931 "Tableau Exchange の Dremio JDBC コネクタに関する情報へのリンク")を使用することをお勧めします。Exchange ページの指示に従い、Splunk コネクタを使用して接続してください。

**注:** Splunk ODBC コネクタは、Splunk Enterprise 6 と互換性があります。

ただし、1 つの例外として、Splunk データと異なるデータベース (または、ファイル) からのデータの間でクロスデータベース結合を作成できます。Tableau データ ソースに新しい接続を追加した後、左ペインで表をダブルクリックしてキャンバスに追加する必要があります。通常のクロスデータベース結合の作成時のように、左ペインからキャンバスに表をドラッグすることはできません。クロスデータベース結合の詳細については、[データの結合](https://help.tableau.com/current/pro/desktop/ja-jp/joining_tables.htm#integration)を参照してください。

注: Splunk 表の間でのクロスデータベース結合の作成はサポートされていません。Splunk 表の間でクロスデータベース結合を行うと、最後の Splunk 接続を除き、Tableau データ ソース内のすべての接続が消失します。

## 関連項目

- [データ ソースの設定](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
- [グラフの構築とデータの分析](https://help.tableau.com/current/pro/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。