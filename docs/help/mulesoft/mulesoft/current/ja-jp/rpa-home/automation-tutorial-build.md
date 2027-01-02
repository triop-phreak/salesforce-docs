---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ace3e2404d14020e539d83affb4ae5f57f3c98e5ec87bb59b6177289d09202c3
title: "ステップ 5: BPMN ダイアグラムからの自動化のビルド"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-home/automation-tutorial-build.md
canonical_url: https://docs.mulesoft.com/jp/rpa-home/automation-tutorial-build
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5babbef92fffe52d18259a2ab4dbfd631b4bf3c3d57263937dd14c6da427cc5f
description: MuleSoft Documentation Site
products:
  - RPA
latest: true
---
# ステップ 5: BPMN ダイアグラムからの自動化のビルド

プロセスを自動化するための BPMN ダイアグラムの準備ができたので、今度は RPA Builder を使用して、このプロセスの実行時に RPA Bot が実行する各アクションを指定しましょう。RPA Recorder を使用してダイアグラムを作成したため、既存の各タスクにはすでにボットが実行するアクションステップが含まれています。このステップ中に、画面上の確認テキストを読み取って登録プロセスが成功したことを確認する新しいタスクを追加します。

アクションの定義を始める前に、設計をインポートしてビルドフェーズの完了後に再アップロードできるよう、RPA Manager に接続するように RPA Builder を設定します。

## [](#ステップ-5-1-rpa-manager-リポジトリに接続する)ステップ 5.1: RPA Manager リポジトリに接続する

RPA Builder を RPA Manager リポジトリに接続する手順は、次のとおりです。

1. RPA Builder を開きます。
2. 初めて RPA Builder を開くときは、接続ダイアログが自動的に表示されます。ダイアログが表示されなかった場合は、次の手順を実行します。
    
    - 上部のメニューバーで ​**\[Options (オプション)\]**​ > ​**\[Repository (リポジトリ)\]**​ に移動します。
3. 必須情報を入力します。
    
    - **RPA Manager Address (RPA Manager アドレス):**​ 接続先 RPA Manager インスタンスの URL。
        
        例: myorganization.rpa.mulesoft.com。
    - **User Name (ユーザー名):**​ RPA Manager アカウントのユーザー名。
    - **Password (パスワード):**​ RPA Manager アカウントのパスワード。
4. **\[Test Connection (接続をテスト)\]**​ をクリックします。
    
    - テストに失敗した場合は、指定した情報が正しいことを確認してもう一度お試しください。
    - テストに成功した場合は、​**\[OK\]**​ をクリックしてメッセージを閉じます。
5. **\[OK\]**​ をクリックします。

## [](#ステップ-5-2-rpa-manager-リポジトリからプロジェクトをインポートする)ステップ 5.2: RPA Manager リポジトリからプロジェクトをインポートする

RPA Manager リポジトリからプロジェクトをインポートする手順は、次のとおりです。

1. RPA Builder で、​**\[Repository Explorer (リポジトリエクスプローラー)\]**​ パネルをクリックします。
    
    ![「Repository Explorer (リポジトリエクスプローラー)」 パネル](/mulesoft/current/ja-jp/rpa-home/_images/repository-explorer-panel.png)
    
    このパネルが表示されない場合は、上部のメニューバーにアクセスして ​**\[View (表示)\]**​ > ​**\[Show Repository Explorer (リポジトリエクスプローラーを表示)\]**​ をクリックします。
2. **\[Process (プロセス)\]**​ 列で自分のプロジェクトを見つけて、ダブルクリックします。

## [](#ステップ-5-3-プロジェクトを編集してアクションステップを追加する)ステップ 5.3: プロジェクトを編集してアクションステップを追加する

新しいアクションステップを自動化プロジェクトに追加する手順は、次のとおりです。

1. RPA Builder で、​**\[Create bot task (ボットタスクを作成)\]**​ 要素 (​![「Create bot task (ボットタスクを作成)」 アイコン](/mulesoft/current/ja-jp/rpa-home/_images/create-bot-task-icon.png)​) を BPMN エディターからプロセスフローの ​**「Sign-up to newsletter (ニュースレターに登録)」**​ タスクの後にドラッグします。
    
    ![3 つのステップ (ニュースレターページを開く、登録する、登録を確認する) が含まれる BPMN ダイアグラム](/mulesoft/current/ja-jp/rpa-home/_images/add-bot-task-to-process.png)
    
    ダイアグラムで自動的に新しいタスクが接続されない場合は、矢印を配置し直して新しいタスクが ​**\[Sign-up to newsletter (ニュースレターに登録)\]**​ タスクの後になり、​**\[End recording (レコーディングを終了)\]**​ 要素に接続するようにします。
2. 新しいタスク要素で、​`「Confirm sign-up」`​ (登録を確認) と記述します。
3. **\[Confirm sign-up (登録を確認)\]**​ タスクをダブルクリックしてワークフローを編集モードで開きます。
    
    このアクションにより、​**\[Workbench (ワークベンチ)\]**​ パネルで編集できるようにタスクが開きます。
4. **\[Workflow Initialization (ワークフロー初期化)\]**​ セクションで、​**\[Activity Parameters (アクティビティパラメーター)\]**​ をダブルクリックします。
    
    ![「Workflow Initialization (ワークフロー初期化)」 セクション](/mulesoft/current/ja-jp/rpa-home/_images/activity-parameters.png)
5. **\[generatedWebSession1\]**​ パラメーターをダブルクリックして ​**\[Used in this Workflow (このワークフローで使用)\]**​ セッションに移動します。
    
    または、矢印ボタンを使用してこのパラメーターを移動することもできます。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-tip" title="Tip"></i></td><td class="content">このチュートリアルのステップ 4.2 で Web タスクを作成している間に ​<strong>[Continue with already existing web session (既存の Web セッションで続行)]</strong>​ オプションをオンにした場合は、RPA Recorder によってこのアクションパラメーターが生成されています。</td></tr></tbody></table>
6. **\[OK\]**​ をクリックします。
7. **\[Toolbox (ツールボックス)\]**​ パネルをクリックします。
    
    このパネルが表示されない場合は、上部のメニューバーで ​**\[View (表示)\]**​ > ​**\[Show Toolbox (ツールボックスを表示)\]**​ に移動します。
8. **\[Web Automation (Web 自動化)\]**​ セクションから、​**\[Web Session(Chrome) (Web セッション (Chrome))\]**​ 要素を ​**\[Activity Workflow (アクティビティワークフロー)\]**​ セクションにドラッグします。
    
    ![「Web Session (Web セッション)」 要素が含まれるアクティビティワークフロー](/mulesoft/current/ja-jp/rpa-home/_images/drag-web-session.png)
    
    別の Web ブラウザーをデフォルトに設定している場合は、デフォルトのブラウザーに合わせて対応する ​**\[Web session (Web セッション)\]**​ 要素を使用してください。
9. **\[Activity Workflow (アクティビティワークフロー)\]**​ で追加したばかりの ​**\[Web Session (Web セッション)\]**​ 要素をダブルクリックします。
10. **\[Reuse Web Session (Web セッションを再利用)\]**​ で、​**\[Web Session id (Web セッション ID)\]**​ ドロップダウンメニューをクリックして ​**\[Activity Parameters (アクティビティパラメーター)\]**​ > ​**\[generatedWebSession1\]**​ を選択します。
    
    ![「generatedWebSession1」 パラメーターが選択されていることを示す Web セッションウィザード](/mulesoft/current/ja-jp/rpa-home/_images/web-session-configuration.png)
11. **\[OK\]**​ をクリックします。
12. **\[Toolbox (ツールボックス)\]**​ パネルで ​**\[Text Recognition (OCR) (テキスト認識 (OCR))\]**​ セクションを検索し、​**\[Intelligent OCR(2020) (インテリジェント OCR(2020))\]**​ 要素を ​**\[Activity Workflow (アクティビティワークフロー)\]**​ 内の ​**\[Web Session (Web セッション)\]**​ にドラッグします。
    
    ![「Intelligent OCR (2020) (インテリジェント OCR (2020))」 要素が含まれる 「Activity Workflow (アクティビティワークフロー)」 セクション](/mulesoft/current/ja-jp/rpa-home/_images/activity-workflow-ocr.png)
13. **\[Intelligent OC (2020) (インテリジェント OCR (2020))\]**​ 要素をダブルクリックします。
14. **\[Search Mode (検索モード)\]**​ で ​**\[Text Comparison (テキスト比較)\]**​ を選択します。
15. **\[Search Text (検索テキスト)\]**​ に​`「Thanks\s​**for\s**​signing\s*up」`​ (ご登録いただきありがとうございます) と記述します。
    
    この正規表現は、複数行にまたがるテキストにも一致します。
16. **\[OK\]**​ をクリックします。
17. 上部のメニューバーで ​**\[File (ファイル)\]**​ > ​**\[Save Project (プロジェクトを保存)\]**​ をクリックします。

テキスト認識タスクを追加してプロジェクトを保存したら、プロセスのローカルテストを実行します。

## [](#ステップ-5-4-プロセスのローカルテストを実行する)ステップ 5.4: プロセスのローカルテストを実行する

作成したプロセスのローカルテストを実行する手順は、次のとおりです。

1. プロジェクトが編集用に開いていることを確認します。
2. BPMN エディターで、​**\[Run Process (プロセスを実行)\]**​ (​![「Run Process (プロセスを実行)」 アイコン](/mulesoft/current/ja-jp/rpa-home/_images/run-process.png)​) ボタンをクリックします。
    
    このアクションにより、プロセスの実行が開始され、​**\[Test run information (テスト実行情報)\]**​ ウィンドウが表示されます。
    
    ![RPA Builder のテスト実行情報](/mulesoft/current/ja-jp/rpa-home/_images/builder-test-run-information.png)
    
    タスクの実行が開始されると、このウィンドウに新しいエントリが表示され、完了すると ​**\[Run state (実行状態)\]**​ 列に ​**\[Task execution succeeded (タスク実行に成功しました)\]**​ (​![「Task execution succeeded (タスク実行に成功しました)」 アイコン](/mulesoft/current/ja-jp/rpa-home/_images/task-execution-icon.png)​) アイコンが表示されます。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">RPA Bot では現在のデスクトップセッションを使用してテストが実行されるため、テストが完了するまで画面の要素は使用しないでください。そうしないと、テストが失敗する場合があります。</td></tr></tbody></table>
3. **\[Close (閉じる)\]**​ をクリックして ​**\[Test run information (テスト実行情報)\]**​ ウィンドウを閉じ、RPA Builder に戻ります。

テストに成功したことを確認したら、プロジェクトを RPA Manager にアップロードします。

## [](#ステップ-5-5-rpa-manager-にプロジェクトをアップロードする)ステップ 5.5: RPA Manager にプロジェクトをアップロードする

更新した自動化プロジェクトを RPA Manager にアップロードする手順は、次のとおりです。

1. RPA Builder で ​**\[File (ファイル)\]**​ > ​**\[Upload Project (プロジェクトをアップロード)\]**​ に移動します。
2. **\[Changes: (変更内容:)\]**​ 項目に説明を入力し、​**\[Upload (アップロード)\]**​ をクリックします。
3. アップロードに成功したことを確認して、​**\[OK\]**​ をクリックします。
4. RPA Builder を閉じます。

## [](#次のステップ)次のステップ

自動化プロジェクトを変更し、プロセスに新しいタスクを追加して、自動化プロセスが想定どおりに機能することを確認しました。次に、RPA Manager でテストプランを作成し、このプロジェクトのテストを実行しましょう。

[「ステップ 6: 自動化のテスト」](https://docs.mulesoft.com/jp/rpa-home/automation-tutorial-test)​に進む

## [](#関連情報)関連情報

- [RPA Builder の概要](https://docs.mulesoft.com/rpa-builder/latest/)
- [RPA Builder のインストールと設定](https://docs.mulesoft.com/rpa-builder/latest/install-and-configure)
- [ツールボックスリファレンス](https://docs.mulesoft.com/rpa-builder/latest/toolbox)