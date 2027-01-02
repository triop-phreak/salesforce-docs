---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e10ea88429dc5b4ed3898cc3866220264c85e200297fa6c2029dd3cc528639ac
title: Read Text from App Element
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.2/toolbox-app-automation-read-text-from-app-element.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.2/toolbox-app-automation-read-text-from-app-element
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9396c1d7146d7053a1c86d8e170aab0e6eeafc6af78842edff5241fbc9d32f22
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.2"
latest: false
---
# Read Text from App Element

_Read Text From App Element_​ アクションステップでは、選択したアプリケーション要素からテキストを読み取ることができます。その後、抽出されたテキストはアウトバウンド変数としてさらに処理できます。

## [](#プロパティ)プロパティ

_Read Text from App Element_​ アクションステップには、特殊なプロパティはありません。

## [](#インバウンド変数)インバウンド変数

- **XPath to Element (要素の XPath)**
- **Window Title (ウィンドウタイトル)**

## [](#アウトバウンド変数)アウトバウンド変数

- **Read Text (テキストを読み取り)**
    
    アクションステップで読み取られたテキストを出力します。
- **Has Content (コンテンツあり)**
    
    抽出されたテキストがコンテンツ (​`true`​) なのか、空白 (​`false`​) なのかを示します。

## [](#ウィザード)ウィザード

[「共通プロパティ (App Automation)」](https://docs.mulesoft.com/jp/rpa-builder/6.2/toolbox-app-automation#app-automation-common-properties)​を参照してください。