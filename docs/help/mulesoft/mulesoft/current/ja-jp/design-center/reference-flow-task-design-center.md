---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a20239acf0f6d517b6a551fc16b6fe72d74a0f14d740c8436cf0cafa77551386
title: "Flow Ref によるフローから別のフローの参照 (Flow Designer):page-support-status: eolScheduled"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/design-center/reference-flow-task-design-center.md
canonical_url: https://docs.mulesoft.com/jp/design-center/reference-flow-task-design-center
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e80f5f2a23ce96fd4d0067ec0ee71a13a5aa47d93b0ca1c54e2e965d192ddfec
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
# Flow Ref によるフローから別のフローの参照 (Flow Designer):page-support-status: eolScheduled

フローに Flow Ref コアコンポーネントを配置することで、同じアプリケーション内の 1 つのフローから別のフローを実行することができます。フローで Flow Ref に達すると、参照先のフローがトリガーされます。参照先のフローが実行されると、Mule イベントオブジェクトを元のフローに返し、Flow Ref コンポーネントの後から元のフローの実行が再開されます。Flow Ref は、同じ Mule アプリケーション内でコンポーネントのグループを再利用するのに便利です。

![fd flow ref](/mulesoft/current/ja-jp/design-center/_images/fd-flow-ref.png)

Figure 1. メインフローから 1 つのフローを参照する Flow Ref カード

1. トリガーカードによりメインフローが開始されます。
2. Flow Ref カードは、2 番目のカードからの出力を、参照先のフローの 1 番目のカードに渡して、そのフローをトリガーします。
3. 参照先のフローの最後のカードは、その出力を、メインフローの Flow Ref カードの次のカードに渡します。
4. このカードは入力を処理し、独自の出力を作成して、メインフローを続行します。

## [](#2-番目のフローの作成および参照手順)2 番目のフローの作成および参照手順

1. 2 番目のフローを作成するには、次の手順を実行します。
    
    1. **\[Project (プロジェクト)\]**​ ペインの ​**\[Flows (フロー)\]**​ の右にあるプラス記号をクリックします。
        
        ![add flow](/mulesoft/current/ja-jp/design-center/_images/flows-plus.png)
    2. **\[Let’s get started (はじめよう)\]**​ ウィザードの左下隅にある ​**\[Go straight to the canvas (キャンバスに直接移動)\]**​ をクリックします。ウィザードは、トリガーから始まるフローを作成します。ただし、Flow Ref カードを使用して参照するフローをトリガーで始めることはできません。Flow Ref カードがそのトリガーになります。
    3. フロー名を変更します。
        
        ![rename flow](/mulesoft/current/ja-jp/design-center/_images/rename-flow.png)
2. **\[Project (プロジェクト)\]**​ ペインの ​**\[Flows (フロー)\]**​ で、最初のフローの名前をクリックして最初のフローに戻ります。
3. フロー内の他のフローを実行する位置に Flow Ref カードを追加します。カードの ​**\[Flow (フロー)\]**​ 項目で 2 番目のフローを選択します。次に ​**\[Go (実行)\]**​ をクリックします。
4. 2 番目のフローにカードを追加します。ただし、トリガーカードを追加しないでください。このフローの最後のカードが、メインフローの Flow Ref カードの次のカードの入力として使用される出力を生成することを確認します。メインフローの次のカードで使用できるように出力を変換する必要がある場合、Flow Ref カードの後で Transform カードを使用します。