---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 51069b2bf20ee6715ed7ac362258e8e68d60ca3cff24d148d6e6376b2e5b28e8
title: System Validation
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.4/toolbox-system-system-validation.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.4/toolbox-system-system-validation
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6c7103d1f888cae6a65ab17865fc320d712e17481f2fe528f01daa4f31f31db3
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.4"
latest: false
---
# System Validation

_System Validation_​ では、​_ワークフロー_​が作成されたシステムとワークフローが実行されるシステム間でさまざまなパラメーター (​**「システムパラメーターの確認」**​セクションを参照) を比較します。​_\[Properties (プロパティ)\] グリッド_​に追加のプロパティはありません。

## [](#プロパティ)プロパティ

_System Validation_​ ​_アクションステップ_​には追加のプロパティはありません​_。_

## [](#変数)変数

_System Validation_​ ​_アクションステップ_​に変数はありません。

## [](#ウィザード)ウィザード

ウィザードには確認可能なすべてのシステムパラメーターのリストが表示され、これらはすべて個別に選択できます。​_\[Compare Value (値を比較)\]_​ 列には、確認される現在の値が表示されます。​_\[Reset (リセット)\]_​ をクリックすると、値がシステムの現在の値に設定されます。最後に、2 つの値が異なる場合に何を実行するかを選択できます。​_\[Info (情報)\]_​、​_\[Warning (警告)\]_​、または ​_\[Error (エラー)\]_​ メッセージを表示したり、​_ワークフロー_​が失敗して警告またはエラーがスローされる原因となった実際の ​_\[Error State (エラー状態)\]_​ を設定したりできます。たとえば、異なるデスクトップ解像度を持つシステムでは​_ワークフロー_​を実行しないようにすることができます。