---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9a3b7418805474eef61d577af444bcd2a446048694431400f532e35f2673ced3
title: Amazon Athena
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/examples_amazonathena.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/examples_amazonathena.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d281f57359bc5a2b8e3705ac5737858f132f197f516c5e9cf815fd85becb459a
description: Connect Tableau to Amazon Athena data and set up the data source, including OAuth options.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# Amazon Athena

この記事では、Tableau を Amazon Athena データに接続してデータ ソースを設定する方法について説明します。Amazon Athena での OAuth/OIDC の使用についての詳細は、「[Amazon Athena IAM OAuth の設定](https://help.tableau.com/current/pro/desktop/ja-jp/amazon_athena_idp.htm)」を参照してください。

**注:** Amazon Athena に接続するには、ポート 443 (ssl) と 444 が開いている必要があります。

## はじめる前に

開始する前に、次の接続情報を収集します。

- 接続するデータベースをホストするサーバーの名前。形式は以下のとおりにします: athena.\[地域\].amazonaws.com。例: `athena.us-east-1.amazonaws.com`
- S3 ステージング ディレクトリの名前。たとえば、`s3://aws-athena-query-results-123456785678-us-eastexample-2/`
- Amazon Web Services (AWS) アクセス キー (アクセス キー ID とシークレット アクセス キー)。詳細については、AWS Web サイトの[「アクセス キー」](http://docs.aws.amazon.com/general/latest/gr/aws-sec-cred-types.html#access-keys-and-secret-access-keys)を参照してください。
- (オプション) Tableau が接続するたびに初期 SQL ステートメントを実行する

> [!TIP]
> 
> **ヒント:** 複数のユーザーとワーク グループをサポートするには、サーバー フィールドにワーク グループを追加します。例: `athena.us-east-1.amazonaws.com:443;Workgroup=Name`

### 必要なドライバー

このコネクタにはデータベースとやり取りするためのドライバーが必要です。ドライバーがコンピューターにインストールされていない場合、Tableau によって[「ドライバー ダウンロード」](https://www.tableau.com/ja-jp/support/drivers)ページへのリンクを含むメッセージが接続ダイアログ ボックスに表示されます。このページで、ドライバーのリンクとインストール手順を確認できます。

## 接続してデータ ソースを設定する

1. Tableau を起動し、\[接続\] の下で \[Amazon Athena\] を選択します。データ接続の完全なリストについては、\[サーバーへ\] で \[詳細\] を選択します。その後、次を実行します。
    
    1. サーバー名を入力します。
    2. S3 ステージング ディレクトリの名前を入力します。
    3. AWS アクセス キー ID を \[ユーザー名\] フィールドに入力します。
    4. AWS シークレット アクセス キーを \[パスワード\] フィールドに入力します。
    5. (任意) ワークブックを開いたときや、抽出を更新、Tableau Server にサインイン、または Tableau Server にパブリッシュするときなど、毎回接続の始めに実行する初期 SQL コマンドを指定するには、\[初期 SQL\] を選択します。詳細については、[初期 SQL の実行](https://help.tableau.com/current/pro/desktop/ja-jp/connect_basic_initialsql.htm)を参照してください。
    6. \[サインイン\] を選択します。
        
        Tableau が接続できない場合は、認証資格情報が正しいことを確認します。引き続き接続に失敗する場合は、コンピューターにおけるサーバーの検出に問題があります。サポートが必要な場合は、ネットワーク管理者またはデータベース管理者にお問い合わせください。
2. データ ソース ページで次の手順を行います。
    
    1. (オプション) **\[接続\]** で既定のデータ ソースを選択します。
    2. 作業するカタログとデータベースを選択します。
    3. 1 つまたは複数のテーブルをワークスペースにドラッグします。
    4. シート タブを選択して分析を開始します。
        
        カスタム SQL を使用して、データ ソース全体ではなく、特定のクエリに接続します。詳細については、[カスタム SQL クエリへの接続](https://help.tableau.com/current/pro/desktop/ja-jp/customsql.htm)を参照してください。

> [!TIP]
> 
> **ヒント**: Catalog ドロップダウン メニューに既定の **AwsDataCatalog**のみが表示される場合は、`MetadataRetrievalMethod=ProxyAPI` 行を athena.プロパティ ファイルに追加して問題を回避することができます。詳細については、「[プロパティ ファイルを使用して JDBC 接続をカスタマイズする](https://community.tableau.com/s/question/0D54T00000F339uSAB/customize-jdbc-connections-using-a-properties-file)」(英語) を参照してください。

## JDBC 接続をカスタマイズする

Amazon Athena では JDBC 接続を使用しているため、プロパティ ファイルを使用してカスタマイズできます。詳細については、Tableau コミュニティの[「プロパティ ファイルを使用して JDBC 接続をカスタマイズする」](https://community.tableau.com/s/question/0D54T00000F339uSAB/customize-jdbc-connections-using-a-properties-file)(英語) を参照してください。

## 関連項目

- [データ ソースの設定](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
- [グラフの構築とデータの分析](https://help.tableau.com/current/pro/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。

- [Tableau 10.3 で Amazon Athena コネクタを使用して S3 データに接続 (英語)](https://www.tableau.com/ja-jp/about/blog/2017/5/connect-your-s3-data-amazon-athena-connector-tableau-103-71105) (以降のバージョンにも適用) - Amazon Athena リソースが記載された Tableau ブログ投稿。
- [Tableau Desktop からプロキシ経由で Amazon Athena に接続できず、エラー コード 37CE01A3 が表示される (英語)](https://kb.tableau.com/articles/Issue/Tableau-Desktop-Fails-To-Connect-to-Amazon-Athena-through-Proxy-With-Error-Code-37CE01A3?lang=ja-jp) - 問題解決ステップに関する Tableau ナレッジ ベースの記事。

## このセクションの他の記事