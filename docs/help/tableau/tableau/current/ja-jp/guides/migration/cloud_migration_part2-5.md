---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f14a7b013cd9fc416e5f03934ba31db82cf5ddb111c986e5b7826528ba0bbb5b
title: 仮想接続の移行
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/guides/migration/cloud_migration_part2-5.md
canonical_url: https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part2-5.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a1cb6e49f2af972d99ca81a0478d81ca481fc91497df0a822cfab9c4acb394bb
description: これは、Tableau Cloud 手動移行ガイドです。このガイドでは、ユーザーが 100 人未満の Tableau Server 展開を、手動で Tableau Cloud に移行する方法について説明します。
---
[メイン コンテンツに進む](#main-content)

# 仮想接続の移行

これは、[Tableau Cloud 手動移行ガイド](https://help.tableau.com/current/guides/migration/ja-jp/emg_intro.htm)です。このガイドでは、ユーザーが 100 人未満の Tableau Server 展開を、手動で Tableau Cloud に移行する方法について説明します。

組織が Tableau Server の仮想接続を利用している場合は、続ける前に仮想接続を移行する必要があります。Tableau Server で仮想接続を設定していない場合は、この手順をスキップしてください。

Tableau Server から Tableau Cloud への仮想接続の移行は手動で行います。Tableau Cloud サイトで仮想接続 (またはパブリッシュされたデータ ソースと仮想接続) を作成し直し、各ワークブックのデータ ソースを新しい仮想接続に置き換えてから、元のワークブックのデータ ソースから新たなデータ ソースに計算式をコピーして貼り付ける必要があります。

**ステップ 1: Tableau Cloud で仮想接続を再作成してテストする**

[「仮想接続の作成」](https://help.tableau.com/current/online/ja-jp/dm_vconn_create_conn.htm)を参照してください。

**ステップ 2: 仮想接続を使用して構築されたパブリッシュ済みのデータ ソースを再作成する**

仮想接続を使用するパブリッシュされたデータ ソースをすべて作成し直す必要があります。

1. [「仮想接続の使用」](https://help.tableau.com/current/online/ja-jp/dm_vconn_use.htm)の手順に従ってください。
2. Tableau Cloud で[パブリッシュされたデータ ソースを作成](https://help.tableau.com/current/pro/desktop/ja-jp/publish_datasources.htm)し、Tableau Server の元のデータ ソースを正確にミラーリングします。次の詳細が一致する必要があります。
    - 元のデータ ソースのすべてのフィールドが新しいデータ ソースに存在する必要があります
    - フィールド名は大文字と小文字も一致する必要があります
    - メジャーとディメンションは元のフィールドから新しいフィールドにマッピングする必要があります
    - デフォルトのフィールド設定。[「フィールドの既定の設定の編集」](https://help.tableau.com/current/pro/desktop/ja-jp/datafields_fieldproperties.htm)を参照してください。
3. データ ソースに Tableau Bridge が必要かどうかをメモします。

**ステップ 3: ワークブックを更新して以前のデータ ソースを置き換える**

Tableau Cloud に移行するワークブックごとに、Tableau Desktop から次の手順を実行します。

1. Tableau Server にサインインして、移行するワークブックに移動し、ワークブックをダウンロードします。
2. ワークブック内で **\[ファイル\]、\[閉じる\]** の順に選択します。Tableau Desktop を閉じないでください。
3. **\[サーバー\]、\[http://example にサインイン\]、\[サインアウト\]** の順に選択して、Tableau Server からサインアウトします。Tableau Server 接続中のサインアウトに関する警告が表示されます。**\[OK\]** をクリックします。
4. **\[サーバー\]、\[サインイン\]、\[Tableau Cloud\]** の順に選択して、Tableau Could にサインインします。
5. デスクトップのホーム画面から、ワークブック ファイルを選択してもう一度開きます。
    
    「_アクションを完了できません」という_エラー メッセージが 2 回表示されます。エラー メッセージを閉じます。ワークシートを開くと、_「ワークシートを使用できません」_というメッセージが表示されます。メイン ウィンドウから接続を編集しないでください。
6. パブリッシュされた新しいデータ ソースをすでに作成している場合は、ステップ 8 に進みます。それ以外の場合は、**\[データ\]、\[新しいデータ ソース\]** の順に選択してデータ ソースを更新します。
    
    - このワークブック用に作成した新しい仮想接続に移動し、**\[接続\]** をクリックします。
    - Tableau Server の元のワークブックを開いて、式をコピーします。更新された Tableau Cloud のワークブックに式を貼り付けます。
7. 以前のデータ ソースと完全に一致する新しいデータ ソースを作成します。フィールド名は正確に一致する必要があります。
8. データ ソースを置換します。\[データ\] タブで、作成したデータ ソースを右クリックし、**\[データ ソースを置換\]** をクリックします。**\[データ ソースの置換\]**で、**置換**セレクターで正しいソースを指定し、**\[OK\]** をクリックします。
9. 古いデータ ソースを右クリックして **\[閉じる\]** を選択します。
10. 次の手順でデータ ソースをパブリッシュします。
    - Tableau Cloud とは別に、**\[パブリッシュ\]、\[データ ソース\]、\[データ ソース名\]** の順に選択します。
    - ワークブックに埋め込み、**\[パブリッシュ\]、\[ワークブック\]** の順に選択します。

## 移行ワークフロー

このガイドは、Tableau Cloud に移行するための段階的なプロセスに従って構成されています。

1. [移行計画](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part1.htm)
2. [Tableau Cloud サイトの作成と設定](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part2.htm)
3. **現在位置**: 仮想接続の移行
4. [データ ソース、ワークブック、Prep フローの Tableau Cloud への移行](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part3.htm#clou)
5. [Tableau Cloud の更新スケジュールの再作成](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part4.htm)
6. [移行済みユーザーのパーミッションとコンテンツ アクセスの設定](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part5.htm)
7. [Tableau Cloud への残りのユーザーの追加](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part6.htm)
8. [エンドユーザーの移行チェックリスト](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part7.htm)