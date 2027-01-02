---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb719fd7f99e516c2098daf4f4e6d0204cc6eb5154440abc83c0caf8e15d9dbc
title: Azure SQL Synapse Analytics
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/examples_azure_sql_dw.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/examples_azure_sql_dw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d4bd1a69c7d743c661f38863343619988ad3a9e13ff39c59a588cefdd62336ef
description: Connect Tableau to Azure Synapse Analytics (formerly SQL Data Warehouse) and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Azure SQL Synapse Analytics

この記事では、Tableau を Azure Synapse Analytics (旧称 Azure SQL Data Warehouse) に接続し、データ ソースを設定する方法について説明します。

**注:** 続行する前に、サーバーが既に設定されていることを確認してください。サーバー構成の詳細については、[「OAuth と最新の認証用に Azure AD を構成する」](https://help.tableau.com/current/server/ja-jp/config_oauth_azure_ad.htm)を参照してください。

## はじめる前に

開始する前に、次の接続情報を収集します。

- 接続するデータベースをホストする完全修飾サーバー名 (例: myserver-20171113.database.windows.net)
- (オプション) データベースの名前
- 認証方法:
    
    - ユーザー名とパスワード
    - Active Directory のパスワード
    - Oauth 経由の Azure Active Directory (統合)
        
        **注:** このオプションを使用するには、システム管理者が組織の Azure Active Directory テナントで \[user consent (ユーザーの同意)\] を有効にする必要があります。詳細については、Microsoft ドキュメントの[「ユーザーの同意の構成」](https://docs.microsoft.com/ja-jp/azure/active-directory/manage-apps/configure-user-consent?tabs=azure-portal)を参照してください。
    - Active Directory のサービス プリンシパル。この認証方法の詳細については、「[Azure のサービス プリンシパル](#Azure)」を参照してください。
- サインイン認証資格情報は選択する認証方法によって異なり、以下の情報が含まれます。
    
    - ユーザー名とパスワード
    - Active Directory のユーザー名とパスワード
    - Azure Active Directory インスタンスの URL
    - サービス プリンシパルの ClientID とクライアント シークレット
- SSL サーバーに接続している場合
- コミットされていないデータを読み取れるようにデータベースの分離レベルを設定しますか。
- (オプション) Tableau が接続するたびに初期 SQL ステートメントを実行する

### 必要なドライバー

このコネクタにはデータベースとやり取りするためのドライバーが必要です。ドライバーがコンピューターにインストールされていない場合、Tableau によって[「ドライバー ダウンロード」](https://www.tableau.com/ja-jp/support/drivers)ページへのリンクを含むメッセージが接続ダイアログ ボックスに表示されます。このページで、ドライバーのリンクとインストール手順を確認できます。

## 接続してデータ ソースを設定する

1. Tableau を起動し、**\[接続\]** の下で **\[Azure Synapse Analytics\]** を選択します。データ接続の完全なリストについては、**\[サーバーへ\]** で **\[詳細\]** を選択します。その後、次を実行します。
    1. 接続するサーバーの URL を入力します。
    2. (オプション) 含まれているデータベースに接続するには、データベース名を入力します。
    3. サーバーへのサインイン方法を指定するため、ユーザー名とパスワード、Active Directory のユーザー名とパスワード、Active Directory のプリンシパル、または OAuth 経由の Azure Active Directory の統合サインインのいずれかを選択します。
    4. ユーザー名とパスワードを入力します。サービス プリンシパルを使用する場合は、ユーザー名に ClientID を使用し、パスワードにクライアント シークレットを使用します。  
        または、OAuth 経由の Azure Active Directory を使用する場合は、Azure Active Directory インスタンスの URL を入力します。詳細については、Microsoft ドキュメントの[「エンドポイント」](https://docs.microsoft.com/ja-jp/azure/active-directory/develop/active-directory-v2-protocols#endpoints)を参照してください。
        
        **注:** 組織で複数の Azure Active Directory テナントを使用している場合、Azure Active Directory インスタンスの URL は、データベースが構成されているテナントと一致する必要があります。テナント ID は、Azure ポータルまたは Azure 管理者から確認できます。
    5. SSL サーバーに接続する場合は、\[SSL が必須\] チェック ボックスをオンにします。
    6. \[コミットされていないデータの読み取り\] を行うかどうかを指定します。このオプションを使用すると、コミットされていないデータを読み取る分離レベルで実行できます。抽出更新など Tableau から長いクエリを実行すると、データベースがロックされ、トランザクションが遅延する場合があります。このオプションをオンにすると、他のトランザクションによって変更された行がコミットされていなくてもクエリで読み取ることができます。このオプションをオフにすると、Tableauによりデータベースで指定された既定の分離レベルが使用されます。
    7. (任意) ワークブックを開いたときや、抽出を更新、Tableau Server にサインイン、または Tableau Server にパブリッシュするときなど、毎回接続の始めに実行する初期 SQL コマンドを指定するには、\[初期 SQL\] を選択します。詳細については、[初期 SQL の実行](https://help.tableau.com/current/pro/desktop/ja-jp/connect_basic_initialsql.htm)を参照してください。
    8. \[サインイン\] を選択します。
        
        Tableau が接続できない場合は、認証資格情報が正しいことを確認します。引き続き接続に失敗する場合は、コンピューターにおけるサーバーの検出に問題があります。サポートが必要な場合は、ネットワーク管理者またはデータベース管理者にお問い合わせください。
2. データ ソース ページで次の手順を行います。
    
    1. (任意) ページ上部にある既定のデータ ソース名を選択し、Tableau で使用する一意のデータ ソース名を入力します。たとえば、データの他のユーザーが、どのデータ ソースに接続するか推測するのに役立つ命名規則を使用します。
    2. \[データベース\] ドロップダウン リストから、データベースを選択します。
    3. \[テーブル\] で、テーブルを選択するか、検索フィールドを使用して名前でテーブルを検索します。
        
        データベース内のストアド プロシージャを指定することもできます。SQL Server データベース固有の制約の一覧など、ストアド プロシージャの詳細については、[ストアド プロシージャの使用](https://help.tableau.com/current/pro/desktop/ja-jp/connect_basic_stored_procedures.htm)を参照してください。
    4. キャンバスにテーブルをドラッグしてから、シート タブを選択して分析を開始します。
        
        カスタム SQL を使用して、データ ソース全体ではなく、特定のクエリに接続します。詳細については、[カスタム SQL クエリへの接続](https://help.tableau.com/current/pro/desktop/ja-jp/customsql.htm)を参照してください。

**注:** Tableau Desktop では、Microsoft SQL Server の TIME データ型はサポートされていません。このデータ型のフィールドはインポートされておらず、Tableau Desktop に表示されません。ストアド プロシージャに含まれている場合、TIME データ型のフィールドは Tableau Desktop に表示されません。詳細については、[ストアド プロシージャの使用](https://help.tableau.com/current/pro/desktop/ja-jp/connect_basic_stored_procedures.htm)を参照してください。

## Mac でのサインイン

Mac で Tableau Desktop を使用するには、サーバー名を入力して接続するとき、「mydb」や「mydb.test」などの相対ドメイン名ではなく、「mydb.test.ourdomain.lan」などの完全修飾ドメイン名を使用してください。

また、Mac コンピューターの \[検索ドメイン\] リストにドメインを追加し、接続する際には、サーバー名のみを提供する必要があります。\[検索ドメイン\] リストを更新するには、\[システム環境設定\] > \[ネットワーク\] > \[詳細\] に移動し、\[DNS\] タブを開きます。

> [!WARNING]
> 
> **注:****OAuth 経由の Azure Active Directory** オプションが Azure SQL Synapse Analytics コネクタ ウィンドウに表示されますが、MAC ではサポートされていません。

## Azure のサービス プリンシパル

Tableau は、Azure Synapse および Azure SQL Database コネクタでのサービス プリンシパルの使用をサポートしています。Azure のサービス プリンシパルは、ホストされたサービス、Tableau などのアプリケーション、自動化ツールを通じて、ユーザーが Azure リソースに容易アクセスできるようにするためのセキュリティ ID です。ロールベースの制限を使用したリソースへのアクセス管理によって、ユーザーのアクセス レベルとアクセスできるリソースを制御できます。Azure Active Directory から派生したサービス プリンシパルは、ロールベースのアクセス制御を活用します。これらは、Azure Synapse または Azure SQL データベースへの接続時に Tableau アプリケーションを認証するために使用できます。

Microsoft Entra (旧称 Azure Active Directory) の認証で使用するサービス プリンシパルを作成するには、Microsoft の[以下の手順](https://learn.microsoft.com/ja-jp/entra/identity-platform/howto-create-service-principal-portal)に従ってください。

## 関連項目

- [データ ソースの設定](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
- [グラフの構築とデータの分析](https://help.tableau.com/current/pro/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。