---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6fe5792627226fd9c695ae6c3dca39540ecb632863f985b65983173e0f6d2cf4
title: Stopwatch Collection
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.4/toolbox-measurement-points-stopwatch-collection.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.4/toolbox-measurement-points-stopwatch-collection
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f2de17b328f9302726d8ecbfd779d7d187401efaf7b3cf6b6b46e85e214c4a17
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.4"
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
    - **Touch Time Label (タッチタイムの表示ラベル)**
        
        タッチタイムの出力 JSON での表示ラベル。タッチタイムは、チェックポイントが最後にタッチされた時刻からのタイムスタンプです。最大長: 50 文字。
    - **Value Label (値の表示ラベル)**​
        
        Stopwatch 値の出力 JSON での表示ラベル。最大長: 50 文字。

<table><tbody><tr><td class="icon"><i class="fa icon-warning" title="Warning"></i></td><td class="content">プロパティパネルでは、表示ラベルの最大長は検証されません。ウィザードを使用して、JSON の表示ラベルと出力を検証してください。</td></tr></tbody></table>

## [](#インバウンド変数)インバウンド変数

このアクションステップには、インバウンド変数はありません。

## [](#アウトバウンド変数)アウトバウンド変数

- **Stopwatch Timer Collection (Stopwatch タイマーコレクション)**
    
    JSON リストのキャプチャされた Stopwatch 値のコレクションで、文字列として表されます。

## [](#ウィザード)ウィザード

![50%](/mulesoft/current/ja-jp/rpa-builder/6.4/_images/stopwatch-collection-wizard.png)

- **Settings for JSON labels (JSON の表示ラベルの設定)**​
    
    - **Timer Label (タイマーの表示ラベル)**​
        
        Stopwatch 名の出力 JSON での表示ラベル。
    - **Reached Label (\[Reached (到達済み)\] の表示ラベル)**​
        
        Stopwatch の \[Reached (到達済み)\] 状態の出力 JSON での表示ラベル。
    - **Value Label (値の表示ラベル)**​
        
        Stopwatch 値の出力 JSON での表示ラベル。
    - **Touch Time Label (タッチタイムの表示ラベル)**
        
        タッチタイムの出力 JSON での表示ラベル。タッチタイムは、チェックポイントが最後にタッチされた時刻からのタイムスタンプです。最大長: 50 文字。

**\[Preview JSON Output (JSON 出力をプレビュー)\]**​ セクションには、ワークフローで設定された Stopwatch アクションステップに基づいて、結果の JSON のプレビューが表示されます。

## [](#関連情報)関連情報

- [Stopwatch](https://docs.mulesoft.com/jp/rpa-builder/6.4/toolbox-measurement-points-stopwatch)
- [General Timer Start](https://docs.mulesoft.com/jp/rpa-builder/6.4/toolbox-measurement-points-general-timer-start)
- [Workflow Finalization (ワークフローの最終処理)](https://docs.mulesoft.com/jp/rpa-builder/6.4/workflow-finalization)