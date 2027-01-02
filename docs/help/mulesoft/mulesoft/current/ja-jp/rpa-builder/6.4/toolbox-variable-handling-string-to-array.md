---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e1de1936c81f73477fd7f780da23dd20bb0f660ebeaac28fe0f2a3e76554f629
title: String to Array
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.4/toolbox-variable-handling-string-to-array.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.4/toolbox-variable-handling-string-to-array
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e6a301a54d8797cb42921ffc3801c1c815fceb0dc57a13b7a85a6e904bc2f681
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.4"
latest: false
---
# String to Array

_String to Array_​ アクションステップでは、文字列を配列に分割し、​_Read from Array_​ アクションステップを使用するなど、以降のアクションステップでさらに処理できます。

## [](#プロパティ)プロパティ

**Input String (入力文字列)**​ (string (文字列)、デフォルト設定では空ですが、空にすることはできません) 文字列は、キーボードを使用して入力することも、ピン変数を使用するなど、ウィザードで入力することもできます。

**Separator (区切り文字)**​ 区切る文字列の前に挿入する区切り文字を定義します。 ウィザードでは、ピン変数を使用して区切り文字を入力するオプションも用意されています。

区切り文字は、// のように複数の文字で構成される場合もあれば、スペースを使用することもできます。

## [](#インバウンド変数)インバウンド変数

**Input String (入力文字列)**​ (string (文字列)、デフォルト設定では空ですが、空にすることはできません) 文字列は、キーボードを使用して入力することも、ピン変数を使用するなど、ウィザードで入力することもできます。

**Separator (区切り文字)**​ 区切る文字列の前に挿入する区切り文字を定義します。 ウィザードでは、ピン変数を使用して区切り文字を入力するオプションも用意されています。

## [](#アウトバウンド変数)アウトバウンド変数

**ResultAsArray**​ 変換された文字列は配列として出力されます。

## [](#例)例

1)

文字列 = DE 123456789

区切り文字 = スペース

配列の出力 = DE;123456789

2)

文字列 = 1234567/123/456

区切り文字 = /

配列の出力 = 1234567;123;456