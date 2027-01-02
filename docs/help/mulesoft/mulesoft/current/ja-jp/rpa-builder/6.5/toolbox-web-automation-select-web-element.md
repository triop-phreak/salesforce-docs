---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: aa970770e85f58482f9fe210162071bb2d5f7965025feede052693520de76351
title: Select Web Element
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.5/toolbox-web-automation-select-web-element.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-web-automation-select-web-element
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b74bd0177b75262a72e3cdd74cd952946f1c94140ced5fa924d04ec8036cecce
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.5"
latest: false
---
# Select Web Element

この ​_Web Automation_​ オブジェクトを使用して、リストボックスまたはドロップダウンボックスからオプションを選択します。

## [](#プロパティ)プロパティ

- **Select Index (インデックスを選択)**​
    
    選択されるオプションの インデックス。​_\[Selection Method (選択方法)\]_​ が ​_\[Index (インデックス)\]_​ の場合のみ適用されます。
- **Select Text (テキストを選択)**​
    
    選択されるオプションのテキスト。​_\[Selection Method (選択方法)\]_​ が ​_\[Text (テキスト)\]_​ の場合のみ適用されます。
- **Select Value (値を選択)**​
    
    選択されるオプションの値。​_\[Selection Method (選択方法)\]_​ が ​_\[Value (値)\]_​ の場合のみ適用されます。
- **Selection Method (選択方法)**​
    
    リストまたはドロップダウンボックスから選択される オプションを識別するために使用する必要がある方法を決定します。これは、​_\[Index (インデックス)\]_​、​_\[Text (テキスト)\]_​、​_\[Value (値)\]_​ のいずれかです。

## [](#インバウンド変数)インバウンド変数

- **Element XPath (要素の XPath)**
- **Window Title (ウィンドウタイトル)**
- **Value (値)**​
- **Index (インデックス)**
- **Text (テキスト)**​

## [](#アウトバウンド変数)アウトバウンド変数

_Select Web Element_​ アクションステップでは、アウトバウンド変数は処理されません。

## [](#ウィザード)ウィザード

_Select Web Element_​ を使用して、Web サイトや Web アプリケーションのリストやドロップダウンメニューから要素を選択します。

選択する要素に基礎となるハイパーリンクがある場合は、代わりに ​_Click Element_​ を使用してください。

_ブラウザーウィザード_​を使用して、使用する要素を含むドロップダウンメニューを選択すると、現在のすべてのオプションが ​**\[Available Options (使用可能なオプション)\]**​ 項目に表示されます。オプションを選択したら、識別する方法を選択できます。

- **Value (値)**​: 標準の選択。通常、平均的な Web サイトでは最も変更されない値です。
- **Text (テキスト)**​: 選択リストに表示されるテキスト。商品名や同じような値はテキスト形式で容易に選択できます。
- **Index (インデックス)**​: インデックスは、特に動的な Web サイトでは不正確になるおそれがあります。​**\[Index (インデックス)\]**​ は、選択する要素があまり重要ではない場合にのみ使用してください。
    
    Internet Explorer を使用している場合、インデックスでオプションを選択すると他のブラウザーより長い時間がかかる場合があります。

選択方法の値はピン変数を使用して指定できます。