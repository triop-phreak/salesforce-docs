---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3ca743914affdae7f7fb37aed81b72a2f6047f0e6f0e67fea4e9dd2e0d7e7c72
title: Process Recording Editor
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-recorder/6.2/process-rec-editor.md
canonical_url: https://docs.mulesoft.com/jp/rpa-recorder/6.2/process-rec-editor
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5f65c6005dc00178462bbd486c7d7a254712ea8b3fb890e17d69724be3b3cc6e
description: MuleSoft Documentation Site
products:
  - RPA Recorder
release: "6.2"
latest: false
---
# Process Recording Editor

RPA Manager から RPA Recorder を起動した場合は、ドロップダウンメニューから選択することで、現在のプロセス BPMN と新たにレコーディングされたすべての BPMN を表示できます。

Process Recording Editor を開くには、プロセスを選択して ​**\[Edit, Merge and Upload Recordings (レコーディングの編集、マージ、アップロード)\]**​ (​![「Edit, Merge and Upload Recordings (レコーディングの編集、マージ、アップロード)」 ボタン](/mulesoft/current/ja-jp/rpa-recorder/6.2/_images/edit-process-button.png)​) をクリックします。

![RPA Recorder のホーム画面](/mulesoft/current/ja-jp/rpa-recorder/6.2/_images/rpa-recorder-home.png)

## [](#process-recording-editor-のパネル)Process Recording Editor のパネル

Process Recording Editor には 2 つのメインパネルがあります。

- **Automation (自動化)**
    
    このパネルは、レコーディングの BPMN を編集するための完全に統合された BPMN モデラーを提供します。前回選択されていたレコーディングセッションが自動的にモデラーに読み込まれ、編集を開始できます。
- **Documentation (ドキュメント)**
    
    このパネルは、レコーディングされた各アクティビティのドキュメントを表示します。​**\[Automation (自動化)\]**​ パネルで要素を選択すると、レコーディングされたドキュメントが表示されます。
    
    \[Documentation (ドキュメント)\] パネルには、完全に統合されたテキストエディターがあります。アクティビティのドキュメントを編集するには、​**\[Edit (編集)\]**​ をクリックします。ドキュメントを編集したら、​**\[Save (保存)\]**​ をクリックして変更内容を適用してください。

![Process Recording Editor のパネル](/mulesoft/current/ja-jp/rpa-recorder/6.2/_images/recorder-editor-panels.png)

## [](#編集およびマージする-bpmn-の読み込み)編集およびマージする BPMN の読み込み

BPMN モデラーに BPMN を追加で読み込む手順は、次のとおりです。

1. **\[Load File (ファイルを読み込む)\]**​ (​![「Load File (ファイルを読み込む)」](/mulesoft/current/ja-jp/rpa-recorder/6.2/_images/load-file-button.png)​) をクリックします。
2. 追加する 1 つ以上の BPMN を選択して ​**\[Open (開く)\]**​ をクリックします。
    
    すべてのレコーディングは、プロセスとレコーディングの日付ごとに個別のフォルダーに保存されます。
3. ダイアログで、選択した BPMN をモデラーに現在表示されている BPMN にマージするか、または選択した BPMN で新しい BPMN を作成するかが尋ねられます。  
    ![BPMN のマージまたは新規作成ダイアログボックス](/mulesoft/current/ja-jp/rpa-recorder/6.2/_images/merge-or-create-bpmn.png)
4. 選択した BPMN をモデラーに既存の BPMN にマージするには ​**\[Yes (はい)\]**​ をクリックします。  
    インポート後に、新しい BPMN をドラッグアンドドロップ操作で編集および再編成できます。

## [](#編集後の-bpmn-の保存)編集後の BPMN の保存

編集およびマージした BPMN をローカルに保存するには、​**\[Save (保存)\]**​ をクリックします。

- 最初に保存するときには、ダイアログボックスが開いて、BPMN のファイル名と、新しい BMPN を識別しやすくするためのプロセスバリエーションタグを入力するように求められます。  
    ​![「Save Recording As (レコーディングを別名で保存)」 ダイアログボックス](/mulesoft/current/ja-jp/rpa-recorder/6.2/_images/save-recording-as-dialog.png)
    
    1. フォルダーアイコンをクリックすると別の保存場所を選択できます。
    2. **\[Save (保存)\]**​ をクリックして BPMN を保存します。
- 2 回目以降に保存するときには、​**\[Save (保存)\]\]**​ (​![「Save changes (変更を保存)」 ボタン](/mulesoft/current/ja-jp/rpa-recorder/6.2/_images/save-icon.png)​) をクリックして、選択したファイル名と場所で変更内容を保存できます。

**\[Save Recording As (レコーディングを別名で保存)\]**​ ダイアログボックスを再び開いて、新しい名前、バリエーションタグ、保存場所を選択するには、​**Save As (別名で保存)\]**​ (​![「Save As (別名で保存)」](/mulesoft/current/ja-jp/rpa-recorder/6.2/_images/save-icon-dark.png) ボタン, 2%, 2%\]​) をクリックします。

## [](#rpa-manager-への-bpmn-のアップロード)RPA Manager への BPMN のアップロード

BPMN とドキュメントのマージと編集が終わったら、​**\[Upload to RPA Manager (RPA Manager にアップロード)\]**​ アイコン (​![「Upload to RPA Manager (RPA Manager にアップロード)」 アイコン](/mulesoft/current/ja-jp/rpa-recorder/6.2/_images/upload-to-server-icon.png)​) をクリックして、新しいプロセス BMPN をアップロードします。アップロードが完了するとメッセージが表示されます。

Process Recording Editor と RPA Recorder を終了するには、右上隅にある ​**\[Close (閉じる)\]**​ (​![「Close  (閉じる)」 アイコン](/mulesoft/current/ja-jp/rpa-recorder/6.2/_images/close-icon.png)​) をクリックします。

## [](#関連情報)関連情報

- [ユーザーインターフェース](https://docs.mulesoft.com/jp/rpa-recorder/6.2/user-interface)