---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 49d89a468deb0d95256aa7eb64b1f7a73931eebf92b52ffad3068026b8c9d879
title: アクティビティライブラリエクスプローラー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.4/activity-library-explorer.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.4/activity-library-explorer
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3665f72e73699b4134fd6ae59acf68dc8237676175fc805f889584ed1506b1fb
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.4"
latest: false
---
# アクティビティライブラリエクスプローラー

アクティビティライブラリエクスプローラーでは、組織に割り当てられているすべてのアクティビティテンプレートを表示できます。​**「Activity Library Administration (アクティビティライブラリの管理)」**​権限を持つ組織のすべてのユーザーは、同じアクティビティライブラリにアクセスできます。

![「Activity Library Explorer (アクティビティライブラリエクスプローラー) ウィンドウ」](/mulesoft/current/ja-jp/rpa-builder/6.4/_images/activity-library-explorer.png)

別のユーザーがアクティビティを追加した場合、​**\[Refresh (更新)\]**​ (​![「Refresh (更新) ボタン」](/mulesoft/current/ja-jp/rpa-builder/6.4/_images/activity-library-explorer-toolbar-refresh.png)​) をクリックし、アクティビティライブラリエクスプローラーを更新して変更を確認します。

ワークフローの概要を表示するには、アクティビティを選択して ​**\[Show Outline (概要を表示)\]**​ (​![「Show Outline (概要を表示) ボタン」](/mulesoft/current/ja-jp/rpa-builder/6.4/_images/activity-library-explorer-toolbar-show-outline.png)​) をクリックします。

アクティビティのすべてのリビジョンを表示するには、アクティビティを選択して ​**\[Show Log (ログを表示)\]**​ (​![「Show Log (ログを表示) ボタン」](/mulesoft/current/ja-jp/rpa-builder/6.4/_images/activity-library-explorer-toolbar-show-log.png)​) をクリックします。

アクティビティタグを作成してアクティビティに割り当てるには、​**\[Manage Activity Tags (アクティビティタグを管理)\]**​ (​![「Manage Activity Tags (アクティビティタグを管理) ボタン」](/mulesoft/current/ja-jp/rpa-builder/6.4/_images/activity-library-explorer-toolbar-manage-activity-tags.png)​) をクリックします。

## [](#アクティビティを編集コピー削除する)アクティビティを編集、コピー、削除する

アクティビティの個別編集モードを開いて変更するには、アクティビティを選択して ​**Edit**​ (​![「Edit (編集) ボタン」](/mulesoft/current/ja-jp/rpa-builder/6.4/_images/edit-icon.png)​) をクリックします。

アクティビティのコピーを作成するには、アクティビティを選択して ​**\[Copy (コピー)\]**​ (​![「Copy (コピー) ボタン」](/mulesoft/current/ja-jp/rpa-builder/6.4/_images/copy-icon.png)​) をクリックします。デフォルトでは、このプロセスですべての情報 (名前、説明、アクティビティタグなど) がコピーされます。アップロード時にアクティビティライブラリでアクティビティ名に ​_\[Copy of (コピー:)\]_​ のプレフィックスが付加されます。この情報は、必要に応じて後で編集できます。

アクティビティを削除するには、アクティビティを選択して ​**\[Delete from Library (ライブラリから削除)\]**​ (​![「Delete from Library (ライブラリから削除) ボタン」](/mulesoft/current/ja-jp/rpa-builder/6.4/_images/delete-icon-alt.png)​)​\* \*​をクリックします。

## [](#アクティビティをインポートおよびエクスポートする)アクティビティをインポートおよびエクスポートする

アクティビティライブラリでは、アクティビティをパッケージファイル ​`(.calw)`​ にエクスポートしたり、これらのアクティビティパッケージファイルをアクティビティライブラリにインポートしたりできます。

アクティビティライブラリのアクティビティライブラリワークフローを ​`(.calw)`​ パッケージファイルとしてファイルシステムにエクスポートするには、​**\[Export (エクスポート)\]**​(​![「Export (エクスポート) ボタン」](/mulesoft/current/ja-jp/rpa-builder/6.4/_images/activity-library-explorer-toolbar-export.png)​) をクリックします。  
アクティビティライブラリワークフローをファイルにエクスポートするときに、User Account Variables および Activity Parameters アクションステップのウィザードに保存されたパスワードとすべての機密情報 (OAuth ログイン情報や AWS ログイン情報のシークレットなど) は、共有されないように RPA Builder によって削除されます。

ファイルシステムのアクティビティライブラリワークフローパッケージ ​`(.calw)`​ ファイルをアクティビティライブラリにインポートするには、​**\[Import (インポート)\]**​(​![「Import (インポート) ボタン」](/mulesoft/current/ja-jp/rpa-builder/6.4/_images/activity-library-explorer-toolbar-import.png)​) をクリックします。

## [](#関連情報)関連情報

- [アクティビティライブラリの使用](https://docs.mulesoft.com/jp/rpa-builder/6.4/activity-library)
- [アクティビティタグ](https://docs.mulesoft.com/jp/rpa-builder/6.4/activity-tags)
- [RPA Manager: 予定されているプロセスの変更](https://docs.mulesoft.com/jp/rpa-manager/processoperations-upcomingprocesschanges)