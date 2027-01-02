---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9be7556e0a56c8faa8eeddf21ca22ba0f17ed8ce36f3c5b06be4ed997b33ad22
title: 病院のベッド利用と Tableau Prep
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/prep/prep_tutorial_hospitalbeds.md
canonical_url: https://help.tableau.com/current/prep/ja-jp/prep_tutorial_hospitalbeds.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e579b02550c6bf60923bae98e019eafa833d9c1516c1fd0601752727c8afaf69
description: "tutorial: analyze hospital bed usage by restructuring data in Tableau Prep."
---
[メイン コンテンツに進む](#main-content)

# 病院のベッド利用と Tableau Prep

病院が満床状態になることは問題ですが、リソースを過剰に抱えることもまた問題です。ベッドをリソースと考える病院の視点でベッドを理解することが重要です。しかし、患者の視点でデータが保管されていることがよくあります。いつ患者がベッドを利用しているか、ベッドの使用状況はどのようなものかなどを判別できるデータはどうすれば得られるでしょうか?

**注**: このチュートリアルのタスクを完了するには、Tableau Prep をインストールする必要があります (Tableau Desktop は任意)。  
  
Tableau Prep と Tableau Desktop をインストールするには、「[Tableau Desktop および Tableau Prep の導入ガイド](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_welcome.htm#)」を参照してください。または、[Tableau Prep](https://www.tableau.com/ja-jp/products/prep/download) の無料トライアル版と Tableau Desktop Free Edition をダウンロードすることもできます。  
  
以下の 3 つのデータ ファイルをダウンロードする必要もあります。データは、マイ Tableau Prep リポジトリのデータ ソース フォルダーに保存することをお勧めします。  
\- [Beds.xlsx](https://mkt.tableau.com/PrepTutorials/Beds.xlsx)  
\- [Hours.xlsx](https://mkt.tableau.com/PrepTutorials/Hours.xlsx)  
\- [Patient Beds.xlsx](https://mkt.tableau.com/PrepTutorials/Patient%20Beds.xlsx)

## データ

A、B、C、および D のベッド 4 床に対し、どの患者がベッドを利用しているかと、その患者の利用の開始と終了の時刻を追跡します。データは次のようになります。

![患者ベッド データ セットのプレビュー](/tableau/current/ja-jp/prep/ja-jp/Img/prep_tutorial_hb_patientbeddata.png)

## 予備的な分析

このデータを Tableau Desktop に読み込むと、患者がいつベッドを利用しているかを表示するガント チャートを作成することができます。

![患者ベッド データ セットの Tableau Desktop のガントチャート](/tableau/current/ja-jp/prep/ja-jp/Img/prep_tutorial_hb_originaldatagantt.png)

これは便利な Viz です。ベッド A とベッド B は未使用の期間が短いことが分かりますが、ベッド C はこの期間が長くなっています。ベッド D の患者の終了時間がありませんが、これはいくつか計算で解決できます。これでベッドの利用状況に関する概要が視覚的に把握できます。

しかし、ベッドが空いている時間数をカウントしたい場合はどうでしょうか? さらに、新方針の実施前後でベッドの空き時間を比較するとどうなるでしょうか? 現在のデータ構造では、このような情報を得るのは容易ではありません。

## 目的のデータ構造

ごく基本的なデータ セットを作成して Tableau Prep で組み合わせることにより、このデータ セットをより高度な分析を実行できる形式に変えたり、さらに有益な Viz を作成できるようになります。

しかし、Tableau Prep に進む前に「各ベッドが未使用の状態は何時間だったか?」の質問に答えるには何を作成する必要があるか、ここで立ち止まって考えてみましょう。

各ベッドについて 1 時間単位で検討し、ベッドを使用した患者の有無を把握する必要があります。現時点では、患者がベッドを使用したときのデータのみが存在します。_ベッドが未使用だった_時間に関する情報は Tableau に提供していません。

全ベッドと全時間から成る完全なマトリックスを作成するために、2 つの新しい データ セットを作成します。1 つはベッド (A、B、C、D) のリストというシンプルなもので、もう 1 つは時間 (1、2、3、…、23、24) のリストです。クロス結合 (1 つのデータ セットのすべての行と、他のデータ セットのすべての行との結合) を行うことで、ベッドと時間の可能なすべての組み合わせ結果が得られます。

<table style="width: 100%;border-left-style: solid;border-left-width: 1px;border-right-style: solid;border-right-width: 1px;border-top-style: solid;border-top-width: 1px;border-bottom-style: solid;border-bottom-width: 1px;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col style="width: 33%;" class="TableStyle-Basic-Border-Column-Column1">
                    <col style="width: 33%;" class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Beds.xlsx</b> データ セットは次のように表示されます。</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Hours.xlsx</b> データ セットは次のように表示されます。</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">さらに、クロス結合の結果は次のように表示されます。&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">
                                <img src="https://help.tableau.com/current/prep/ja-jp/Img/prep_tutorial_hb_bedsdata.png" alt="ベッド データ セットのプレビュー">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">
                                <img src="https://help.tableau.com/current/prep/ja-jp/Img/prep_tutorial_hb_hoursdata.png" alt="時間データ セットのプレビュー">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                <img src="https://help.tableau.com/current/prep/ja-jp/Img/prep_tutorial_hb_bedhourmatrix.png" alt="ベッド使用時間のマトリックス データのプレビュー">
                            </td>
                        </tr>
                    </tbody>
                </table>

次に、**患者のベッド利用**に関する情報を作成して、ベッドと時間のそれぞれの組み合わせに、特定の患者がいるかどうかラベル付けを行います。最終的に、ベッドと時間の組み合わせを 1 行とするデータ セットを作成し、患者がベッドを使用していた場合は患者の番号と開始と終了の時刻も算出します。Null 値はベッドが利用されなかったことを示します。

![ベッド使用時間 - 患者のマトリックス データのプレビュー](/tableau/current/ja-jp/prep/ja-jp/Img/prep_tutorial_hb_bedhourpatientmatrix.png)

この構造のデータを通じて上記の分析を行うことができ、これによって、利用中のベッドと同様に、利用されなかったベッドについても調査できるようになります。

![時間と患者ごとのベッド使用を示す形成データのダッシュボード](/tableau/current/ja-jp/prep/ja-jp/Img/prep_tutorial_hb_shapeddatadashboard.png)

## データの再構成

では、Tableau Prep を使用してこれを行う手順を見ていきましょう。2 つのパートから成るフローを構築します。まず、"Bed Hours (ベッドの利用時間)" マトリックスを構築し、次にこれを "Patient Beds (患者のベッド利用)" データと組み合わせます。3 種類の Excel ファイル (**Beds.xlsx、****Hours.xlsx**、および **Patient Beds.xlsx**) をすべてダウンロードしていることを確認してください。

### Bed Hour (ベッドの利用時間) マトリックス

最初に、**Beds.xlsx** ファイルに接続します。

1. Tableau Prep を開きます。
2. \[スタート\] 画面から \[データへの接続\] を選択します。
3. \[接続\] ペインで \[Microsoft Excel\] を選択します。**Beds.xlsx** を保存した場所に移動し、\[開く\] を選択します。
4. \[フロー\] ペインに \[Beds (ベッド)\] シートが自動的に表示されます。

**ヒント**: データへの接続に関する詳細は、[データへの接続](https://help.tableau.com/current/prep/ja-jp/prep_connect.htm)を参照してください。

次に、**Hours (時間)** データ セットとのクロス結合を実行するために使用するフィールドを作成する必要があります。値 **1** を使用するシンプルな計算を追加します。

1. \[フロー\] ペインで、\[ベッド\] を選択し、提案された \[クリ―ニング ステップ\] を選択します。
2. 追加した \[クリーニング\] ステップに \[プロファイル\] ペインが表示されます。ツールバーで \[計算フィールドの作成\] を選択します。
3. フィールドに「**Cross Join (クロス結合)」**という名前を付け、値に**「1」**を入力します。
4. \[データ\] グリッドが更新され、データの最新の状態が表示されます。
    
    ![クロス結合の結果を表示するテーブル。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_tutorial_hb_crossjoinresults.png "[Cross Join (クロス結合)] 列と [Bed (ベッド)] 列で構成されたデータ グリッドの Viz")

次に、"Hours (時間)" データ セットでこのプロセスを繰り返します。

展開して手順を表示

1. \[接続\] ペインで \[接続の追加\] ![データ接続を追加するためのボタン。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_addconnection.png) ボタンを選択して、別のデータ接続を追加します。
2. \[Microsoft Excel\] を選択してから **Hours.xlsx** ファイルを選択し、 \[開く\] をクリックします。
3. \[フロー\] ペインで \[Hours (時間)\] を選択し、提案された \[クリーニング ステップ\] を選択してフローに追加します。
4. ツールバーの \[プロファイル\] ペインで「**Cross Join (クロス結合)」**という名前の計算フィールドを作成し、値として**「1」**を入力します。
    
    ![クロス結合の結果を表示するテーブル。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_tutorial_hb_crossjoinresults2.png "[Cross Join (クロス結合)] 列と [Hours (時間)] 列を持つデータ グリッドの Viz")

これで、両データ セットに共有フィールド **\[Cross Join (クロス結合)\]** が含まれ、結合することができます。

1. **\[クリーニング 2\]** を **\[クリーニング 1\]** にドラッグして \[結合\] オプションにドロップし、2 つのクリーニング ステップを結合します。
    
    ![クリーニング 2 をクリーニング 1 にドラッグしたときの結合のドロップ領域を示す \[フロー\] ペイン](Img/prep_tutorial_hb_clean1joinclean2.png)
2. 下の \[結合プロファイル\] に、結合の設定が自動的に入力されます。
    
    - **「Cross Join (クロス結合)」**という名前を両フィールドに付けたため、Tableau Prep でこれらが共有フィールドとして自動的に特定され、適切な適用した結合句を作成します。
    - 既定の結合タイプは内部で、今回もこの設定を使用します。
    - この結合で **'Beds (ベッド)"** のすべての行と **"Hours (時間)"** のすべての行が照合され、データ グリッドに結果が表示されます。
    
    ![上記のリストに対応するさまざまな要素が呼び出されている \[プロファイルの結合\] ペイン](Img/prep_tutorial_hb_join1profile.png)
    
    A. 結合句
    
    B. 結合タイプ
    
    C. データ グリッドの結果

**ヒント**: 結合の詳細については、[データの結合](https://help.tableau.com/current/prep/ja-jp/prep_combine.htm#Join)を参照してください。

**\[Cross Join (クロス結合)\]** フィールドは不要になったので、これらは削除できます。

1. \[フロー\] ペインで **\[結合 1\]** を選択し、プラス ![プラス記号が付いたボタン。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_addicon.png) アイコンを選択して \[クリーニング ステップ\] を追加します。
2. **\[Cross Join-1 (クロス結合 1)\]** と **\[Cross Join (クロス結合)\]** を選択して、\[フィールドの削除\] を選択します。
3. **\[Clean 3 (クリーニング 3)\]** ラベルをダブルクリックし、このステップを**「Bed Hour Matrix (ベッドの利用時間マトリックス)」**に名前変更します。

これで、すべてのベッドとその全利用時間のデータが含まれた "Bed Hour Matrix (ベッドの利用時間マトリックス)" というデータ セットができ、データ セットを構築する最初のパートはこれで終了です。

### 患者のベッド利用

パート 2 では、患者のベッド使用状況のデータを取り込みます。最初に、データに接続します。

1. \[接続\] ペインで \[接続の追加\] ![データ接続を追加するためのボタン。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_addconnection.png) ボタンを選択して、別のデータ接続を追加します。
2. \[Microsoft Excel\] を選択してから **Patient Beds.xlsx** ファイルを選択し、 \[開く\] を選択します。
3. \[フロー\] ペインで **\[患者のベッド\]** を選択し、提案された \[クリーニング ステップ\] を選択してフローに追加します。

Bed Hour Matrix (ベッドの利用時間マトリックス) ファイルは_時間数_を基に作成されていますが、Patient Beds (患者のベッド利用) ファイルは_実時間_を基準にしているため、Patient Beds (患者のベッド利用) から開始時刻と終了時刻から時間数を計算する必要があります。また、終了時刻については、患者が当日の最終時刻 (真夜中の 24 時) にまだベッドを利用している場合、データ セットに終了時刻がない場合でも、そのベッドはふさがっているとします。この新しいステップの計算フィールドを追加します。

1. ツールバーで \[計算フィールドの作成\] をクリックします。
2. フィールドに**「Start Hour (開示時刻)」**という名前を付けます。計算のために次のように入力します。`DATEPART('hour',[Start Time])`
3. この計算で開始時刻を表す 1 時間単位の数値が導き出されます。したがって、"1/1/18 9:35 AM" の計算結果は "9" のみになります。
4. **「End Hour (終了時刻)」**という名前を付けて計算フィールドをもう 1 つ作成します。計算のために次のように入力します。`IFNULL(DATEPART('hour',[End Time]), 24)`

`DATEPART` の部分で終了時刻の時間数が取り出されます。`IFNULL` の部分は終了時刻の 24 時 (真夜中) を、欠落している終了時刻に割り当てます。

これで、患者のベッド使用状況と**「Bed Hour Matrix (ベッドの利用時間マトリックス)」**を結合する準備ができました。これは、以前よりやや複雑な結合です。両方のデータ セットにある値のみを返すのが内部結合です。ただ今回は、患者がベッドを利用しているかどうかにかかわらず、ベッドの時間枠をすべて保持したいため、左結合を行う必要があります。この結果、多くが null となりますが、問題ありません。

また、どのベッドの時間枠を患者 (複数の場合あり) が使用しているかの照合を行う必要もあります。患者とベッドの照合作業に加えて、時間についても考える必要があります。"Bed Hour Matrix (ベッドの利用時間マトリックス)" データ セットにあるフィールドは **\[Hour (時間)\]** のみですが、**"Patient Beds (患者のベッド利用)"** データ セットには **\[Start Hour (開始時刻)**\] と **\[End Hour (終了時刻)\]** の 2 つがあります。ここで、患者が指定のベッドの時間枠に割り当てられているか判別するために、次の基本的なロジックを使用します。「_開始時刻がベッドの時間枠より前または等価 (<=) で、かつ、患者の終了時刻がベッドの使用枠より後または等価 (>=) の場合に、患者がベッドを利用していると見なす_」

したがって、これら 2 つのデータ セットを正しく照合するには、次の 3 種類の結合句が必要になります。

1. **\[Clean 3 (クリーニング 3)\]** ステップと **\[Bed Hour Matrix (ベッドの利用時間マトリックス)\]** ステップを結合します。
2. \[適用した結合句\] 領域には既定で **Hour** = **End Hour (時間と終了時刻が等価)** と表示されています。結合句を選択して、演算子「**\=**」を「**<=**」に変更します。
    
    ![結合演算子を含むフィールド。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_tutorial_hb_joinoperator.png "結合演算子を変更する操作の Viz")
3. \[適用した結合句\] 領域の上部右側のプラス ![プラス記号が付いたボタン。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_addvalueicon.png) ボタンを選択して、別の結合句を追加します。**Hour >= Start Hour (時間が開始時間より後か同じ)** に設定します。3 番目の結合句、**Bed = Hospital Bed (ベッドと病院のベッドが等価)** を追加します。
4. \[結合タイプ\] セクションで、**\[Bed Hour Matrix (ベッドの利用時間マトリックス)\]** の横で網掛けのない領域を選択して、結合タイプを**左**結合に変更します。
    
    ![結合 2 の正しい構成を示す \[結合プロファイル\] ペイン](Img/prep_tutorial_hb_join2.png)

**注**: 反対に、**\[Bed Hour Matrix (ベッドの利用時間マトリックス)\]** を **\[Clean 3 (クリーニング 3)\]** にドラッグすると、左結合ではなく右結合を使用して目的の結果を得ることができます。ステップをドラッグする順序によって結合の向きが決まります。この結合句は逆の順序にもなります。時間を比較するための正しいロジックを保持するようにしてください。

これでデータが結合されましたが、結合で生成された結果の一部をクリーンアップしてフィールドを整理する必要があります。**\[Start Hour (開始時刻)\]** と **\[End Hour (終了時刻)\]** は不要になりました。**\[Hospital Bed (病院のベッド)\]** と **\[Bed (ベッド)\]** も冗長で不要です。最後に、**\[Patient (患者)\]** フィールドが Null 値の場合、ベッドが使用されていないという意味です。

1. \[フロー\] ペインで、結合したデータを整理できるようにクリーニング ステップを追加します。
2. Ctrl + クリック (Mac では Command + クリック) で、**\[End Hour (終了時刻)\]**、**\[Start Hour (開始時刻)\]**、および **\[Hospital Bed (病院のベッド)\]** のフィールドを一度に選択し、ツールバーで \[フィールドの削除\] を選択します。
3. **\[Patient (患者)\]** フィールド プロファイル カード上で **Null** 値をダブルクリックし、**「Unoccupied (未使用)」**と入力します。

これで、すべてのベッドの時間を表示した行によるデータ構造ができました。このうちベッドを利用した患者があった場合、その患者の情報も表示されます。あとは、出力のステップを追加し、データ セット自体を生成する作業が残っています。

1. \[フロー\] ペインで **\[クリーニング 4\]** を選択し、プラス ![プラス記号が付いたボタン。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_addicon.png) アイコンを選択して、出力ステップを追加します。
2. \[出力\] ペインで \[Output type (出力タイプ)\] を .csv に変更してから、\[参照\] を選択します。
3. 参照先名に**「Bed Hour Patient Matrix (患者のベッドの利用時間マトリックス)」**と入力し、該当する場所を選択してから、\[許可\] を選択して保存します。
4. ペイン下部の \[フローの実行\] ボタンを選択して出力を生成します。ステータス ダイアログで \[完了\] を選択し、ダイアログを閉じます。

**ヒント**: 出力とフローの実行に関する詳細は、[作業の保存と共有](https://help.tableau.com/current/prep/ja-jp/prep_save_share.htm#Export)を参照してください。

最終的なフローは次のようになります。

![すべてのステップが完了したフロー ペイン](/tableau/current/ja-jp/prep/ja-jp/Img/prep_tutorial_hb_finalflow.png)

## Tableau Desktopでの分析

このチュートリアルを続行する前に、Tableau Desktop 無料トライアル版をダウンロードすると Tableau Desktop をインストールできます。

これで、目的の構造のデータ セットができたので、元のデータよりさらに高度な分析ができます。

1. Tableau Desktop を開きます。\[接続\] ペインで \[テキスト ファイル\] を選択し、**Bed Hour Patient Matrix.csv** ファイルに移動してから \[開く\] を選択します。
2. \[データ ソース\] タブに、既定でデータがキャンバスに表示されます。**シート 1** に移動します。
3. \[データ\] ペインで、**\[Hour (時間)\]** を \[メジャー\] と\[ディメンション\] を区切っている線より上にドラッグし、これを不連続のディメンションにします。
    
    ![メジャー フィールドをディメンション セクションにドラッグして、ディメンションに変換します。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_tutorial_hospitalbeds_dimmeasure.png)
4. **\[Bed (ベッド)\]** を \[行\] シェルフに、**\[Hour (時間)\]** を \[列\] シェルフにそれぞれドラッグします。
5. **\[Patient (患者)\]** を \[色\] シェルフにドラッグします。

![時間ごとのベッド使用状況を示す、Tableau Desktop の形成データの基本ビュー](/tableau/current/ja-jp/prep/ja-jp/Img/prep_tutorial_hb_desktopbasic.png)

書式設定は任意ですが、設定すると Viz が見やすくなります。

1. \[色\] シェルフを選択してから、\[Edit Colors (色の編集)\] を選択します。
2. 左側の領域で、**\[Unoccupied (未使用)\]** を選択します。右側のドロップダウンから、\[Seattle Grays (シアトル グレー)\] カラー パレットを選択します。
3. 4 番目の最も明るい灰色を選択し、\[OK\] をクリックします。
4. もう一度 \[色\] シェルフを選択してから、\[枠線\] ドロップダウンをクリックします。右端にある 2 番目の灰色のオプションを選択します。
5. ツールバーの \[サイズ\] ドロップダウンで、\[標準\] から \[幅に合わせる\] に変更します。
    
    ![ツールバーの \[サイズ\] ドロップダウンの場所の画像](Img/prep_tutorial_hb_desktopfitwidth.png)
6. \[書式設定\] メニューを選択してから、\[枠線\] をクリックします。
7. \[行の境界線\] で \[ペイン\] ドロップダウンを選択して、ごく薄い灰色を選択します。
8. \[レベル\] スライダーを調整して 2 番目のチェック マークに設定します。
9. \[列の境界線\] でも同様に操作します。\[ペイン\] の色を明るい灰色に設定し、\[レベル\] を 2 番目のチェック マークに設定します。
    
    ![境界線が正しく設定されている \[書式設定\] ペインを示すスニペット](Img/prep_tutorial_hb_desktopborders.png)
10. 下部の \[シート\] タブをダブルクリックし、**「Bed Use by Hour (時間ごとのベッド利用)」**に名前変更します。

指定のベッドが使用中かどうかがこのビューですぐに分かります。

![ベッドの使用状況を時間ごとに示すビュー](/tableau/current/ja-jp/prep/ja-jp/Img/prep_tutorial_hb_desktopbeduse.png)

次に、各ベッドが空いている時間数をカウントします。

1. 下部の新規シート タブのアイコン ![\[新しいワークシート\] アイコン。](Img/newsheet.png) を選択して、シートを新しく開きます。
2. **\[Patient (患者)\]** を \[行\] にドラッグします。
3. **\[Hour (時間)\]** を \[列\] にドラッグします。\[Hour (時間)\] ピルを右クリックしてメニューを開きます。\[メジャー\]、\[カウント\] の順に選択します。
4. \[データ\] ペインから **\[Patient (患者)\]** フィールドの別のコピーを \[色\] シェルフにドラッグします。
5. 軸を右クリックして \[軸の編集\] を選択します。タイトルを**「Hours (時間)」**に変更してダイアログを閉じます。
6. \[シート\] タブの名前を**「Bed Hours by Patient (患者ごとのベッドの利用時間)」**に変更します。

![患者ごとのベッドの使用時間を示すビュー](/tableau/current/ja-jp/prep/ja-jp/Img/prep_tutorial_hb_desktoppatientbeds.png)

このビューによって、元のデータ セットでは分からなかった、ベッドが使用されていない時間数を把握することができます。他にはどのようなチャートやダッシュボードが作成できるでしょうか? これまでに適切なデータ構造が構築できたので、挑戦してみましょう。  

## まとめとリソース

Tableau Prep を使用して今回のデータ構造を構築するために必要だったアクションは以下のとおりです。

1. **ベッド**や**時間**など、分析する各要素でデータ セットを構築する。
2. これらのデータ セットのクロス結合を行い、ベッドと時間の可能なすべての組み合わせを使用した **"Bed Hour Matrix (ベッドの利用時間マトリックス)"** データ セットを作成する。
3. **"Bed Hour Matrix (ベッドの利用時間マトリックス)"** と **"Patient Bed (患者のベッド利用)"** データを結合する。結合ですべてのベッドの時間枠が保持され、結合句で患者のベッドのデータとベッドの時間枠とが適切に照合されるようにする。

次の計算を使用して、結合に使用するためのフィールドを作成しました。第 2 と第 3 の計算では、元の日付時刻のフィールドから時間数の情報を取り出しました。

- **Cross Join** = `1`
    - この計算ですべての行に値 1 が割り当てられます。
- **Start Hour** = `DATEPART('hour',[Start Time])`
    - この計算で開始時刻を表す 1 時間単位の数値が導き出されます。したがって、"1/1/18 9:35 AM" の計算結果は "9" のみになります。
- **End Hour** = `IFNULL(DATEPART('hour',[End Time]), 24)`
    - ここでは、**Start Time** で使用したものと類似の `DATEPART('hour',[End Time])` を使用することができます。この計算で終了時刻を表す 1 時間単位の数値が導き出されます。したがって、"1/1/18 4:34 PM" の計算結果は "4" のみになります。
    - しかし、まだふさがっている患者のベッド (終了時刻は未表示) が使用中で空いていないことを示したい場合があります。この場合は、`IFNULL` 関数を使用して、終了時刻の 24 時 (真夜中) を欠落している任意の終了時刻に割り当てます。最初の引数 `DATEPART('hour',[End Time])` が Null の場合、先の値ではなく "24" が計算で返されます。

**注**: 次の手順でこれまでの作業を確認することができます。Tableau Prep パッケージド フロー ファイル ([Hospital Beds.tflx](https://mkt.tableau.com/PrepTutorials/Hospital%20Beds.tflx)) と Tableau Desktop パッケージド ワークブック ファイル ([Hospital Beds.twbx](https://mkt.tableau.com/PrepTutorials/Hospital%20Beds.twbx)) をダウンロードします。

**リソース**: 他のトレーニングが必要な場合は、[参加型トのトレーニング](https://www.tableau.com/ja-jp/learn/classroom/prep) コースを受講してください。どのような機能か興味がある場合は、Tableau Prep オンライン ヘルプで他のトピックを確認してください。これ以外のリソースは、[「学習用リソースのリストで Tableau Prep をマスター」(英語)](https://www.tableau.com/ja-jp/about/blog/2018/7/master-tableau-prep-list-learning-resources-92064) ブログ投稿をご覧ください。