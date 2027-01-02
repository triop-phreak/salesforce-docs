---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9b45c7c5c6ea02a4cbb8db62c268652d6b17547a2a2de669695f209133c997c7
title: Get Web Element Text
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.4/toolbox-web-automation-get-web-element-text.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.4/toolbox-web-automation-get-web-element-text
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f4618456b941ca15829e2d458a3caf0f96a0f890c6b9b9d3e722ee7f9004e859
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.4"
latest: false
---
# Get Web Element Text

_Get Element Text_​ アクションステップでは、要素の ​_innerText_​ を読み取ります。 その後、ピン変数を使用して他のアクションステップに転送できます。

ここでは、メールアドレスなどのテキストを Web ページから、たとえば別のアプリケーションにコピーする方法を説明します。

## [](#プロパティ)プロパティ

[「共通のプロパティ」](https://docs.mulesoft.com/jp/rpa-builder/6.4/toolbox-web-automation-common-properties-web-automation)​を参照してください。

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