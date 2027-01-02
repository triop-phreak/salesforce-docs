---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 45f95070c04881629a1fc7814722b1279c6dab0cc518cfba2cd21b251b5a41b0
title: tsm start
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/cli_start_tsm.md
canonical_url: https://help.tableau.com/current/server/ja-jp/cli_start_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f0ffb180816fafc3a902b9da412442f2d60ea00757c3d731d5a08a7791ad0cb4
description: Reference for the tsm start command to start Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# tsm start

`tsm start` コマンドを使用して Tableau Server を起動できます。サーバーが既に実行されている場合、このコマンドは何も実行しません。

### シノプシス

`tsm start [option][global options]`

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