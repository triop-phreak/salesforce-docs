---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 371417ec41350aec49a8ea80077c04f40cc8f146feb47ad6036ec6ef1d0b4641
title: パフォーマンス モニタリングの概要
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/perf_monitor.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/perf_monitor.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a5e9f7c0f8dc1911317041c466f27817c8d9a40cf0d728dbe170a219ed2b6e6e
description: Overview of monitoring Tableau Server performance and resource usage.
---
[メイン コンテンツに進む](#main-content)

# パフォーマンス モニタリングの概要

サーバーを監視するときは、サーバーのパフォーマンスが低下しているかどうかや、問題が発生しているかどうかを示すデータを収集/分析します。たとえば、サーバーが処理容量の 100% を長期間使用していることが判明した場合、問題があることがわかります。

収集および分析する必要があるデータは、次の広範なカテゴリーに分類できます。

- リソースの利用状況データ - Tableau Server がディスク容量、メモリ、およびプロセッサーなどのハードウェア リソースをどのように使用活用しているか。
- セッションと読み込み時間データ - ユーザーによる Tableau Server の操作方法 (ビューの読み込みにかかる時間や、同時ユーザー数などを含む)
- バックグラウンド タスク データ - ユーザー アクションと直接結びつけられていないタスクを Tableau Server が実行する方法。たとえば、バックグラウンド タスクには抽出の更新タスク、サブスクリプション タスクなどが含まれます。

このデータの一部は、読み込み時間データや抽出の更新データを含め、Tableau Server に内蔵されている管理ビューから既にアクセス可能です。ただし、リソース利用状況データを収集するには、外部パフォーマンス モニタリング ツールを使用する必要があります。追加の読み込み時間とバックグラウンド タスク データを収集するには、Tableau Server リポジトリに接続できます。

ビルトイン管理ビューの詳細については、[管理ビュー](https://help.tableau.com/current/server-linux/ja-jp/adminview.htm) を参照してください。

**注:** 同じワークブックを使用し、ビューを Tableau Server にパブリッシュするには、Tableau Desktop が必要です。

## このセクションの他の記事