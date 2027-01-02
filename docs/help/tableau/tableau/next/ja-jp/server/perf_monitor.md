---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6a6a9319d82361ebcdaa327b6c1297734c8eab26b81b38f57ea1f880f6b1f6de
title: パフォーマンス モニタリングの概要
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/perf_monitor.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/perf_monitor.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 795e95b7e33583877c6f0126a0a66a5f357e3f2d750b6e35db119a9c0ed866df
description: Overview of monitoring Tableau Server performance and resource usage.
---
[メイン コンテンツに進む](#main-content)

# パフォーマンス モニタリングの概要

サーバーを監視するときは、サーバーのパフォーマンスが低下しているかどうかや、問題が発生しているかどうかを示すデータを収集/分析します。たとえば、サーバーが処理容量の 100% を長期間使用していることが判明した場合、問題があることがわかります。

収集および分析する必要があるデータは、次の広範なカテゴリーに分類できます。

- リソースの利用状況データ - Tableau Server がディスク容量、メモリ、およびプロセッサーなどのハードウェア リソースをどのように使用活用しているか。
- セッションと読み込み時間データ - ユーザーによる Tableau Server の操作方法 (ビューの読み込みにかかる時間や、同時ユーザー数などを含む)
- バックグラウンド タスク データ - ユーザー アクションと直接結びつけられていないタスクを Tableau Server が実行する方法。たとえば、バックグラウンド タスクには抽出の更新タスク、サブスクリプション タスクなどが含まれます。

このデータの一部は、読み込み時間データや抽出の更新データを含め、Tableau Server に内蔵されている管理ビューから既にアクセス可能です。ただし、リソース利用状況データを収集するには、外部パフォーマンス モニタリング ツールを使用する必要があります。(このセクションでは、Windows Performance Monitor を例として使用します。これは、Windows Server に含まれているためです。)追加の読み込み時間とバックグラウンド タスク データを収集するには、Tableau Server リポジトリに接続できます。

分析するパフォーマンスデータを収集した後、パフォーマンス データの分析の開始点として、このセクションに含まれるサンプル ワークブックを使用できます。パフォーマンス データを 1 か所で分析しやすくするため、作成したビューをカスタム管理ビューとして Tableau Server にパブリッシュできます。

ビルトイン管理ビューの詳細については、[管理ビュー](https://help.tableau.com/v0.0/server/ja-jp/adminview.htm) を参照してください。

カスタム管理ビューの詳細については、[カスタム管理ビューの作成](https://help.tableau.com/v0.0/server/ja-jp/adminview_postgres.htm)を参照してください。

高度なモニタリング ツールの詳細については、[Tableau Resource Monitoring Tool について](https://help.tableau.com/v0.0/server/ja-jp/rmt-intro.htm)を参照してください。

**注:** 同じワークブックを使用し、ビューを Tableau Server にパブリッシュするには、Tableau Desktop が必要です。

## このセクションの他の記事