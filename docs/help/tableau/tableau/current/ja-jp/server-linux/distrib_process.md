---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: df054aed14d504bc29e18791a8ee5492585edc87c1e02c54b20088db9bf30b5c
title: サーバー プロセスの制限
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/distrib_process.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/distrib_process.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 812f8aa1c5d0ebc671205bb93f414b86e65a619a5ae2c7cbd5f21c7c4d2b9084
description: Change server process instance limits using the service.max_procs configuration option.
---
[メイン コンテンツに進む](#main-content)

# サーバー プロセスの制限

Tableau Server のプロセスを再構成する場合は、プロセス インスタンスの数を増やすことができる量に制限があります。既定では、制限は 8 に設定されています。お使いのマシンに十分な RAM および CPU コアがあり、この制限を超えて使用する場合、`service.max_procs` 構成オプションを使用して制限を変更できます。Tableau では、プロセス インスタンスごとに、プロセスを実行するマシンに 1 GB の RAM および 1 論理 CPU コア以上を確保することをお勧めします。

使用可能な最大プロセス数を変更するには、次の手順を行います。

1. 次のコマンドを入力します。ここで、`number` は許可するプロセス インスタンスの最大数です。
    
    `tsm configuration set -k service.max_procs -v <number>`
    
    例は次のとおりです。
    
    `tsm configuration set -k service.max_procs -v 10`
2. 次のように入力します。
    
    `tsm pending-changes apply`
    
    保留中の変更にサーバーの再起動が必要な場合は、`pending-changes apply` コマンドの実行時に、再起動が行われることを知らせるメッセージが表示されます。このメッセージはサーバーが停止していても表示されますが、その場合には再起動は行われません。`--ignore-prompt` オプションを使用してメッセージが表示されないようにできますが、そのようにしても再起動に関する動作が変わることはありません。変更に再起動が必要ない場合は、メッセージなしで変更が適用されます。詳細については、[tsm pending-changes apply](https://help.tableau.com/current/server-linux/ja-jp/cli_pending-changes.htm#pending-changes-apply)を参照してください。