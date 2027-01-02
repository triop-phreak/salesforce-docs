---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b20358402b0e68c699e4b84537b277135d0456f620320fee1dbfd051d61bd7db
title: tsm logout
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/cli_logout.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/cli_logout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 63801565ff2d2abb48cbd8aeb228cb2e70ddb1de136120011a55d04605583863
description: Reference for the tsm logout command to log out of Tableau Services Manager.
---
[メイン コンテンツに進む](#main-content)

# tsm logout

`tsm logout` コマンドを使用して、Tableau サービス マネージャー (TSM) をログアウトできます。

### シノプシス

`tsm logout [global options]`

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

このフラグは、TSM コントローラーで自己署名証明書を信頼するために使用します。証明書の信頼および CLI 接続の詳細については、[TSM クライアントの接続](https://help.tableau.com/v0.0/server-linux/ja-jp/tsm_overview.htm#Connecti)を参照してください。

\-u, --username <user>

アクティブなセッションがない場合は、必要に応じて `-p` または `--password` と一緒に使用します。

ユーザー アカウントを指定します。このオプションが含まれていない場合は、コマンドがサインインに使用した認証資格情報を使用して実行されています。