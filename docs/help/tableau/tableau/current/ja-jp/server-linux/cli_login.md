---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 81f56b04491702f35e3fe01dff534fb861d3721c301f12d52e2d7cbc6747a2e4
title: tsm login
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/cli_login.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/cli_login.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 78f6729d4e876246f710ab8e41b13fb7e509d96ddb277ac49418e2ccf7e3235c
description: Reference for the tsm login command to log in to Tableau Services Manager from a remote node.
---
[メイン コンテンツに進む](#main-content)

# tsm login

リモート ノードから Tableau サービス マネージャーにログインするには、`tsm login` コマンドを使用します。

TSM 承認グループのメンバーとしてログインしているアカウントの場合、tsm CLI をローカルで実行する際にコマンドを実行するために認証資格情報を指定する必要はありません。詳細については、[tsm CLI での認証](https://help.tableau.com/current/server-linux/ja-jp/tsm.htm#Authenti)を参照してください。

### シノプシス

`tsm login [global options]`

## グローバル オプション

\-h, --help

オプション。

コマンドのヘルプを表示します。

\-p, --password <password>

アクティブなセッションがない場合は、必要に応じて `-u` または `--username` と一緒に使用します。

`-u` または `--username` で指定されたユーザーのパスワードを指定します。

パスワードにスペースや特殊文字が含まれる場合、パスワードを引用符で囲みます。

`--password 'my password'`

\-s, --server https://<hostname>:8850

オプション。

Tableau Services Manager で指定したアドレスを使用します。URL は `https` で始まる必要があります。また、ポート 8850 を含めるとともに、IP アドレスではなくサーバー名を使用します。例: `https://<tsm_hostname>:8850`。サーバーが指定されていない場合は、仮に `https://<localhost | dnsname>:8850` とします。

\--trust-admin-controller-cert

オプション。

このフラグは、TSM コントローラーで自己署名証明書を信頼するために使用します。証明書の信頼および CLI 接続の詳細については、[TSM クライアントの接続](https://help.tableau.com/current/server-linux/ja-jp/tsm_overview.htm#Connecti)を参照してください。

\-u, --username <user>

アクティブなセッションがない場合は、必要に応じて `-p` または `--password` と一緒に使用します。

ユーザー アカウントを指定します。このオプションが含まれていない場合は、コマンドがサインインに使用した認証資格情報を使用して実行されています。