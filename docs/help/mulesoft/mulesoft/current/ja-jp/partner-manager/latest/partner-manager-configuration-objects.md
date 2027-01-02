---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 314489a134b6e7fdbd4dea6003da842e9f9344965d27756eb07e3ec52d75a418
title: メッセージフローのコンポーネント
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/partner-manager-configuration-objects.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/partner-manager-configuration-objects
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f5fb8fb4bc0457dd36cde72585c5b7a62515493f7b6986fea545c242173bf521
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# メッセージフローのコンポーネント

パートナーのメッセージフローは、エンドツーエンドの B2B メッセージ処理を実行する設定オブジェクトから構成されます。

- [パートナー識別子](https://docs.mulesoft.com/jp/partner-manager/latest/partner-manager-identifiers)
    
    X12 ISA 識別子、GS 識別子、AS2 識別子などの識別子を送信および受信します。
- [受信および送信エンドポイント](https://docs.mulesoft.com/jp/partner-manager/latest/endpoints)
    
    標準トランスポートプロトコルを使用して、送信元メッセージを受信または変換済みメッセージを送信します。
- [送信元および送信先メッセージ種別](https://docs.mulesoft.com/jp/partner-manager/latest/partner-manager-create-message-type)
    
    受信したメッセージとバックエンドに送信される変換済みメッセージの構造を定義する設定です。
- [マップ](https://docs.mulesoft.com/jp/partner-manager/latest/partner-manager-maps)
    
    インバウンド EDI トランザクションをバックエンドアプリケーション形式に変換したり、バックエンドからのアウトバウンドトランザクションを EDI 形式に変換したりする DataWeave 変換マップ。