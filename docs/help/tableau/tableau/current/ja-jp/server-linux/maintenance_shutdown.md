---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 995b608c8791c572f6b2bff832e5384a714ee0d13839c305eafc44062743a0df
title: Tableau Server PC の停止または再起動
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/maintenance_shutdown.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/maintenance_shutdown.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c52e61d206b686804e912a6e46f16e8288166e656b248c7f64eb371a4e4c4dba
description: Stop or restart the computer running Tableau Server safely.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server PC の停止または再起動

ベスト プラクティスとして、Tableau Server を実行中の PC を停止または再起動する際は、その前に Tableau Server を_必ず_ 停止してください。これは、仮想マシン (VM) や専用ハードウェアで Tableau を実行している場合にも当てはまります。Tableau Server を停止せずに PC を停止することが決してないようにしてください。Tableau を実行したまま PC をシャットダウンすると、Tableau Server の再起動時に問題が発生する可能性があり、予期しない結果が生じることもあります。

安全のため、システムをシャットダウンするスクリプト プロセスを使用する場合、または PC を手動でシャットダウンする場合のいずれも、次の手順に従ってください。

1. Tableau Server を停止します。
    
    これを実行するには、コマンド ラインで `[tsm stop](https://help.tableau.com/current/server-linux/ja-jp/cli_stop_tsm.htm)` コマンドを使用するか、TSM Web UI で \[Tableau Server が実行中です\] をクリックして \[Tableau Server の停止\] を選択します。
    
    **注:** 一部の TSM プロセスは Tableau Server の停止後も引き続き実行されます。これは正常であるため、引き続き PC を停止できます。これらの実行中のサービスは、PC のシャットダウン時に自動的に停止するように設計されています。
2. Tableau が停止したら、PC を停止します。
3. 準備ができたら、PC を再起動します。これは、計画されたメンテナンスの完了後、または一定期間のダウンタイムを確保するために PC をオフのままにした後で行われる場合があります。
4. Tableau Server を起動します。
    
    これを実行するには、コマンド ラインで `[tsm start](https://help.tableau.com/current/server-linux/ja-jp/cli_start_tsm.htm)` コマンドを使用するか、TSM Web UI で \[Tableau Server が停止しています\] をクリックして \[Tableau Server の起動\] を選択します。
    
    TSM は PC の起動時に自動的に起動するため、Tableau Server が停止していても tsm コマンドを実行できます。