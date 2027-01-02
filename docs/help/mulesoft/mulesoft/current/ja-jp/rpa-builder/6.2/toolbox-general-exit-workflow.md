---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 877eb4c690920d65e1c7251e7fd64b44f273cb56ce484e2853b1ed045e77de41
title: Exit Workflow
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.2/toolbox-general-exit-workflow.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.2/toolbox-general-exit-workflow
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7c46c3a0a7f2651b0ced7465a830aa088cc5c151c4335d33588f779e0b9c5de1
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.2"
latest: false
---
# Exit Workflow

_Exit Workflow_​ アクションステップを使用すると、制御された方法でワークフローを終了できます。これを使用して、ワークフローを正確に特定の位置で終了します。つまり、可能な再試行回数を ​_\[Workflow Properties (ワークフロープロパティ)\]_​ または​_ワークフローウィザード_​の ​_\[Workflow Exec Tries (ワークフロー実行試行回数)\]_​ で入力していても、それらは無視されます。結果として、任意の場所で終了位置を定義できます。この機能は主に RPA 環境で必要です。

## [](#プロパティ)プロパティ

_Exit Workflow_​ アクションステップには正確に 1 つのプロパティがあります。これは、\[Properties (プロパティ)\] で設定するか、ウィザード内で直接設定できます。

**Exit severity (終了の重要度)**

ここで、終了するワークフローの状況を定義します。\[OK\] と \[Error (エラー)\] のいずれかを選択できます。デフォルトは \[Error (エラー)\] です。

- _Error (エラー):_​ この場合、終了コード 120 が表示されます。たとえば、RPA Manager の \[Schedule Run Results (スケジュール実行結果)\]​_\_\__​ には、このワークフローは失敗 (赤) として表示されます。RPA Builder の \[Workflow Run Results (ワークフロー実行結果)\] では、ユーザー終了を伴っていることが示されます。
- OK: この場合、終了コード 500 が表示されます。エラー状況とは異なり、ここではワークフローは正常に終了したとみなされます。RPA Manager では、その警告 (黄色) が表示されます。通常の場合と同様に、タイマー/チェックポイントを測定できなかったかどうかの確認があります。これに応じて、RPA Builder の \[Workflow Run Results (ワークフロー実行結果)\] にアノテーションが付けられます。

終了コードについての詳細は、​**「セクション終了コード」**​を参照してください。

## [](#インバウンド変数)インバウンド変数

_Exit Workflow_​ アクションステップにインバウンド変数はありません。

## [](#アウトバウンド変数)アウトバウンド変数

_Exit Workflow_​ アクションステップにアウトバウンド変数はありません。

## [](#ウィザード)ウィザード

[プロパティ](#プロパティ)​を参照してください。