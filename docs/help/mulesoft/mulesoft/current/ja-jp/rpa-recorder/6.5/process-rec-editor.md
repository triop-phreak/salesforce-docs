---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 40f9b66d6b9cd0e9e47c137b244d3b9f4e6aa5e9af87e03ca61e8df0713caf79
title: Process Recording Editor
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-recorder/6.5/process-rec-editor.md
canonical_url: https://docs.mulesoft.com/jp/rpa-recorder/6.5/process-rec-editor
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2eee14646b4206d05c64a7c9801b5f2a2c98e5c6e2c33f3eda6cdb35e1c5d115
description: MuleSoft Documentation Site
products:
  - RPA Recorder
release: "6.5"
latest: false
---
# Process Recording Editor

RPA Manager から RPA Recorder を起動した場合は、ドロップダウンメニューから選択することで、現在のプロセス BPMN と新たにレコーディングされたすべての BPMN を表示できます。

Process Recording Editor を開くには、プロセスを選択して ​**\[Edit, Merge and Upload Recordings (レコーディングの編集、マージ、アップロード)\]**​ (​!["\[Edit](/mulesoft/current/ja-jp/rpa-recorder/6.5/_images/edit-process-button.png) ボタン", 2%, 2%\]​) をクリックします。

![RPA Recorder のホーム画面](/mulesoft/current/ja-jp/rpa-recorder/6.5/_images/rpa-recorder-home.png)

## [](#process-recording-editor-のパネル)Process Recording Editor のパネル

Process Recording Editor には 2 つのメインパネルがあります。

- **Automation (自動化)**
    
    このパネルは、レコーディングの BPMN を編集するための完全に統合された BPMN モデラーを提供します。前回選択されていたレコーディングセッションが自動的にモデラーに読み込まれ、編集を開始できます。
- **Documentation (ドキュメント)**
    
    このパネルは、レコーディングされた各アクティビティのドキュメントを表示します。​**\[Automation (自動化)\]**​ パネルで要素を選択すると、レコーディングされたドキュメントが表示されます。
    
    \[Documentation (ドキュメント)\] パネルには、完全に統合されたテキストエディターがあります。アクティビティのドキュメントを編集するには、​**\[Edit (編集)\]**​ をクリックします。ドキュメントを編集したら、​**\[Save (保存)\]**​ をクリックして変更内容を適用してください。

![Process Recording Editor のパネル](/mulesoft/current/ja-jp/rpa-recorder/6.5/_images/recorder-editor-panels.png)

## [](#編集およびマージする-bpmn-の読み込み)編集およびマージする BPMN の読み込み

BPMN モデラーに BPMN を追加で読み込む手順は、次のとおりです。

1. **\[Load File (ファイルを読み込む)\]**​ (​![「Load File (ファイルを読み込む)」](/mulesoft/current/ja-jp/rpa-recorder/6.5/_images/load-file-button.png)​) をクリックします。
2. 追加する 1 つ以上の BPMN を選択して ​**\[Open (開く)\]**​ をクリックします。
    
    すべてのレコーディングは、プロセスとレコーディングの日付ごとに個別のフォルダーに保存されます。
3. ダイアログで、選択した BPMN をモデラーに現在表示されている BPMN にマージするか、または選択した BPMN で新しい BPMN を作成するかが尋ねられます。  
    ![BPMN のマージまたは新規作成ダイアログボックス](/mulesoft/current/ja-jp/rpa-recorder/6.5/_images/merge-or-create-bpmn.png)
4. 選択した BPMN をモデラーに既存の BPMN にマージするには ​**\[Yes (はい)\]**​ をクリックします。  
    インポート後に、新しい BPMN をドラッグアンドドロップ操作で編集および再編成できます。

## [](#編集後の-bpmn-を保存する)編集後の BPMN を保存する

編集およびマージした BPMN をローカルに保存する手順は、次のとおりです。

1. **\[Save (保存)\]**​ (​![「Save changes (変更を保存)」 ボタン](/mulesoft/current/ja-jp/rpa-recorder/6.5/_images/save-icon.png)​) をクリックします。
2. **\[Save As (別名で保存)\]**​ ダイアログでディレクトリを選択し、自動生成されたファイル名を変更する場合はファイル名を入力します。
3. **\[Save (保存)\]**​ をクリックします。

## [](#rpa-manager-への-bpmn-のアップロード)RPA Manager への BPMN のアップロード

BPMN とドキュメントのマージと編集が終わったら、​**\[Upload to RPA Manager (RPA Manager にアップロード)\]**​ アイコン (​![「Upload to RPA Manager (RPA Manager にアップロード)」 アイコン](/mulesoft/current/ja-jp/rpa-recorder/6.5/_images/upload-to-server-icon.png)​) をクリックして、新しいプロセス BMPN をアップロードします。アップロードが完了するとメッセージが表示されます。

Process Recording Editor と RPA Recorder を終了するには、右上隅にある ​**\[Close (閉じる)\]**​ (​![「Close  (閉じる)」 アイコン](/mulesoft/current/ja-jp/rpa-recorder/6.5/_images/close-icon.png)​) をクリックします。

## [](#関連情報)関連情報

- [ユーザーインターフェース](https://docs.mulesoft.com/jp/rpa-recorder/6.5/user-interface)