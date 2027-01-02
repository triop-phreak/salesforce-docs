---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 05fcb82efbc05815b3ad2461b164de852ef89a2410de6643dedf50849b75e778
title: メッセージ種別
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/document-types.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/document-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a1270eead44cb163310ff5e3bc49a784a5a41cc6c732a1dee8c025814e3e8cb8
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# メッセージ種別

メッセージ種別によって、Anypoint Partner Manager で送受信されるトランザクションの構造が定義されます。次のメッセージ種別を定義できます。

- Receive from Partners (パートナーから受信)
    
    パートナーまたはサードパーティ接続がインバウンドメッセージフロー経由でホストに送信するトランザクションの構造を定義します。
- Target at Host (ホストの送信先)
    
    ホストがインバウンドメッセージフロー経由でバックエンドに送信するトランザクションの構造を定義します。
- Source at Host (ホストの送信元)
    
    バックエンドがアウトバウンドメッセージフロー経由でホストに送信するトランザクションの構造を定義します。
- Send to Partners (パートナーに送信)
    
    ホストがアウトバウンドメッセージフロー経由でパートナーまたはサードパーティ接続に送信するトランザクションの構造を定義します。

メッセージ種別は、単一のパートナーまたは複数のパートナーのどちらに対して使用されるかには関係なく、常に ​**<host>**​ ページで管理されます。また、メッセージ種別を異なるパートナーのメッセージフローで再利用することもできます。

## [](#関連情報)関連情報

- [メッセージ種別の作成](https://docs.mulesoft.com/jp/partner-manager/latest/partner-manager-create-message-type)
- [\[Receive from Partners (パートナーから受信)](https://docs.mulesoft.com/jp/partner-manager/latest/message-type-receive-from-partners) メッセージ種別\]
- [\[Target at Host (ホストの送信先)](https://docs.mulesoft.com/jp/partner-manager/latest/message-type-target-at-host) メッセージ種別\]
- [\[Source at Host (ホストの送信元)](https://docs.mulesoft.com/jp/partner-manager/latest/message-type-source-at-host) メッセージ種別\]
- [\[Send to Partners (パートナーに送信)](https://docs.mulesoft.com/jp/partner-manager/latest/message-type-send-to-partners) メッセージ種別\]