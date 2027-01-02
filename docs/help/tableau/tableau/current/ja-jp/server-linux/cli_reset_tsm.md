---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f34fe96a47d8ff82d210cfd27d3d1e2fd76bcdf0b2ab5bc19965126347a6802c
title: tsm reset
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/cli_reset_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/cli_reset_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 802f0f8bb3bb19a228626da4a26900aa4638d8f8cf2773ca22645f624cb6a1dd
description: Reference for the tsm reset command to clear the initial admin user before creating a new one.
---
[メイン コンテンツに進む](#main-content)

# tsm reset

`tsm reset` コマンドを使用して、初期管理ユーザーをクリアします。それにより新しい初期管理ユーザーを入力できるようになります。`tsm reset` の実行後、`tabcmd [initialuser](https://help.tableau.com/current/server-linux/ja-jp/tabcmd_cmd.htm#initialu)` コマンドを再実行して新しい初期管理ユーザーを作成する必要があります。新しい名前を以前の管理ユーザーと同じユーザー名にすることはできません。

既存の初期管理ユーザーを使用するには、次の手順を実行します。

1. `tsm reset` 実行して、既存の初期管理ユーザーをリセットします。
2. `tabcmd initialuser` を実行して、新しい初期管理ユーザーを作成します。
3. `tsm reset` 実行して、その新しい管理ユーザーをリセットします。
4. `tabcmd initialuser` 実行して、元の初期管理ユーザーを作成し直します。

組織で Tableau アイデンティティ ストアの Active Directory または LDAP を使用している場合は、指定したアカウントとパスワードがディレクトリ内のアカウントと一致する必要があります。

### シノプシス

`tsm reset[option] [global options]`

### オプション

\-d,--delete-all-sessions

オプション。

サーバーがリセットされるときに、すべてのアクティブなユーザー セッションを削除します。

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