---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 50cc2914d73bd4152bbb4275620541e551333390e5adde26c35a82cb522d7a4a
title: Tableau サービス マネージャーのジョブ
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/tsm-jobs.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/tsm-jobs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 708963006dfc49137b3a2b05f306bff1344325bf8b4004d056256126c2bda6e2
description: Understand TSM jobs that configure and maintain Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# Tableau サービス マネージャーのジョブ

TSM ジョブは、Tableau Server の構成と保守に役立つ管理タスクです。これらのジョブは、Tableau サービス マネージャーによって実行されます。

主な TSM ジョブを次に示します。

- **クリーンアップ**: このジョブは、Tableau Server に cleanup コマンドが発行されたときに作成されます。cleanup コマンドによって古いログ ファイルと一時ファイルが削除されます。TSM CLI の cleanup コマンドに関する詳細については、[tsm maintenance](https://help.tableau.com/current/server-linux/ja-jp/cli_maintenance_tsm.htm#tsm-maintenance-cleanup)を参照してください。
- **展開**: このジョブは、Tableau Server に対して行う構成の更新を適用するために作成されます。TSM Web インターフェイスや TSM CLI を介して開始できます。TSM CLI コマンドの詳細については、[tsm pending-changes](https://help.tableau.com/current/server-linux/ja-jp/cli_pending-changes.htm)を参照してください。構成の更新例には、SSL の有効化、実行ユーザーの有効化、サーバー トポロジの変更などがあります。
    
    トポロジの変更が行われる回数と複雑さによっては、このジョブが前回の正常な実行よりも長くかかる可能性があります。たとえば、以前の変更がホット トポロジの変更であり、現在の変更が別の内容である場合、現在のジョブの方が前回の変更よりも完了までに時間がかかる可能性があります。
- **バックアップの生成**: このジョブは、Tableau Server に backup コマンドが発行されたときに作成されます。backup コマンドによって、Tableau データ (ファイル ストアとリポジトリ内のデータ) のバックアップ ファイルが作成されます。TSM CLI の backup コマンドに関する詳細については、[tsm maintenance backup](https://help.tableau.com/current/server-linux/ja-jp/cli_maintenance_tsm.htm#tsm)を参照してください。
    
    バックアップ ジョブの完了までに要する時間は、バックアップが必要なデータの量によって異なります。バックアップするデータの量が前回のジョブ実行時から増加した場合、ジョブの完了までの時間は前回と比べて長くなります。
- **Tableau Server の初期化**: このジョブは、インストール プロセス中に Tableau Server を初期化するために開始されます。TSM CLI コマンドの詳細については、[tsm initialize](https://help.tableau.com/current/server-linux/ja-jp/cli_initialize_tsm.htm)を参照してください。
- **復元**: このジョブは、Tableau Server に対して restore コマンドが発行されたときに作成されます。restore コマンドによって、Tableau Server データのバックアップ ファイルが復元されます。TSM CLI の restore コマンドに関する詳細については、[tsm maintenance](https://help.tableau.com/current/server-linux/ja-jp/cli_maintenance_tsm.htm#tsm-maintenance-restore)を参照してください。復元ジョブの完了までに要する時間は、バックアップ ファイルのサイズによって異なります。バックアップ ファイルが以前よりも大きい場合、復元ジョブの完了までにより長い時間がかかります。
- **サーバーの起動**: このジョブは、停止していたすべての Tableau Server プロセスを開始するために作成されます。TSM Web インターフェイスや TSM CLI を介して開始できます。TSM CLI コマンドの詳細については、[tsm start](https://help.tableau.com/current/server-linux/ja-jp/cli_start_tsm.htm)を参照してください。
- **サーバーの停止**: このジョブは、実行中のすべての Tableau Server プロセスを停止するために作成されます。TSM Web インターフェイスや TSM CLI を介して開始できます。TSM CLI コマンドの詳細については、[tsm stop](https://help.tableau.com/current/server-linux/ja-jp/cli_stop_tsm.htm)を参照してください。

## tsm ジョブのキャンセル

ジョブは、TSM Web インターフェイスや TSM CLI を使用してキャンセルできます。詳細については、[TSM ジョブのキャンセル](https://help.tableau.com/current/server-linux/ja-jp/tsm-jobs-cancel.htm)を参照してください。

## このセクションの他の記事