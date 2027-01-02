---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0d2d40f7e8e67ac79b9dcae47d415225f44679002ea5ede8b3ef6567a72e6e87
title: 信頼できる認証のトラブルシューティング
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/trusted_auth_trouble.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/trusted_auth_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d37ccd27486210c0fe42e5964c703e8faca890f47b4bb1db2972aae87f2849c9
description: Troubleshoot common trusted authentication issues.
---
[メイン コンテンツに進む](#main-content)

# 信頼できる認証のトラブルシューティング

このセクションには、信頼できる認証を構成するときに発生する可能性のある一般的な問題とエラーが含まれています。

信頼できる認証のエラーの一般的な原因は、プロキシ サーバーまたはロード バランサーの設定ミスです。Tableau Server がリバース プロキシ サーバーまたはロード バランサーの背後で動作している場合は、「[リバース プロキシ サーバーやロード バランサーと連携させるための Tableau Server の設定](https://help.tableau.com/current/server-linux/ja-jp/proxy.htm#Configur)」および「[ロード バランサーの追加](https://help.tableau.com/current/server-linux/ja-jp/distrib_lb.htm)」を参照してください。

信頼できる認証情報が `/var/opt/tableau/tableau_server/data/tabsvc/logs/vizqlserver/vizql-*.log` に書き込まれます。

ロギング レベルを `info` から `debug` に上げるには、次のコマンドを実行します。

tsm configuration set -k vizqlserver.trustedticket.log\_level -v debug
tsm pending-changes apply

信頼できる認証展開をテストするには[信頼できる認証のテスト](https://help.tableau.com/current/server-linux/ja-jp/trusted_auth_testing.htm)を参照してください。

### 関連項目

特定のエラーのトラブルシューティングの詳細については、以下の「**このセクションの他の記事**」からアクセスできる次のトピックを参照してください。

Web サーバーによるチケットの要求

- Tableau Server から返されたチケットの値 -1
- HTTP 401 - 承認されていません
- HTTP 404 - ファイルが見つかりません
- 無効なユーザー (SharePoint または C#)

**閲覧者によるチケットの引き換え**

- 間違った IP アドレスからチケットを引き換えようとしています
- Cookie 制限エラー

複数の埋め込みビュー間の移動

- サーバーとの通信中にエラーが発生しました (403)

## このセクションの他の記事