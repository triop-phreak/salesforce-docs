---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8ad34b136810e563b2cb72504d87d8cb7a68508d1426291399c13011e3808b8c
title: tsm register
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/cli_register_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/cli_register_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 685d1f59c71d49434c7febbf6a44b75f30b4e178c611462a0ca8e32b5b0ff339
description: Reference for the tsm register command to register Tableau Server using a registration file.
---
[メイン コンテンツに進む](#main-content)

# tsm register

`tsm register` コマンドを使用して、Tableau Server を登録します。このコマンドでは、登録ファイル テンプレートを表示したり (`--template` オプションを使用)、完了した登録ファイルへのパスを入力したり (`--file` オプションを使用) することができます。`tsm register` コマンドを呼び出す場合は、これらの 2 つのオプションのいずれかを使用する必要があります。

### シノプシス

`tsm register --template | --file <registration-filename> [global options]`

### オプション

\--file <registration-filename>

必須。

登録データが含まれるファイルへのパス。

\--template

必須。

登録ファイル テンプレートを表示します。

### 登録フィールド

登録ファイルには、次のフィールドが含まれます。

`first_name`

Tableau Server を登録するユーザーの名。

`last_name`

Tableau Server を登録するユーザーの姓。

`phone`

この登録の連絡先担当者の電話番号。

`email`

この登録の連絡先担当者のメール アドレス。

`company`

Tableau Server を登録する組織の名前。

`industry`

組織の業界。

`company_employees`

組織の従業員数。

`department`

組織内で Tableau Server を登録するユーザーの部門。

`title`

Tableau Server を登録するユーザーの役職。

`city`

組織または登録する個人が存在する市区町村。

`state`

組織または登録する個人が存在する都道府県。

`zip`

組織または登録する個人が存在する場所の郵便番号。

`country`

組織または登録する個人が存在する国。

`opt_in`

Tableau からのマーケティングに関するお知らせを受信するための設定を示します。多くの国では、既定値は `false` に設定されています。国固有の法律によって、このフィールドの既定値が影響を受ける可能性があります。詳細については、Salesforce Web サイトの「[プライバシー情報](https://www.salesforce.com/ap/company/privacy/)」を参照してください。

`eula`

エンド ユーザー ライセンス契約 (EULA) への同意を確認します。既定値は `accept` です。Tableau Server を使用するには、EULA に同意する必要があります。同意しない場合、Tableau Server を実行できません。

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