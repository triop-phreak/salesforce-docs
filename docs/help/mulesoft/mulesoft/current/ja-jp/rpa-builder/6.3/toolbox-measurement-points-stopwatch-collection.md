---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b9ccd0a00e936667ec3b2b86e78aacd1081522d81cbb92b3b616fb3013ec963d
title: Stopwatch Collection
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.3/toolbox-measurement-points-stopwatch-collection.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.3/toolbox-measurement-points-stopwatch-collection
source_site: docs.mulesoft.com
content_type: documentation
content_hash: be7fd9c1207f86f106927057f498bb2d4672a39cc7c1236646a2ac9034490f5f
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.3"
latest: false
---
# Stopwatch Collection

Stopwatch Collection アクションステップでは、アクティビティワークフローで設定された ​_Stopwatch_​ および ​_General Timer_​ アクションステップからすべてのタイマー値を収集できます。

Stopwatch のすべての値はワークフローの最後に決まるため、このアクションステップは \[Workflow Finalization (ワークフローの最終処理)\] セクションにのみ配置できます。

## [](#プロパティ)プロパティ

- **Json Labels (JSON の表示ラベル)**​
    
    - **Reached Label (\[Reached (到達済み)\] の表示ラベル)**​
        
        Stopwatch の \[Reached (到達済み)\] 状態の出力 JSON での表示ラベル。最大長: 50 文字。
    - **Timer Label (タイマーの表示ラベル)**​
        
        Stopwatch 名の出力 JSON での表示ラベル。最大長: 50 文字。
    - **Value Label (値の表示ラベル)**​
        
        Stopwatch 値の出力 JSON での表示ラベル。最大長: 50 文字。

<table><tbody><tr><td class="icon"><i class="fa icon-warning" title="Warning"></i></td><td class="content">プロパティパネルでは、表示ラベルの最大長は検証されません。ウィザードを使用して、JSON の表示ラベルと出力を検証してください。</td></tr></tbody></table>

## [](#インバウンド変数)インバウンド変数

このアクションステップには、インバウンド変数はありません。

## [](#アウトバウンド変数)アウトバウンド変数

- **Stopwatch Timer Collection (Stopwatch タイマーコレクション)**
    
    JSON リストのキャプチャされた Stopwatch 値のコレクションで、文字列として表されます。

## [](#ウィザード)ウィザード

![50%](/mulesoft/current/ja-jp/rpa-builder/6.3/_images/stopwatch-collection-wizard.png)

- **Settings for JSON labels (JSON の表示ラベルの設定)**​
    
    - **Timer Label (タイマーの表示ラベル)**​
        
        Stopwatch 名の出力 JSON での表示ラベル。
    - **Reached Label (\[Reached (到達済み)\] の表示ラベル)**​
        
        Stopwatch の \[Reached (到達済み)\] 状態の出力 JSON での表示ラベル。
    - **Value Label (値の表示ラベル)**​
        
        Stopwatch 値の出力 JSON での表示ラベル。

**\[Preview JSON Output (JSON 出力をプレビュー)\]**​ セクションには、ワークフローで設定された Stopwatch アクションステップに基づいて、結果の JSON のプレビューが表示されます。

## [](#関連情報)関連情報

- [Stopwatch](https://docs.mulesoft.com/jp/rpa-builder/6.3/toolbox-measurement-points-stopwatch)
- [General Timer Start](https://docs.mulesoft.com/jp/rpa-builder/6.3/toolbox-measurement-points-general-timer-start)
- [Workflow Finalization (ワークフローの最終処理)](https://docs.mulesoft.com/jp/rpa-builder/6.3/workflow-finalization)