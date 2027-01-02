---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3aefdba40b47a197f1b309cb3ffc1396a173524f9c6e50a037c2dd21e2bac6dd
title: パブリッシュされたデータ ソースを編集する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/edit_datasources.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/edit_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3aa5f0df8def64e76c64647d2d44c148ca5ea47fda799d22449456a5d4795a8e
description: Edit, test, and roll back changes to a published data source without disrupting workbooks.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# パブリッシュされたデータ ソースを編集する

あなたがデータ ソースをパブリッシュし、チームが多くのワークブックでそのデータ ソースを使用しているとします。これは順調なスタートですが、あなたは、データ ソースをすばらしいものにするために変更を加えることを検討しています。これらの変更を実装する前に、検討している変更が Tableau でどのように見えるかを確認する必要があります。そして、最も重要なことは、変更をテストして、データ ソースを使用している既存のワークブックに悪影響を与えないようにすることです。

パブリッシュされたデータ ソースを編集することにより、データ ソースを単一のデータ ソースとして維持しながら、変更をテストしてデータ ソースを改善できます。

**注**: パブリッシュされたデータ ソースをブラウザで編集できるのは、Creator のサイト ロールを持つユーザーのみです。

または、新しいデータソースに変更を加えることで、パブリッシュされたデータソースを _拡張_ することもできます。拡張済みのパブリッシュされたデータ ソースでは、元のデータ ソースを変更することなく、新しいデータ ソースにオーバーライドが階層化され、元のデータ ソースへの接続が維持されます。詳細については、[「パブリッシュされたデータ ソースの展開」](https://help.tableau.com/current/pro/desktop/en-us/datasource_extend_compose.htm)を参照してください。

## 変更を編集してテストする

新しいパブリッシュされたデータ ソースを作成したり、既存のパブリッシュされたデータ ソースを編集したりする場合でも、ブラウザーを離れることなく、\[データ ソース\] ページからリレーションシップを作成したり、データ モデルを変更したりできます。その後、Scratchpad を使用して、データ ソースをパブリッシュする前に、変更のテスト、フォルダーの作成、階層の整理、フィールドとエイリアスの名前変更を行います。データ ソースを編集するときは、Tableau Cloud でオーサリングするときと同じ機能をすべて利用できます。詳細については、「[Web 作成と Tableau Desktop 機能の比較](https://help.tableau.com/current/pro/desktop/ja-jp/server_desktop_web_edit_differences.htm)」を参照してください。

パブリッシュされたデータ ソースを編集するには、次の手順を実行します。

1. スタート ページまたは \[探索\] ページから、編集するデータ ソースに移動します。
2. \[データ ソースの編集\] をクリックします。  
    ![\[データ ソースの編集\] ボタン](Img/edit_published_data_source.png)
3. \[データ ソース\] ページをクリックして、結合を作成するか、スキーマを編集します。
4. \[Scratchpad\] シートをクリックします。
5. \[データ\] ペインから、フォルダーの作成、階層の整理、フィールドとそのエイリアスの名前変更、またはパブリッシュされたデータ ソースとともに保存されているメタデータの更新を行います。
6. フィールドを Scratchpad にドラッグアンドドロップして、変更が期待どおりに機能していることを確認します。
7. \[パブリッシュ\] をクリックします。

また、ワークブックの場合と同じように、データ ソースのコピーを作成する場合、名前を付けてパブリッシュすることもできます。

**注:** パーソナル スペースは、パブリッシュされたデータ ソースをサポートしていません。

## ロールバック変更

パブリッシュされたデータ ソースの最後のバージョンに戻すには、次の手順を実行します。

1. 元に戻すデータ ソースに移動します。
2. \[ファイル\] をクリックします。
3. \[前回パブリッシュしたときの状態に戻す\] を選択します。

![\[ファイル\] ドロップダウン メニューの \[前回パブリッシュしたときの状態に戻す\] オプション](Img/revert_to_published.png)

これにより、そのデータ ソースの前回パブリッシュしたときのバージョンに戻ります。

## サポートされている接続を理解する

パブリッシュされたデータ ソースの編集では、Tableau Cloud および Tableau Server に埋め込まれたパスワードを使用するデータ ソースはサポートされていません。

また、\[データ ソース\] ページは、サポートされていないパブリッシュされたデータ ソース接続タイプでは使用できません。これらのタイプには、.hyper ファイル タイプが含まれますが、これに限定されません。どの接続タイプがサポートされているかを確認するには、[Creators: Web 上のデータへの接続](https://help.tableau.com/current/public/desktop/ja-jp/creator_connect.htm)を参照してください。

## パーミッションについて学ぶ

パブリッシュされたデータ ソースを編集するには、Creator ライセンスが必要です。このライセンスには、それぞれのフォルダー内のデータ ソースに対する \[保存\] または \[名前を付けて保存\] パーミッションがあります。詳細については、[「パーミッション」](https://help.tableau.com/current/online/ja-jp/permissions.htm)を参照してください。

## フローによってパブリッシュされたデータ ソースを編集する

フローによってパブリッシュされたデータ ソースを編集すると、次にスケジュールされたフロー中に変更が上書きされます。その代わりに、フロー内のデータ ソースを編集してください。詳細については、「[Tableau Server または Tableau Cloud へのフローのパブリッシュ](https://help.tableau.com/current/prep/ja-jp/prep_conductor_publish_flow.htm)」を参照してください。