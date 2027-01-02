---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2ad21e4c24d75a88eb92ec544985af7252e701a176abbbcb0e984583389087b1
title: サーバーへのサインインに関する問題のトラブルシューティング
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/sign_in_server_trouble.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/sign_in_server_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1b37cc7ddd2a5c01e2378bd76856eb86790289129e9925d319c5116e80e48d5f
description: Troubleshoot sign-in problems for TSM and Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# サーバーへのサインインに関する問題のトラブルシューティング

Tableau サービス マネージャー (TSM) と Tableau Server にはいくつかの異なるサインイン オプションがあります。

- **TSM** — TSM にサインインできない場合は、TSM がインストールされている PC に対して管理権限を持つユーザーの認証資格情報を使用していることを確認してください。Tableau Server 管理者の場合もありますが、そうでない場合もあります。この点は、サインイン先が Web UI か CLI かに関わらず適用されます。詳細については、「[Tableau サービス マネージャーの Web UI へのサインイン](https://help.tableau.com/current/server-linux/ja-jp/sign_in_tsm.htm)」を参照してください。
- **Tableau Server** —
    
    - 管理者: 管理者として Tableau Server にサインインしている場合、Tableau Server で管理者の役割を持つユーザーの認証資格情報を使用する必要があります。初めて Tableau をインストールする場合は最初の管理者を作成しますが、Tableau のインストールが完了すると、実行中には他のユーザーを管理者として追加できます。詳細については、[Tableau Server 管理者エリアへのサインイン](https://help.tableau.com/current/server-linux/ja-jp/sign_in_server_admin.htm)を参照してください。
    - 管理者以外のユーザー: ユーザーとして Tableau Server にサインインしている場合、Tableau Server に追加されているユーザーの認証資格情報を使用する必要があります。詳細については、[「Tableau Server または Tableau Cloud へのサインイン」](https://help.tableau.com/current/pro/desktop/ja-jp/sign_in_server.htm)を参照してください。
        
        **注:** 有効な認証資格情報を持つユーザーが Tableau Server にサインインできない場合、保留中の変更を適用していないノードを追加していないことを確認してください。保留中の新しいノードがある場合、Tableau Server にサインインできないことがあります。

## シナリオのトラブルシューティング