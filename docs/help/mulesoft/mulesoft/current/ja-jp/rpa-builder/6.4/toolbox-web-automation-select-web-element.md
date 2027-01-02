---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e60bc8bdf9dce0a8d85415704aee98c4ac4793b9a5724fce913c3b647a8e9345
title: Select Web Element
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.4/toolbox-web-automation-select-web-element.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.4/toolbox-web-automation-select-web-element
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ca65cbee426543acef1dc6df9553203cbe6994f0d008eada669835149b4d32a9
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.4"
latest: false
---
# Select Web Element

この ​_Web Automation_​ オブジェクトを使用して、リストボックスまたはドロップダウンボックスからオプションを選択します。

## [](#プロパティ)プロパティ

**Select Index (インデックスを選択)**​ 選択されるオプションのインデックス。​_\[Selection Method (選択方法)\]_​ が ​_\[Index (インデックス)\]_​ の場合のみ適用されます。

**Select Text (テキストを選択)**​ 選択されるオプションのテキスト。​_\[Selection Method (選択方法)\]_​ が ​_\[Text (テキスト)\]_​ の場合のみ適用されます。

**Select Value (値を選択)**​ 選択されるオプションの値。​_\[Selection Method (選択方法)\]_​ が ​_\[Value (値)\]_​ の場合のみ適用されます。

**Selection Method (選択方法)**​ リストまたはドロップダウンボックスから選択されるオプションを識別するために使用する必要がある方法を決定します。これは、​_\[Index (インデックス)\]_​、​_\[Text (テキスト)\]_​、​_\[Value (値)\]_​ のいずれかです。

## [](#インバウンド変数)インバウンド変数

**Element XPath (要素の XPath)**

**Window Title (ウィンドウタイトル)**

## [](#アウトバウンド変数)アウトバウンド変数

_Select Element_​ アクションステップでは、アウトバウンド変数は処理されません。

## [](#ウィザード)ウィザード

Web サイトまたは Web アプリケーションで何かを選択する必要がある場合、使用可能なオプションは多くの場合、リストボックスまたはドロップダウンボックスの形式で提供されます。​_Select Element_​ を使用して、こうしたボックスからの選択を行います。

選択する要素に基盤となるハイパーリンクがある場合は、リストまたはドロップダウンボックスでのオプションとしては扱われません。このような場合は、代わりに ​_\[Click Element\]_​ を使用します。

_ブラウザーウィザード_​を使用してエントリの選択元となるドロップダウンボックスを選択すると、現在のすべてのオプションが ​_\[Available Options (使用可能なオプション)\]_​ 項目に表示されます。いずれかのオプションを選択したら、識別するために使用される方法を選択できます。いずれかのオプションを選択したら、識別するために使用される方法を選択できます。エントリは ​_\[Value (値)\]_​ によって標準として選択されます。平均的な Web サイトでは、これは通常、変更される可能性が最も低いと思われる値です。エントリの ​_\[Text (テキスト)\]_​ は、ユーザーが選択リストで読み取るテキストです。商品名やそれに類似したものはテキスト形式で容易に選択できます。要素の ​_\[Index (インデックス)\]_​ は、特に動的な Web サイトでは不正確になるおそれがあります。そのため、可能であれば、​_\[Index (インデックス)\]_​ は選択される要素があまり重要でない場合のみ使用すると良いでしょう。

_Internet Explorer_​ を使用しているときは、インデックスのオプションを選択すると非常に長い時間がかかる場合があります。!