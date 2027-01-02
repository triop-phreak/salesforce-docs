---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6a84bf453ac47c67a80cca79d96a209328837d833f9ca49375a65a34ed70a2f1
title: SSL 証明書エラーのトラブルシューティング
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/rmt-troubleshoot-ssl-certificate.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/rmt-troubleshoot-ssl-certificate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a108837fa391ac42450b6acb04672b0989cb55330477bc0cfe6cf2921232861b
description: Troubleshoot SSL certificate errors in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# SSL 証明書エラーのトラブルシューティング

RMT サーバー構成にカスタム SSL 証明書の指紋を追加して、**\[Test Server Configuration (サーバー構成のテスト)\]** を選択しようとすると、次のエラーが表示されます。

_Certificate doesn't include accessible private key (証明書にアクセス可能な秘密キーが含まれていません)_

これは、秘密キーがプレーン テキストでエクスポートできず、Resource Monitoring Tool がアクセスできないためです。この問題を解決するには、次の手順を実行します。

1. **Windows 証明書マネージャー**を使用して、秘密キーがあることを確認します。
2. certreq.exe を使用して証明書を受け取った後、証明書が保存されたフォルダーから次のコマンドを実行します。
    
    `certreq -accept <name of certificate file>`

これにより問題が解決され、Resource Monitoring Tool で使用するカスタム SSL 証明書のサムプリントを追加できるようになります。

## 実行可能なユーザー

WMI クエリの問題をトラブルシューティングするには、マシンの管理者と Resource Monitoring Tool 管理者である必要があります。