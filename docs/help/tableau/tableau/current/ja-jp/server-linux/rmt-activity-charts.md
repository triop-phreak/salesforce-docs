---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 301eb8cae7189648dbb89e561f354bdbf886259b03367a22126a48b96b975307
title: Tableau Resource Monitoring Tool のアクティビティ ページ
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/rmt-activity-charts.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/rmt-activity-charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 933132bd2f65751d68a9138ef4ebd0e2348ba154d952bde7e444d4e0977dd750
description: Understand the Resource Monitoring Tool activity pages and performance metrics.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Tableau Resource Monitoring Tool のアクティビティ ページ

Tableau Resource Monitoring Tool には、さまざまなパフォーマンス メトリクスを監視および分析するのに役立つダッシュボードが含まれています。メトリクスには、ハードウェア リソースの使用状況、ユーザー アクティビティ、Tableau Server プロセスのステータスなどがあります。これらのダッシュボードは、パフォーマンスのボトルネックを特定したり、Tableau Server の全体的な正常性を確認したりする場合に便利です。

このトピックでは、**\[Activity (アクティビティ)\]** ページの情報について説明します。\[Activity (アクティビティ)\] ページは、**\[Performance (パフォーマンス)\]** ページのチャートに表示される内容に次のレベルの詳細を提供します。これらのダッシュボードのいずれかで選択したフィルターは他のダッシュボードに引き継がれるため、パフォーマンスの問題を特定しようとしているときに、対応する情報を確認できます。

\[Activity (アクティビティ)\] ページには、以下に関する詳細情報が含まれています。

- VizQL セッション
- バックグラウンド タスク
- データ クエリ
- ビューの読み込み
- 最も低速のビュー

![Tableau Resource Monitoring Tool のアクティビティ タブ。](/tableau/current/ja-jp/server-linux/ja-jp/Img/rmt-activity-tabs.png)

## VizQL セッション

選択した時間範囲内のすべての VizQL セッションのリストを表示します。VizQL セッションは、ユーザーが Tableau Server 上のワークブックとやり取りする一連の操作です。

セッション ID をクリックすると、サマリー チャートに加えて、セッション中に行われた要求、要求時間、関連するワークブック セッションなどの詳細が表示されます。また、関連するデータ クエリ、レポートされたインシデント、および VizQL セッションの時間枠と同じ期間にフィルターリングされた環境アクティビティを確認できます。

## バックグラウンド タスク

選択した時間範囲内のすべてのバックグラウンド タスクのリストを表示します。

タスクの開始時間をクリックすると、タスクの完了にかかった時間と同様のタスクの完了にかかった平均時間を比較した結果のサマリーなど、バックグラウンド タスクの詳細が表示されます。また、このタスクの実行中にレポートされた関連インシデントと全体的な環境アクティビティを確認できます。

サイト名をクリックすると、そのサイトの各プロジェクトのワークブック、ビュー、VizQL セッションの数など、サイトに関する詳細情報が表示されます。

## データ クエリ

選択した時間範囲内のすべてのデータ クエリのリストを表示します。

クエリをクリックすると、クエリのパフォーマンスの詳細、完全なクエリ テキスト、接続の詳細が表示されます。

## ビューの読み込み

選択した時間範囲内にレンダリングされたビューのリストを表示します。

**\[Load Time Severity Category (読み込み時間の重大度カテゴリー)\]** フィルターを使用すると、読み込みに通常予想されるよりもはるかに長い時間がかかるビューをフィルターリングすることができます。これは、**\[Slow View Load Request (低速ビュー読み込み要求)\]** チャートで使用されるものと同じベースライン概念と比較を使用します。ベースラインは、特定のワークブックがレンダリングされた最初の 10 回の中央値を計算することによって確立されます。ベースラインが確立されると、その同じワークブックが将来レンダリングされるたびに、ワークブックの読み込みにかかる時間がそれ自体のベースラインと比較されます。

読み込み時間の重大度のカテゴリは次のとおりです。

- **通常:** ベースラインの 2 倍以下
- **長い:** ベースラインの 2 倍以上
- **非常に長い:** ベースラインの 4 倍以上
- **失敗:** 読み込みに失敗したか、エラーが発生した
- **処理中:** ベースラインは計算中であり、まだ確立されていない

## 低速ビュー

最も時間がかかったすべてのビューのリストを降順で表示します。このリストは、ベースラインとの比較ではなく、平均読み込み時間に基づいています。時間、パブリッシャー、サイト、または特定のビューでフィルターリングすることにより、このリストを絞り込むことができます。

- ビューをクリックすると、読み込み時間に関する詳細が表示されます。また、このタスクの実行中にレポートされた関連インシデントと全体的な環境アクティビティを確認できます。
- ワークブックをクリックすると、特定のワークブックの詳細が表示されます。

## 実行可能なユーザー

すべての Resource Monitoring Tool ユーザーがチャートを表示できます。

## 関連トピック

- [Tableau Resource Monitoring Tool を使用して Tableau Server のパフォーマンスを監視する](https://help.tableau.com/current/server-linux/ja-jp/rmt-charts.htm)
- [Tableau Resource Monitoring Tool のパフォーマンス チャート](https://help.tableau.com/current/server-linux/ja-jp/rmt-performance-charts.htm)
- [Tableau Resource Monitoring Tool のコンテンツ ページ](https://help.tableau.com/current/server-linux/ja-jp/rmt-content-pages.htm)