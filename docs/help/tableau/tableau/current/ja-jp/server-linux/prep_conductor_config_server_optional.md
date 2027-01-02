---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 63baefd00a2a193a8ce8790c10bb105c4573e001d54074436c96c5b92a2d6200
title: 手順 5 - オプションのサーバー構成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/prep_conductor_config_server_optional.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/prep_conductor_config_server_optional.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 457c5025a2246cb1ea0fe564614d794f326fac4ba4f3d070212151f091899d26
description: Configure optional Tableau Server settings for flow timeouts and suspended tasks.
products:
  - Tableau Prep
  - Tableau Data Management
---
[メイン コンテンツに進む](#main-content)

# 手順 5 - オプションのサーバー構成

このトピックで説明するオプションは、Tableau Server でのフローのパブリッシュやフローのスケジュールを有効化するために必須というわけではありません。これらを使用すると、要件に応じた環境のカスタマイズができます。

## フローのタイムアウト期間を設定する

フローを実行できる時間の上限を設定すると、後続タスクの実行が、停止しているタスクのために延期されないようにできます。次の 2 つの _tsm_ コマンドのオプションにより、フローのバックグラウンド タスクがキャンセルされるまでの、フロー タスクの実行可能時間が決まります。これらの 2 つのコマンドの組み合わせで、フロー タスクの合計タイムアウト値が決まります。

`backgrounder.default_timeout.run_flow` は、フロー実行タスクがキャンセルされるまでの秒数を設定します。

例:

`tsm configuration set -k backgrounder.default_timeout.run_flow -v <new value>`

`tsm pending-changes apply`

(既定値: 14400 秒または 4 時間)

`backgrounder.extra_timeout_in_seconds` コマンドは、`backgrounder.querylimit` の設定を超えてバックグラウンド ジョブがキャンセルされるまでの秒数を設定します。この設定により、停止したジョブが後続のジョブを保持しないようにします。設定は、`backgrounder.timeout_tasks` にリストされているプロセスに適用されます。

例:

`tsm configuration set -k backgrounder.extra_timeout_in_seconds -v <value>`

(既定値: 1800 秒または 30 分)

フローを実行しているサーバーで使用可能なリソースを確認してください。Tableau Prep Conductor の専用ノードを設けることをお勧めします。

## フロー タスクを中断するしきい値を設定する

既定では、フロー タスクが 5 回連続して失敗すると、中断されます。フロー タスクが中断される前に、失敗が可能な回数のしきい値を変更するには、次の tsm configuration set コマンドを使用します。

`tsm configuration set -k backgrounder.flow_failure_threshold_for_run_prevention -v <number>`

これにより、タスクが中断される前に必要となる、フロー タスクの連続失敗回数のしきい値が設定されます。これはサーバー全体の設定です。

### 実行可能なユーザー

Tableau Server 管理者は、サーバー構成を変更することができます。