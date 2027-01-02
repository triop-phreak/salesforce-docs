---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ec8b907af358a8377606b81fa3cb1806a8258a40959383f1a721eb6b986e429b
title: Tableau Server マイクロサービス コンテナー
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/server_process_container.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/server_process_container.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4b8f859dc88abd2aba222c2825dab89d0aa9ece47c92771872eb8dec14d5f42c
description: Understand and manage Tableau Server microservice containers.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server マイクロサービス コンテナー

デフォルトにより、インタラクティブなマイクロサービスコンテナーの 1 つのインスタンスがアプリケーションサーバーが(Vizportal)インストールされているすべてのノードに追加され、インタラクティブでないマイクロサービスコンテナーの 1 つのインスタンスがバックグラウンダーがインストールされているすべてのノードに追加されます。マイクロサービス コンテナーを直接追加することはできませんが、必要に応じて、TSM CLI を使用して両方のマイクロサービス コンテナーのインスタンス数を変更することができます。バックグラウンダーまたはアプリケーション サーバーのすべてのインスタンスがノードから削除されると、コンテナー プロセスも削除されます。

マイクロサービス コンテナーとマイクロサービス:

- インタラクティブなマイクロサービス コンテナー:
    
    - MessageBus マイクロサービス
    - 関係クエリ マイクロサービス
    - 認証資格情報サービス
    - リコメンデーション マイクロサービス (バージョン 2023.3.3 で追加されました)
- インタラクティブでないマイクロサービス コンテナー:
    
    - 関係インジェスター マイクロサービス
    - 外部コンテンツ プロバイダー マイクロサービス
    - フロー プロバイダー マイクロサービス
    - コンテンツ プロバイダー マイクロサービス

## マイクロサービス コンテナー ステータスの表示

マイクロサービス コンテナー プロセスのステータスは、\[TSM ステータス\] ページから、または `tsm status -v` コマンドを使用してコマンド ラインから表示できます。\[TSM ステータス\] ページを使用して[サーバー プロセス ステータスの表示](https://help.tableau.com/v0.0/server-linux/ja-jp/service_viewstatus.htm)を行う場合、各コンテナー プロセスのステータスは表示されますが、コンテナーに含まれるマイクロサービスのステータスはいずれも表示できません。コマンド ラインを使用すると、個々のマイクロサービスのステータスなど、他の詳細も表示されます。

### マイクロサービス コンテナー ステータス

コンテナー プロセスのステータスは、コンテナーに含まれるマイクロサービスのステータスによって決まります。コンテナー プロセスに含まれるすべてのマイクロサービスが想定どおりに実行している場合、コンテナー ステータスは \[アクティブ\] (\[TSM ステータス\] ページで) または `running` (TSM コマンド ラインから表示する場合) となります。コンテナー プロセスに含まれるすべてのマイクロサービスが停止する場合、コンテナーのステータスは \[エラー\] (\[TSM ステータス\] ページで) または `stopped` (TSM コマンド ラインで) となります。マイクロサービスが停止したものの、他のマイクロサービスが 1 つ以上実行中の場合、コンテナー ステータスは \[劣化\] (\[TSM ステータス\] ページで) または `degraded` (TSM コマンド ラインで) となります。

コンテナー プロセスに含まれるすべてのマイクロサービスのステータスが実行中の場合、コンテナー ステータスは `Active` となります。コンテナーに含まれるマイクロサービスのいずれかがエラー状態の場合 (ステータスが `stopped` )、コンテナー プロセスのステータスは `degraded` となります。コンテナーに含まれるすべてのマイクロサービスがエラー状態の場合、コンテナーのステータスは `error` となります。

\[TSM ステータス\] ページからマイクロサービス コンテナー ステータスを表示するには、次を実行します。

1. ブラウザーで TSM を開きます。
    
    http://<tsm-computer-name>:8850
2. **\[ステータス\]** をクリックします。
    
    ページにインタラクティブなマイクロサービス コンテナーとインタラクティブでないマイクロサービス コンテナーのプロセスのステータスのほか、TSM または Tableau Server の一部として実行している他のプロセスのステータスが表示されます。
    
    コンテナー プロセスに含まれる個々のマイクロサービスのステータスを表示することはできませんが、コンテナー プロセスのステータスが \[アクティブ\] (緑色のチェック) の場合、含まれるマイクロサービスはいずれも想定どおりに実行しています。個々のマイクロサービスのステータスを表示するには、TSM コマンド ラインを使用してください。
    
    **注**: コンテナー プロセスのステータスは、以前の Tableau Server のステータス ページには表示されません。2 つのステータス ページとその違いの詳細については、[サーバー プロセス ステータスの表示](https://help.tableau.com/v0.0/server-linux/ja-jp/service_viewstatus.htm)を参照してください。

TSM コマンド ラインからマイクロサービス コンテナー ステータスを表示するには、次を実行します。

1. 最初のノード (TSM がインストールされているノード) で管理者としてコマンド プロンプトを開きます。
2. 次のコマンドを実行します。
    
    `tsm status -v`
    
    コマンドからの出力に、コンテナー サービスとそれに含まれるマイクロサービスのステータスが次のように表示されます。
    
    node1: TABLEAUSVR01
    Status: RUNNING
    'Tableau Server Gateway 0' is running.
    'Tableau Server Application Server 0' is running.
    'Tableau Server Interactive Microservice Container 0' is running.
        'MessageBus Microservice 0' is running.
        'Relationship Query Microservice 0' is running.
    'Tableau Server VizQL Server 0' is running.
    'Tableau Server VizQL Server 1' is running.
    'Tableau Server VizQL Server 2' is running.
    'Tableau Server VizQL Server 3' is running.
    'Tableau Server Cache Server 0' is running.
    'Tableau Server Cache Server 1' is running.
    'Tableau Server Coordination Service 0' is running.
    'Tableau Server Cluster Controller 0' is running.
    'Tableau Server Search And Browse 0' is running.
    'Tableau Server Backgrounder 0' is running.
    'Tableau Server Backgrounder 1' is running.
    'Tableau Server Non-Interactive Microservice Container 0' is running.
         'Relationship Ingestor Microservice 0' is running.
         'External Content Provider Microservice 0' is running.
         'Flow Provider Microservice 0' is running.
         'Content Provider Microservice 0' is running.
    'Tableau Server Data Server 0' is running.
    'Tableau Server Data Server 1' is running.
    'Tableau Server Data Engine 0' is running.
    'Tableau Server File Store 0' is running.
    'Tableau Server Repository 0' is running (Active Repository).
    'Tableau Server Tableau Prep Conductor 0' is running.
    'Tableau Server Elastic Server 0' is running.
    'Tableau Server Ask Data 0' is running.
    'Tableau Server Administration Agent 0' is running.
    'Tableau Server Administration Controller 0' is running.
    'Tableau Server Service Manager 0' is running.
    'Tableau Server License Manager 0' is running.
    'Tableau Server Client File Service 0' is running.
    'Tableau Server Database Maintenance 0' is stopped.
    'Tableau Server Backup/Restore 0' is stopped.
    'Tableau Server Site Import/Export 0' is stopped.
    'Tableau Server SAML Service 0' is stopped.
    c:\\Program Files\\Tableau\\Tableau Server\\packages\\scripts.near.18.1216.1859>