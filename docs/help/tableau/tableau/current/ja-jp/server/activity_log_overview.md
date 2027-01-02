---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6a266f1a9f143cb61274d9e99e7ffa75fbfd2fc1b4d6f8b4fe0f8436cd6030d9
title: アクティビティ ログ
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/activity_log_overview.md
canonical_url: https://help.tableau.com/current/server/ja-jp/activity_log_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e9eb07f86a1fa640059969b3a90ac49d71abd1c64a09973c353d635e088af745
description: Overview of Activity Log tenant and site events used to audit Tableau Cloud activity, with retention details.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# アクティビティ ログ

Tableau Server を Advanced Management でご利用の場合、自動的にファイルに記録されるアクティビティ ログを使用すると、詳しい分析や監査を行うことができます。

これらのログを使用すると、以下を行うことができます。

- **イベント データの表示と分析:**Tableau Server の詳細なイベント データにアクセスすることができ、コンプライアンス情報を収集したり、サイト上のアクティビティを追跡したりすることができます。すべてのイベントには、タイムスタンプと行為者の ID、および、関連がある場合、影響を与えたたコンテンツの ID が含まれます。
- **パーミッション変更の監査:** コンテンツのパーミッションの変更を追跡および監査します。これには、グループへのユーザーの追加やグループからの削除、プロジェクト間でのコンテンツの移動、コンテンツのパーミッションの明示的な変更などが含まれます。これは、コンプライアンス目的で堅牢な制御を実装するために不可欠です。
- **管理ビューの補足:** 管理ビューが提供する情報を強化して、サイトのアクティビティと使用状況のメトリクスを追跡します。アクティビティ ログのデータを Splunk や Amazon EventBridge などの監視ツールと統合すると、ログのフィールドをクエリすることにより、ユーザーが実行した最後の 10 件のアクション、コンテンツに対して最後にイベントを実行したユーザー、コンテンツに対する最後のアクションは何であったかなどの質問に答えることができます。

## アクティビティ ログのイベントへのアクセス

アクティビティ ログのイベントは、ローカル ハード ドライブの `vizportal` および `vizqlserver` フォルダーに保存されます。デフォルトでは、それらのフォルダーは `%PROGRAMDATA%\Tableau\Tableau Server\data\tabsvc\logs\` にあります。各ディレクトリには、ご利用の導入環境のイベントと操作を記録する `<process name>-cepp-canonical-events_*.log` という名前のファイルがあります。

アクティビティ ログのイベントの完全なリストについては、[アクティビティ ログのサイト イベント タイプのリファレンス](https://help.tableau.com/current/server/ja-jp/activity_log_schema.htm)を参照してください。

## このセクションの他の記事