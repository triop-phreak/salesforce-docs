---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 47e46bdd060b7e5e5fdc6a593a9bf3598014bbdf0a01fc319697cb776769f062
title: SFTP Connector 設定のプーリングを無効にする
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/sftp-connector/2.3/sftp-pooling.md
canonical_url: https://docs.mulesoft.com/jp/sftp-connector/2.3/sftp-pooling
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 65fcc432a6987244ad0ea658baad9d7d943d4114d36eb80539da52d9f5c97220
description: MuleSoft Documentation Site
products:
  - SFTP Connector
release: "2.3"
latest: false
---
# SFTP Connector 設定のプーリングを無効にする

SFTP 用 Anypoint Connector (SFTP Connector) 設定の接続プーリングを無効にして、転送するものがない場合に接続がアクティブにならないようにします。

1. Studio で、​**\[Global Elements (グローバル要素)\]**​ タブに移動します。
2. **\[SFTP Connector\]**​ 設定を選択します。
3. **\[Edit (編集)\]**​ をクリックします。
4. \[Global Elements propertie (グローバル要素のプロパティ)\] タブで ​**\[Advanced (詳細)\]**​ タブをクリックします。
5. **\[Pooling profile (プーリングプロファイル)\]**​ を ​**\[Edit inline (インライン編集)\]**​ に設定します。
6. **\[Max active (最大アクティブ)\]**​、​**\[Max idle (最大アイドル)\]**​、​**\[Max wait (最大待機)\]**​ の値を ​`0`​ に設定して、転送するものがない場合に接続がアクティブにならないようにします。

![Studio の SFTP 接続プーリング設定](/mulesoft/current/ja-jp/sftp-connector/2.3/_images/sftp-pooling.png)

## [](#関連情報)関連情報

- [SFTP Connector の例](https://docs.mulesoft.com/jp/sftp-connector/2.3/sftp-examples)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)