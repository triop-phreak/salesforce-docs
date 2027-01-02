---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9b73cefaa4879e85f695a9afd8b0418f7d25595225ce779e2f89fcd37fb8e400
title: Tableau Server の通知
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/perf_alerts.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/perf_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cd11dd8ea1c7bd85eef08ef7574d8bd818b62e47ec8f8d994e4c103dfd5089f4
description: Set up email notifications for disk space and process events on Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server の通知

サーバーのディスク容量が不足しつつある場合や、サーバー プロセスが停止または起動した場合に、通知メールを設定することができます。これらの状態は多くの場合、差し迫った問題があることを示します。

通知を送信するには、Tableau Server をメール サーバー (Simple Mail Transfer Protocol、SMTP サーバー) に接続できるようにする必要があります。SMTP サーバーは、アウトバウンド メール メッセージを送信できるサービスです (受信メールは処理しません)。通知を設定する前に、まず Tableau Server を構成して SMTP サーバーと通信する必要があります。詳細については、[SMTP セットアップの構成](https://help.tableau.com/v0.0/server/ja-jp/config_smtp.htm)を参照してください。

SMTP メール サーバーを構成すると、サーバーの健全性イベントの監視で通知を設定できます。詳細については、[サーバー イベント通知の構成](https://help.tableau.com/v0.0/server/ja-jp/email.htm)を参照してください。