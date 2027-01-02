---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 009a8faa69bf694a758646e9309f673d34fd06ed384683153b42c9a98a2ad3ea
title: Salesforce CRM
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/examples_salesforce.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/examples_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0b4e6ccbc246d782e48d755ef4178acfe059317d918840b19b28c55d6ee5c301
description: Connect Tableau to Salesforce.com CRM data using OAuth and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# Salesforce CRM

この記事では、Tableau を Salesforce.com データに接続し、データ ソースを設定する方法について説明します。

**注**:  
\- Tableau Desktop では、すべてのサインインに OAuth が使用されます。ユーザー名とパスワードでサインインするオプションはありません。  
\- Tableau Prep Builder では、Salesforce.com データへの接続をサポートしています。ただし、この資料で説明しているすべてのコネクタ オプションに対応しているわけではありません。Tableau Prep Builder の対応内容の詳細については、Tableau Prep Builder ヘルプの[「Salesforce データへの接続」](https://help.tableau.com/current/prep/ja-jp/prep_connect.htm#salesforce_data)を参照してください。  
\- Salesforce CRM コネクタを使用する場合、Tableau Desktop、Tableau Server、Tableau Cloud の使用は抽出のみに制限されます。  

## 接続する前に

開始する前に、次の接続情報を収集します。

- OAuth を使用して Salesforce ドメイン (Salesforce.com またはカスタム ドメイン) にサインインするための認証資格情報

## 推奨事項

### カスタム OAuth クライアントを設定して会社の IT ポリシーを適用する

カスタム OAuth クライアントを使用すると、独自の IT ポリシーに従って OAuth 設定を制御できます。独自の OAuth クライアントを使用するオプションにより、Tableau のリリース サイクルや、Tableau の OAuth クライアントのローテーション スケジュールに縛られることがなくなります。独自の OAuth クライアントを設定する方法については、[「サイトのカスタム OAuth の構成」](https://help.tableau.com/current/server/ja-jp/config_oauth_sfdc.htm#configure-custom-oauth-for-a-site)を参照してください。

## 接続してデータ ソースを設定する

1. Tableauを起動し、\[接続\] の \[サーバーへ\] で \[その他...\] をクリックし、\[Salesforce\] を選択します。その後、次を実行します。
    
    1. インスタンスの URL が正しいことを確認します。既定では、 login.salesforce.com です。
    2. \[サインイン\] をクリックします。上記で指定した URL に自動的にリダイレクトされます。
    3. Salesforce.com のサインイン認証資格情報を入力します。
    4. \[ログイン\] を選択します。
    5. \[アクセスの許可\] ダイアログ ボックスで、\[許可\] を選択します。
        
        接続に失敗した場合は、認証情報が正しいことを確認してください。引き続き接続に失敗する場合は、コンピューターにおけるサーバーの検出に問題があるか、データへのアクセス パーミッションがない可能性があります。ネットワーク管理者または Salesforce 管理者に連絡してください。
2. データ ソース ページで次の手順を行います。
    
    1. (任意) ページ上部にある既定のデータ ソース名を選択し、Tableau で使用する一意のデータ ソース名を入力します。たとえば、データの他のユーザーが、どのデータ ソースに接続するか推測するのに役立つ命名規則を使用します。
    2. 標準の接続を選択するか、独自のカスタム接続を作成します。
        
        \[標準の接続\] では、一般的に使用されるオブジェクトを表す定義済みのクエリの一覧から選択し、キャンバスまでドラッグできます。または、\[表\] で、会社で作成されたカスタム オブジェクトが含まれている 1 つの表を選択し、キャンバスまでドラッグすることもできます。
    3. シート タブを選択して分析を開始します。

### サンドボックスまたはカスタム ドメインへの接続

また、別のドメインへの接続を選択することもできます。たとえば、新しい機能を試すためのサンドボックスや、メインの Salesforce ドメインでホストされていないカスタマイズされたインストールなどです。

1. 上記の指示に従って \[サインイン\] をクリックし、login.salesforce.com ページに移動します。
2. \[カスタム ドメインを使用\] をクリックします。
3. 新しいサンドボックスまたはカスタムドメインを `[domain]--[sandbox name].sandbox` の形式で入力します。例: `mycustomdomain4--qa.sandbox`。

### 列のサブセットを使用して作業する

Tableau Desktop バージョン 2020.1 以降では、列のサブセットを使用して作業できます。

作業する列のサブセットを選択する場合は、\[新規カスタム SQL\] をダブルクリックし、次の構文を使用します。

`SELECT <_column1_, _column2_, […]_columnN_> FROM <_table_>`

たとえば、Org テーブルの 3 つの列 (取引先担当者、部門、およびコスト コード) を使用して作業するには、次のように入力します。

`SELECT AccountRep, Department, CostCode from Org`

詳細については、[カスタム SQL クエリへの接続](https://help.tableau.com/current/pro/desktop/ja-jp/customsql.htm)を参照してください。

### Salesforce データの更新

シート タブをクリックすると、Tableau は抽出を作成して、データをインポートします。

**注:** 最初の抽出は、含まれているデータ量によっては、しばらく時間がかかる場合があります。

最初の抽出後、抽出を完全更新または増分更新することができます。Salesforce データの増分更新には、最後の増分更新以降に追加または変更された Salesforce オブジェクトが含まれます。返される結果は、直前の 30 日分に限定されます。

更新するには、\[データ\] \> \[データ ソース名\] > \[抽出\] \> \[更新 (増分)\] | \[更新 (完全)\] を選択します。

**注:** 増分更新オプションはカスタム SQL をサポートしません。

## アクセラレーターを使用する

アクセラレーターを使用すると、Tableau Desktop と Tableau Cloud の主要なビジネス メトリクス向けに作成された有益なダッシュボード デザインをすばやく構築できます。詳細については、「[アクセラレーターを使用してデータを迅速に可視化する](https://help.tableau.com/current/pro/desktop/ja-jp/accelerators.htm)」を参照してください。

## Salesforce で結合を使用する

データ ソース ページでデータ ソースを設定し、表をキャンバスにドラッグすると、結合から選択した表のリストがフィルターされます。任意の文字列フィールドに対してや、テーブル間の制約された参照であるフィールドに対して結合を作成できます。(左外部結合と内部結合のみがサポートされています。)後から結合を追加することもできます。詳細については、[データの結合](https://help.tableau.com/current/pro/desktop/ja-jp/joining_tables.htm)を参照してください。

Salesforce 接続では、非等価結合はサポートされていないため、等価演算子 (=) を使用する必要があります。

### Salesforce を使用したクロスデータベース結合の制限

Salesforce では、クロスデータベース結合を使用した、異なるデータベースの表の組み合わせもサポートしています。詳細については、「異なるデータベースのテーブルを組み合わせる」セクション ([データの結合](https://help.tableau.com/current/pro/desktop/ja-jp/joining_tables.htm)) を参照してください。

マルチ接続データ ソースに Salesforce 接続が含まれている場合、データ ソースは次の機能をサポートしません。

- ライブ接続
- 抽出フィルター
- 抽出に対する増分更新
- データ グリッド内でのデータの表示

## Salesforce 接続のトラブルシューティング

Tableau は、さまざまな force.com API を利用して、Salesforce.com、Force.com、および Database.com のデータに接続します。これらのサービスには、データ型、および所定の時間にアクセスできるデータ量についていくつかの制限があります。接続に問題が発生した場合、以下の一般的な制限の一覧が、解決策を見つけるのに役立つことがあります。

### 会社アカウントおよびユーザー プロフィールの構成

Tableau が Salesforce データに接続するには、会社のアカウントおよびユーザー プロフィールの両方で以下の操作が有効になっている必要があります。

- サインインに使用する OAuth
- メタ データを取得するための REST API
- オブジェクトをダウンロードするための BULK API
- BULK API がサポートしていないオブジェクトをダウンロードするための REST API
- データの変更を取得するためのレプリケーション SOAP API

パフォーマンスを最適化してすべての顧客が API を確実に利用できるようにするため、Salesforce.com は並行する API 要求の数を制限し、全体での API の要求の合計を制限することにより、ロード バランスを図ります。Tableau を使用して接続中にこの制限に達すると、エラーが発生します。この制限の詳細については、Salesforce.com の開発者向けドキュメントを参照してください。

注: Salesforce エディションによっては、API へのアクセスが一切許可されていない場合があります。アカウントから上記の API リストにアクセスできることを確認するには、Salesforce 管理者に問い合わせてください。

### 抽出中のエラー

Tableau を使用して Salesforce に接続すると、データは自動的に Tableau データ抽出ファイルに抽出されます。文字制限のため特定のフィールドを抽出できない場合があります。具体的には、4096 文字を超えるテキスト フィールドと計算フィールドは抽出に含まれません。データに計算フィールドがある場合、抽出を作成した後に Tableau でそれらを再作成する必要があります。

また、Force.com API では、クエリは合計で 10,000 文字に制限されています。

## 関連項目

- [データ ソースの設定](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
- [グラフの構築とデータの分析](https://help.tableau.com/current/pro/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。

- [Salesforce データを最大限活用する５つの方法](https://www.tableau.com/ja-jp/learn/whitepapers/5-ways-maximize-your-salesforce-data) - Tableau ホワイトペーパーをお読みください (登録またはサインインが必要です)。