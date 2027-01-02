---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9cab40f4aa8afe22087de603a8673dcc2e1d53c0ff9cdce984b2ad4ad8bb6061
title: Tableau Server で OpenID Connect 用に IdP を変更する
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/openid_auth_changing_idp.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/openid_auth_changing_idp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f2c992f9e6daa3cf8c0288343074b8d4e9dbf0deb17737d7f96410bded0f77fb
description: Change the identity provider (IdP) for OpenID Connect on Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server で OpenID Connect 用に IdP を変更する

このトピックでは、OpenID Connect を使用するように Tableau Server を設定している場合の、アイデンティティ プロバイダー (IdP) の変更の詳細を提供します。

## プロバイダーの変更

Tableau Server が使用するよう構成されている IdP を変更するよう決定することができます。これを実行するには、最初の IdP の構成に使用した手順に従い、アカウントを確立、カスタマ ID およびシークレットを取得、その情報を使用して Tableau Server を構成、IdP に Tableau Server 用のリダイレクト URL を提供します。詳細については、[OpenID Connect に対応するように Tableau Server を構成する](https://help.tableau.com/v0.0/server-linux/ja-jp/openid_auth_server_config.htm)を参照してください。

### ユーザー識別子のリセット

ただし、追加のステップも実行する必要があります。既に Tableau Server ユーザーに関連付けられているユーザー識別子 (`sub` 値またはクレーム) をクリアする必要があります。新しい IdP は、各ユーザーに対して異なる `sub` 値を持っています。ユーザーが新しい IdP を使用してサインインしたときに Tableau Server が新しい `sub` 値を保存できるよう、既存の値をクリアする必要があります。

ユーザーの sub 値をクリアするには、`tabcmd reset_openid_sub` コマンドを使用します。次の例のように、個々のユーザーの `sub` 値をリセット (クリア) できます。

`tabcmd reset_openid_sub --target-username jsmith`

次のコマンドを使用してすべてのユーザーの sub 値をクリアすることもできます。

`tabcmd reset_openid_sub --all`

**注:** [アイデンティティ プール](https://help.tableau.com/v0.0/server-linux/ja-jp/identity_pools.htm)のメンバーのユーザー識別子をクリアすることはできません。