---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9d16779087da84b558f0939a800a987ae931247b4ec0b6fedf5ed96eb2f1b85e
title: パフォーマンスの調整
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/perf_tuning.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/perf_tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 14e605bca9b981d64b439b4ab9cbc409b5cd2fb728a69f2cd3615470538731d5
description: Use collected performance data to identify ways to tune Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# パフォーマンスの調整

このセクションは収集したパフォーマンス データを使用して、Tableau Server のパフォーマンス改善方法を識別する方法について説明します。同じサーバーの環境は二つとないため、サーバー パフォーマンスを調整する厳密なルールを提供することはできません。ただし、収集したデータのパターンからパフォーマンスに関する結論を導き出すことができます。

たとえば、繰り返し急増が発生しているか。モニタリング ツールの同様のパターンに対応したパターンが管理ビュー内にあるか。このようなパターンの観察は、テストや増分調節を導きます。

Tableau Server のほとんどのパフォーマンス調整は、煮詰めると 2 つの一般的なアプローチになります。

- **[ユーザー トラフィックの最適化](https://help.tableau.com/current/server-linux/ja-jp/perf_optimize_user_traffic.htm):** ユーザーの要求に応答し、ビューを素早く表示するようサーバーを調節します。
- **[抽出の最適化](https://help.tableau.com/current/server-linux/ja-jp/perf_optimize_extracts.htm):** パブリッシュされたデータ ソースの抽出を更新するようサーバーを調節します。組織が大量のデータを保有し、データをできるだけ最新に保つ必要がある場合、抽出の更新の最適化が必要となる場合があります。
- **[抽出クエリの負荷が大きい環境用に最適化](https://help.tableau.com/current/server-linux/ja-jp/perf_tuning_long_queries_for_extracts.htm):** これは、抽出をデータ ソースとして使用するワークブックのクエリ パフォーマンスを最適化することに特化したサーバー構成です。

ビューのレンダリングや抽出の更新では、サーバーに最も大きな負荷がかかります。そのため、組織が最も関心を持つタスクに合わせて最適化することをお勧めします。

ベスト プラクティスとして、ワークブックのパフォーマンスを最適化します。ワークブックの最適化方法の詳細とリソースについては、「[ワークブックのパフォーマンスを最適化](https://help.tableau.com/current/pro/desktop/ja-jp/performance_tips.htm)」を参照してください。

## このセクションの他の記事