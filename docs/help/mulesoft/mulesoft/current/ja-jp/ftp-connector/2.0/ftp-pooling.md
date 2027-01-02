---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2f49166c86e189de720ce82abef3efd010b5102e3cbb19445729a87592df67e3
title: FTP Connector 設定のプーリングを無効にする
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/ftp-connector/2.0/ftp-pooling.md
canonical_url: https://docs.mulesoft.com/jp/ftp-connector/2.0/ftp-pooling
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e02f03ba0c75ceb42a08ad31df2626b46b190482cbea7037883781a7f250fb00
description: MuleSoft Documentation Site
products:
  - FTP Connector
release: "2.0"
latest: true
---
# FTP Connector 設定のプーリングを無効にする

FTP 用 Anypoint Connector (FTP Connector) 設定の接続プーリングを無効にして、転送するものがない場合に接続がアクティブにならないようにします。

1. Studio で、​**\[Global Elements (グローバル要素)\]**​ タブに移動します。
2. **\[Create (作成)\]**​ をクリックします。
3. `「ftp」`​と入力します。
4. **\[FTP Connector\]**​ を選択します。
5. **\[OK\]**​ をクリックします。
6. **\[Global Elements propertie (グローバル要素のプロパティ)\]**​ タブで ​**\[Advanced (詳細)\]**​ タブをクリックします。
7. **\[Pooling profile (プーリングプロファイル)\]**​ を ​**\[Edit inline (インライン編集)\]**​ に設定します。
8. **\[Max active (最大アクティブ)\]**​、​**\[Max idle (最大アイドル)\]**​、​**\[Max wait (最大待機)\]**​ の値を ​`0`​ に設定して、転送するものがない場合に接続がアクティブにならないようにします。

## [](#関連情報)関連情報

- [FTP Connector の例](https://docs.mulesoft.com/jp/ftp-connector/2.0/ftp-examples)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)