---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ed500932567d73485f43fd5f5fb968e381d325aab214e965b09de01f0927ede2
title: プロセスレコーディングエディター
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-recorder/6.0/process-rec-editor.md
canonical_url: https://docs.mulesoft.com/jp/rpa-recorder/6.0/process-rec-editor
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bd94fb98ccbcc09672c6bf76b3a428540b43893f771a47a7c9ee14323e722837
description: MuleSoft Documentation Site
products:
  - RPA Recorder
release: "6.0"
latest: false
---
# プロセスレコーディングエディター

RPA Builder から RPA Recorder を起動した場合は、ドロップダウンメニューから選択することで、現在のプロセス BPMN と新たにレコーディングされたすべての BPMN を表示できます。

プロセスを選択し、​**\[Edit, Merge and Upload Recordings (レコーディングの編集、マージ、およびアップロード)\]**​ ボタン (​![「Edit, Merge and Upload Recordings (レコーディングの編集、マージ、およびアップロード)」 ボタン](/mulesoft/current/ja-jp/rpa-recorder/6.0/_images/edit-process-button.png)​) をクリックして Process Recording Editor を開きます。

![RPA Recorder のホーム画面](/mulesoft/current/ja-jp/rpa-recorder/6.0/_images/rpa-recorder-home.png)

## [](#process-recording-editor-のパネル)Process Recording Editor のパネル

Process Recording Editor には 2 つのメインパネルがあります。

- **Automation (自動化)**
    
    このパネルは、レコーディングの BPMN を編集するための完全に統合された BPMN モデラーを提供します。前回選択されていたレコーディングセッションが自動的にモデラーに読み込まれ、編集を開始できます。
- **Documentation (ドキュメント)**
    
    このパネルは、レコーディングされた各アクティビティのドキュメントを表示します。​**\[Automation (自動化)\]**​ パネルで要素を選択すると、レコーディングされたドキュメントが表示されます。
    
    \[Documentation (ドキュメント)\] パネルには、完全に統合されたテキストエディターがあります。​**\[Edit (編集)\]**​ をクリックすることで、すべてのアクティビティのドキュメントを編集できます。ドキュメントを編集したら、​**\[Save (保存)\]**​ をクリックして変更内容を適用してください。

![Process Recording Editor のパネル](/mulesoft/current/ja-jp/rpa-recorder/6.0/_images/recorder-editor-panels.png)

## [](#編集およびマージする-bpmn-の読み込み)編集およびマージする BPMN の読み込み

BPMN モデラーに BPMN を追加で読み込むことができます。

1. **\[Load File (ファイルを読み込む)\]**​ (​![「Load File (ファイルを読み込む)」](/mulesoft/current/ja-jp/rpa-recorder/6.0/_images/load-file-button.png)​) ボタンをクリックします。
2. 追加する 1 つ以上の BPMN を選択して ​**\[Open (開く)\]**​ をクリックします。
    
    すべてのレコーディングは、プロセスとレコーディングの日付ごとに個別のフォルダーに保存されます。
3. ダイアログボックスが開いて、選択した BPMN をモデラーに現在表示されている BPMN にマージするか、または選択した BPMN で新しい BPMN を作成するかが尋ねられます。  
    ![BPMN のマージまたは新規作成ダイアログボックス](/mulesoft/current/ja-jp/rpa-recorder/6.0/_images/merge-or-create-bpmn.png)
4. 選択した BPMN をモデラーに既存の BPMN にマージするには ​**\[Yes (はい)\]**​ をクリックします。  
    インポート後に、新しい BPMN をドラッグアンドドロップ操作で編集および再編成できます。

## [](#編集後の-bpmn-の保存)編集後の BPMN の保存

編集およびマージした BPMN をローカルに保存するには、​**\[Save (保存)\]**​ をクリックします。

- 最初に保存するときには、BPMN のファイル名と、新しい BMPN を識別しやすくするためのプロセスバリエーションタグを入力するためのダイアログボックスが開きます。  
    ​![「Save Recording As (レコーディングを別名で保存)」 ダイアログボックス](/mulesoft/current/ja-jp/rpa-recorder/6.0/_images/save-recording-as-dialog.png)
    
    1. フォルダーアイコンをクリックすると別の保存場所を選択できます。
    2. **\[Save (保存)\]**​ をクリックして BPMN を保存します。
- 回目以降に保存するときには、​**\[Save (保存)\]**​ ボタン (​![「Save Changes (変更を保存)」 ボタン](/mulesoft/current/ja-jp/rpa-recorder/6.0/_images/save-icon.png)​) をクリックして、選択したファイル名と場所で変更内容を保存できます。

**\[Save As (別名で保存)\]**​ ボタン (​![「Save As (別名で保存)」 ボタン](/mulesoft/current/ja-jp/rpa-recorder/6.0/_images/save-icon-dark.png)​) をクリックすると、​**「Save Recording As (レコーディングを別名で保存)」**​ ダイアログボックスを再び開き、新しい名前、バリエーションタグ、保存場所を選択できます。

## [](#rpa-manager-への-bpmn-のアップロード)RPA Manager への BPMN のアップロード

BPMN とドキュメントのマージと編集が終わったら、​**\[Upload to RPA Manager (RPA Manager にアップロード)\]**​ アイコン (​![「Upload to RPA Manager (RPA Manager にアップロード)」 アイコン](/mulesoft/current/ja-jp/rpa-recorder/6.0/_images/upload-to-server-icon.png)​) をクリックして、新しいプロセス BMPN を RPA Manager にアップロードできます。アップロードが完了するとメッセージが表示されます。

Process Recording Editor と RPA Recorder を終了するには、右上隅にある ​**\[Close (閉じる)\]**​ アイコン (​![「Close (閉じる)」 アイコン](/mulesoft/current/ja-jp/rpa-recorder/6.0/_images/close-icon.png)​) をクリックします。