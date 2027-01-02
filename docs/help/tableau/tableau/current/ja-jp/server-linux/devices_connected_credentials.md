---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2d07728fb9c8b68805763b6b1049f4c4d9765914491c0ff4e7cfe223c97a3c14
title: 自動クライアント認証を無効にする
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/devices_connected_credentials.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/devices_connected_credentials.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2097c059b2c83db44959191f63b1536b76c981a241a23463b90d24bd4d8fd393
description: Disable automatic client authentication so connected clients and PATs must sign in again.
products:
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# 自動クライアント認証を無効にする

Tableau に接続されたクライアント (Tableau Desktop、Tableau Mobile、Tableau Prep Builder など) および個人用アクセス トークン (PAT) が Tableau Server に正常にサインインすると、それ以降は自動的に認証されます。接続されたクライアント セッションと PAT は両方とも、更新トークンで管理されます。

既定では、 更新トークンは 1 年経過後にリセットされます。更新トークンが 14 日間使用されなかった場合、有効期限切れになります。サーバー管理者者は、`refresh_token.absolute_expiry_in_seconds` および `refresh_token.idle_expiry_in_seconds` オプションを設定して、これらの値を変更できます。[tsm configuration set のオプション](https://help.tableau.com/current/server-linux/ja-jp/cli_configuration-set_tsm.htm)を参照してください。

Tableau Server 管理者は、接続されたクライアントの 自動認証を無効にすることもできます。この場合、セッションの有効期限は、Web 作成セッションを管理する Tableau Server セッションの動作によってのみ管理されます。[9.セッション存続時間設定の検証](https://help.tableau.com/current/server-linux/ja-jp/security_harden.htm#9.) を参照してください。[9.セッション存続時間設定の検証](https://help.tableau.com/current/server-linux/ja-jp/security_harden.htm#9.)を参照してください。Web 作成セッションは「接続されたクライアント」とは見なされず、 更新トークンは使用されません。

Tableau Serverからすべてのクライアントを直ちに切断し、ユーザーが接続するたびに毎回サインインを要求するには:

1. Tableau Server にサーバー管理者としてサインインします。
2. サイト メニューで、\[すべてのサイトを管理\]、\[設定\] > \[全般\] の順にクリックします。
3. \[接続されたクライアント\] の下の \[クライアントに Tableau Server への自動接続を許可する\] チェックボックスをオフにします。
4. ページの上部または下部にある \[保存\] ボタンをクリックします。

**注:** 上記の設定は接続されたクライアントのみに適用され、PAT の作成と適用には影響しません。