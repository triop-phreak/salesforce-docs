---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bece2d12940862decd04b1e1c7a1c552a25d2c4b6217c6ccc03c22ef0a8c8b23
title: データ モデルの表示
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/viewdatamodel.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/viewdatamodel.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6d487c51c3ec0474a0ebc391df438919928d9261abee2bc974cc96f2ba9112cc
description: Use View Data Model to understand the structure of your data source.
---
[メイン コンテンツに進む](#main-content)

# データ モデルの表示を使用して、データ ソースを理解する

データ モデルの表示を使用すると、Viz のコンテキスト内でデータ ソースの構造を確認できます。テーブルがどのように関連しているかを確認するために Viz とデータ ソース タブを切り替えるのではなく、シート タブでダイアログを開くことができます。計算エディターと同様に、このダイアログを開いたまま Viz を操作できます。

## データ モデルの表示をオンにする

データ モデルの表示ダイアログにアクセスするには、\[ワークシート\] メニューから \[View Data Model (データ モデルの表示)\] を選択します。

- または、キーボード ショートカットの Ctrl + Shift + I (Windows) または Command+Shift+I (Mac) を使用します。

Viz の作成中に、視覚的な補助としてアクティブなデータ ソースのデータ モデルを表示するダイアログが表示されます。

![データ モデルの表示ダイアログが開いた状態の Tableau 作成 UI](/tableau/current/ja-jp/public/desktop/ja-jp/Img/viewdatamodel.png)

## データ モデルの表示を使用する

**使用されていないテーブルを非表示にする**

と \[Hide Unused Tables (使用されていないテーブルを非表示にする)\] をオンにした状態で Viiz でフィールドを追加および削除すると、データ モデルの表示の図が自動的に更新されます。この機能は、[複数のベース テーブルを持つデータ ソースでフィールド レベルの関連性を理解する](https://www.google.com/url?q=https://help.tableau.com/current/pro/desktop/ja-jp/datasource_mfr_multiple_base_tables.htm%23fieldlevel-relatedness-in-the-analysis&sa=D&source=docs&ust=1732549180113477&usg=AOvVaw3EpjTNuL_nmSIkkr5zC28v)際に特に役に立ちます。

**フィールドがどのテーブルのものかを確認する**

シェルフ上のフィールドを選択すると、データ モデルでネイティブ テーブルが強調表示されます。この画像では、\[色\] シェルフの **\[Bus Rider (バス利用者)\]** フィールドは **\[Students (生徒)\]** テーブルのものであり、このテーブルの周りのグロー効果で示されています。

![](/tableau/current/ja-jp/public/desktop/ja-jp/Img/viewdatamodel_indicatedtable.png "[データ モデルの表示] ダイアログにある関連テーブルの周囲のグロー効果")

**読み取り専用**

データ モデルの表示は読み取り専用であるため、データ モデルの詳細 (関係句や関係のパフォーマンス オプション設定、またはテーブルの基になる物理レイヤーなど) を調査することはできません。これらの詳細は、\[データ ソース\] タブでのみ確認できます。

## 複数のデータ ソースの使用

データ モデルの表示では、アクティブなデータ ソースが表示されます。どのデータ ソースがアクティブと見なされるかは、Viz にフィールドがあるかどうかによって決まります。

- **シート タブで少なくとも 1 つのフィールドが使用されている場合**、データ ペインでどのデータ ソースが選択されているかに関係なく、ダイアログには常にそのデータ ソースが表示されます。
    - アクティブなデータ ブレンドを含むキューブ データ ソースまたはワークシートの場合、データ モデルを表示することはできません。
- **シート タブが空の場合**、データ モデルの表示ダイアログには、データ ペインで選択されたデータ ソースが表示されます。データ ソースを切り替えると、各データ モデルを順番に表示できます。
- 複数のデータ ソースを含む**マップ レイヤーがある場合**、どのマップ レイヤーがアクティブであるかによって、どのデータ ソースがアクティブになるかが決まります。

## 使用されていないテーブルを非表示にする

\[Hide Unused Tables (使用されていないテーブルを非表示にする)\] のトグルを使って、データ ソース全体を表示するか、Viz で使用されているテーブルのみを表示する縮小版を表示するかを切り替えることができます。このコンテキストでは、_使用中_のテーブルは次のいずれかを指します。

- Viz にフィールドがある
- Viz で使用される直接的な関連を持たないフィールドを、テーブルから関連付けるためのパススルー テーブルである

![Viz で 2 つのフィールドしか使用されていないときに、3 つのテーブルを表示しているデータ モデルの表示ダイアログ](/tableau/current/ja-jp/public/desktop/ja-jp/Img/viewdatamodel_passthroughtable.png)

この場合、Viz は 2 つのフィールドで構成されます。1 つは在庫テーブルからのフィールドで、もう 1 つは サブカテゴリ テーブルからのフィールドです。\[Hide Unused Tables (使用されていないテーブルを非表示にする)\] がオンになっているときに製品テーブルが表示されているのは、在庫テーブルとサブカテゴリ テーブルのどちらも製品に関連しているものの、両テーブルが直接関連しているわけではないためです。製品はパススルー テーブルであり、データ モデルの図に必要なものです。

**注**: 使用されていないテーブルを非表示にする機能は、空のワークシートでは使用できません。