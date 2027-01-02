---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7c98870e6c92c3a59134bcbde31d420a510a67835f623aa14ee52d85ead46af2
title: tsm email
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/cli_email.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/cli_email.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7a5a7836fb6c5d617e22eba74c3a25e09ab1b2e34715b12870f63a47f4c6a2da
description: Reference for the tsm email command to view and test the Tableau Server SMTP configuration.
---
[メイン コンテンツに進む](#main-content)

# tsm email

`tsm email` コマンドを使用して、SMTP の構成を表示およびテストします。

SMTP の構成の詳細については、[SMTP セットアップの構成](https://help.tableau.com/current/server-linux/ja-jp/config_smtp.htm)を参照してください。

## tsm email test-smtp-connection

STMP 接続をテストするには、このコマンドを実行します。実行すると、TSM は Tableau Server 用に構成した SMTP サーバーとの接続の確立を試行します。TSM は、接続状態と SMTP 構成の詳細も返します。

場合によっては、コマンドは誤検知ステータスを返します。たとえば、Postfix SMTP サーバーが TLS を要求するように設定されていても、Tableau Server が TLS 用に構成されていない場合、接続が確立され、TSM は正常な接続を報告します。ただし、このシナリオでは、TSM が接続された後、Postfix は 実際に電子メール メッセージを拒否します。

### シノプシス

`tsm email test-smtp-connection [global options]`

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