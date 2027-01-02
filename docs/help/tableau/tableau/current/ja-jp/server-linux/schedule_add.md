---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2a6d6a5796200f179eabb509620936e81bd55590840c7f6d4dc98fa094e2f2de
title: 定期的なデータ更新
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/schedule_add.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/schedule_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df894ec35842ab797b95b23feae9822177326aecdac47738a4256c8da2b007f1
description: Schedule extract refresh tasks for cloud-hosted data on Tableau Cloud.
---
[メイン コンテンツに進む](#main-content)

# 定期的なデータ更新

パブリッシュされた抽出データソースや、抽出に接続するパブリッシュされたワークブックについては、更新タスクのスケジュールを設定できます。新しいスケジュールは、Tableau Server 管理者が \[スケジュール\] ページで作成できます。詳細については、「[スケジュールの作成または変更](https://help.tableau.com/current/server-linux/ja-jp/schedule_manage_create.htm)」を参照してください。

フロー出力を更新する方法については、「[](https://help.tableau.com/current/server/ja-jp/prep_conductor_schedule_flow_task.htm)[フロー タスクのスケジュール](https://help.tableau.com/current/server-linux/ja-jp/prep_conductor_schedule_flow_task.htm)」を参照してください。

不要なスケジュールされた更新を回避するには、抽出をオンデマンドで更新するパーミッションをユーザーに付与することを検討してください。詳細については、「ワークブックまたはデータ ソースの[抽出の更新](https://help.tableau.com/current/server/ja-jp/permissions_capabilities.htm)」を参照してください。

1. Tableau Server にサインインしたら、左側のナビゲーション ペインから \[検索\] を選択し、更新するコンテンツのタイプに応じてドロップダウン メニューから \[すべてのワークブック\] または \[すべてのデータ ソース\] を選択します。
2. 更新するワークブックまたはデータ ソースのチェック ボックスを選択し、\[アクション\] > \[抽出の更新\] を選択します。
3. \[抽出の作成\] ダイアログ ボックスで \[推奨事項\] タブを選択し、次の手順を実行します。
    
    1. 必要なスケジュールを選択します。
    2. 利用可能な場合は、完全更新または増分更新を指定します。
        
        既定では、完全更新が実行されます。増分更新を使用できるのは、抽出をパブリッシュする前に Tableau Desktop または Tableau Server の Web 作成で増分更新を設定している場合のみです。詳細については、Tableau ヘルプの「[抽出の更新](https://help.tableau.com/current/pro/desktop/ja-jp/extracting_refresh.htm)」を参照してください。
    3. \[更新のスケジュール\] ボタンをクリックします。
        
        ![抽出更新をスケジュールするためのダイアログ ボックス。](/tableau/current/ja-jp/server-linux/ja-jp/Img/schedule_add1.png)