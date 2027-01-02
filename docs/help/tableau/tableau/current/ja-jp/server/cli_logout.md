---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ab751a4bbad96f7441f4c3dd38425f3fdee4ba394e237fac87dff380fa8cf7cd
title: tsm logout
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/cli_logout.md
canonical_url: https://help.tableau.com/current/server/ja-jp/cli_logout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 764f44b35dedd920b7956956a192fce7e019dd3e06fc323f9fc0774896af904f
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