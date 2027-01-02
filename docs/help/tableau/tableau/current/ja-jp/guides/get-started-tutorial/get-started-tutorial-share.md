---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 16821c8fd325eb3f4ac843f9849649ad89e371ba7eeb384df9333af640c0fd5e
title: "ステップ 8: 結果を他のユーザーと共有する"
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/guides/get-started-tutorial/get-started-tutorial-share.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/ja-jp/get-started-tutorial-share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ec8ebd5d8f26c3c6a2f3d58ad755961913fb248010ef2397cf25a137388a2940
description: "Tutorial step 8: share your findings using Tableau Public, Cloud, or Server."
---
[メイン コンテンツに進む](#main-content)

# ステップ 8: 結果の共有

ここまで多くの作業を行った結果、ノースカロライナ州バーリントンに対策が必要なことがわかりました。この情報をチームメートと共有しましょう。

**先へ進める前に**、次のオプションを選択してください。

- 会社で Tableau Cloud または Tableau Server を使用していない場合、または代替となる無料の共有オプションに関心がある場合は、[Tableau Public の使用](#Use_Tableau_Public) にジャンプします。
    
    **注:** Tableau Desktop Free Edition を使用していて、所属する会社が Tableau Public へのコンテンツのパブリッシュを許可していない場合は、有料ライセンスで Tableau Desktop をアクティブ化してから、作業内容を共有またはパブリッシュする必要があります。
- 会社で Tableau Cloud または Tableau Server を使用しており、自分に割り当てられているパーミッションについて詳しく知っている場合は、[Tableau Cloud または Tableau Server の使用](#Use_Tableau_Server) に移動してください。

## Tableau Public の使用

ストーリーは成功です。チームがオンラインで表示できるよう、Tableau Public にパブリッシュします。

**注:** Tableau Public にパブリッシュすると、名前からわかるように、これらのビューはパブリックにアクセスできます。つまり、ビューや参照元データを、インターネットにアクセスする他の誰とでも共有します。機密情報を共有する場合は、[Tableau Server](http://www.tableau.com/ja-jp/products/server) または [Tableau Cloud](http://www.tableau.com/ja-jp/products/cloud-bi) を検討してください。

1. **\[サーバー\]** > **\[Tableau Public\]** > **\[Tableau Public に保存\]** を選択します。
2. ダイアログ ボックスに Tableau Public 認証資格情報を入力します。
    
    ![Tableau Public ログイン画面](/tableau/current/ja-jp/guides/get-started-tutorial/ja-jp/Img/gs_Share7.png)
    
    Tableau Public のプロファイルがない場合は、**\[今すぐ無料で作成\]** をクリックして、プロンプトに従います。
3. このダイアログ ボックスが表示されたら、\[データ ソース\] ページを開きます。右上隅で、**接続**タイプを **\[ライブ\]** から **\[抽出\]** に変更します。
    
    ![「ワークブックの保存中にエラーが発生しました」というメッセージが表示されている \[データの抽出が必要です\] ダイアログボックス](Img/gs_Share10.png)
    
    詳細: 抽出を作成する必要がある理由は?そもそも、抽出とは何でしょうか。Tableau Public ではライブ データ接続をサポートしていません。
    
    このため、パブリッシュを行う前にデータの抽出を作成する必要があります。
    
    データの抽出は、ワークブック内のデータのスナップショットを共有、パフォーマンスを改善、参照元データ ソースでは使用できない Tableau 機能を活用するために使用できる、データ ソースの保存済みサブセットです。
    
    **抽出の操作の詳細について**は、ラーニング ライブラリ (トップ メニュー) を参照してください。
4. 2 回目 (最後) の場合は、**\[サーバー\]** > **\[Tableau Public\]** > **\[Tableau Public に保存\]** を選択します。
5. ブラウザーが開いたら、埋め込まれたストーリーを確認します。次のようになります。
    
    ![Tableau Public にアップロードされた南部のパフォーマンスの低いアイテムの Viz](/tableau/current/ja-jp/guides/get-started-tutorial/ja-jp/Img/gs_Share8.png)
6. **\[詳細の編集\]** をクリックし、viz のタイトルを更新、説明を追加などを行います。
7. **\[保存\]** をクリックします。
    
    これで、ストーリーが Web 上に掲載されました。
8. 同僚と共有するには、viz の一番下にある **\[共有\]** をクリックします。  
    ![Tableau Public の \[共有\] ダイアログ ボックス](Img/gs_Share9.png)
9. ストーリーの共有方法
    1. 自分のウェブサイトに埋め込む: **\[埋め込みコード\]** をコピーして、Web ページの HTML に貼り付けます。
    2. リンクを送る: **リンク**をコピーして同僚に送ります。
    3. 既定のメール クライアントを使用してメールを送る: \[メール\] アイコンをクリックします。
    4. Twitter や Facebook などで共有する: 適切なアイコンをクリックします。

これらの手順を完了した後、[ここをクリック](#Congrats,_you_did_it!)してチュートリアルの最後のセクションに移動してください。

## Tableau Cloud または Tableau Server の使用

ストーリーは成功です。チームがオンラインで表示できるよう、これを Tableau Server にパブリッシュします。

### Tableau Cloud または Tableau Server へのパブリッシュ

1. **\[サーバー\]** > **\[ワークブックのパブリッシュ\]** を選択するか、ツールバーで \[共有\] ![共有アイコン](/tableau/current/ja-jp/guides/get-started-tutorial/ja-jp/Img/Share_Icon.png) をクリックします。
2. **\[クイック接続\]** の **\[Tableau Cloud\]** をクリックして Tableau Cloud に接続するか、ダイアログ ボックスで接続先の Tableau Server の名前 (または、IP アドレス) を入力して \[接続\] をクリックします。
    
    ![Tableau Server または Tableau Cloud ダイアログ ボックスを介した共有](/tableau/current/ja-jp/guides/get-started-tutorial/ja-jp/Img/gs_share1.png)
3. \[名前\] フィールドに、「**Improve Profits in the South (南部の収益の向上)**」と入力します。
4. 必要であれば、参考用に説明を入力します (例: 「南部で利益を改善する提案」)
5. **\[シート\]** の **\[編集\]** をクリックしてから、**"Improve Profits in the South (南部の収益の向上)"** 以外のすべてのファイルをクリアします。
    
    詳細:ストーリー以外も共有する。
    
    必要であれば、Tableau Server でワークブックのすべてのシートを同僚と共有できます。ただし、どの同僚がどのシートを利用できるようにするかを悩む場合があります。
    
    **注:** パーミッションは管理者によって異なる場合があります。
    
    **Tableau Server パーミッションの詳細について**は、ラーニング ライブラリ (トップ メニュー) を参照してください。
6. **\[パブリッシュ\]** をクリックします。
    
    Tableau Server がインターネット ブラウザーで開きます。要求されたら、サーバー認証資格情報を入力します。
    
    \[パブリッシュの完了\] ダイアログ ボックスで、ストーリーの表示準備が整ったことがわかります。
    
    ![\[パブリッシュの完了\] ダイアログ ボックス](Img/gs_share3.png)

無事完了しました。Tableau Server を使用して、ストーリーを正常にパブリッシュしました。

### 作業内容へのリンクを送信

チームメイトがオンラインであなたのストーリーとやり取りができるように、自分の作業をチームメイトと共有しましょう。

1. Tableau Server で、パブリッシュした "Improve Profits in the South (南部の収益の向上)" に移動します。次のような画面が表示されます:
    
    ![Tableau Server にアップロードされた南部の利益改善のストーリー](/tableau/current/ja-jp/guides/get-started-tutorial/ja-jp/Img/gs_Share5.png)
    
    _ワークブックからその他にシートをパブリッシュしていた場合、それらは "Improve Profits in the South (南部の収益改善)" とともに表示されます。_
2. **"Improve Profits in the South (南部の収益の向上)"** をクリックします。
3. メニューから、**\[共有\]** を選択します。
    
    ![\[共有\] ダイアログ ボックス](Img/gs_Share4.png)
4. ストーリーの共有方法
    1. 自分の Web サイトに埋め込む: **\[埋め込みコード\]** をコピーして、Web ページの HTML に貼り付けます。
    2. リンクを送る: **リンク** をコピーして同僚に送ります。
    3. 既定のメール クライアントを使用してメールを送る: \[メール\] アイコンをクリックします。

## 無事に共有できました。

Tableau Desktop を使用して商品データのビューを作成、商品売上高と収益性を地域別にマップに示し、結果に関するダッシュボードを構築ました。さらにプレゼンテーションでストーリーを伝え、結果を Web で共有し、遠隔地にいるチーム メンバーが確認できるようにしました。

**あなたはデータの第一人者です。**

よくできました。以下の Tableau の "データ ディスカバリ" メソッドをすべて実践できました。

- 質問する

- データの収集

- データの構築

- データの探索

- インサイトの共有

Tableau で作業するときは、この基本的なワークフローに従う必要がありますが、ここで行った各段階よりもさらに修正が必要になる場合もあります。たとえば、最初の質問を一般的なもの (売上高に何が起こっているのか?) から具体的なもの (赤字収益の原因となっている南部の都市はどれか?) へと微調整するには、数回の修正が必要となる場合があります。

リビジョンは、予期しない方向に進む可能性があります。それは期待すべきことであり、最初にデータを見たときにはその存在すら知らなかった機会を発見することにつながります。

データの準備が整ったら、Tableau でデータの探索を開始してください。ただし、最初により多くの情報が必要な場合は、学習ライブラリをチェックしてください。

[学習ライブラリ](https://help.tableau.com/current/guides/get-started-tutorial/ja-jp/get-started-tutorial-next.htm)に続きます。