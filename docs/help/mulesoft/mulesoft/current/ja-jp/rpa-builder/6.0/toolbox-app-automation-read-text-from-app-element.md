---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 02e2e74a25966a3b36543032c219dc8fc8ae1d19422f4649d0832948117ffe3b
title: Read Text from App Element
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.0/toolbox-app-automation-read-text-from-app-element.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.0/toolbox-app-automation-read-text-from-app-element
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 64e056c4f20a85c07b485a8d55a951017d7e3a2a3d1addf52a4c9c644bd6ae8c
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.0"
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

[「共通プロパティ (App Automation)」](https://docs.mulesoft.com/jp/rpa-builder/6.0/toolbox-app-automation#app-automation-common-properties)​を参照してください。