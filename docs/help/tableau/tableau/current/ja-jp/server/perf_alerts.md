---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f9b9e670311fc8997159b6b708e6340a1568589141595744db6876a825325cd4
title: Tableau Server の通知
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/perf_alerts.md
canonical_url: https://help.tableau.com/current/server/ja-jp/perf_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd1081caa25ecde0b0dad82d5d812f5215a7320a2c0155504d5d1afe70f2870d
description: Set up email notifications for disk space and process events on Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server の通知

サーバーのディスク容量が不足しつつある場合や、サーバー プロセスが停止または起動した場合に、通知メールを設定することができます。これらの状態は多くの場合、差し迫った問題があることを示します。

通知を送信するには、Tableau Server をメール サーバー (Simple Mail Transfer Protocol、SMTP サーバー) に接続できるようにする必要があります。SMTP サーバーは、アウトバウンド メール メッセージを送信できるサービスです (受信メールは処理しません)。通知を設定する前に、まず Tableau Server を構成して SMTP サーバーと通信する必要があります。詳細については、[SMTP セットアップの構成](https://help.tableau.com/current/server/ja-jp/config_smtp.htm)を参照してください。

SMTP メール サーバーを構成すると、サーバーの健全性イベントの監視で通知を設定できます。詳細については、[サーバー イベント通知の構成](https://help.tableau.com/current/server/ja-jp/email.htm)を参照してください。