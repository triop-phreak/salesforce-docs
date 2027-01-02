---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8381d8f8699f43716541f4c762319329d15899042b60cfbac427c8ca529f037f
title: "クイック スタート: スケジュールに基づく抽出の更新"
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/qs_refresh_extracts.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/qs_refresh_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2cf188ea8e9a7a1b34c4438f1ac71adf68e9035542a4a87b35d74ae0ee3ac37e
description: "Quick start: refresh extracts on a schedule on Tableau Server."
---
[メイン コンテンツに進む](#main-content)

# クイック スタート: スケジュールに基づく抽出の更新

データ抽出に接続しているパブリッシュされたワークブックの場合、接続されているすべてのワークブックで常に最新のデータを表示するため、反復的なスケジュールで抽出を更新するようサーバーを設定できます。

スケジュール更新するには、管理者またはデータ所有者パーミッションが必要です。

**注:** このトピックは、Tableau Server にパブリッシュされる抽出に適用されます。Tableau Cloud での抽出の更新方法は、接続する参照元データによって異なります。詳細については、[「データを最新に保つ」](https://help.tableau.com/current/online/ja-jp/to_keep_data_fresh.htm)を参照してください。

## 1 サーバー上でのスケジュールの設定

サーバーにサインインし、\[スケジュール\] ページに移動してから、**\[新規スケジュール\]** をクリックします。

![スケジュールされた抽出更新のリスト。](/tableau/next/ja-jp/server-linux/ja-jp/Img/refresh_extracts1.png)

Tableau はいくつかの更新スケジュールを提供します。必要な追加スケジュールを作成します。

## 2 スケジュールに基づく抽出の更新と失敗メールを有効にする

サーバー管理者またはサイト管理者として、スケジュールや、抽出更新が失敗した場合のメール通知を有効にすることができます。

\[設定\] を選択してから、\[全般\] ページに移動します。

- \[メール通知\] で \[スケジュールされた更新に失敗した場合、データ ソースおよびワークブックの所有者にメールを送信する\] を選択します。
- \[埋め込み認証資格情報\] の下で、両方のチェック ボックスをオンにし、パブリッシャーに対して認証資格情報の埋め込みと抽出更新のスケジュールを許可します。
    
    ![メール通知と埋め込み認証資格情報のチェックボックスを含む一般設定。](/tableau/next/ja-jp/server-linux/ja-jp/Img/refresh_extracts2.png)

## 3 抽出を含むワークブックのパブリッシュ

Tableau Desktop で、**\[サーバー\]** > **\[ワークブックのパブリッシュ\]** を選択します。まだの場合はサーバーにサインインします。**\[Tableau Server にワークブックをパブリッシュ\]** ダイアログ ボックスで、**\[スケジュールと認証\]** をクリックします。**\[抽出スケジュール\]** で、リストからスケジュールを選択します。

![更新スケジュールを設定するオプションを使用して、ワークブックを Tableau Server にパブリッシュするためのフォーム。](/tableau/next/ja-jp/server-linux/ja-jp/Img/refresh_extracts3.png)

元のデータで認証が必要な場合、それらのデータへのアクセス方法も選択する必要があります。

## 4 更新パフォーマンスの監視

**\[ステータス\]** ページの **\[抽出のバックグラウンド タスク\]** を表示してスケジュールされたタスクを監視できます。

![抽出のバックグラウンド タスクを含む、サーバー ステータス項目のリスト。](/tableau/next/ja-jp/server-linux/ja-jp/Img/refresh_extracts4.png)