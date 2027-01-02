---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: da55246f29589cb1e25360d8a4bae10b62eb53beb4c213a53df64614f1a97925
title: Checkpoint Collection
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.2/toolbox-measurement-points-checkpoint-collection.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.2/toolbox-measurement-points-checkpoint-collection
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3c9419ffa3968c6e112d7cec54155a1e5b2f45deca37674ce029c481b131005a
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.2"
latest: false
---
# Checkpoint Collection

Checkpoint Collection アクションステップでは、アクティビティワークフローで設定された Checkpoint アクションステップからすべてのタイマー値を収集できます。

Checkpoint のすべての値はワークフローの最後に決まるため、このアクションステップは \[Workflow Finalization (ワークフローの最終処理)\] セクションにのみ配置できます。

## [](#プロパティ)プロパティ

- **Checkpoint Label (Checkpoint の表示ラベル)**​
    
    Checkpoint の名前の出力 JSON での表示ラベル。最大長: 50 文字。
- **Reached Label (\[Reached (到達済み)\] の表示ラベル)**​
    
    Checkpoint の \[reached (到達済み)\] 状況の出力 JSON での表示ラベル。最大長: 50 文字。
- **Value Label (値の表示ラベル)**​
    
    Checkpoint 値の出力 JSON での表示ラベル。最大長: 50 文字。

<table><tbody><tr><td class="icon"><i class="fa icon-warning" title="Warning"></i></td><td class="content">プロパティパネルでは、表示ラベルの最大長は検証されません。ウィザードを使用して、JSON の表示ラベルと出力を検証してください。</td></tr></tbody></table>

## [](#インバウンド変数)インバウンド変数

このアクションステップには、インバウンド変数はありません。

## [](#アウトバウンド変数)アウトバウンド変数

- **Checkpoint Collection (Checkpoint コレクション)**
    
    JSON リストのキャプチャされた Checkpoint 値のコレクションで、文字列として表されます。

## [](#ウィザード)ウィザード

![50%](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/checkpoint-collection-wizard.png)

- **Settings for JSON labels (JSON の表示ラベルの設定)**​
    
    - **Checkpoint Label (Checkpoint の表示ラベル)**​
        
        Checkpoint の名前の出力 JSON での表示ラベル。最大長: 50 文字。
    - **Reached Label (\[Reached (到達済み)\] の表示ラベル)**​
        
        Checkpoint の \[reached (到達済み)\] 状況の出力 JSON での表示ラベル。最大長: 50 文字。
    - **Value Label (値の表示ラベル)**​
        
        Checkpoint 値の出力 JSON での表示ラベル。最大長: 50 文字。

**\[Preview JSON Output (JSON 出力をプレビュー)\]**​ には、ワークフローで設定された Checkpoint アクションステップに基づいて、結果の JSON のプレビューが表示されます。

## [](#関連情報)関連情報

- [Checkpoint](https://docs.mulesoft.com/jp/rpa-builder/6.2/toolbox-measurement-points-checkpoint)
- [Workflow Finalization (ワークフローの最終処理)](https://docs.mulesoft.com/jp/rpa-builder/6.2/workflow-finalization)