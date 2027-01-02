---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fb8d4d2d9703eb113777ebab547b2ba89389c80d9eabd29763567163c8306e84
title: tsm restart
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/cli_restart_tsm.md
canonical_url: https://help.tableau.com/current/server/ja-jp/cli_restart_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7bba70759bf3e2b9b8849a1a32a63c857b346b31f1e68d036dac3a2587a50491
description: Reference for the tsm restart command to stop and restart Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# tsm restart

`tsm restart` コマンドを使用して Tableau Server を再起動できます。このコマンドは、必要に応じてサーバーを停止してから、起動します。

### シノプシス

`tsm restart [global options]`

### オプション

\--request-timeout <timeout in seconds>

オプション。

コマンドが終了するまで指定した時間待機します。既定値は 1800 (30 分) です。

## グローバル オプション

\-h, --help

オプション。

コマンドのヘルプを表示します。

\-p, --password <password>

アクティブなセッションがない場合は、必要に応じて `-u` または `--username` と一緒に使用します。

`-u` または `--username` で指定されたユーザーのパスワードを指定します。

パスワードにスペースや特殊文字が含まれる場合、パスワードを引用符で囲みます。

`--password "my password"`

\-s, --server https://<hostname>:8850

オプション。

Tableau Services Manager で指定したアドレスを使用します。URL は `https` で始まる必要があります。また、ポート 8850 を含めるとともに、IP アドレスではなくサーバー名を使用します。例: `https://<tsm_hostname>:8850`。サーバーが指定されていない場合は、仮に `https://<localhost | dnsname>:8850` とします。

\--trust-admin-controller-cert

オプション。

このフラグは、TSM コントローラーで自己署名証明書を信頼するために使用します。証明書の信頼および CLI 接続の詳細については、[TSM クライアントの接続](https://help.tableau.com/current/server/ja-jp/tsm_overview.htm#Connecti)を参照してください。

\-u, --username <user>

アクティブなセッションがない場合は、必要に応じて `-p` または `--password` と一緒に使用します。

ユーザー アカウントを指定します。このオプションが含まれていない場合は、コマンドがサインインに使用した認証資格情報を使用して実行されています。