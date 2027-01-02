---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d1ebc7e8132dd4fbca676a9e385d544e297e302a041deb984ac10c8f97fdb3c5
title: SFTP Connector 設定のプーリングを無効にする
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/sftp-connector/2.0/sftp-pooling.md
canonical_url: https://docs.mulesoft.com/jp/sftp-connector/2.0/sftp-pooling
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 399b2cf9b11f25b052a3c5f553ef49b9f869533d6222a01ce30f5cd72b2d8b01
description: MuleSoft Documentation Site
products:
  - SFTP Connector
release: "2.0"
latest: false
---
# SFTP Connector 設定のプーリングを無効にする

SFTP 用 Anypoint Connector (SFTP Connector) 設定の接続プーリングを無効にして、転送するものがない場合に接続がアクティブにならないようにします。

1. Studio で、​**\[Global Elements (グローバル要素)\]**​ タブに移動します。
2. **\[Create (作成)\]**​ をクリックします。
3. `sftp`​ と入力します。
4. **\[SFTP Connector\]**​ を選択します。
5. **\[OK\]**​ をクリックします。
6. \[Global Elements propertie (グローバル要素のプロパティ)\] タブで ​**\[Advanced (詳細)\]**​ タブをクリックします。
7. **\[Pooling profile (プーリングプロファイル)\]**​ を ​**\[Edit inline (インライン編集)\]**​ に設定します。
8. **\[Max active (最大アクティブ)\]**​、​**\[Max idle (最大アイドル)\]**​、​**\[Max wait (最大待機)\]**​ の値を ​`0`​ に設定して、転送するものがない場合に接続がアクティブにならないようにします。

![Studio の SFTP 接続プーリング設定](/mulesoft/current/ja-jp/sftp-connector/2.0/_images/sftp-pooling.png)

## [](#関連情報)関連情報

- [SFTP Connector の例](https://docs.mulesoft.com/jp/sftp-connector/2.0/sftp-examples)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)