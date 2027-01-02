---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d973d438265f4e2dcbc1252c03e25d3e00935d85045589095826535ea81cdac9
title: Tableau Server のログ ファイル
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/rmt-admin-tableau-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9669251eefd5b3681be574f9138f077ff1374f963a91b4749a71ecf32415700f
description: Understand which Tableau Server log files the RMT Agent monitors.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Tableau Server のログ ファイル

Tableau Resource Monitoring Tool エージェントは、Tableau ログ ファイルをほぼリアルタイムで監視し、ログ メッセージを RMT サーバーに送信して処理およびレポートを行います。

以下は、監視される特定の Tableau ログ ファイルのリストです。

すべてのディレクトリ パスが、Tableau Server のデータ ディレクトリに関連します。既定では、次の場所にあります。`%PROGRAMDATA%\Tableau\Tableau Server\data\tabsvc`

| ディレクトリ | ファイル名 |
| --- | --- |
| `logs\backgrounder` | `backgrounder-*.log` |
| `logs\httpd` | `*.log` |
| `logs\vizportal` | `vizportal-*.log` |
| `logs\dataserver` | `dataserver_*.txt` |
| `logs\vizqlserver` | `vizqlserver_*.txt` |