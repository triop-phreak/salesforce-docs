---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e771fbc61edfabd428cf7a4027b15ed73ac3588141ccf8986146b5a73f2dd0ff
title: Read Text from App Element
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.5/toolbox-app-automation-read-text-from-app-element.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-app-automation-read-text-from-app-element
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f1991027b6666b72de004de18c1a1fd83e978b9ecd43f50e40166cadbaaea63c
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.5"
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

[「共通プロパティ (App Automation)」](https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-app-automation#app-automation-common-properties)​を参照してください。