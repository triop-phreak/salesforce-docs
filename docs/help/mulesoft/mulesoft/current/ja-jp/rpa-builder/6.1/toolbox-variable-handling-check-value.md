---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0cd5cee4a144711ddad930a7340506331aea3fe80bef331b5013cf3290a385e7
title: Check Value
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.1/toolbox-variable-handling-check-value.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.1/toolbox-variable-handling-check-value
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 630bfba4c86c4af4b1acd27a3de747d687a69d45925be8b227f34678f4ea6c05
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.1"
latest: false
---
# Check Value

この​_アクションステップ_​では、さまざまな比較方法を使用して、2 つの数値または英数字値 (大文字と小文字の区別ありと、大文字と小文字の区別なし) を互いに比較することができます。

## [](#プロパティ)プロパティ

**比較設定**

- **Compare Mode (比較モード)**​ 2 つの数値または英数字値のどちらを互いに比較するかを決定します。英数字比較を使用する場合、指定された文字の ASCII 値が比較されます。たとえば、「B」の ASCII 値は 66、「a」の ASCII 値は 97 です。「a」は「B」より大きいため、比較で大文字と小文字を考慮する場合 (英数字を比較 (大文字と小文字を区別))、「a」は「B」より大きいは true になり、大文字と小文字を考慮しない場合 (英数字を比較 (大文字と小文字を区別)) は false になります。
- **Compare Operator (比較演算子)**​ 2 つの値を比較する方法を定義します。値が等しい必要があるか等しくない必要があるか、または値がもう一方の値よりも大きい必要があるか小さい必要があるかを選択できます。

**Compare Values (比較値)**

- **Value 1 (値 1)**​ 比較演算子の左側の値 (例: a>b の a)。
- **Value 2 (値 2)**​ 比較演算子の右側の値 (例: a>b の b)。

## [](#インバウンド変数)インバウンド変数

**Compare Value 1 (比較値 1)**​ 比較演算子の左側の値 (例: a>b の a)。

**Compare Value 2 (比較値 2)**​ 比較演算子の右側の値 (例: a>b の b)。

## [](#アウトバウンド変数)アウトバウンド変数

**Compare Result (比較結果)**​ 比較が成功したかどうか (Bool (ブール)) を返します

## [](#ウィザード)ウィザード

両方の比較値を変数にマップできます。