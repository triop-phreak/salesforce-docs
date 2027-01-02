---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 47146be137077c299cc8245a3abe32ddef9b8b363b68147ab30dbfbf0d6fd3a3
title: データ ソースのパブリッシュ
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/publish_datasources.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/publish_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0bd0e85f5a2b57bf11254884fabeee9957cad5c2945f156f9f2a200307da9a4b
description: Publish a data source to Tableau Server or Tableau Cloud to share it.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# データ ソースのパブリッシュ

他のユーザーにデータ ソースの利用を許可する準備が整ったら、Tableau Server または Tableau Cloud にパブリッシュできます。データ ソースが Tableau Server または Tableau Cloud にパブリッシュされたワークブック内にある場合は、保存することで利用できるようになります (Excel またはテキスト ファイルに組み込まれている必要があります)。詳細については、[Web でデータ ソースをパブリッシュする](https://help.tableau.com/current/pro/desktop/ja-jp/publish_datasource_on_web.htm)を参照してください。

注:データ ソースの作成や抽出の作成時期に関するベスト プラクティスをまだお読みでない場合は、「[パブリッシュされたデータ ソースのベスト プラクティス](https://help.tableau.com/current/pro/desktop/ja-jp/publish_datasources_about.htm)を参照してください。

## 一般的なパブリッシュの手順

次の手順は、データの種類やパブリッシュ対象のサーバーに関係なく使用するパブリッシュ ワークフローの概要を提供します。これらの手順の下に、認証タイプと [Tableau Bridge の使用](#bridge)に関する補足情報があります。

1. \[サーバー\] > \[データ ソースのパブリッシュ\] を選択します。
    
    ワークブックが複数のデータ ソースに接続されている場合は、パブリッシュされたデータソースサブメニューから希望するものを 1 つ選択します。
    
    ![](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/publish_datasource_publish.png)
2. Tableau Server または Tableau Cloud にまだサインインしていない場合は、サインインします。
    
    サインイン方法は、管理者が環境をどのように設定するかによって異なります。詳細については、[Tableau Desktop から Tableau Server または Tableau Cloud へのサインイン](https://help.tableau.com/current/pro/desktop/ja-jp/sign_in_server.htm)を参照してください。
3. \[データ ソースのパブリッシュ\] ダイアログ ボックスで、次を実行します。
    
    - プロジェクトでは、パブリッシュするプロジェクトを選択し、データ ソース名を入力します。
    - 自分や他のメンバーが見つけやくなるよう説明やタグを追加します。
        
        コンマまたはスペースのいずれかを使用してタグを区切ります。スペースを含むタグを追加するには、二重引用符の中に入れます (たとえば、"Sales Quotes")。
    - \[更新スケジュール\]では、抽出をパブリッシングする場合、抽出データを最新の状態に保つために更新スケジュールを選択できます。 ここでスケジュールを選択しない場合は、パブリッシュ後に Tableau Server からスケジュールを選択できます。
        
        **注:** このオプションは、\[データ ソース\] ページまたは Tableau Cloud からパブリッシュする場合は使用できません。
    - \[パーミッション\] で、既定のプロジェクト設定を承認します。
        
        一般的に、サイト管理者はサーバー上でパーミッションを管理します。自分のデータ ソースが例外だと思われる場合は、管理者と協力して最適なアクションを決定し、[データ ソースやワークブックをパブリッシュする際にパーミッションを設定する](https://help.tableau.com/current/pro/desktop/ja-jp/publish_workbooks_permissions_add.htm#permissions)を参照してください。
    - データ ソースにアクセスするために認証資格情報を提供する必要がある場合は、\[認証\] で、データがサーバーにパブリッシュされるときのこの認証の処理方法を指定できます。
        
        ![](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/publish_datasource_select_auth.png)
        
        データ ソースへのアクセスで利用可能なオプションは、パブリッシュするデータの種類や、Tableau Server と Tableau Cloud のどちらにパブリッシュするかによって異なります。
        
        ダイアログ ボックスの最下部に表示される情報から、データ プロバイダーの承認済みリストに Tableau Cloud を追加するなどのアクションが必要かどうかがわかります。
        
        認証タイプの詳細については、[パブリッシュされたデータにアクセスするための認証資格情報を設定する](https://help.tableau.com/current/pro/desktop/ja-jp/publishing_sharing_authentication.htm#auth-types)を参照してください。
4. Windows でマッピングされたドライブ上にあるファイル ベースのデータをパブリッシュする場合や、サーバーから利用できないイメージを使用する場合は、\[外部ファイルを含める\] を選択します。
    
    外部ファイルを含める場合は、ファイルのコピーがデータ ソースの一部としてサーバーに置かれます。ファイルのコピーはサーバー上にも配置され、ファイル ベースのデータ (Excel など) への接続を含む、マルチ接続データ ソースの抽出をパブリッシュするときに、データ ソースの一部として含まれます。マルチ接続データ ソースの抽出をパブリッシュする意味の詳細については、[データの結合](https://help.tableau.com/current/pro/desktop/ja-jp/joining_tables.htm#include)を参照してください。
    
    外部ファイルをサーバーにパブリッシュしない場合は、データ ソースがフル UNC パスを参照するように接続情報を変更します。たとえば、D:\\datasource.xls ではなく \\\\filesrv\\datasource.xls に接続するように変更します。
5. 既定では、Tableau はパブリッシュ プロセス中に、新しくパブリッシュされたデータ ソースを使用するようワークブック接続を更新します。また、ローカルのデータ ソースを終了します。
    
    代わりに引き続きローカルのデータ ソースを使用するには、\[ワークブックを更新してパブリッシュされたデータ ソースを使用する\] チェック ボックスをオフにします。
    
    ![](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/publish_datasource_replace.png)
    
    注:データ ソースをパブリッシュした後に \[元に戻す\] をクリックすると、Tableau はローカルのデータ ソースを使用して元に戻しますが、データ ソースはパブリッシュされたままになります。さらに、Tableau はキューブ (多次元) データ ソースを Tableau Server にパブリッシュしたときに、ローカル データ ソースを置き換えません(Tableau Cloud はキューブ データ ソースのパブリッシュをサポートしていません)。
6. \[パブリッシュ\] をクリックします。
    
    パブリッシュが完了すると、Web ブラウザーでデータ ソースの「データに聞く」 (Ask Data) が開き、質問を行って自動的に Viz を作成できます。詳細については、[「データに聞く」 (Ask Data) 機能を使用した自動的なビューの構築](https://help.tableau.com/current/pro/desktop/ja-jp/ask_data.htm)を参照してください。
7. (オプション) サーバーで更新スケジュールを設定します。詳細については、次のトピックを参照してください。
    
    - [Tableau Server での更新のスケジュール](https://help.tableau.com/current/server/ja-jp/schedule_add.htm)
    - [Tableau Cloud での更新のスケジュール](https://help.tableau.com/current/online/ja-jp/schedule_add.htm)
    - Tableau Bridge を使用した更新のスケジュール - 以下のセクションを参照してください。

## オンプレミス データのパブリッシュ (Tableau Cloud のみ)

Tableau Cloud にパブリッシュした後にオンプレミス データに接続するデータ ソースを最新の状態に保つには、Tableau Bridge が必要です。Tableau Cloud では、Bridge を使用することでプライベート ネットワーク内からのみアクセス可能なデータに容易に接続することができます。

パブリッシュ プロセスの一環として、Tableau Cloud は Bridge が必要かどうかを自動的に検出します。Bridge が必要な場合、パブリッシュ ワークフローは上記のパブリッシュ プロセスと異なる場合があります。

パブリッシュするデータ ソースのタイプに応じて、次のいずれかのトピックを参照してください。

- 抽出接続を使用したデータ ソースをパブリッシュする場合は、Tableau Cloud ヘルプの[「Bridge を使用した更新スケジュールの設定」](https://help.tableau.com/current/online/ja-jp/to_sync_schedule.htm)を参照してください。プライベート クラウド データベースに接続するデータ ソースをパブリッシュする場合は、[「プライベート クラウド ベースに接続するデータ ソースのスケジュールの設定」](https://help.tableau.com/current/online/ja-jp/to_sync_schedule.htm#vpc)を参照してください。
- ライブ接続を使用したデータ ソースをパブリッシュする場合は、Tableau Cloud ヘルプの[「ライブ接続を使用した Bridge データ ソースのパブリッシュ」](https://help.tableau.com/current/online/ja-jp/to_bridge_livequery.htm)を参照してください。プライベート クラウド データベースに接続するデータ ソースをパブリッシュする場合は、[「プライベート クラウド ベースに接続するデータ ソースのパブリッシュ」](https://help.tableau.com/current/online/ja-jp/to_bridge_livequery.htm#vpc)を参照して、Bridge を使用してデータの鮮度のタスクを実行してください。

## Web データ コネクタを使用したパブリッシュ

Web データ コネクタ データ ソースをパブリッシュするには、更新スケジュールを設定する前に Web データ コネクタをサーバーに_インポート_する必要があります。この操作は Tableau Server でのみ実行できます。

Tableau Bridge を使用して、Tableau Cloud の Web データ コネクタ データ ソースの一部を更新できます。

詳細については、Tableau Server ヘルプの[「Tableau Server での Web データ コネクタ」](https://help.tableau.com/current/server/ja-jp/help.htm#datasource_wdc.htm#refreshing_extracts)、または Tableau Cloud ヘルプの[「Tableau Bridge を使用した接続」](https://help.tableau.com/current/online/ja-jp/help.htm#to_sync_local_data.htm)を参照してください。

## ワークブックの非表示フィールド

パブリッシュされたデータ ソースに接続されているワークブックは、パブリッシュされたデータ ソースの非表示フィールドの状態を尊重します。

- 新しいワークブックを作成し、そのワークブックがパブリッシュされたデータ ソースと非表示のフィールドを使用していた場合、これらのフィールドはワークブックで非表示のままとなり、計算、セット、グループ、その他のオブジェクト作成に使用することはできません。
- 既存のワークブックで作業し、そのワークブックがパブリッシュされたデータ ソースと非表示のフィールドを使用していた場合、これらの非表示のフィールドはワークブック内に赤色で表示され、そのフィールドを示します。これにより、それらのフィールドを使用するビューや計算は無効となります。

次のいずれかの方法でこの問題を解決できます。

- データ ソース内の関連フィールドを表示 (非表示) してから再パブリッシュします。
- 非表示のフィールドを除外するには、関連するワークブックを更新します。

詳細については、[フィールドの表示または非表示](https://help.tableau.com/current/pro/desktop/ja-jp/datafields_dwfeatures.htm#HideUnhide)を参照してください。

## 関連項目

- [データを最新に保つ](https://help.tableau.com/current/online/ja-jp/help.htm#to_keep_data_fresh.htm) (Tableau Cloud)
- [データ ソース](https://help.tableau.com/current/server/ja-jp/help.htm#datasource.htm) (Tableau Server)