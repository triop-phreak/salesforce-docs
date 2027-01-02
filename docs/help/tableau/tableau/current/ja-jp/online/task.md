---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8e63d1c8294aae8dcaa8c6894c6c37661c15d8726df7574742abaf53e9e2ea64
title: タスクの管理
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/task.md
canonical_url: https://help.tableau.com/current/online/ja-jp/task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 685fbac64f83fa2bd086347288311a5c88f54e75922ccc0361e311f48e476f3d
description: Manage scheduled extract refreshes and flow tasks on a site.
---
[メイン コンテンツに進む](#main-content)

# タスクの管理

管理者は、抽出の更新またはスケジュールの削除を手動で実行できます。Tableau Prep フローでは、管理者は手動でのフローの実行、スケジュールの編集と削除ができます。

1. 管理対象のスケジュールがあるサイトにサインインし、\[タスク\] をクリックします。
2. スケジュールされた抽出の更新を 1 つ以上選択します。
3. \[アクション\] メニューから以下のいずれかを実行します。
    
    - \[スケジュールの変更\] を選択し、リストから新しいスケジュールを選択します。
    - \[今すぐ実行\] を選択して手動で更新を実行します。
        
        **注:** スケジュールされたタスクが抽出にない場合、\[データ接続\] ページからオンデマンドで更新できます。
    - \[削除\] をクリックし、選択されたデータ ソースのスケジュールを完全に削除します。

## フロー タスクの管理

管理者は、フローのスケジュール頻度や優先度を変更できるほか、フローのスケジュールを記述したり、フローを手動で実行したりするなど、\[タスク\] ページからすべてを行うことができます。

1. 管理対象のスケジュールがあるサイトにサインインし、\[タスク\] をクリックします。
2. \[フロー\] タブで、管理する 1 つまたは複数のフローを選択します。
3. \[アクション\] メニューから以下のいずれかを実行します。
    
    - \[今すぐ実行\] を選択して、フローを手動で実行します。
    - \[タスクの編集\] を選択して、フロー タスクを編集します。
    - \[スケジュールの変更\] を選択し、リストから新しいスケジュールを選択して、\[頻度の変更\] を選択します。
    - \[削除\] を選択して、選択したフローのスケジュールを完全に削除します。

## 関連項目

[抽出の更新に失敗した場合に所有者に通知する](https://help.tableau.com/current/online/ja-jp/to_refresh_enable_emails.htm)