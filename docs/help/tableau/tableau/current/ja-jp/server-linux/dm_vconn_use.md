---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6ffd9c25e630223891444e2eda6a3a534115ff98966b133cad8d9afe3c51c25b
title: 仮想接続を使用する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/dm_vconn_use.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/dm_vconn_use.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 16ed23d6d3fce3d3b7efa11568cd189047229a67d5035d3d9b8bba0cac7e4e8c
description: Connect to, edit, and manage revisions of a published virtual connection.
products:
  - Tableau Data Management
---
[メイン コンテンツに進む](#main-content)

# 仮想接続を使用する

仮想接続をパブリッシュして、パーミッションを設定すると、ユーザーは仮想接続を使用して、Tableau のすべてのデータにアクセスするのと同じ方法でデータに接続できるようになります。仮想接続または接続のデータ ポリシーを編集する必要がある場合 (参照元スキーマを変更する場合など) は、仮想接続エディターで接続を開き、変更を加えて、更新を保存またはパブリッシュします。ワークブック内の既存のデータ ソースを仮想接続に置き換えることもできます。

## 仮想接続に接続する

Tableau Cloud または Tableau Server で Web を作成するには、次の手順を実施します。

1. \[ホーム\] または \[探索\] ページで、\[新規\] をクリックします。
2. 作成するコンテンツのタイプ (ワークブック、フロー、またはパブリッシュされたデータ ソース) を選択します。
3. \[データへの接続\] > \[このサイト上\] > \[コンテンツ タイプ\] ドロップダウン メニューで、\[仮想接続\] を選択します。
4. 接続の名前を選択し、\[接続\] をクリックします。

Tableau Desktop と Tableau Prep

1. \[接続\] ペインの \[データの検索\] で、\[Tableau Server\] をクリックします。
2. サーバー名を入力して \[接続\] をクリックするか、\[Tableau Cloud\] をクリックします。
3. 求められた情報を入力します。
4. \[データの検索\] ダイアログ ボックスの \[コンテンツ タイプ\] ドロップダウン メニューから、\[仮想接続\] を選択します。
5. 接続の名前を選択し、\[接続\] をクリックします。

**注:** 仮想接続を使用して接続する場合は、認証資格情報を入力する必要はありません。データにアクセスするための認証資格情報は接続に埋め込まれています。

## 仮想接続またはデータ ポリシーを編集する

パブリッシュされた仮想接続を編集する場合でも、他のユーザーは、現在パブリッシュ状態にある接続を引き続き使用できます。詳細については、[仮想接続のパブリッシュとパーミッションの設定](https://help.tableau.com/current/server-linux/ja-jp/dm_vconn_publish_save.htm)を参照してください。

接続を編集するには、\[探索\] ページから接続に移動します。データベースの認証資格情報が接続に埋め込まれている場合でも、データベースの認証資格情報を持つユーザーのみが仮想接続に変更を加えることができることに注意してください。

1. ドロップダウン メニューから \[すべての仮想接続\] を選択し、編集する接続を選択します。
2. \[仮想接続を編集\] をクリックします。
3. 接続のために求められた情報を入力します。接続を編集するには、データにアクセスするために必要な認証資格情報を入力する必要があります。
4. \[サインイン\] をクリックします。
5. 仮想接続エディターで変更を加えてから、下書きを保存するか、接続をパブリッシュします。

### 参照元スキーマの変更に対応する

仮想接続の参照元スキーマが変更された場合 (たとえば、テーブルが追加または削除された場合、列が追加または列の名前が変更された場合など)、スキーマの変更を反映するように仮想接続を編集してから、接続をもう一度パブリッシュする必要があります。(接続に抽出がある場合は、必ず抽出を更新してください。)このように、新しいデータがすべてのユーザーに公開される前に、接続のテーブル、列、およびポリシーを追加または編集することができます。

## 仮想接続のリビジョン履歴を操作する

仮想接続をパブリッシュすると、Tableau Cloud または Tableau Server のリビジョン履歴にバージョンが保存されます。いつでも前のバージョンに戻すことができます。

リビジョン履歴にアクセスするには、Creator サイト ロールと表示および上書きのパーミッションが必要です。

仮想接続のリビジョン履歴を表示するには、仮想接続のアクション メニューをクリックします (。。) \[リビジョン履歴\] をクリックします。

![リビジョン履歴が強調表示されたアクション メニュー](/tableau/current/ja-jp/server-linux/ja-jp/Img/dm_vconn_rev_hist_menu.png)

### 仮想接続リビジョンを復元または削除する

仮想接続リビジョンを復元するには、リビジョンを選択し、\[開く\] をクリックします。次に、既存のバージョンの接続を破棄するように求められます。\[Discard and Continue (破棄して続行)\] をクリックすると、選択したリビジョンが現在の接続のバージョンになります。

![“Discard and Continue (破棄して続行)” が強調表示された ”リビジョンを開く” ダイアログ](/tableau/current/ja-jp/server-linux/ja-jp/Img/dm_vconn_rev_hist_replace.png)

リビジョンを削除するには、リビジョンのアクション メニューから (。。.)、\[削除\] をクリックします。

!["削除…" が強調表示されたリビジョンのアクション メニュー](/tableau/current/ja-jp/server-linux/ja-jp/Img/dm_vconn_rev_hist_del.png)

## ワークブック内の既存のデータ ソースを仮想接続に置き換える

Tableau Cloud または Tableau Server で Web を作成するには、次の手順を実施します。

1. ワークブックをダウンロードします。詳細については、Tableau Desktop ヘルプの「[ビューとワークブックのダウンロード](https://help.tableau.com/current/pro/desktop/ja-jp/export.htm)」を参照してください。
2. Tableau Desktop でワークブックを開き、既存のデータ ソースを仮想接続に置き換えます。詳細については、Tableau Desktop ヘルプの「[「データ ソースの置換](https://help.tableau.com/current/pro/desktop/ja-jp/connect_basic_replace.htm)」を参照してください。
3. Tableau Desktop で、ワークブックを Tableau Cloud または Tableau Server サイトにアップロードします。詳細については、Tableau Desktop ヘルプの「[Tableau サイトへのワークブックのアップロード](https://help.tableau.com/current/pro/desktop/ja-jp/upload.htm)」を参照してください。
4. Tableau Cloud または Tableau Server で \[パブリッシュ\] をクリックして、変更をサーバーに保存します。

Tableau Desktop の場合。

1. ワークブックを開き、既存のデータソースを仮想接続に置き換えます。詳細については、Tableau Desktop ヘルプの「[「データ ソースの置換](https://help.tableau.com/current/pro/desktop/ja-jp/connect_basic_replace.htm)」を参照してください。
2. ワークブックをもう一度パブリッシュします。詳細については、Tableau Desktop ヘルプの「[ワークブックをパブリッシュする簡単な手順](https://help.tableau.com/current/pro/desktop/ja-jp/publish_workbooks_share.htm)」を参照してください。

## 実行可能なユーザー

仮想接続を使用するには、サーバー管理者か サイト管理者 Creator、または Creator である必要があります。

仮想接続またはデータ ポリシーを編集するには、次の認証資格情報とロールを持っている必要があります。

- 仮想接続が接続するデータベースにサインインするための認証資格情報
- サーバー管理者、サイト管理者、または Creator

既存のコンテンツを移行して仮想接続を使用するには、次のロールを持っている必要があります。

- サーバー管理者またはサイト管理者
- データ ソースの所有者でもある Creator