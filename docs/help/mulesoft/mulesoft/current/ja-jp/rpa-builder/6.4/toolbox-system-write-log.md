---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cbbd0e034651bdd119cfa3140df9b8d60f6dd202f03fb5f786f0915eb0d1d32e
title: Write Log
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.4/toolbox-system-write-log.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.4/toolbox-system-write-log
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 59551962b4c0f5993fff0f7ad313a3aaa5bdcd2a9d9c364f6345dd17baae16ef
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.4"
latest: false
---
# Write Log

この​_アクションステップ_​を使用して、​_ワークフロー_​の特定の位置でコメントや簡単な説明を残すことができます。コメントは ​_\[Trace Log (トレースログ)\]_​ に記録され、​_\[Workflow Run Results (ワークフロー実行結果)\]_​ に表示されます。​_\[Workflow Run Result (ワークフロー実行結果)\]_​ プロパティを ​_\[Error (エラー)\]_​ に設定した場合、​_ワークフロー_​は強制的にエラー状態に​**なりません**​。

## [](#プロパティ)プロパティ

**Log Message (ログメッセージ)**​ ログに書き込まれるテキスト。ここでは、ピン変数を使用できます。

**Workflow Run Result (ワークフロー実行結果)**​ アクティブ化されている場合、​_\[Message text (メッセージテキスト)\]_​ は ​_\[Workflow Run Results (ワークフロー実行結果)\]_​ にも表示されます。

## [](#インバウンド変数)インバウンド変数

**Log Message (ログメッセージ)**\*​ ログに書き込まれるテキスト。ここでは、ピン変数を使用できます。

## [](#アウトバウンド変数)アウトバウンド変数

_Write Log_​ アクションステップにアウトバウンド変数はありません。