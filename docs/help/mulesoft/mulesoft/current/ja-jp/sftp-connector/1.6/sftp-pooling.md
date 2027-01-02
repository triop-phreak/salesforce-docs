---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 503b24506ba4748f3c1423c7509f74431091236d7f454b6e994f0f91abdcb03f
title: SFTP Connector 設定のプーリングを無効にする
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/sftp-connector/1.6/sftp-pooling.md
canonical_url: https://docs.mulesoft.com/jp/sftp-connector/1.6/sftp-pooling
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a057c079628b136a2c0974fb54fff2c0d613a34c9400ca7a912eaa7165f85131
description: MuleSoft Documentation Site
products:
  - SFTP Connector
release: "1.6"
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

![Studio の SFTP 接続プーリング設定](/mulesoft/current/ja-jp/sftp-connector/1.6/_images/sftp-pooling.png)

## [](#関連情報)関連情報

- [SFTP Connector の例](https://docs.mulesoft.com/jp/sftp-connector/1.6/sftp-examples)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)