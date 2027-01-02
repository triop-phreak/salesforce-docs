---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6a2486aee80bd3843aa3f59aa9e4a7bee9c02ce951f5a6f6474f5d02faccf983
title: コンテンツのサイズとパフォーマンス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/blueprint/bp_content_size_performance.md
canonical_url: https://help.tableau.com/current/blueprint/ja-jp/bp_content_size_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8fd076eeca1e2ac9d909d221aa9be9f586027cdadcd17b4a32e3873adcf76864
description: Blueprint guidance on managing workbook and data source size to protect Tableau performance.
---
[メイン コンテンツに進む](#main-content)

# コンテンツのサイズとパフォーマンス

> [!TIP]
> 
> このコンテンツは、Tableau Blueprint の一部です。Tableau Blueprint は、組織がデータの活用方法を拡大および改善して、影響力を強化できるよう支援する成熟したフレームワークです。使用を開始する前に、まず[評価](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment)を受けてください。

処理の遅いダッシュボードや時間のかかる抽出更新は、システム全体に累積的な影響を与える可能性があるため、Tableau Server や Tableau Cloud ではパフォーマンスは共同責任です。定めたパフォーマンスのしきい値に基づいて、ユーザーと協力しながら、期待するパフォーマンスが得られるように改善を図る必要があります。Tableau Server と Tableau Cloud の[既定の管理ビュー](https://help.tableau.com/current/blueprint/ja-jp/bp_administrative_views.htm#既定の管理ビュー)には、下記のダッシュボードが用意されています。Tableau Server や Tableau Cloud で管理ビューを表示するには、サーバー管理者かサイト管理者 Creator の[サイトロール](https://help.tableau.com/current/server/ja-jp/users_site_roles.htm)が必要です。  

1. ワークブックとデータ ソースのサイズの分布は? (毎週)

![https://help.tableau.com/current/server/ja-jp/Img/adminview\_space.png](/tableau/current/ja-jp/blueprint/ja-jp/Img/bp_content_size_performance.png)

1. Tableau Server のみ: ビューの読み込みにかかる時間は? (毎週) — ワークブックの読み込みが遅すぎるかどうかを判断するための、期待される読み込み時間は設定済みですか? 例外処理を導入していますか?

![https://help.tableau.com/current/server/ja-jp/Img/adminview\_loadtime.png](/tableau/current/ja-jp/blueprint/ja-jp/Img/bp_content_size_performance_1.png)

1. 抽出のパフォーマンス状況(毎週) — 抽出の成功と失敗を調べ、抽出更新に長時間かかっていないかどうかを判断します。

![https://help.tableau.com/current/server/ja-jp/Img/adminview\_extract.png](/tableau/current/ja-jp/blueprint/ja-jp/Img/bp_content_size_performance_2.png)

1. Tableau Cloud のみ: Bridge クライアントのパフォーマンスは? (毎週)

![https://help.tableau.com/current/online/ja-jp/Img/adminview\_bridge\_extracts.png](/tableau/current/ja-jp/blueprint/ja-jp/Img/adminview_bridge_extracts.png)

1. 定期購読は予定通りに配信されていますか? (毎週)

![https://help.tableau.com/current/server/ja-jp/Img/adminview\_nonextract.png](/tableau/current/ja-jp/blueprint/ja-jp/Img/bp_content_size_performance_3.png)

## Tableau アクセラレーター

[Tableau アクセラレーター](https://help.tableau.com/current/pro/desktop/ja-jp/accelerators.htm)は、データ分析をすぐ始められるように支援することを目的にした作成済みのダッシュボードです。アクセラレーターのコレクションには、管理者がダッシュボードの読み込み時間を大幅に改善するために使用できる 2 つのダッシュボードが含まれています。詳細については、[Tableau ブログ](https://www.tableau.com/ja-jp/blog/how-improve-dashboard-load-times-people-and-processes)を参照してください。  
  
アクセラレーターの一覧は、[Tableau Exchange](https://exchange.tableau.com/) や Tableau Desktop でご覧ください。また一部のアクセラレーターは、Tableau Cloud でワークブックを作成する際に選択できます。