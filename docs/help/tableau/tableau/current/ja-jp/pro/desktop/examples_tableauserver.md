---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cef406a8bc4fef5a524ad97af7854e0fae140e7cc23ef75aa51bd23d26029c1f
title: Tableau Server または Tableau Cloud を使用したデータへの接続
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/examples_tableauserver.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/examples_tableauserver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e6a5ceb41095f2377094b3c6a966113faa5534ab266531e5bc88382f4f0836cf
description: Connect to published data sources by signing in to Tableau Server or Tableau Cloud.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[メイン コンテンツに進む](#main-content)

# Tableau Server または Tableau Cloud を使用したデータへの接続

ご利用の環境で Tableau Catalog が有効になっている場合は、追加の接続オプションがあります。詳細については、[Tableau Server](https://help.tableau.com/current/server/ja-jp/dm_catalog_overview.htm) または [Tableau Cloud](https://help.tableau.com/current/online/ja-jp/dm_catalog_overview.htm) のヘルプの「Tableau Catalogについて」、[Tableau Server](https://help.tableau.com/current/server/ja-jp/dm_vconn_overview.htm) または [Tableau Cloud](https://help.tableau.com/current/online/ja-jp/dm_vconn_overview.htm) のヘルプの「仮想接続とデータポリシーについて」、Tableau Prep Builder のヘルプの[「パブリッシュされたデータ ソースへの接続」](https://help.tableau.com/current/prep/ja-jp/prep_connect.htm#published_datasource)を参照してください。

## Tableau Desktop から接続する

1. Tableau Desktop を起動し、\[接続\] ペインの \[データの検索\] で \[Tableau Server\] を選択します。
2. Tableau Server に接続するには、サーバー名を入力し、\[接続\] を選択します。
    
    Tableau Cloud に接続するには、\[簡易接続\] から \[Tableau Cloud\] を選択します。
    
    ![Tableau Server のサインイン ダイアログ ボックス](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/examples_tableau_server_sign_in.png)
    
    **ヒント:** サインアウトしない場合、Tableau Desktop ではサーバー接続が保存されるため、ステップ 3 はスキップできます。また、Kerberos が Tableau Server で有効になっており、コンピューターに有効な認証資格情報が含まれる場合にもスキップできます。詳細については、「[Tableau Desktop が Tableau Cloud または Tableau Server に接続された状態を自動的に保持する](https://help.tableau.com/current/pro/desktop/ja-jp/sign_in_server.htm#Automati)」を参照してください。
3. サインインするには:
    - Tableau Server の場合、ユーザー名とパスワードを入力します。
    - Tableau Cloud の場合、メール アドレスとパスワードを入力します。
4. 接続するデータを選択します。\[データの検索\] ダイアログには、人気のある混合コンテンツのスクロール可能なリストが表示されます。データ管理 ライセンスを持っている場合は、仮想接続を使用してデータに接続することができます。また、データ管理 を持っていて Tableau Catalog を有効にしている場合は、データベース、ファイル、テーブルなどの外部アセットに接続することができます。
    
    レスポンシブ検索フィールドには、テキストを入力すると更新される候補のリストが表示されます。データのタイプ、認証状況、または選択したデータのタイプに依存するその他のフィルターを使用して結果を絞り込むことができます。たとえば、データのタイプによっては、タグ、接続タイプ、データ品質に関する警告、またはその他の基準に基づいてフィルターできる場合があります。旧バージョンのダイアログの外観と機能は若干異なりますが、全体的な機能はほぼ同じです。
    
    ![\[データの検索\] ページ](Img/search_for_data_desktop.png)
    
    注:
    
    - 接続のパーミッションがないデータは、利用できません (グレー表示)。
    - 外部アセット (データベース、ファイル、およびテーブル) は、Catalog による取り込みが終了するまで利用できません (グレー表示)。
    - キューブ (多次元) データ ソースを選択した場合、\[ローカル コピーの作成\] ダイアログ ボックスが表示され、分析を開始する前にデータのローカル コピーを作成する必要があります。
    - Web 作成では、Tableau Desktop がサポートするデータ コネクタのサブセットと接続することができます。データ ソース、データベース、ファイル、または表がグレー表示されている場合は、Tableau Server または Tableau Cloud から接続することができません。ただし、適切なパーミッションがある場合は、Tableau Desktop の \[接続\] ペインから接続することができます。
5. 接続するデータを選択してから \[接続\] をクリックします。
6. シート タブを選択して分析を開始します。

Tableau Server または Tableau Cloud にパブリッシュされたデータ ソースは、Tableau アイコンと共に \[データ\] ペインに表示されます。

![Tableau アイコンの例](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/examples_tableau_server_icon.png)

たとえば、オフラインで作業したり、元のデータ ソースに変更を加えずにデータ ソースを変更したりするために、データ ソースのローカル コピーをダウンロードすることもできます。ローカル コピーをダウンロードするには、\[データ\] メニューでデータ ソースを選択してから、\[ローカル コピーの作成\] をクリックします。データ ソースの複製が \[データ\] ペインに追加されます。

## Mac でのサインイン

Mac で Tableau Desktop を使用するには、サーバー名を入力して接続するとき、「mydb」や「mydb.test」などの相対ドメイン名ではなく、「mydb.test.ourdomain.lan」などの完全修飾ドメイン名を使用してください。

また、Mac コンピューターの \[検索ドメイン\] リストにドメインを追加し、接続する際には、サーバー名のみを提供する必要があります。\[検索ドメイン\] リストを更新するには、\[システム環境設定\] > \[ネットワーク\] > \[詳細\] に移動し、\[DNS\] タブを開きます。

## Web 作成中のパブリッシュされたデータ ソースへの接続

Tableau のデータ接続を作成してカスタマイズする Tableau Desktop ユーザーは、独自のデータ ソースを Tableau Server または Tableau Cloud にパブリッシュできます。パブリッシュにより、同僚とデータを共有できるようになります。これには、Tableau Desktop を使用していないが Web 編集環境でのワークブックの編集パーミッションを持つユーザーも含まれます。

ブラウザーでワークブックを編集するパーミッションがある場合は、Tableau Server または Tableau Cloud へのサインイン時に、パブリッシュ済みデータ ソースへ接続するための次の手順に従ってください。詳細については、[「Web での Tableau ビューの編集」](https://help.tableau.com/current/pro/desktop/ja-jp/web_author_build_view.htm)および[「Web での Tableau の使用」](https://help.tableau.com/current/pro/desktop/ja-jp/web_author_home.htm)を参照してください。

**注:** データに接続するには、ビューの作成および編集パーミッションが必要です。

### 既存のビューにデータを他にも追加する

1. Tableau Server または Tableau Cloud サイトでビューを選択して編集します。
2. 編集モードで、\[新しいデータ ソース\] アイコン ![\[新しいデータ ソース\] アイコン。](Img/datasource_using1.png) をクリックします。
3. \[データに接続\] ページで表示して選択可能なオプションは、持っているパーミッションによって異なります。
    - このサイト上。パブリッシュされたデータ ソースをリストから選択し、\[データ ソースを追加\] を選択します。
        
        お使いの環境で Tableau Catalog が有効になっている場合、\[コンテンツ タイプ\] ドロップダウン リストから \[データ ソース\]、\[データベースとファイル\] または \[テーブルとオブジェクト\] を選択できます。その後、接続するデータを選択し、\[接続\] をクリックします。
    - ファイル。ファイルをドラッグ アンド ドロップするか、PC からアップロードします。
    - コネクタ。リストに表示されているいずれかのコネクタを使用してデータに接続します。

### パブリッシュ済みデータ ソースを含むワークブックの作成

また、新しいワークブックを作成する際に、パブリッシュされたデータ ソースに接続することもできます。

1. Tableau Server または Tableau Cloud サイトで、\[検索\] ページに移動し、ドロップダウン リストから \[すべてのデータ ソース\] を選択します。
2. リストで、使用するデータの隣にあるチェック ボックスを選択します。
3. ページ上部の \[アクション\] ドロップダウン メニューより \[新しいワークブック\] を選択します。

Web 上での作成時のデータへの接続の詳細については、[「Creators: Web 上のデータへの接続」](https://help.tableau.com/current/pro/desktop/ja-jp/creator_connect.htm)を参照してください。