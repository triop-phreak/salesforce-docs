---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b459931fcdefb7db9fa723a8083c21205c5d069ce2a2d7ec92794c8ad7cba37a
title: ゲストユーザーにパブリッシュ済みの API バージョンが表示されない
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-community-manager/troubleshooting-guest-users-not-seeing-published-api-versions.md
canonical_url: https://docs.mulesoft.com/jp/api-community-manager/troubleshooting-guest-users-not-seeing-published-api-versions
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 83420e542c758313f405e05a022000c8d34169bebfa21d8adbd24c270ce9480a
description: MuleSoft Documentation Site
products:
  - API コミュニティマネージャー
latest: true
---
# ゲストユーザーにパブリッシュ済みの API バージョンが表示されない

全員に表示されるように設定したパブリッシュ済みの API バージョンがゲストユーザーに表示されない場合は、次の手順に従います。

1. Salesforce の \[設定\] を開きます。
2. 共有ルールを開きます。
3. オブジェクト ​`CommunityApi`​ の共有ルールがスペースや大文字/小文字を含めてコミュニティ名と完全に一致することを確認します。