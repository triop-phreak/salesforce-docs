---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6f887b8373a1fcd10ebc0c9b2119870536b300dda9ff5433fe12c9bc56f29c69
title: ワークフロー要素の詳細
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.2/workflow-elements-in-detail.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.2/workflow-elements-in-detail
source_site: docs.mulesoft.com
content_type: documentation
content_hash: eb91482c80a6b51bdce48f05d03ac8d8430561337667eb4b93bb98a01832da95
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.2"
latest: false
---
# ワークフロー要素の詳細

新しいプロジェクトをセットアップすると、RPA Builder によってワークフローの基本構造が作成されます。

![「Workflow Initialization (ワークフロー初期化)」 および 「Activity Workflow (アクティビティワークフロー)」 ウィンドウ](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/workflow-elements.png)

ワークフローは、すべてのアクションステップと制御ブロックを収容するコンテナです。ワークフロー要素は固定されていて削除できず、ツールボックス内に表示されません。

ワークフロー要素は、各カテゴリに分類されます。ワークフロー全体に影響する要素、ワークフローシーケンスを制御する要素、入力をシミュレーションできる要素、何かを監視する要素、ワークフローの実行時間と可用性を測定できる要素があります。ツールボックスは、これらのカテゴリに基づいて構成されます。

## [](#プロパティ)プロパティ

プロパティは、\[Workflow Properties (ワークフロープロパティ)\] パネルに表示されます。このパネルが表示されない場合は、上部のメニューバーで ​**\[View (表示)\]**​ → ​**\[Show Workflow Properties (ワークフロープロパティを表示)\]**​ に移動して有効にします。\[Activity Workflow (アクティビティワークフロー)\] を選択すると、そのプロパティが \[Workflow Properties (ワークフロープロパティ)\] パネルに表示されます。

使用可能なプロパティのリストを次に示します。

- **Miscellaneous (その他)**
    
    - **Defined Checkpoints (定義済みチェックポイント)**
        
        ワークフロー内のすべてのチェックポイントのリスト。
    - **Defined Timers (定義済みタイマー)**
        
        ワークフロー内のすべてのタイマーのリスト。
    - **Record Timer Sum (タイマー合計を記録)**
        
        アクティブ化されている場合、測定されたすべての応答時間の合計が含まれる追加のタイマーがワークフローで生成されます。
- **Workflow Fail Handling (ワークフローの失敗処理)**
    
    - **Default Timeout Defines (デフォルトのタイムアウト定義)**
        
        ワークフローで想定されるイベントを待機する最大時間のグローバル設定。
    - **Reduce Design time Exec Tries (設計時の実行試行回数を削減)**
        
        設計モードでの試行回数を 1 に制限します。エージェントの実行には影響しません。
    - **Retry Delay (再試行遅延)**
        
        ワークフローの実行が失敗してから次のエラーサイクルが開始されるまでの待機時間。
    - **Workflow Exec Tries (ワークフロー実行試行回数)**
        
        ワークフローが開始されてからエラーがレポートされるまでの試行回数。

## [](#アクションステップ)アクションステップ

アクションステップは、ワークフローの最小コンポーネントで、トランザクションの論理ブロックに結合されます。

アクションステップを編集する方法は 2 つあります。アクションステップウィザードを使用するか、プロパティグリッドを使用して直接編集します。

- **ウィザード**​では、特殊な機能 (画像検索ウィザード内での画像のキャプチャなど) が提供されており、現在適用されていないプロパティを無効または非表示にしたり、集約されたわかりやすいビューですべてのプロパティを表示したりできます。各アクションステップは、ウィザードを使用して 1 回以上設定します。
    
    ウィザードを開始する方法は 3 つあります。
    
    - アクションステップをダブルクリックして、コンテキストメニューから ​**\[Run Wizard (ウィザードを実行)\]**​ を選択する。
    - アクションステップを選択した状態でワークベンチツールバーから ​**\[Run Wizard (ウィザードを実行)\]**​ (​![「Run Wizard (ウィザードを実行)」 アイコン](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/run-wizard-icon.png)​) をクリックする。
    - クイック作成モードを使用して要素を挿入する。
        
        この場合、挿入される要素ごとにウィザードが自動的に開きます。
- **プロパティグリッド**​を使用すると、一度複数のアクションステップを編集できます。複数のアクションステップを選択するには、​**Ctrl + クリック**​または ​**Shift + クリック**​を使用します。プロパティグリッドには、選択した各アクションステップで使用できるプロパティのみが表示され、すべてのステップのプロパティを一度に設定できます。
    
    プロパティグリッドが表示されない場合は、上部のメニューバーから、​**\[View (表示)\]**​ > ​**\[Show Workflow Properties (ワークフロープロパティを表示)\]**​ をクリックします。

## [](#関連情報)関連情報

- [ワークフロープロパティの設定](https://docs.mulesoft.com/jp/rpa-builder/6.2/workflow-configure-properties)
- [Workflow Initialization (ワークフローの初期化)](https://docs.mulesoft.com/jp/rpa-builder/6.2/workflow-initialization)
- [Workflow Finalization (ワークフローの最終処理)](https://docs.mulesoft.com/jp/rpa-builder/6.2/workflow-finalization)
- [Toolbox](https://docs.mulesoft.com/jp/rpa-builder/6.2/toolbox)