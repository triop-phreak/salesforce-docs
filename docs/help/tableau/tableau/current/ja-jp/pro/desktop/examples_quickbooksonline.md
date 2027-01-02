---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7c0e5c11bd78f580f2512e71f454d46a7a296f7b07b427ede9da960f4f4ecc4d
title: Intuit QuickBooks Online (廃止済み)
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/examples_quickbooksonline.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/examples_quickbooksonline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 50cc04678a9a8d23216172833ecc3c444728649fed1e85cb170166faaa3e1019
description: Connect Tableau to Intuit QuickBooks Online data and set up the data source (connector retired).
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# Intuit QuickBooks Online (廃止済み)

この記事では、Tableau を Intuit QuickBooks Online データに接続し、データ ソースを設定する方法について説明します。

> [!WARNING]
> 
> **重要:** バージョン 2025.3 以降、Intuit QuickBooks コネクタは廃止され、Tableau では利用できなくなりました。

## はじめる前に

開始する前に、次の接続情報を収集します。

- QuickBooks Online アカウント用の電子メール アドレスまたはユーザー ID とパスワード

注:Tableau を QuickBooks Online データに接続するには、QuickBooks Online の会社管理者である必要があります。会社で 1 人の管理者のみが Tableau を QuickBooks Online に接続できます。

QuickBooks Online は \[在庫調整\] トランザクションの取得をサポートしていません。\[在庫調整\] トランザクションが QuickBooks Online API で利用可能になる時期については、Intuit Developer Web サイトのこちらの[質問](https://help.developer.intuit.com/s/question/0D5G000004O5LQOKA3/when-will-inventory-adjustment-transactions-be-available-in-api) (英語) に対する回答を参照してください。

## 接続してデータ ソースを設定する

1. Tableau を起動し、\[接続\] の下で \[Intuit QuickBooks Online\] を選択します。データ接続の完全なリストについては、\[サーバーへ\] で \[詳細\] を選択します。既定のブラウザーのタブで Tableau を開き、以下を実行します。
    1. QuickBooks Online アカウント用の電子メール アドレスまたはユーザー ID とパスワードを入力します。
    2. \[サインイン\] を選択します。
        
        QuickBooks Online は定期的に 2 段階検証を要求するプロンプトを表示します。これが表示されたら、プロンプトに従って Intuit アカウントを確認するためのコードを取得します。
    3. アカウントと関連付けられている会社が 1 つ以上ある場合、接続先の会社を選択します。
    4. Tableau Desktop とデータを安全に共有するには、\[認証\] を選択して Intuit を認証します。
    
    Tableau が接続できない場合は、認証資格情報が正しいことを確認します。引き続き接続に失敗する場合は、コンピューターにおけるサーバーの検出に問題があります。サポートが必要な場合は、ネットワーク管理者またはデータベース管理者にお問い合わせください。
2. データ ソース ページで次の手順を行います。
    
    1. (任意) ページ上部にある既定のデータ ソース名を選択し、Tableau で使用する一意のデータ ソース名を入力します。たとえば、データの他のユーザーが、どのデータ ソースに接続するか推測するのに役立つ命名規則を使用します。
    2. \[表\] から表を選択し、キャンバスの一番上にドラッグします。
    3. \[シート 1\] タブを選択して分析を開始します。
        
        シート タブを選択すると、Tableau は抽出を作成してデータをインポートします。Tableau Desktop では QuickBooks Online 用の抽出のみサポートされることに注意してください。データを更新するには、抽出を更新します。詳細については、[データの抽出](https://help.tableau.com/current/pro/desktop/ja-jp/extracting_data.htm)を参照してください。
        
        抽出の作成には、含まれるデータの量に応じて時間がかかる場合があります。

## 販売および費用項目表を使用して会計レポートを作成する

QuickBooks Online では、損益計算書や貸借対照表など、さまざまなレポートを作成するのに必要な情報を集計します。データは QuickBooks Online により集計されるため、これらの種類のレポートを Tableau で作成することはできません。これを修正するため、販売および費用項目表を Tableau に追加しました。この表には、これらのレポートを作成するのに必要なすべてのフィールドを含む行項目の詳細が記載されています。

### 販売および費用項目表の構造

販売および費用項目表には、QuickBooks Online による次の取引 (またはドキュメント) に関する情報が記載されています。

<table style="width: 100%;">
                    <colgroup><col>
                    <col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <p>請求</p>
                                <p>請求支払</p>
                                <p>貸方票</p>
                                <p>保証金</p>
                            </td>
                            <td>
                                <p>予測</p>
                                <p>請求書</p>
                                <p>仕分記入</p>
                                <p>支払</p>
                                <p>発注</p>
                            </td>
                            <td>
                                <p>発注書</p>
                                <p>払い戻しレシート</p>
                                <p>売上レシート</p>
                                <p>ベンダー クレジット</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

ほとんどの取引には子 (またはサブ項目) があり、たとえば、請求書には詳細項目があります。以下の例のとおりです。

![テーブル請求書 (番号 118) には、サービス日、製品とサービス、説明、数量、単価、金額、税金、クラスが記載されています。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/ex_qbo_inv1.png)

一部の取引には、他の行項目のグループで構成されるグループ項目があります。以下の例のとおりです。

![カスタムの岩の噴水を構成する明細項目を表示する請求書の表。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/ex_qbo_inv2.png)

販売および費用項目表は、項目ごとに 1 行を含め、各行で取引フィールドを複製することで、"取引対項目" の関係を非正規化します。子を持つグループ行項目の場合、表にはグループではなくグループ子項目が含まれます。

次の図は、この 2 つの請求書が非正規化データを使用して Tableau でどのように表示されるかを示しています。

![明細項目と金額を含む請求書 118 および 130 の詳細を表示するスプレッドシート。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/ex_qbo_denorm.png)

取引の表に加え、**販売および費用項目**表には、**アカウント**表に関する情報が含まれます。

### 表を販売および費用項目表と結合する

**販売および費用項目**表を使用する場合、**アカウント**表とそれを含む取引表を結合し、作成するレポートに必要な詳細情報を取得できます。

**アカウント**表を取引の各行と結合するには、**販売および費用項目**表の \[Line Detail Account Ref Value (行詳細アカウント参照値)\] を**アカウント**表の \[ID Account (ID アカウント)\] に結合します。

QuickBooks Online 取引表 (たとえば**請求**、**予測**、**発注書**など) の場合、**販売および費用項目**表の \[Transaction Type (取引タイプ)\]、\[ID\]、および \[Line ID (行 ID)\] を取引表の相当するフィールドに結合します。たとえば、**請求**取引表との結合を作成する場合、請求に対して結合する \[ID\] フィールドは \[(ID) Bill (ID (請求))\]、請求に対して結合する \[Line ID (行 ID)\] フィールドは \[Line ID (Bill) (行 ID (請求))\] などになります。

次の図は、左側については**販売および費用項目**表との複数の結合、右側については**アカウント**表と**請求**表の結合句の例を示しています。

![売上項目と費用項目、およびそれぞれの勘定と請求書の関係を示す図。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/ex_qbo_join.png)

### QuickBooks Online データ ソースの作成

損益計算報告書などさまざまなレポートの作成に使用可能なデータ ソースを作成し始めるための一般的な手順を示します。

1. QuickBooks Online に接続します。
2. \[データ ソース\] ページの \[表\] で、**販売および費用項目**表を選択します。
3. [販売および費用項目表の構造](#Sales)に記載されている 1 つ以上の表を**販売および費用項目**表に結合し、作成するレポートに必要なデータを含めることができます。
4. データ ソースを作成したら、ステートメントを作成し、データを分析できます。

## QuickBooks Online エラーのトラブルシューティング

Tableau を QuickBooks Online データに接続しようとすると、次のいずれかのエラーが表示される場合があります。

### Tableau の前のバージョンで保存されたワークブック

Tableau のバージョン 2018.2 以前で作成されたワークブックやデータ ソースは、以降のバージョンのコネクタに追加された表やフィールドにアクセスできません。これを解決するには、新しいワークブックを開き、QuickBooks Online データ ソースへの新しい接続を作成してください。以前の接続から保持する必要があるワークシートをコピーして貼り付けるか、Tableau で再作成します。

### 申し訳ありません。管理者のみがアプリを購入できます。

QuickBooks Online では、QuickBooks Online アプリに接続する各ユーザーが会社管理者である必要があります。会社アカウントの管理者でない場合、次の Intuit エラーが表示されます。

申し訳ありません。<email address> の会社の管理者のみがこの会社でアプリを購入できます。会社の管理者に連絡するか、別の会社を選択してください。

この問題を解決するためには、システム管理者に問い合わせてアカウントの会社管理者にしてもらう必要があります。

### エラー コード: app\_already\_purchased

アプリケーション (Tableau Desktop など) ごとに、1 人の会社管理者だけが接続を許可されます。会社内の他のユーザーが既に Tableau を QuickBooks Online アカウントに接続している場合、次の Intuit エラーが表示されます。

申し訳ありません。エラーが発生しました。ウィンドウを閉じて再試行してください。  
  
エラー コード: app\_already\_purchased  
  
メッセージ: アプリケーションは既にこの会社の別のユーザーによってサブスクライブされています。このサブスクリプションを変更するには、<email address> にお問い合わせください。  

この問題を解決するために、ユーザーは会社管理者に Tableau Desktop へのアプリケーション特権を譲ってもらう必要があります。これができない場合、(管理者が Tableau をアクティブに使用しているなど)、別のオプションとして管理者がデータ ソースを Tableau Server または Tableau Cloud にパブリッシュすると、パーミッションを持つユーザーはデータにアクセスできます。

### 接続を変更すると \[マイ アプリ\] ページが開く

別の QuickBooks Online の会社にアクセスする必要がある場合、サインイン後 (および 2 ステップの認証プロセスを実行後)、Intuit に「接続先の会社を選択」ページではなく \[マイ アプリ\] ページが表示される場合があります。この問題を解決するには、これらの手順に従ってください。

1. \[マイ アプリ\] ページを閉じます。
2. Tableau の \[接続\] ペインで、\[Intuit QuickBooks Online\] を選択します。
3. アカウントと関連付けられている会社が 1 つ以上ある場合、接続先の会社を選択します。
4. \[認証\] を選択して Tableau データ ソース ページを開きます。

## 関連項目

- [データ ソースの設定](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
- [グラフの構築とデータの分析](https://help.tableau.com/current/pro/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。