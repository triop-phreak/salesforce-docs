---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 583c04288e79c77f3f6750d4f664ba601b4e660fa0d665560885b3fb8d79827f
title: パフォーマンス モニタリングの概要
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/perf_monitor.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/perf_monitor.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 80c1435c153c6c59c9a62c80b81c69165b935715c0fd6724a3b7d819f09ef604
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

ビルトイン管理ビューの詳細については、[管理ビュー](https://help.tableau.com/v0.0/server-linux/ja-jp/adminview.htm) を参照してください。

**注:** 同じワークブックを使用し、ビューを Tableau Server にパブリッシュするには、Tableau Desktop が必要です。

## このセクションの他の記事