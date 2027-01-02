---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4bf0821b450024092f91ed9097a3d0c11b1ca4deedcab806a4c75ae26407a42d
title: tsm configuration
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/cli_configuration_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/cli_configuration_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b512608d8146b4ad59e0df89c3f4599a920fb1a76c52aa5cf7a8b0999b5e531f
description: Reference for tsm configuration commands to get, set, and update Tableau Server configuration keys.
---
[メイン コンテンツに進む](#main-content)

# tsm configuration

`tsm configuration` コマンドを使用して、構成キー値を取得、設定および更新できます。

## 「不明なキー」の応答

特定のコンフィギュレーション キーは、現在の値を取得しようとしたり、新しい値を設定しようとすると「不明なキー」の応答を返します。この場合は、正しい大文字と大文字設定を含め、キーのスペルが正しいことを確認します。値を変更するには、`tsm configuration set`コマンドの`--force-keys`オプションを使用します。変更可能な具体的な構成キーについては、[tsm configuration set のオプション](https://help.tableau.com/current/server-linux/ja-jp/cli_configuration-set_tsm.htm)を参照してください。

## "NULL" 値の応答

構成キーによっては特定の既定値を持つ場合がありますが、現在の値を取得しようとすると "NULL" 応答が返されます。これらのキーは、Tableau Server コードから派生した既定値を使用します。キーが [tsm configuration set のオプション](https://help.tableau.com/current/server-linux/ja-jp/cli_configuration-set_tsm.htm)に特定の既定値を持つキーとしてリストされていて、`tsm configuration get` コマンドが現在の値に対して "NULL" 値を返す場合、既定値は、Tableau Server を実行しているコードによって決定されます。キー値は `tsm configuration set` を使用して設定できます。ただし、値を変更する場合以外は、これを行う必要はありません。

- [tsm configuration get](#TSMGet)
- [tsm configuration list-dynamic-keys](#TSMListDynamicKeys)
- [tsm configuration set](#TSMSet)

## tsm configuration get

現在のサーバー構成とトポロジを表示します。

### シノプシス

`tsm configuration get --key <config.key> [global options]`

### オプション

\-k, --key

必須。

指定した構成キーの現在の値を取得します。

## tsm configuration list-dynamic-keys

(Tableau Server を再起動せずに) 動的に構成できるすべてのコンフィギュレーション キーを表示します。

### シノプシス

`tsm configuration list-dynamic-keys [global options]`

## tsm configuration set

サーバー構成またはトポロジを設定するか、インポートします。

スペースがない限り `<config.key>` と `<config_value>` を囲む引用符は任意で、この場合には引用符がキーまたは値を囲むように使用する必要があります。

**注:** 構成キーの値を設定後、`[tsm pending-changes apply](https://help.tableau.com/current/server-linux/ja-jp/cli_pending-changes.htm#pending-changes-apply)` を使用して保留中の構成の変更を適用する必要があります。適用するまでは、新しい値は Tableau で使用されない、または `tsm configuration get` コマンドの結果に表示されます。`tsm pending-changes list` を使用すると、保留中の変更を表示できます。詳細については、[tsm pending-changes](https://help.tableau.com/current/server-linux/ja-jp/cli_pending-changes.htm)を参照してください。

### シノプシス

`tsm configuration set --key <config.key> --value <config_value> [global options]`

### オプション

\-k,--key <config.key>

必須。

構成キー。

\-v,--value <config\_value>

必須。3 月のメンテナンス リリース (バージョン 2021.2.10、2021.3.9、2021.4.5) 以降、このオプションを含めない場合は、値の入力を求めるプロンプトが表示されます。

構成値。

\-d

オプション。

構成値を既定にリセットします。

\-frc, --force-keys

オプション。

キーが以前に存在しなかった場合も、強制的に構成に追加します。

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