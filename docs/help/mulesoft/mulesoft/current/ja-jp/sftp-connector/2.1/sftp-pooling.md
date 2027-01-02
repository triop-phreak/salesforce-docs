---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 14a60c749dfc8b4643a20f609ee547fdf3effcea9719c91b30e44a6d3f75810d
title: SFTP Connector 設定のプーリングを無効にする
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/sftp-connector/2.1/sftp-pooling.md
canonical_url: https://docs.mulesoft.com/jp/sftp-connector/2.1/sftp-pooling
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7eff4a39bb68a299b1cc8923e9e8cddb2dd5afec71437ef5e25065c0c92b8a0c
description: MuleSoft Documentation Site
products:
  - SFTP Connector
release: "2.1"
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

![Studio の SFTP 接続プーリング設定](/mulesoft/current/ja-jp/sftp-connector/2.1/_images/sftp-pooling.png)

## [](#関連情報)関連情報

- [SFTP Connector の例](https://docs.mulesoft.com/jp/sftp-connector/2.1/sftp-examples)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)