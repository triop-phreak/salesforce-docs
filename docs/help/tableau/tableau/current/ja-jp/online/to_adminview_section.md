---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cfc0a10d4a44ecca53fb3384fa7a1f119fb0d5487fdf5c8ecf3a7464681f85f1
title: サイト アクティビティの監視
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/to_adminview_section.md
canonical_url: https://help.tableau.com/current/online/ja-jp/to_adminview_section.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1020a5ac6a080f0fcf18e4d3592b2ea7e689980702bad91b1a92a464265fa6d0
description: Monitor site activity with administrative views and Admin Insights.
---
[メイン コンテンツに進む](#main-content)

# サイト アクティビティの監視

これらの事前に作成された管理ビューとデータ ソースを使用して、サイトの使用状況とアクティビティを監視します。

- **管理者ビュー:** ステータス ページからアクセスできる埋め込みダッシュボードの組み合わせ。これらのビューは、サイトで何が起こっているかについて、ほぼリアルタイムの情報を表示します。これらを使用してサイトのアクティビティを確認することはできますが、変更やサブスクライブはできません。

- **管理者インサイト:** サイトの管理者インサイト プロジェクトでパブリッシュされたデータ ソースとスターター ワークブック。データは毎日更新され、組織の管理者ダッシュボードをカスタマイズして構築するために使用できます。

セキュリティ分析またはカスタム分析のためにデータを監査するには、次の追加機能を使用してテナントとサイトのイベント ログを取得します。

- **Tableau Cloud Manager (TCM) REST API:** プラットフォーム データ メソッドを使用して、テナントとサイトのイベント ログを取得します。Cloud 管理者のロールを持つユーザーは、API 呼び出しが可能な任意のクライアントを使用してこれらのイベントにアクセスできます。詳細については、『TCM REST API レファレンス』の[「プラットフォーム データ」](https://help.tableau.com/current/api/cloud-manager/en-us/docs/platform_data.html)を参照してください。
- **アクティビティ ログ:** アクティビティ ログを使用して、分析に使用するサイト イベント ログを Amazon Simple Storage Service (S3) バケットに送信します。アクティビティ ログを使用するには、Amazon Web Services (AWS) のアカウント、データを受信するための Amazon S3 バケット、および AWS Key Management Service (KMS) のキーが必要です。詳細については、「[アクティビティ ログ](https://help.tableau.com/current/online/ja-jp/activity_log_overview.htm)」を参照してください。

## このセクションの他の記事