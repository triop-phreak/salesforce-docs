---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 36a57ccb5ff7cb37db2578e2de93da814a4524324f4489a6f6c09342f5a9ac84
title: Keystrokes to App Element
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.4/toolbox-app-automation-keystrokes-to-app-element.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.4/toolbox-app-automation-keystrokes-to-app-element
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a48c5b3c0ef8cc3921148e40cd527b8678bc8aeb7b00f7043a7e3f8696966ee6
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.4"
latest: false
---
# Keystrokes to App Element

_Keystrokes to App Element_​ は、アプリケーション要素に送信できるキーボード入力をエミュレートします。「Set Text To App Element」とは異なり、制御キー (「Alt」、「Ctrl」、「Shift」など) を要素に送信することもできます。

すべてのキーワード入力が順番に再生されます。つまり、その順番にアプリケーションの要素を変更する制御キー (「Tab」など) が含まれている場合、後続のキーストロークは新たにフォーカスされた要素に送信される可能性があります。

## [](#プロパティ)プロパティ

- **Keystroke Settings (キーストローク設定)**
    
    - **Keystrokes**
        
        要素に送信するキーストローク。入力テキストは、AutoIT 言語として解釈されます。特定の AutoIT ボタンは、​_\[Insert Special Character (特殊文字を挿入)\]_​ や ​_\[Insert Macro (マクロを挿入)\]_​ を使用して挿入できます。​_Set Text To App Element_​ アクションステップと同様に、​_\[Insert Script Variable (スクリプト変数を挿入)\]_​ や ​_\[Insert Environment Variable (環境変数を挿入)\]_​ を使用して、実行時に置き替えられるプレースホルダーを挿入できます。この動作は、​_Keystrokes_​ アクションステップの動作と同じです。

## [](#インバウンド変数)インバウンド変数

- **Keystrokes**
- **XPath to Element (要素の XPath)**
- **Window Title (ウィンドウタイトル)**

## [](#アウトバウンド変数)アウトバウンド変数

_Keystrokes to App Element_​ アクションステップには、アウトバウンド変数はありません。

## [](#ウィザード)ウィザード

共通プロパティについての詳細は、​[「共通プロパティ (App Automation)」](https://docs.mulesoft.com/jp/rpa-builder/6.4/toolbox-app-automation#app-automation-common-properties)​を参照してください。

環境変数とスクリプト変数についての詳細は、​[「テキストモジュールの挿入」](https://docs.mulesoft.com/jp/rpa-builder/6.4/insert-text-modules)​を参照してください。