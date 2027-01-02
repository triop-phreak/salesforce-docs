---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 87d208fd65a2c8a16e53bbb9d042cd5bda184286886d61aed6f237b9a8af2bd0
title: メッセージング テーブルのディスク使用量の警告のトラブルシューティング
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/rmt-troubleshoot-messaging-table-disk-usage-warning.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/rmt-troubleshoot-messaging-table-disk-usage-warning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c9e50c83864d03b82aa8afe76aa6dfaa05805bcd4eb40cd83a71a42bcc96774
description: Resolve RMT messaging table disk usage warnings.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# メッセージング テーブルのディスク使用量の警告のトラブルシューティング

まれに、`rmtadmin status` コマンドを実行した後に、コマンドラインにディスク使用量の状況に関する警告が表示される場合があります。

Internal RMT messaging tables total disk usage is now: <nn.nn> KB.

ディスク使用量が 4 GB の警告しきい値に達するかそれを超えると、メッセージが表示されます。

通常、データベースは不要なテーブルを自動的にクリーンアップしますが、この警告が表示された場合は、次の手順に従ってテーブルを手動でクリーンアップしてください。

1. RMT サーバーを停止します:
    
    rmtadmin stop
2. データベース サービスを開始します:
    
    rmtadmin start --db
3. 不要なテーブルをクリーンアップします。
    
    rmtadmin query "DROP SCHEMA hangfire CASCADE;" --outfile=drop\_hangfire\_schema\_output.zip --commit
4. RMT サーバーを起動します:
    
    rmtadmin start

## 実行可能なユーザー

必要なコマンドを実行するには、マシンの 管理者であり、Resource Monitoring Tool の管理者である必要があります。