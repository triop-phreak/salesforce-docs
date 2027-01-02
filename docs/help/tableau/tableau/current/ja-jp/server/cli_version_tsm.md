---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 897f31131d9e8ecdcb9dba34cc083722494e7194ba2bbbc37eca71d8cfb69518
title: tsm version
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/cli_version_tsm.md
canonical_url: https://help.tableau.com/current/server/ja-jp/cli_version_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 91552f364d27b0e02e661b85bb8c43e9c67d2be3605cfdbb0fa33e7b63001f5c
description: Reference for the tsm version command to get the versions of TSM and Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# tsm version

`tsm version` コマンドを使用して、TSM および Tableau Server のバージョンを取得できます。

### シノプシス

`tsm version [global options]`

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