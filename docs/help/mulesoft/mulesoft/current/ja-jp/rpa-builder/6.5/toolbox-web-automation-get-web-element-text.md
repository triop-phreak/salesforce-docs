---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8f9b1b61aff9a152c929dbd6730b1a6dea27baa64bf63b603cd46ccf61e6a5ac
title: Get Web Element Text
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.5/toolbox-web-automation-get-web-element-text.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-web-automation-get-web-element-text
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 453574c682b5dad94885348dfb045a21a0d92b8cd5387ecd558c2fefade444df
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.5"
latest: false
---
# Get Web Element Text

_Get Element Text_​ アクションステップでは、要素の ​_innerText_​ を読み取ります。 その後、ピン変数を使用して他のアクションステップに転送できます。

ここでは、メールアドレスなどのテキストを Web ページから、たとえば別のアプリケーションにコピーする方法を説明します。

## [](#プロパティ)プロパティ

[「共通のプロパティ」](https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-web-automation-common-properties-web-automation)​を参照してください。

## [](#インバウンド変数)インバウンド変数

**Element XPath (要素の XPath)**

**Window Title (ウィンドウタイトル)**

## [](#アウトバウンド変数)アウトバウンド変数

**Element Text (要素テキスト)**​ (string (文字列)、デフォルト: 空白) 選択した要素の ​_innerText_​。要素に ​_innerText_​ がない場合は、空白の文字列が返されます。

## [](#ウィザード)ウィザード

最初に ​**\[Open Browser Wizard (ブラウザーウィザードを開く)\]**​ をクリックします。

マウスカーソルを押したままにして、目的の要素を選択します。目的の要素をフレーム設定する青い境界線が表示された場合は、​`F2`​ キーを押します。

選択した要素のプロパティがペインの右側に表示されます。必須の XPath に加えて、ここで適切な要素を定義するために使用する必要がある他の属性を選択することもできます。

ブラウザーウィザードの右上にあるチェックマークをクリックして、選択を確定します。