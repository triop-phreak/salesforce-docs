---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a0a0e0c01409ea263654acaab62f82fe896ebac2c16bb620cd602d868fd544dc
title: Bridge の接続情報の更新
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/to_sync_client_settings.md
canonical_url: https://help.tableau.com/current/online/ja-jp/to_sync_client_settings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e3305cdbcf49c5f1fd52a1c7e898a21d55819ba1b39b3f9178b5d810b07dae2
description: Update connection information for Tableau Bridge data sources.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Bridge の接続情報の更新

このトピックでは、データ ソースの所有者がプライベート ネットワーク データに接続するデータ ソースの接続情報を更新する方法について説明します。

**注:** 仮想接続の接続情報については、「[仮想接続の作成](https://help.tableau.com/current/online/ja-jp/dm_vconn_create_conn.htm)」を参照してください。

## データベースの認証資格情報の埋め込みまたは更新

ライブ クエリとスケジュールされた更新を期待どおりに実行するには、ユーザー認証を必要とするデータ ソースに、データベースの認証資格情報が埋め込まれている必要があります。

データ ソースにデータ ベースの認証資格情報を埋め込むには、2 つの方法があります。つまり、1) Tableau Desktop からパブリッシュしているとき、または 2) Tableau Cloud のデータ ソースの \[接続\] タブからパブリッシュした後に埋め込むことができます。以下の手順で、Tableau Cloud にデータベースの認証資格情報を埋め込む方法について説明します。Tableau Desktop にデータベースの認証資格情報を埋め込む方法の詳細については、[「パブリッシュされたデータにアクセスするための認証資格情報を設定する」](https://help.tableau.com/current/pro/desktop/ja-jp/publishing_sharing_authentication.htm)を参照してください。

1. Tableau Cloud にサインインし、データ ソースに移動します。
2. \[データ ソース\] ページで、\[接続\] タブをクリックします。
3. \[接続\] の横にあるチェック ボックスをオンにし、\[アクション\] メニューをクリックして、\[接続の編集\] を選択します。
4. \[接続の編集 \] ダイアログ ボックスで、データへのアクセスに必要なデータベースの認証資格情報を入力し、\[保存\] をクリックします。

### Bridge レガシー スケジュール のデータベース認証資格情報の埋め込みまたは更新

**Bridge レガシー** スケジュールを使用してデータ ソースを更新する場合は、Bridge クライアントの接続情報にデータベースの認証資格情報を埋め込む必要があります。Tableau Desktop でパブリッシュするときにデータベースの認証資格情報を埋め込んだ場合でも、このタスクを実行する必要があります。

1. Windows システム トレイを開き Bridge アイコンをクリックしてクライアントを開きます。
2. データ ソースをポイントして、表示される **\[編集\]** アイコン (![](/tableau/current/ja-jp/online/ja-jp/Img/to_sync_edit_icon.png)) をクリックします。
3. ダイアログ ボックスで、データへのアクセスに必要なデータベースの認証資格情報を入力し、**\[保存\]** をクリックします。

## データ ソースのファイル パスの変更

場合によっては、次のような状況でクライアントが参照するファイルの場所を更新する必要があります。

- **ソース ファイルの場所が変更された場合**
- **マッピングされたドライブからデータ ソースをパブリッシュした場合:** ファイルの更新を実行するのに使用しているクライアントをサービス モードで実行しており、マッピングされたドライブからデータ ソースをパブリッシュした場合、クライアントが参照するファイル パスがフル UNC パスを使用するように更新する必要があります。クライアントを実行中の Windows アカウントには、ファイルの UNC パスの場所へのアクセス権も必要です。アプリケーション モードで実行しているクライアントであってもファイルベースのデータ ソースの UNC パスを参照することを強くお勧めします。

Bridge 更新スケジュールを使用している場合は、次のステップを実行して、完全な汎用命名規則 (UNC) パスを使用するようにデータ ソース ファイルのパスを変更できます。

1. Tableau Cloud からデータ ソースをダウンロードします。
2. Tableau Desktop を起動します。
3. パブリッシュされたデータ ソースまたはワークブックを開きます。
4. \[データ ソース\] タブに移動します。
5. データ ソース名を右クリックし、\[接続の編集\] を選択します。
6. ファイル ナビゲーター ウィンドウとファイル パス フィールドに、ファイルへの UNC パスを入力します。例: \\\\server\_name\\datasource.xls
7. \[サーバー\] > \[データ ソースのパブリッシュ\] の順に選択して、データ ソースをパブリッシュします。

Tableau Desktop でデータ ソースの UNC パスが認識されていることを確認するには、データ ソースを右クリックして \[プロパティ\] を選択します。

### (レガシー) のファイル パスの変更

**Bridge レガシー** スケジュールを使用して更新する場合、ファイルの場所はデータ ソースとともに保存されます。

以下の手順を使用して、データ ソースのファイル パスを変更することができます。

1. Windows システム トレイを開き Bridge アイコンをクリックしてクライアントを開きます。
2. データ ソースをポイントして、表示される **\[編集\]** アイコン (![](/tableau/current/ja-jp/online/ja-jp/Img/to_sync_edit_icon.png)) をクリックします。
    
    ![編集アイコンとカレンダー アイコンが付いたライブラリ データ。](/tableau/current/ja-jp/online/ja-jp/Img/bridge_client_editpath.png)
3. ダイアログ ボックスで、パスの情報を入力し、\[保存\] をクリックします。
    
    ![ファイル パス入力フィールドと保存またはキャンセルのオプションを備えたダイアログ ボックス。](/tableau/current/ja-jp/online/ja-jp/Img/bridge_client_filepath.png)

## 汎用 JDBC または ODBC 接続に .tdcファイルを使用

以下のステップに従って、Tableau Datasource Customization (TDC) ファイルを介して有効化された汎用 JDBC または ODBC 接続のカスタマイズが Bridge でも使用されるようにすることができます。

ステップ 1: 汎用 JDBC または ODBC 接続をカスタマイズする

JDBC および ODBC 接続に加えることができるカスタマイズのタイプと TDC ファイルの作成方法に精通していない場合は、Tableau ヘルプの[「接続のカスタマイズと微調整」](https://help.tableau.com/current/pro/desktop/ja-jp/connect_customize.htm)を参照してください。

ステップ 2: TDC ファイルを マイ Tableau Bridge リポジトリに保存する

Bridge が汎用 ODBC または JDBC 接続用に指定されたカスタマイズを使用するには、以下の手順で指定された場所に TDC ファイルを保存する必要があります。Bridge プールを介して JDBC または ODBC 接続を更新する場合、このステップはプール内のすべてのクライアントに対して実行する必要があります。

1. クライアントをインストールしているマシンで、マイ Tableau Bridge リポジトリの Datasources フォルダーに移動します。
    
    フォルダーのデフォルトの場所は次のとおりです。
    
    - Windows: `C:\Users\myuser\Documents\My Tableau Bridge Repository\Datasources`
    - Linux: `/root/Documents/My_Tableau_Bridge_Repository/Datasources/`
2. TDC (.tdc) ファイルを Datasources フォルダーに配置します。
3. 変更を有効にするには、クライアントを終了して再起動します。クライアントを再起動する方法は、クライアントをアプリケーション モードで実行しているか、サービス モードで実行しているかによって異なります。
    
    - アプリケーション モードでは、クライアント メニューから \[終了\] を選択します。
    - サービス モードでは、\[モード\] ドロップダウン メニューから \[アプリケーション\] を選択し、クライアント メニューから \[終了\] を選択します。
4. プール内のすべてのクライアントに対してステップ 1 〜 3 を繰り返します。

**注:**

- TDC ファイルの作成とカスタマイズの詳細については、Tableau Desktop のヘルプ トピック[「接続のカスタマイズと調整」](https://help.tableau.com/current/pro/desktop/ja-jp/connect_customize.htm)を参照してください。
- TDC ファイルを必要な場所に保存すると、同じ参照元データへの汎用 JDBC または ODBC 接続すべてにカスタマイズが適用されます。
- TDC ファイルが使用されていることを検証するために、次のログ エントリのいずれかについて、クライアント ログ ファイル (たとえば、C:\\Users\\jsmith\\Documents\\マイ Tableau Bridge リポジトリ\\Logs) を確認できます。
    
    - `Found matching TDC`
    - `Applying customization for genericjdbc` または `Applying customization for genericodbc`

## 接続タイプの変更

データ ソースでは、ライブ接続と抽出接続のいずれかの接続タイプを使用できます。参照元データの変更を反映するためにコンテンツを更新できる頻度は、接続のタイプによって異なります。接続されているデータによって、データ ソースへの接続にライブ接続または抽出接続を設定できる場合や、抽出接続のみが可能な場合があります。詳細については、[Bridge を使用した接続](https://help.tableau.com/current/online/ja-jp/to_sync_local_data.htm)を参照してください。

ワークブックの埋め込みデータ ソースの接続タイプを変更するには、[「データ ソースの編集」](https://help.tableau.com/v0.0/online/en-us/to_bridge_eds.htm#editing-the-data-source)を参照してください。

## 接続の修復

何らかの原因によって、1 つまたは複数の接続が正常な機能を停止することがあります。この場合にはクライアントにアラートが表示され、通常、問題の原因についての情報が記載されています。ただし、アラートにトラブルシューティングの情報が表示されず、クライアントをサービス モードで実行している場合は、修復オプションを使用して接続をリセットすることができます。

1. Windows システム トレイを開いて、\[Bridge\] アイコンをクリックします。
2. ドロップダウン メニューから、\[修復\] を選択します。これによりサービスの停止と再起動が行われ、問題が解決する場合があります。