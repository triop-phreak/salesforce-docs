---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ae91e7f7aa913d18965fc16ddb9a2cd0dca5cbeecfc459e3786b12e0afd4b6e6
title: プライマリ別名の編集
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/multipleconnections_edit_primary_aliases.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/multipleconnections_edit_primary_aliases.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4ee054e46674f3f5cd16736e74da3dc08b299f28575ebed80fa87914b05d804e
description: Alias field values using data blending to rename dimension values.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# データ ブレンドを使用してフィールドの値に別名を付ける

データ ブレンドは、データを組み合わせる方法です。データ ブレンドは、1 つのプライマリ データ ソースをセカンダリ データ ソースのデータで補完することによって機能します。

別名の作成は、ディメンション フィールドに値を割り当てることができる代替名です。別名を使用して、ディメンション内の特定のフィールド値の名前を変更できます。これは、元のデータが提供するビューより関連性または記述性が高いディメンション値を表示する場合に便利です。

別のデータ ソースのフィールド名を使用してデータ ソース内の値に別名を付け直す方法として、データ ブレンドを使用できます。これを行うには、プライマリ データ ソース内のフィールドに対する別名を含む、セカンダリ データ ソース内のフィールドが存在する必要があります。

たとえば、果物の名前や果物が関連付けられているコード値など、果物に関する情報を含むプライマリ データ ソースがあるとします。セカンダリ データ ソースには、より説明的なコード値の入ったフィールドが含まれます。

<table>
                    <colgroup>
                    </colgroup>
                    <tbody>
                        <tr>
                            <td><b>プライマリ データ ソース</b>
                                <table class="table--plain">
                                    <colgroup><col>
                                    <col>
                                    </colgroup><tbody>
                                        <tr>
                                            <td><b>果物</b>
                                            </td>
                                            <td><b>果物 ID</b>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>Apple</td>
                                            <td>A</td>
                                        </tr>
                                        <tr>
                                            <td>バナナ</td>
                                            <td>B</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </td>
                            <td><b>セカンダリ データ ソース</b>
                                <table class="table--plain">
                                    <colgroup><col>
                                    </colgroup><tbody>
                                        <tr>
                                            <td><b>代替 ID</b>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>APP</td>
                                        </tr>
                                        <tr>
                                            <td>BAN</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </td>
                        </tr>
                    </tbody>
                </table>

プライマリ データ ソース内のフィールドの別名を付け直す場合、元のコード値をより説明的なコード値で置き換えるビューを作成できます。

**注:** セカンダリ データ ソースを使用してプライマリ データ ソースの別名を提供したら、セカンダリ データ ソースは必要なくなるため、閉じることができます。

### フィールドの値に別名を付け直すには

1. プライマリ データ ソースとセカンダリ データ ソースを設定し、データ ソース間のリレーションシップを確立します。詳細については、[データのブレンド](https://help.tableau.com/current/public/desktop/ja-jp/multiple_connections.htm#step4relationships)を参照してください。この例で使用したデータ ソースは "Fruit Stand (フルーツ スタンド)" と "Alternate ID (代替 ID)" です。
    
    ![フルーツ スタンドの値が選択されたデータ ペイン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/blending_editprimaryalias_ex_main.png)
2. \[データ\] ペインでプライマリ データ ソースを選択してから、別名を付けるフィールドをビューまでドラッグします。
    
    この例では、"Fruit Stand (フルーツ スタンド)" がプライマリ データ ソースです。
3. \[データ\] ペインのセカンダリ データ ソースを選択し、別名情報を含むフィールドをビューまでドラッグします。
    
    たとえば、"Alternate ID (代替 ID)" はセカンダリ データ ソースです。**注:** プライマリ データ ソース内のフィールド値の別名に使用しているフィールドを、プライマリ データ ソースとセカンダリ データ ソースをリンクさせるために使用するリンク フィールドにすることはできません。
    
    この例では、セカンダリ データ ソースの \[代替 ID\] フィールドは、プライマリ データ ソースの \[Fruit Stand (フルーツ スタンド)\] フィールドで必要とされる別名情報が含まれます。
    
    ![フルーツ ID とその代替 ID を示す表。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/blending_editprimaryalias_ex_primarysecondary.png)
4. セカンダリ データ ソースのフィールドを右クリック (Mac では Control を押しながらクリック) し、\[プライマリ別名の編集\] を選択します。
    
    プライマリ データ ソースの値には、セカンダリ データ ソースに対応する別名値が必要です。\[別名あり\] の下のアスタリスクは、データ ソースに対応する別名値があることを確認します。
    
    ![フルーツ ID のエイリアスを編集するためのダイアログ ボックス。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/blending_editprimaryalias_ex_dialog.png)

**注:** \[別名あり\] の下にアスタリスクが表示されない場合、セカンダリ データ ソースにプライマリ データ ソースのフィールド値と一致する相当の別名がないか、セカンダリ データ ソースの同じ別名を持つフィールド値が、プライマリ データ ソース内に 1 つ以上あることを示します。このような場合、セカンダリ データ ソースの値を使用してプライマリ データ ソースのフィールド値に別名を付け直すことはできません。

6. \[OK\] をクリックします。セカンダリ データ ソースの別名の値は、プライマリ データ ソース内のフィールド値を置き換えます。この例では、"Alternate ID (代替 ID)" フィールドのより説明的なコード値が、"Fruit ID (フルーツ ID)" フィールドの値に置き換えられます。
    
    ![フルーツ ID 行と代替 ID 行を含むダッシュボード。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/blending_editprimaryalias_ex_aliased.png)
7. (オプション) \[データ\] メニューでのセカンダリ データ ソースを選択し、\[閉じる\] を選択します。