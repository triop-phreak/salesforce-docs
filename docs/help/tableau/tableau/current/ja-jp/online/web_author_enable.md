---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 465f5cfd5ad810f4826a1a531a574c5cdf19bcd61135945979ef9e7a5a21c50c
title: サイトの Web 作成アクセスの設定
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/web_author_enable.md
canonical_url: https://help.tableau.com/current/online/ja-jp/web_author_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 675d1cc9e4153b6c083e8511245f0479880bebd3f10959c47e80b95d8ab52326
description: Set a site's web authoring access and functionality on Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# サイトの Web 作成アクセスと機能の設定

Tableau Server 管理者は、パブリッシュされたビューをユーザーが Web 環境で編集し、他の Web 作成機能を構成できるかどうかを、サイト レベルで指定できます。

既定では、Web 作成機能はすべてのサイトで有効になっています。Web 編集の権限を持つユーザーは、サーバーで直接ワークブックを作成して編集できます。ユーザーに、パブリッシュされたワークブックの表示と操作を許可しながら、コア情報は変更できないように設定する場合は、Web 作成をオフにします。

以下の手順は、サイト全体に対して Web 作成および他の関連する機能を設定する方法について示しています。どのユーザーに Web 編集を許可するかの詳しい制御を行うために、プロジェクト、グループ、パーミッションを使用できます。[「Web 編集、保存、およびコンテンツのダウンロード アクセスの設定」](https://help.tableau.com/current/server/ja-jp/web_author_who.htm)を参照してください。

Web 上のフローの作成を有効にする方法については、[「Web上でのフローの作成と操作」を](https://help.tableau.com/current/server/ja-jp/web_author_flows.htm)参照してください。

## サイトに対する Web 作成をオンまたはオフにする

**注**: この設定は現在、Tableau Server でのみ使用できます。Web 作成はTableau Cloudで有効になっており、無効にすることはできません。

1. Web ブラウザーで管理者としてサーバーにサインインし、Web 作成を有効化するサイトに移動します。そのサイトで、\[設定\] をクリックします。
2. **\[Web 作成\]** セクションで、\[ワークブック\] を選択します。ユーザーがブラウザーでワークブックを編集して、機能を有効にすることができるようにします。
    
    チェック ボックスをクリアし、そのサイトの Web 作成をオフにします。
    
    ![サイトのビューを編集不可にする](/tableau/current/ja-jp/online/ja-jp/Img/web_author_disable4.png)
3. サイトがすでに稼働中で、すぐに変更を有効にする場合は、サーバーを再起動します。
    
    再起動しない場合、変更内容はサーバー セッションのキャッシュ期限が切れた後、または次回ユーザーがサインアウト後に再びサインインしたときに有効になります。

### 注

- Web 作成を有効にする場合は、適切なワークブックまたはビューで、ユーザーまたはグループに対するパーミッション ルールが **Web 編集**機能を許可していることを確認します。
- 本番サイトで Web 作成をオフにし、最後の手順でサーバーを再起動していない場合は、ユーザーはセッション キャッシュの期限が切れるかサインアウトするまで引き続き作成アクセス権を持つ場合があります。

## どのサイトで Web 作成を許可するかを確認する

どのサイトで Web 作成が許可されているかを確認するには、最上部のサイト選択メニューで \[すべてのサイトを管理\]、\[サイト\] ページの順に選択します。

![Web 作成を利用できるサイトを表示する \[サイト\] ページ。](Img/web_author_disable3.png)

## クロスデータベース結合について

クロスデータベース結合のパフォーマンスを向上させるために、Tableau はデフォルトで、Hyper を使用して Tableau 内で結合を実行するか、接続されたライブ データベースにデータを一時テーブルとして移動してそこで結合を実行するかを決定するようになりました。

各サイトの \[設定\] でクロスデータベース結合を構成するためのオプションは引き続き表示されますが、デフォルトから変更することはできなくなりました。

![データベース内で常に結合を実行するか、Tableau に結合場所を決定させるかを選択するオプションがある、クロスデータベース結合設定。](/tableau/current/ja-jp/online/ja-jp/Img/cross_database_join_web_setting.png)

この機能の詳細については、[「クロスデータベース結合でのパフォーマンスの向上」](https://help.tableau.com/current/pro/desktop/ja-jp/joining_tables.htm#cross_dbase_joins_perf)を参照してください。