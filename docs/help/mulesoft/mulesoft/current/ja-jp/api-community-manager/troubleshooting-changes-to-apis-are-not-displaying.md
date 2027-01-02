---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3e676f84485d27a2e12e4a4186aaa9594ac10bab751a40509aed7ac6a1ba5d75
title: API への変更が表示されない
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-community-manager/troubleshooting-changes-to-apis-are-not-displaying.md
canonical_url: https://docs.mulesoft.com/jp/api-community-manager/troubleshooting-changes-to-apis-are-not-displaying
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 041cbdd006c2c832c44adaa81304c7060ef3b813f9178b59b619adda31d4ad96
description: MuleSoft Documentation Site
products:
  - API コミュニティマネージャー
latest: true
---
# API への変更が表示されない

API への変更が直後に表示されない場合は、キャッシュを更新すれば表示されます。

1. Salesforce 組織にログインします。
2. **\[設定\]**​ で、​**\[プラットフォームキャッシュ\]**​ をクリックします。
3. `ACMCache`​ パーティションをクリックします。
4. キャッシュが使用中の場合、​**\[キャッシュをクリア\]**​ ボタンが表示されます。
5. **\[Clear Cache (キャッシュをクリア)\]**​ をクリックします。