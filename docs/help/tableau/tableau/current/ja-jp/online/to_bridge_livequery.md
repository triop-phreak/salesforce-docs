---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 081ba6d0375923bbf55ff23bde7ee10e8952d9f43c6d59ee741f2d478c59aa24
title: ライブ接続を使用してプライベート ネットワークのデータ ソースをパブリッシュする
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/to_bridge_livequery.md
canonical_url: https://help.tableau.com/current/online/ja-jp/to_bridge_livequery.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 33172176f32df1fc3d054fb4acafb455b9e3e772de0db50149b1cef72c8eeeb8
description: Publish a private network data source with a live connection using Bridge.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# ライブ接続を使用してプライベート ネットワークのデータ ソースをパブリッシュする

このトピックでは、データ ソースの所有者が、プライベート ネットワーク データへの接続にライブ接続を使用するデータ ソースをパブリッシュする方法について説明します。プライベート ネットワーク (プライベート クラウドを含む) データに接続するデータ ソースは、Tableau Bridge に依存しています。このトピックで説明するタスクは、Bridge が既に設定されており、サイト管理者によって管理されていることを前提としています。

- Bridge は、ワークブックに埋め込まれたデータ ソースのデータを最新の状態に保つことができます。埋め込みデータ ソースを使用するワークブックのパブリッシュについては、[埋め込みデータソースの使用](https://help.tableau.com/current/online/ja-jp/to_bridge_eds.htm)を参照してください。
- ライブ接続を使用するプライベート クラウドベースのデータ ソースをパブリッシュするには、[プライベート クラウド データへの接続](https://help.tableau.com/current/online/ja-jp/to_bridge_vpc.htm)を参照してください。
- ライブ接続を使用する仮想接続のパブリッシュについては、[仮想接続の作成](https://help.tableau.com/current/online/ja-jp/dm_vconn_create_conn.htm##select-table-mode-live-or-extract)を参照してください

## データ ソースをパブリッシュする

以下の手順は、ライブ接続を使用するデータ ソースをパブリッシュする方法を示しています。プライベート ネットワーク データに接続するデータ ソースへのライブ接続をサポートするために、Bridge はライブ クエリと呼ばれる機能を使用します。データ ソースを最新の状態に保つために、Bridge はデータベースに直接クエリを実行し、データ ソースで使用するクエリ結果を返します。

1. Tableau Desktop でデータ ソースを作成します。
2. \[サーバー\] > \[データ ソースのパブリッシュ\] を選択して、パブリッシュ プロセスを開始します。Tableau Cloud にまだサインインしていない場合は、サインインを求めるメッセージが表示されます。
3. \[Tableau Cloud へのデータ ソースのパブリッシュ\] ダイアログ ボックスで、データ ソースのさまざまなオプションを構成してから、次の手順を実行します。
    
    - \[認証\] で、\[編集\] をクリックし、表示されるオプションに応じて、\[埋め込みパスワード\] または \[サーバーの実行アカウント\] を選択します。
    - データ ソースが接続されているデータやデータ ソースの構成方法に応じて、ダイアログは既定でライブ接続をパブリッシュする状態になるか、ライブ接続または抽出をパブリッシュするオプションを提供します。オプションが表示された場合は、\[ライブ接続を維持する\] を選択します。
4. \[パブリッシュ\] ボタンをクリックします。これにより、ブラウザー ウィンドウが Tableau Cloud に開きます。
5. \[パブリッシュの完了\] ダイアログ ボックスで、\[完了\] をクリックします。