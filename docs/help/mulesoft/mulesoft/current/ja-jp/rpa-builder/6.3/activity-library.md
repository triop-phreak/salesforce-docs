---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f9cb0761939063b08a0dc4740f913f14606a249d566aafcc31604d76cd6ac0cc
title: アクティビティライブラリの使用
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.3/activity-library.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.3/activity-library
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6f52a2a29a8b19727ae5876f9e16ba4a8ca44c688813919a194794c07cbfd5bf
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.3"
latest: false
---
# アクティビティライブラリの使用

アクティビティライブラリでは、ビジネスプロセスの自動化中に繰り返される特定のアクティビティ (ログインなど) を再利用して、同じワークフローが複数回作成されることを回避できます。

アクティビティライブラリエクスプローラーを使用して、アクティビティを編集、コピー、削除したり、アクティビティタグに基づいて組織のライブラリのアクティビティを検索したりします。アクティビティをパッケージファイル ​`(.calw)`​ にエクスポートしたり、これらのアクティビティパッケージファイルをアクティビティライブラリにインポートしたりできます。

アクティビティタグを作成してアクティビティに割り当てることで、さらに分類して絞り込むことができます。

## [](#始める前に)始める前に

- アクティビティライブラリを開いて使用するには、​**「Activity Library Open (アクティビティライブラリのオープン)」**​および​**「Activity Library Administration (アクティビティライブラリの管理)」**​権限が必要です。
    
    ユーザー権限を割り当てる方法についての詳細は、​[「ユーザーに権限を割り当てる」](https://docs.mulesoft.com/jp/rpa-manager/usermanagement-manage#assign-privileges-to-a-user)​を参照してください。

## [](#アクティビティライブラリにアクティビティをアップロードする)アクティビティライブラリにアクティビティをアップロードする

アクティビティライブラリにアクティビティをアップロードする手順は、次のとおりです。

1. RPA Builder でプロセスを開き、編集できるようにします。
2. アクティビティをクリックして選択し、コンテキストパッドを開きます。
3. コンテキストパッドで、​**\[Add to Activity Library (アクティビティライブラリに追加)\]**​ (​!["\[Add to Activity Library (アクティビティライブラリに追加)](/mulesoft/current/ja-jp/rpa-builder/6.3/_images/add-to-activity-library-icon.png) アイコン", 2%, 2%\]​) をクリックします。
    
    ![アクティビティのコンテキストパッド](/mulesoft/current/ja-jp/rpa-builder/6.3/_images/context-pad.png)
4. **\[Upload Workflow to Activity Library (アクティビティライブラリにワークフローをアップロード)\]**​ ウィンドウで、アクティビティの名前と説明を入力します。
    
    !["\[Upload Workflow to Activity Library (アクティビティライブラリにワークフローをアップロード)](/mulesoft/current/ja-jp/rpa-builder/6.3/_images/upload-workflow-to-activity-library.png) ウィンドウ", 50%, 50%\]
    
    <table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">各アクティビティには、60 文字以下の一意の名前が設定されている必要があります。そうでないと、RPA Builder によってアップロードがキャンセルされて、エラーメッセージが表示されます。</td></tr></tbody></table>
5. **\[Upload (アップロード)\]**​ をクリックします。

## [](#アクティビティライブラリからアクティビティをインポートする)アクティビティライブラリからアクティビティをインポートする

アクティビティライブラリからプロジェクトにアクティビティをインポートする手順は、次のとおりです。

1. プロジェクトのアクティビティを選択します。
2. コンテキストパッドで、​**\[Import Workflow from Activity Library (アクティビティライブラリからワークフローをインポート)\]**​ (​!["\[Import Workflow from Activity Library (アクティビティライブラリからワークフローをインポート)](/mulesoft/current/ja-jp/rpa-builder/6.3/_images/import-workflow-from-activity-library-icon.png) アイコン", 2%, 2%\]​) をクリックします。
3. インポートするアクティビティを選択し、使用方法に応じて、​**\[Add as a library reference (ライブラリ参照として追加)\]**​ または ​**\[Add as a local copy (ローカルコピーとして追加)\]**​ のいずれかをクリックします。
    
    - **Add as a library reference (ライブラリ参照として追加)**
        
        この方法では、アクティビティライブラリのアクティビティへのリンクが各プロセスに作成されます。アクティビティはすでにライブラリに保存されているため、再度アップロードされることはありません。参照の名前が自動的にアクティビティに割り当てられます。この名前は BPMN エディターで変更することはできません。参照されるワークフローがあるアクティビティでは、タスク要素の背景がグレーになります。
        
        ![参照されるワークフローがあることを示すためにグレーの背景が表示されているアクティビティ](/mulesoft/current/ja-jp/rpa-builder/6.3/_images/referenced-activity.png)
        
        アクティビティライブラリのアクティビティを参照としてインポートする場合、アクティビティに含まれているアクティビティパラメーターがプロセスに適合するかどうかがチェックされます。アクティビティ (またはその背後のワークフロー) に、プロセスにないアクティビティパラメーターが含まれている場合、それらのパラメーターをプロセスに追加するか、インポートをキャンセルします。
        
        プロセスのアクティビティパラメーターと同じ名前が使用されているのにデータ型が異なるアクティビティパラメーターが含まれているアクティビティはインポートできません。
    - **Add as a local copy (ローカルコピーとして追加)**
        
        この方法では、アクティビティの背後にあるワークフローのローカルコピーが作成され、プロジェクトに挿入されます。これにより、変更が可能になります。ただし、アクティビティライブラリのアクティビティへの参照がないため、アクティビティライブラリのアクティビティが変更されても、ローカルコピーは自動的に更新されません。

## [](#change-the-revision-of-a-referenced-activity)参照されるアクティビティのリビジョンを変更する

参照されるアクティビティのデプロイされるリビジョンがプロセスで正常に機能しない場合、または誤って ​[RPA Manager を使用して最新のリビジョンをデプロイした](https://docs.mulesoft.com/jp/rpa-manager/processoperations-upcomingprocesschanges#deploy-the-latest-version-of-an-activity)​場合は、次の手順に従ってアクティビティを前のリビジョンまたは後のリビジョンに戻してください。

1. BPMN エディターで、参照するアクティビティをクリックします。
2. コンテキストパッドで、​**\[Show Activity Log (アクティビティログを表示)\]**​ (​!["\[Show Log (ログを表示)](/mulesoft/current/ja-jp/rpa-builder/6.3/_images/activity-library-explorer-toolbar-show-log.png) ボタン", 2%, 2%\]​) をクリックします。
3. **\[Activity Log (アクティビティログ)\]**​ ウィンドウで、使用するリビジョンを選択します。リンク記号に現在参照されているリビジョンが表示されます。
4. **\[Download (ダウンロード)\]**​ をクリックします。
5. **\[A workflow is already mapped to this activity (ワークフローはすでにこのアクティビティにマップされています)\]**​ ウィンドウで、​**\[はい\]**​ をクリックしてワークフローを選択したリビジョンに置き換えます。

## [](#参照されるアクティビティをローカルコピーに変換する)参照されるアクティビティをローカルコピーに変換する

参照されるアクティビティのコピーを作成すると、そのアクティビティを変更できるようになります。

参照されるアクティビティのローカルコピーを作成する手順は、次のとおりです。

1. BMPN エディターで、コピーする参照されるアクティビティをダブルクリックします。
2. **\[Create Copy (コピーを作成)\]**​ をクリックします。

**\[Create a Copy (コピーを作成)\]**​ をクリックすると、アクティビティの背後にあるワークフローがワークベンチで開き、編集できるようになります。アクティビティの参照は失われるため、次回アクティビティをアップロードするときは、新しいワークフローとして処理されます。

## [](#関連情報)関連情報

- [アクティビティライブラリエクスプローラー](https://docs.mulesoft.com/jp/rpa-builder/6.3/activity-library-explorer)
- [アクティビティタグ](https://docs.mulesoft.com/jp/rpa-builder/6.3/activity-tags)