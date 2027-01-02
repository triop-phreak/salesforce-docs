---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 668ae1a9f837b9902205484c8ad01431d2feeb7f22e4d5b74341cd0d9318ad00
title: Append to Array
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.3/toolbox-variable-handling-append-to-array.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.3/toolbox-variable-handling-append-to-array
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7ccfaca5e9a0380646d948125ee2c22031952fab3650956710a71166f6427c69
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.3"
latest: false
---
# Append to Array

このアクションステップを使用して、既存の配列変数に値を追加します。

## [](#properties-プロパティ)Properties (プロパティ)

Append to Array アクションステップには、​**Description (説明)**​、​**Error Handling (エラー処理)**​、​**Name (名前)**​ の​[共通プロパティ](https://docs.mulesoft.com/jp/rpa-builder/6.3/common-properties)​があります。

## [](#インバウンド変数)インバウンド変数

- **Array to be extended (拡張する配列)**​
    
    拡張するベース配列。
- **Array to append (付加する配列)**​
    
    ベース配列に付加する配列。
    
    ウィザードを使用して、単一の値、値の配列、または変数のマッピングを指定します。配列要素を手動で定義する場合は、カンマ (​`,`​) で値を区切ります。カンマを含む文字列を定義する場合は、文字列を引用符 (​`"`​) で囲んでください。例: `「"Hello, this is a single value", This is another value, testValue」`​では、「"Hello, this is a single value"」、「This is another value」、「testValue」がそれぞれ別々の値になります。

## [](#アウトバウンド変数)アウトバウンド変数

- **New Array Count (新規配列数)**​
    
    データを付加した後の、ベース配列の要素数の合計を出力します。
- **Appended Element Count (付加された要素数)**​
    
    ベース配列に追加された要素数を出力します。

## [](#関連情報)関連情報

- [Set Array Variable](https://docs.mulesoft.com/jp/rpa-builder/6.3/toolbox-variable-handling-set-array-variable)
- [String to Array](https://docs.mulesoft.com/jp/rpa-builder/6.3/toolbox-variable-handling-string-to-array)