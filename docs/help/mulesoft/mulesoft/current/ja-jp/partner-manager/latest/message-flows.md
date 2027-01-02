---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cb7bd3be6f6667254703280e10897e3d28a13cb02aabf296326c38473f882685
title: メッセージフローの設定と管理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/message-flows.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/message-flows
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 671fb0fdb29e02f893ff3e717cf290d491eb3ecbcb670e701c5ca35e9e677417
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# メッセージフローの設定と管理

メッセージフローとは、メッセージがその送信元から DataWeave 変換マップを通じてその送信先に至るパスです。自社のシステムとパートナー間のメッセージを送信および受信するメッセージフローをセットアップします。

Anypoint Partner Manager のメッセージフローは、エンドポイント、メッセージ種別、識別子、マッピングなどのオブジェクトから構成されます。Partner Manager のメッセージフレームワークは、設定オブジェクトを下図のように使用して、送信元から送信先へのビジネストランザクションの処理を調整します。

![送信元エンドポイントから送信先エンドポイントへのメッセージフローを示しているフローチャート](/mulesoft/current/ja-jp/partner-manager/latest/_images/pm-message-flow.png)

メッセージフローは、次のいずれかのコンテキストで作成できます。

- Inbound (インバウンド)
    
    インバウンドメッセージフローはパートナーからメッセージを受信し、内部アプリケーションメッセージ形式に変換して、変換されたメッセージをバックエンドシステムに送信します。
    
    詳細は、​[「インバウンドメッセージフロー」](https://docs.mulesoft.com/jp/partner-manager/latest/inbound-message-flows)​を参照してください。
- Outbound
    
    アウトバウンドメッセージフローは、バックエンドアプリケーションからメッセージを受信し、メッセージをパートナーのメッセージ形式に変換して、EDI メッセージをパートナーに送信します。
    
    詳細は、​[「アウトバウンドメッセージフロー」](https://docs.mulesoft.com/jp/partner-manager/latest/outbound-message-flows)​を参照してください。

## [](#関連情報)関連情報

- [インバウンドメッセージフローの作成](https://docs.mulesoft.com/jp/partner-manager/latest/create-inbound-message-flow)
- [アウトバウンドメッセージフローの作成](https://docs.mulesoft.com/jp/partner-manager/latest/create-outbound-message-flow)