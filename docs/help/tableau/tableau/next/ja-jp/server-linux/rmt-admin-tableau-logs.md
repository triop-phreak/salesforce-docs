---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7da3fd73c158b2d800ae83f82c8b6edd219550d514b3f92fbf7c01f8f7e65dcc
title: Tableau Server のログ ファイル
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/rmt-admin-tableau-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 03879dcd5f40f11cb9af01e39f0ad0f673d23072db224f3490ed81002b1bb175
description: Understand which Tableau Server log files the RMT Agent monitors.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Tableau Server のログ ファイル

Tableau Resource Monitoring Tool エージェントは、Tableau ログ ファイルをほぼリアルタイムで監視し、ログ メッセージを RMT サーバーに送信して処理およびレポートを行います。

以下は、監視される特定の Tableau ログ ファイルのリストです。

すべてのディレクトリ パスが、Tableau Server のデータ ディレクトリに関連します。既定では、次の場所にあります。`/var/opt/tableau/tabrmt/data/tabsvc`

| ディレクトリ | ファイル名 |
| --- | --- |
| `logs\backgrounder` | `backgrounder-*.log` |
| `logs\httpd` | `*.log` |
| `logs\vizportal` | `vizportal-*.log` |
| `logs\dataserver` | `dataserver_*.txt` |
| `logs\vizqlserver` | `vizqlserver_*.txt` |