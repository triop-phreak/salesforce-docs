---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2753f2a5b09aceaeeda38c9a4c9ab672c26772b26282198fcc5820e9edb5f604
title: Read Text from App Element
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.1/toolbox-app-automation-read-text-from-app-element.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.1/toolbox-app-automation-read-text-from-app-element
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a00b50fdc266c5fd8bfcd7708e1dbaea67c8c5e31fd620ca24386747dd7671e6
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.1"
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

[「共通プロパティ (App Automation)」](https://docs.mulesoft.com/jp/rpa-builder/6.1/toolbox-app-automation#app-automation-common-properties)​を参照してください。