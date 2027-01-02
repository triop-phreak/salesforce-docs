---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8d71b9dd2530601a926d6adfc0bca847e6b8bec5c67685cf54ce72a80cf2cfac
title: 「データの説明を見る」を使用して、インサイトをより早く発見する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/explain_data.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/explain_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eb6333bc9532a72aa11c49f5d578decf4a9cfce3f100f69a812113bc1ffe57b9
description: Use Explain Data to inspect marks and uncover outliers and correlations in a viz.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# 「データの説明を見る」を使用して、インサイトをより早く発見する

データガイドの「データの説明を見る」を使用すると、データを検索する際に、Viz 内のマークを調査しながら新たな発見を得て、データを深く掘り下げることができます。「データの説明を見る」を使用して、ダッシュボード、シート、または選択したマークを分析し、参照元データに異常値や相関関係がある可能性があるかどうかを確認することができます。「データの説明を見る」を実行すると、統計モデルが構築され、現在のビューで使用されていないデータ ソースの潜在的な関連データなど、Viz 内の個々のマークについて考えられる説明が提供されます。

「データの説明を見る」の実行と説明の探索については、[「データの説明を見る」を使い始める](https://help.tableau.com/current/public/desktop/ja-jp/explain_data_basics.htm)を参照してください。

**注**: このトピックでは、Tableau 2021.2 以降のバージョンで「データの説明を見る」がどのように機能するかについて説明します。以前のバージョンの Tableau を使用している場合は、[「データの説明を見る」のヘルプのバージョン 2021.1](https://help.tableau.com/v2021.1/pro/desktop/ja-jp/explain_data.htm "Tableau バージョン 2021.1 のこのヘルプ トピックより前のバージョンへのリンク") でこのトピックをお読みください。

さまざまなビューを構築するときに「データの説明を見る」を出発点として使用すると、データをさらに深く検索してより良い質問をするのに役立ちます。詳細については、[「データの説明を見る」を使用して分析を強化する](#How)参照してください。「データの説明を見る」で使用するデータ ソースをより興味深くするための特性については、[「データの説明を見る」を使用する場合の要件と考慮事項](https://help.tableau.com/current/public/desktop/ja-jp/explain_data_requirements.htm)を参照してください。

## 「データの説明を見る」へのアクセス

デフォルトでは、「データの説明を見る」はサイト レベルで有効になっています。サーバー管理者 (Tableau Server) とサイト管理者 (Tableau Cloud) は、サイトで「データの説明を見る」を使用できるかどうかを制御できます。詳細については、[サイトに対する「データの説明を見る」の無効化または有効化](https://help.tableau.com/current/public/desktop/ja-jp/explain_data_enable.htm)を参照してください。

ワークブックの編集が可能で、かつ、ワークブックの「データの説明を見る」の実行権限を持っている作成者は、編集モードで「データの説明を見る」を実行できます。「データの説明を見る」の実行権限をを持つすべてのユーザーは、Tableau Cloud および Tableau Serverの表示モードで「データの説明を見る」を実行できます。

サイト管理者によって許可されている場合は、他の Tableau Cloud や Tableau Server ユーザーとメールや Slack を介して説明を表示モードで共有することができます。詳細については、「[ユーザーがメールや Slack を介して説明を共有できるように Tableau を構成する](https://help.tableau.com/current/public/desktop/ja-jp/explain_data_control_access.htm#ConfigureSlackEmail)」を参照してください。

作成者は、「データの説明を見る」の設定を使用して、\[データ ガイド\] ペインに表示される説明のタイプを制御できます。

「データの説明を見る」、説明タイプ、およびフィールドへのアクセスの制御については、[「データの説明を見る」へのアクセスの制御](https://help.tableau.com/current/public/desktop/ja-jp/explain_data_control_access.htm)を参照してください。

## 「データの説明を見る」を使用して分析を強化する

「データの説明を見る」は、データ内の関係を明らかにし、説明するツールです。関係の原因やデータの解釈方法は教えてくれません。**あなたこそがデータのエキスパートです。**ドメインに関する知識や直感を持つことで、さまざまなビューを使用しながらさらに深く探索できる興味深い特性を決定することができます。関連情報については、[「データの説明を見る」のしくみ](https://help.tableau.com/current/public/desktop/ja-jp/explain_data_explained.htm) および [「データの説明を見る」を使用する場合の要件と考慮事項](https://help.tableau.com/current/public/desktop/ja-jp/explain_data_requirements.htm) を参照してください。

「データの説明を見る」のしくみと、分析を強化するために「データの説明を見る」を使用する方法に関する詳細情報については、Tableau Conference のプレゼンテーションを参照してください。

- [アナリストから統計学者へ: 実際の「データの説明を見る」 (1 時間)](https://www.tableau.com/ja-jp/events/tc/2019/analyst-statistician-explain-data-practice)
- [「データの説明を見る」の活用 (45 分)](https://www.tableau.com/ja-jp/events/tc/2019/leveraging-explain-data)

## このセクションの他の記事