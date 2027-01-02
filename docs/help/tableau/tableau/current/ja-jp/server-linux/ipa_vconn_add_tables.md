---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 576fccb25fa1301f1746c9b063229785c56f125cef5e7af2abc9c523cd139248
title: テーブルを接続に追加する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/ipa_vconn_add_tables.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/ipa_vconn_add_tables.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dcb2d25714e4ae64e877741126d689b8307d7b201c771a4c221587df66fc48fd
description: Quick help on adding tables to a virtual connection and setting table mode.
products:
  - Tableau Data Management
---
[メイン コンテンツに進む](#main-content)

# テーブルを接続に追加する

\[テーブル\] タブで以下を実行します。

接続にテーブルを追加

**テーブルを追加する**

オプションを選択する:

- 左側の **\[テーブル\]** でテーブル名をダブルクリックするか、選択してドラッグし、右側の **\[テーブル\]** ペインに移動します。資格テーブルを使用している場合は、それを含めます。
- ![新しいカスタム SQL ボタン](/tableau/current/ja-jp/server-linux/ja-jp/Img/ipa_New_Custom_SQL_btn.png) を選択してカスタム テーブル スキーマを作成するか、既存のテーブルで \[カスタム SQL に変換\] を選択してカスタム SQL のひな型として使用します。

![仮想接続エディター ツールバーのデータの更新アイコン](/tableau/current/ja-jp/server-linux/ja-jp/Img/ipa_vconns_refresh_icon.png) を選択して、データベースからすべての接続の最新データを取得します。

**テーブルの詳細を表示および編集する**

1. \[テーブル\] タブでテーブルを選択します。
2. \[テーブルの詳細\] セクションで、列の値を選択して、列の非表示や名前の変更などの編集を行うか、データ型を変更します。

テーブルのライブ モードと抽出モードの選択

個々のテーブルをライブ モードまたは抽出モードに設定する:

- ライブのみ - データベースから直接クエリされます(ライブがデフォルトです)。
- 抽出のみ - 抽出されて Tableau に保存されます。

\[テーブル\] で、モードを変更したいテーブルを複数選択し、\[アクション\]、\[Change to Live (ライブに変更)\]、または \[Change to Extract (抽出に変更)\] を選択します。

- \[保留中の抽出を作成\] を選択して抽出を作成するか、作成後に \[すべての抽出を更新\] を選択して更新します。
- テーブルの \[アクション メニュー\] (...) を選択し、\[抽出の設定\] を選択して、増分更新用に抽出を設定します。
- 接続をパブリッシュした後、仮想接続のページで抽出更新のスケジュールを設定することもできます。  
    [抽出のスケジュールのトピックを読む](https://help.tableau.com/current/server-linux/ja-jp/dm_vconn_extract.htm)

テーブルの表示状態を設定する

\[表示状態\] の切り替えを使用して、テーブルをユーザーに表示または非表示にします。

![チェック マークは表示を意味します](/tableau/current/ja-jp/server-linux/ja-jp/Img/ipa_vconn_check_mark_show.png) ユーザーはテーブル データを表示できます。ユーザーが表示できるデータを管理するポリシーを作成します (表示がデフォルトです)。

![X は非表示を意味します](/tableau/current/ja-jp/server-linux/ja-jp/Img/ipa_vconn_x_hide.png) ユーザーはテーブル データを表示できません。非表示のテーブルはデータ ポリシーで使用でき、資格テーブルとして使用できます。

テーブルの詳細を確認する

\[テーブル\] タブの上部にあるテーブルを選択して、以下の詳細を確認します。

次のアイコンを使用して、表示されるテーブル情報を切り替えます。

![タグ アイコンは列のデータ型を表します。](/tableau/current/ja-jp/server-linux/ja-jp/Img/ipa_Tag_16px_medium.png) 各列のデータ型

![テーブル アイコンは、列のサンプル データを表します。](/tableau/current/ja-jp/server-linux/ja-jp/Img/ipa_Table_16px_medium.png) 各列のサンプル データ

![プロファイル アイコンは、列の値の範囲を表します。](/tableau/current/ja-jp/server-linux/ja-jp/Img/ipa_Panes_show_16px_medium.png) 選択した各列のヒストグラムの値の範囲

**クイック クリップ**: テーブルの詳細を表示します。

Your browser does not support the video tag.

他のテーブルにリンクしている列を確認するには、![テーブル アイコン](/tableau/current/ja-jp/server-linux/ja-jp/Img/ipa_Table_16px_medium.png) を選択して \[リンクされたキー\] を参照します。リンクされたキーは、データベースに主キーと外部キーの情報がある場合にのみ表示されます。

接続をパブリッシュし、パーミッションを設定する

### 下書きを保存するか、接続をパブリッシュします。

作業中、接続は下書きとして自動的に保存されます。![保存アイコン](/tableau/current/ja-jp/server-linux/ja-jp/Img/ipa_Save_16px_medium.png) をクリックして、下書きを手動で保存します。

新しい仮想接続を他のユーザーと共有するには、パブリッシュする必要があります。

1. エディターの右上隅にある ![パブリッシュ ボタン](/tableau/current/ja-jp/server-linux/ja-jp/Img/ipa_vconn_publish_btn.png) をクリックします。
2. \[名前\] フィールドに接続の名前を入力します。
3. 接続を保存するプロジェクトを選択します。
4. クリック ![パブリッシュ ボタン](/tableau/current/ja-jp/server-linux/ja-jp/Img/ipa_vconn_publish_btn.png)

既存の接続を編集する場合でも、現在パブリッシュ状態にあるユーザーは引き続きその接続を使用できます。

- 更新を下書きに保存するには、![保存アイコン](/tableau/current/ja-jp/server-linux/ja-jp/Img/ipa_Save_16px_medium.png) をクリックします。
- 更新された接続をユーザーが使用できるようにするには、次をクリックします ![パブリッシュ ボタン](/tableau/current/ja-jp/server-linux/ja-jp/Img/ipa_vconn_publish_btn.png)

### 他のユーザーが接続を使用できるようにパーミッションを設定します

接続をパブリッシュしたら、他のユーザーがこの接続を使用できるように設定します。これを行うには、\[接続機能\] を \[許可\] に設定します。

1. 仮想接続に移動します。
2. \[アクション\] メニュー (...) を開いて \[パーミッション\] をクリックします。
3. \[接続\] アイコンの下のボックスを選択して、すべてのユーザーに接続を許可します。
    
    ![\[パーミッション ルール\] の下の \[接続機能\] チェック ボックス](Img/ipa_vconn_connect_capability.png)
4. \[保存\] をクリックします。

[パブリッシュとパーミッションのトピックを読む](https://help.tableau.com/current/server-linux/ja-jp/dm_vconn_publish_save.htm)

[仮想接続のトピックを読む](https://help.tableau.com/current/server-linux/ja-jp/dm_vconn_create_conn.htm)

## 関連タスク

[仮想接続エディターについて](https://help.tableau.com/current/server-linux/ja-jp/ipa_vconn_about_editor.htm)

[データ ポリシーについて](https://help.tableau.com/current/server-linux/ja-jp/ipa_vconn_about_data_policy.htm)

[データ ポリシーの作成とテスト](https://help.tableau.com/current/server-linux/ja-jp/ipa_vconn_create_data_policy.htm)

必要なものが見つからない場合は、

オンラインで[「すべての Tableau ヘルプ」](https://www.tableau.com/ja-jp/support/help)を確認してください。