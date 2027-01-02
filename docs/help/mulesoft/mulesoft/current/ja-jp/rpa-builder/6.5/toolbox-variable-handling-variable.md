---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d81ff61ef737f760df822e233b8850614abadb2971774cfb12817bc70702a77a
title: 変数
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.5/toolbox-variable-handling-variable.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-variable-handling-variable
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b006c4c60a46588927b798c20f7cae44b101ca869d1e75b178410063d8da2f13
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.5"
latest: false
---
# 変数

この​_アクションステップ_​では、簡単な文字列変数をセットアップできます。 この変数は、\[Properties (プロパティ)\] および \[Make Variable available in all Transactions (すべてのトランザクションで変数を使用可能にする)\] で​_ワークフロー_​全体でグローバルに使用可能にすることもできます。他の変数をインバウンド変数として使用し、グローバルにすることができます。

## [](#プロパティ)プロパティ

**Variable Value (変数値)**​ 別の変数にマップできる変数値を定義します。

**Make Variable available in all Transactions (すべてのトランザクションで変数を使用可能にする)**​ 変数をすべてのトランザクションの​_ワークフロー_​全体で使用可能にします。変数は通常、トランザクション内でのみ使用できます。

## [](#インバウンド変数)インバウンド変数

_\[Variable (変数)\]_​ が​_制御ブロック_​の ​_File Controlled Loop_​ 内にある場合、​**\[Suffix (サフィックス)\]**​ を使用できます​**。**​これで、​during every loop​サフィックスが ​_Variable_​ の名前に追加されます​_。_​各サフィックスは、​_File Controlled Loop_​ でインポートされたファイルの列エントリです。

**Variable Value (変数値)**​ 別の変数にマップできる変数値を定義します。

## [](#アウトバウンド変数)アウトバウンド変数

**Value (値)**​ ​_\[Variable (変数)\]_​ の現在の値を返します。