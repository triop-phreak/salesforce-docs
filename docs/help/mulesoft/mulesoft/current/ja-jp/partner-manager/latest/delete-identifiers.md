---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9f073714b098a9ed6786b45fbe59614d782fd9783c77dfd14f8694df0ecc4258
title: 識別子の削除
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/delete-identifiers.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/delete-identifiers
source_site: docs.mulesoft.com
content_type: documentation
content_hash: eb5a34402fa4f5685580d907bb713f6d067f849b86775dcb06c92d06342d4f0b
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# 識別子の削除

X12 ISA、X12 GS、AS2、DUNS などの識別子を削除できます。

メッセージフローには最低 1 つの識別子が必要ですが、メッセージフローで使用されていない識別子は削除できます。

識別子を削除する前に、以下の点に注意してください。

- メッセージフローで使用されているエンドポイントは削除できません。
- 既存のホストまたはパートナーの識別子を削除すると、関連付けられたパートナーへの B2B メッセージの識別およびルーティングに影響があります。
- 識別子を別の識別子に置き換える必要がある場合は、必要な値と修飾子種別を記録してください。

## [](#手順)手順

1. サイドバーで ​**\[Partners (パートナー)\]**​ を選択します。
2. 削除する識別子を含むパートナーを選択します。
3. **\[Identifiers (識別子)\]**​ の行で、削除する識別子にマウスポインターを置いて、ごみ箱アイコンをクリックします。

## [](#関連情報)関連情報

- [送信者および受信者識別子](https://docs.mulesoft.com/jp/partner-manager/latest/partner-manager-identifiers)