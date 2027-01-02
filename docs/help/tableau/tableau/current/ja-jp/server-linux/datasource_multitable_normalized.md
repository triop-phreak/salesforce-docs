---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 22c9ec6c864640f173ed24fe8d6c22920b2a1f892de7b6502f4d4b2fbfb5b633
title: 複数テーブルのデータ分析に関係を使用する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/datasource_multitable_normalized.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/datasource_multitable_normalized.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 845b6a1b2c9d03d2b35acf2fad06e332e654e1116c1578819b60c3656746eac2
description: Use relationships to combine multiple tables for analysis without flattening them.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# 複数テーブルのデータ分析に関係を使用する

\[データ ソース\] タブ キャンバスにドラッグしたテーブルでは、関係を使用します。関係は、Tableau で分析のためにデータを組み合わせる柔軟な方法です。

関係は、2 つのテーブル間の契約と考えることができます。これらのテーブルのフィールドを使って Viz を構築する場合、Tableau は、その契約を使用してデータを取り込み、適切な結合を使用してクエリを作成します。

関係によってデータの準備と分析がより簡単かつ直感的に行えるようになるため、データを結合する際の最初のアプローチとして関係を使用することをお勧めします。[結合は、必要不可欠な場合にのみ使用してください](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_datamodel_faq.htm#can-i-use-joins-between-logical-tables)。この 5 分間のビデオで、リレーションシップを作成するための基本について学んでください。

**注**: このビデオで示されている関係を編集するためのインターフェースは、現在のリリースとは少し異なりますが、同じ機能を備えています。

リレーションシップのしくみの詳細については、Tableau ブログ投稿を参照してください。

- [関係 (パート 1): Tableau に新しいデータ モデルを導入する](https://www.tableau.com/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)
- [関係 (パート 2): ヒントとテクニック](https://www.tableau.com/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [関係 (パート 3): 複数の関連するテーブルを横断して質問する](https://www.tableau.com/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

また、[「Tableau が関係を導入した理由」](https://action-analytics.com/ep-1-why-did-tableau-invent-relationships/)など、[「アクション分析」](https://action-analytics.com/library/)で関係に関するビデオ ポッドキャストも参照してください。詳細については、[ライブラリ](https://action-analytics.com/library/)の \[ビデオ ポッドキャスト\] をクリックしてください。

Tableau バージョン 2024.2 以降では、Tableau データ モデルは、マルチファクト関係を通じてマルチファクト分析と共有ディメンションをサポートします。詳細については、[「マルチファクト関係データ モデルについて」](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_mfr_multiple_base_tables.htm)、[「マルチファクト関係モデルを使用するとき」](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_mfr_when_to_use.htm)、[「マルチファクト関係データ モデルの構築」](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_mfr_build.htm)を参照してください。

新しいデータ ソースとワークブックを作成していますか?

データ ソースの構築を開始するには、テーブルを \[データ ソース\] ページ キャンバスにドラッグします。

データ ソースで、分析に必要なすべてのディメンション フィールドとメジャー フィールドを含む単一のテーブルを作成することができます。

![単一テーブル分析を使用したデータ モデル。](/tableau/current/ja-jp/server-linux/ja-jp/Img/data_model_singletableanalysis.gif)

また、複数テーブルのデータ ソースを作成するには、さらに多くのテーブルをドラッグして、それらのリレーションシップを定義します。

![データ ソース ペインでデータ リレーションシップを作成します。](/tableau/current/ja-jp/server-linux/ja-jp/Img/data_model_createrelationship.gif)

リレーションシップの使用を開始する方法については、この 1 分間のビデオをご覧ください。

**注**: このビデオで示されている関係を編集するためのインターフェースは、現在のリリースとは少し異なりますが、同じ機能を備えています。

関係の使用に関する詳細については、「[データの関連付け](https://help.tableau.com/current/pro/desktop/ja-jp/relate_tables.htm)」、「[関係と結合の違い](https://help.tableau.com/current/server-linux/ja-jp/datasource_relationships_learnmorepage.htm)」、「[Tableau データ モデル](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_datamodel.htm)」、「[関係の作成と定義](https://help.tableau.com/current/pro/desktop/ja-jp/relate_tables.htm#create-and-define-relationships)」を参照してください。

詳細については、「[データソースと分析で変更された内容](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_datamodel_whatschanged.htm)」と「[関係、データ モデル、データ ソースに関する質問](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_datamodel_faq.htm)」を参照してください。

古いワークブックやデータ ソースを開いていますか?

2020.2 より前のワークブックやデータ ソースを 2020.2 で開くと、データ ソースがキャンバス内で単一の論理テーブルとして表示され、「Migrated Data (移行済みのデータ)」という名前か元のテーブル名が付けられます。データは保持され、ワークブックはこれまでどおり使用できます。

![データ ソースに複数の結合やユニオンされたテーブルが含まれていた場合、論理テーブルは \[移行済みデータ\] という名前で表示されます。](Img/data_model_migrated_data.gif)

単一の論理テーブルを構成する物理テーブルを表示するには、その論理テーブルをダブルクリックして、物理レイヤーで開きます。結合とユニオンを含む、基となる物理テーブルが表示されます。

詳細については、「[データソースと分析で変更された内容](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_datamodel_whatschanged.htm)」と「[関係、データ モデル、データ ソースに関する質問](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_datamodel_faq.htm)」を参照してください。

## このセクションの他の記事