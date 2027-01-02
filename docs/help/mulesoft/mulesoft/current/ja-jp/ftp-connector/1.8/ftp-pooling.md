---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d8197295d0ec080f6bbe3d7cb9399efd1c39c16f7d129992832deaa9852236e5
title: FTP Connector 設定のプーリングを無効にする
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/ftp-connector/1.8/ftp-pooling.md
canonical_url: https://docs.mulesoft.com/jp/ftp-connector/1.8/ftp-pooling
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9e0d47fea79fb310b02d944fcb5bbd609e4720eb270f5c56fdc4b0c932345541
description: MuleSoft Documentation Site
products:
  - FTP Connector
release: "1.8"
latest: false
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

- [FTP Connector の例](https://docs.mulesoft.com/jp/ftp-connector/1.8/ftp-examples)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)