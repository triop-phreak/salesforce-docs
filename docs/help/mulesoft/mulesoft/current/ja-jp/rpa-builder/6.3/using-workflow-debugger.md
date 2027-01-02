---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 36de8fb40bf2662d5faf513fc225750e467a992cf2354bb9f402d949eafecb7e
title: ワークフローデバッガーの使用
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.3/using-workflow-debugger.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.3/using-workflow-debugger
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e1e6ffb93cc9b931d6cfafd460514c12de223054cac46ac5d564c2a99406245f
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.3"
latest: false
---
# ワークフローデバッガーの使用

RPA Builder では、ワークフローの統合デバッガーが提供されます。

デバッガーを使用するには、​**\[Debug Workflow (ワークフローをデバッグ)\]**​ (​![「Debug Workflow (ワークフローをデバッグ)」 アイコン](/mulesoft/current/ja-jp/rpa-builder/6.3/_images/debug-icon.png)​) をクリックするか、​_F8_​ キーを押します。これにより、テストの実行が開始され、エラーが発生した場合にワークフローの実行が停止する代わりに \[Workflow Debugger (ワークフローデバッガー)\] が開きます。

**\[Debug Workflow (ワークフローをデバッグ)\]**​ を実行したら、キーボードの ​_Pause/Break_​ キーを押して \[Workflow Debugger (ワークフローデバッガー)\] をコールできます。\[Workflow Debugger (ワークフローデバッガー)\] 内でワークフローオブジェクトの設定を変更した後、ワークフローを再実行したり、現在の位置から続行したりできます。ワークフローがエラー状態になると、\[Workflow Debugger (ワークフローデバッガー)\] が表示されます。

![「Workflow Debugger (ワークフローデバッガー)」 ウィンドウ](/mulesoft/current/ja-jp/rpa-builder/6.3/_images/workflow-debugger-window.png)

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>[Workflow Debugger (ワークフローデバッガー)] の最初のペインには、ワークフローの集約ビューと、最後に実行されたステップを示す矢印が表示されます。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td>2 番目のペインには、選択したアクションステップのデバッグ情報が表示されます。[Debug Information (デバッグ情報)] パネルには、すでに実行されたアクションステップに関連する設定と実行時の情報の組み合わせが含まれます。</td></tr></tbody></table>

この例では、ワークフローは Window Wait アクションステップでエラー状態になりました。\[Debug Information (デバッグ情報)\] パネルの ​**\[Result (結果)\]**​ セクションでは、ウィンドウが見つからなかったことを確認できます。また、​**\[Configuration (設定)\]**​ セクションでは、​**WindowTitle**​ 値が​`「testname」`​に設定されています。実行時にこのタイトルのウィンドウが存在しなかったため、これがエラーの原因となりました。

## [](#ワークフローデバッガーツールバー)ワークフローデバッガーツールバー

ワークフローデバッガーツールバーには次のボタンが含まれます。

- ![(「Repeat (繰り返し)」 アイコン](/mulesoft/current/ja-jp/rpa-builder/6.3/_images/reload-workflow-icon.png)​): **\[Repeat (繰り返し)\]**
    
    アクションステップを再度実行します。
- ![(「Edit & Repeat (編集 & 繰り返し)」 アイコン](/mulesoft/current/ja-jp/rpa-builder/6.3/_images/edit-and-repeat-icon.png)​): **\[Edit & Repeat (編集 & 繰り返し)\]**
    
    実行された最後のアクションステップのウィザードを開き、設定を変更してエラーを修正することができます。その後、アクションステップが再度実行され、変更後にアクションステップが正しく動作することを確認できます。完了時に \[Workflow Debugger (ワークフローデバッガー)\] が再度表示され、​**\[Run State (実行状態)\]**​ が ​`[OK]`​ であるか ​`[Error (エラー)]`​ であるかを確認できます。
- ![(「Continue (続行)」 アイコン](/mulesoft/current/ja-jp/rpa-builder/6.3/_images/run-process.png)​): **\[Continue (続行)\]**
    
    ワークフローの実行を続行します。
    
    **\[Continue with Runstate: (次の実行状態で続行:)\]**​ ドロップダウンメニューは現在の ​**\[Run State (実行状態)\]**​ を反映しています。この時点で、この状態を強制的に ​`[Error (エラー)]`​ または ​`[OK]`​ に設定することができます。たとえば、Managed ブロックの ​_OnError_​ 部分をデバッグする場合、​_DoAction_​ セクション中に状態を ​`[Error (エラー)]`​ に設定すると、その後、​_OnError_​ セクションが実行されます。また、エラーが発生してもワークフローの残りを実行する必要がある場合は、​**\[Run State (実行状態)\]**​ を強制的に ​`[OK]`​ に設定することもできます。
- ![(「Single Step (1 ステップ)」 アイコン](/mulesoft/current/ja-jp/rpa-builder/6.3/_images/step-forward.png)​): **\[Single Step (1 ステップ)\]**
    
    このボタンを使用して、ワークフローをステップごとに実行します。
- ![(「Stop (停止)」 アイコン](/mulesoft/current/ja-jp/rpa-builder/6.3/_images/stop-icon.png)​): **\[Stop (停止)\]**
    
    現在のデバッグの実行を停止して、RPA Builder に戻ります。

アクションステップのウィザードは、ダブルクリックすることでいつでもコールすることができます。

## [](#ブレークポイントの使用)ブレークポイントの使用

ブレークポイントを使用すると、ワークフロー内でワークフローデバッガーの実行を常に停止するポイントを設定できます。ブレークポイントはデバッグの実行を始める前に設定するか、ワークフローデバッガー自体内で設定できます。すべてのワークフローオブジェクトにブレークポイントを設定することができます。

ワークベンチでワークフローオブジェクトにブレークポイントを追加するには、オブジェクトを右クリックし、コンテキストメニューから ​**\[Set Breakpoint (ブレークポイントを設定)\]**​ を選択します。該当の要素の横にブレークポイントアイコン (​![ブレークポイントアイコン](/mulesoft/current/ja-jp/rpa-builder/6.3/_images/breakpoint-icon.png)​) が表示されます。

![Window Wait アクションステップの横にブレークポイントが表示されているワークフローウィンドウ](/mulesoft/current/ja-jp/rpa-builder/6.3/_images/breakpoint.png)

ブレークポイントを削除するには、ワークフローオブジェクトを再度右クリックし、コンテキストメニューから ​**\[Delete Breakpoint (ブレークポイントを削除)\]**​ を選択します。

他のアクションステップ (Transaction、Managed ブロックなど) が含まれる項目でブレークポイントを設定すると、その項目 (およびそのすべてのコンテンツ) を完全な単位として繰り返すことができます。エラーの根本原因がよくわからない場合、これは便利です。エラーの発生場所を見つけるまで、囲んでいるトランザクションを繰り返すことができます。

また、オブジェクトの前に表示されているバーをクリックすることで、ブレークポイントの設定と削除をワークフローデバッガー内で直接行うこともできます。

![ブレークポイントが表示されているワークフローデバッガー](/mulesoft/current/ja-jp/rpa-builder/6.3/_images/set-breakpoint.png)

RPA Builder では、ワークフロー内で定義したブレークポイントがワークフローと共に保存されるため、それらをいつでも再利用できます。ブレークポイントはデバッグの実行のみに影響します。実際のワークフローの実行ではブレークポイントは無視されます。

## [](#関連情報)関連情報

- [ワークフローの実行およびワークフロー実行結果の使用](https://docs.mulesoft.com/jp/rpa-builder/6.3/running-workflows-and-using-workflow-run-results)
- [分析パッケージを使用した問題の分析](https://docs.mulesoft.com/jp/rpa-builder/6.3/analyzing-problems-with-analysis-packages)