---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 25f54bab9e1e21602a1b3e351469d8fd98fd808020439ad7cac82a34ac37a86b
title: RMT サーバーのサービス中断のトラブルシューティング
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/rmt-troubleshoot-rmt-service-interruptions.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/rmt-troubleshoot-rmt-service-interruptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 73c47ffcec7554e9c5ed931c8fad7df21212ad81ec08894c788d9c3a5f6f618e
description: Troubleshoot RMT Server service interruptions caused by non-compliant accounts.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# RMT サーバーのサービス中断のトラブルシューティング

RMT サーバーの定期的な停止によって、サービスが中断する場合があります。これは、ほとんどの場合、Resource Monitoring Tool が内部の IT ポリシーに準拠していないサービス アカウントで構成されていることが原因です。多くの IT 部門は自動化ツールを採用しており、このツールを使って、標準に準拠していないと見なされるアカウントやサービス中断の原因となっているアカウントの権限を取り消します。

**一時的な解決策:** `rmtadmin start -master`.を実行して RMT サーバーを再起動します。

**長期的な解決策:** 内部ガバナンス ポリシーに準拠したアカウントで実行するように Resource Monitoring Tool を構成するか (推奨)、IT 部門と協力してポリシーから例外を取得します。

## 実行可能なユーザー

構成とデータベースに変更を加えるには、そのマシンの管理者であり、かつ Resource Monitoring Tool 管理者である必要があります。