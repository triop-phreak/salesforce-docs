---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a9ee1f52f2a06360c2017c66918b22b9087dedc727c925d641685144b2aa1017
title: すべての Active Directory グループをスケジュールに従って同期する
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/qs_ad_group_sync.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/qs_ad_group_sync.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a85949a5ebe370e9cf900cc632910281fdef0826d65f4e2454855e9ee141042c
description: Synchronize all Active Directory groups on Tableau Server on a schedule.
---
[メイン コンテンツに進む](#main-content)

# すべての Active Directory グループをスケジュールに従って同期する

Tableau Server で Active Directory グループをインポートした後、スケジュールを設定することで、Tableau Server 内での同期を保つことができます。また、いつでもオンデマンドでサーバー上のすべての Active Directory グループを同期することもできます。ユーザーが同期されている間、グループに対する最小限のサイト ロール設定が適用されます。

**注**: ユーザーとグループの同期のコンテキストでは、LDAP アイデンティティ ストアを使用して構成された Tableau Server は Active Directory と同等です。Tableau Server の Active Directory 同期機能は、適切に構成された LDAP ディレクトリ ソリューションとシームレスに連動します。

バージョン 2021.1.23、2021.2.21、2021.3.20、2021.4.15、2022.1.11、2022.3.3、2023.1 以降では、スケジュールされたグループ同期がキャンセルされるまでの最大時間制限を設定することができるようになりました。既定の制限時間は 4 時間です。詳細については、「[backgrounder.timeout.sync\_ad\_group](https://help.tableau.com/v0.0/server-linux/ja-jp/cli_configuration-set_tsm.htm#backgrounder_timeout_ad_group_sync)」を参照してください。

## 1 同期に対する最小限のサイト ロールを設定する

サイト内で \[グループ\] をクリックします。グループを選択してから、\[アクション\] > \[最小限のサイト ロール\] をクリックします。最小限のサイト ロールを選択してから、\[サイト ロールの変更\] をクリックします。サーバーとサイト管理者はグループ ユーザーに対し、Active Directory 同期の間に適用される最小限のサイト ロールを設定できます。最小限のサイト ロールを設定しない場合、新しいユーザーはライセンスなしとして追加されます。

![グループのサイト ロールを変更するためのオプションを含むドロップダウン メニュー。](/tableau/next/ja-jp/server-linux/ja-jp/Img/qs_adsync_1.png)

同期すると、ユーザーのサイト ロールのレベルが上がりますが、ユーザーのサイト ロールのレベルが下がることはありません。

## 2 スケジュールの設定

サーバー管理者は、サーバーの \[設定\] ページの \[全般\] タブ上ですべての Active Directory グループに対して同期を有効化できます。同期を有効にし、頻度設定を選択してから、\[保存\] をクリックします。

![定期的なスケジュールで Active Directory 同期を設定するためのオプションを含むフォーム。](/tableau/next/ja-jp/server-linux/ja-jp/Img/qs_adsync_2.png)

サーバー上のすべての Active Directory グループは同じスケジュールにしたがって同期されます。

## 3 オンデマンドでの同期の実行 (オプション)

\[設定\] ページの \[全般\] タブで、\[すべてのグループを同期\] をクリックして Tableau Server 上のすべての Active Directory グループを直ちに同期します。新しいユーザーと変更がサーバー上のすべての Active Directory グループに適用されていることを確認するには、いつでもこのボタンをクリックします。

![すべてのグループを同期するオプションを含む、Active Directory 同期の設定オプションを含むフォーム。](/tableau/next/ja-jp/server-linux/ja-jp/Img/qs_adsync_3.png)

スケジュール外のサーバー上ですべての Active Directory グループを同期するには、\[すべてのグループを同期\] をクリックします。

## 4 同期タスクのステータスを表示する

サーバーとサイト管理者は、**\[抽出以外のバックグラウンド タスク\]** 管理ビューの Active Directory 同期ジョブの結果を表示できます。サーバー上またはサイト内で、\[ステータス\] をクリックします。\[分析\] の下で、\[Active Directory グループ同期のキュー\] および \[Active Directory グループの同期\] タスクで、\[抽出でのバックグラウンド タスク\] およびフィルターをクリックします。

![サーバー上で実行されているバックグラウンド タスクを表示するサーバー ステータス ウィンドウ。](/tableau/next/ja-jp/server-linux/ja-jp/Img/groups_adsync_viewtasks.png)

**\[Active Directory グループ同期のキュー\]** は実行する **\[Active Directory グループの同期\]** タスクをキューに追加します。