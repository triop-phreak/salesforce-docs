---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 25586b43868d1cae50a7fa3cc543d9a585b26d9232b6a04bfe3fcfca68b39166
title: 変数
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.4/toolbox-variable-handling-variable.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.4/toolbox-variable-handling-variable
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 815da277fd8a3ae0531f63169e522e56dd07e79cb52aed1efa4673f48809afa3
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.4"
latest: false
---
# 変数

この​_アクションステップ_​では、簡単な文字列変数をセットアップできます。 この変数は、\[Properties (プロパティ)\] および \[Make Variable available in all Transactions (すべてのトランザクションで変数を使用可能にする)\] で​_ワークフロー_​全体でグローバルに使用可能にすることもできます。他の変数をインバウンド変数として使用し、グローバルにすることができます。

## [](#プロパティ)プロパティ

**Variable Value (変数値)**​ 別の変数にマップできる変数値を定義します。

**Make Variable available in all Transactions (すべてのトランザクションで変数を使用可能にする)**​ 変数をすべてのトランザクションの​_ワークフロー_​全体で使用可能にします。変数は通常、トランザクション内でのみ使用できます。

## [](#インバウンド変数)インバウンド変数

_\[Variable (変数)\]_​ が​_制御ブロック_​の ​_File Controlled Loop_​ 内にある場合、​**\[Suffix (サフィックス)\]**​ を使用できます​**。**​その後、サフィックスは ​during every loop​_\_\__​すべてのループ中に ​_\[Variable (変数)\]_​ の名前に追加されます。 各サフィックスは、​_File Controlled Loop_​ でインポートされたファイルの列エントリです。

**Variable Value (変数値)**​ 別の変数にマップできる変数値を定義します。

## [](#アウトバウンド変数)アウトバウンド変数

**Value (値)**​ ​_\[Variable (変数)\]_​ の現在の値を返します。