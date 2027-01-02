---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e394731c1771807b1afd941c504217d6e06df2463e8defdcbf4f67dcfe2de5f6
title: メッセージフローの削除
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/delete-message-flows.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/delete-message-flows
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fb63fb4dbd638a658b5025856b688fa1de74b16be3f3f8c9a62792918b6285da
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# メッセージフローの削除

たとえばパートナーとの関係が変わった場合など、当初の目的を果たさなくなったメッセージフローを削除できます。任意の環境からメッセージフローを削除できます。

メッセージフローを削除すると、フローが自動的にアンデプロイされます。

メッセージフローを削除する手順は、次のとおりです。

1. サイドバーで、​**\[Message Flows (メッセージフロー)\]**​ を選択します。
2. 削除するメッセージフローを選択し、画面の右上にある ​**\[Delete (削除)\]**​ をクリックします。

トランスミッションを送信したメッセージフローがその後削除されても、そのトランスミッションの記録が ​**\[Activity (アクティビティ)\]**​ ページから削除されることはありません。保存されたペイロード (元の B2B メッセージなど)、TA1 肯定応答、変換されたペイロードなどへのリンクは引き続き機能します。

## [](#関連情報)関連情報

- [メッセージフローのアンデプロイ](https://docs.mulesoft.com/jp/partner-manager/latest/undeploy-message-flows)