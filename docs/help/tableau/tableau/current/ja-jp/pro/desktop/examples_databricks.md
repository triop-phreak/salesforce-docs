---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d893ebc1acedbc9e7cf0907b9e94e2c782c35f7c680b359ef04056ebf39e28c4
title: Databricks
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/examples_databricks.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/examples_databricks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 03b4c9d2647e0c01c3b5c37e4b70b0d31fe07dac54558baedf404c0edf3fb530
description: Connect Tableau to a Databricks database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Databricks

この記事では、Tableau を Databricks データベースに接続してデータ ソースを設定する方法について説明します。

## はじめる前に

開始する前に、次の接続情報を収集します。

- 接続するデータベースをホストするサーバーの名前
- データ ソースへの HTTP パス
- 認証方法:
    - Databricks ログイン (推奨)
    - 個人用アクセス トークン
    - サービス プリンシパル
- 選択した認証方法で使用するサインイン認証資格情報:
    - Databricks ログイン詳細 (OAuth)
    - 個人用アクセス トークンのパスワード
    - サービス プリンシパルのクライアント ID とシークレット
- Databricks コンピュート リソースの接続詳細を取得します。
- (オプション) Tableau が接続するたびに初期 SQL ステートメントを実行する

### 必要なドライバー

このコネクタにはデータベースとやり取りするためのドライバーが必要です。ドライバーがコンピューターにインストールされていない場合、Tableau によって[「ドライバー ダウンロード」](https://www.tableau.com/ja-jp/support/drivers)ページへのリンクを含むメッセージが接続ダイアログ ボックスに表示されます。このページで、ドライバーのリンクとインストール手順を確認できます。

## 接続してデータ ソースを設定する

1. Tableau を起動し、\[接続\] の下で \[Databricks\] を選択します。データ接続の完全なリストについては、\[サーバーへ\] で \[詳細\] を選択します。その後、次を実行します。
    
    1. サーバーのホスト名を入力します。
    2. データ ソースへの HTTP パスを入力します。
    3. 認証方法を選択: Databricks ログイン (推奨) または 個人アクセス トークンまたはサービス プリンシパル
        
        注: Databricks ユーザー名とパスワードを使用する基本認証のサポートは、2024 年 7 月をもって終了しました。詳細については、「[Databricks 管理パスワードのサポート終了](https://docs.databricks.com/ja/security/auth/password-deprecation.html)」を参照してください。
    4. 選択した認証方法のサインイン認証資格情報を入力します:
        
        - Databricks ログインの場合は、構成された OAuth アプリケーションを使用してサインインします。詳細については、「[Tableau Server から Databricks サインオンを構成する](https://docs.databricks.com/ja/integrations/configure-oauth-tableau.html)」を参照してください。
        - 個人用アクセス トークンを選択した場合は、対応する**パスワード**を入力します。(アクセス トークンについては、Databricks Webサイトの[「個人用アクセストークン」](https://docs.databricks.com/aws/ja/dev-tools/auth/pat)を参照してください。)
        - \[サービス プリンシパル\] には、クライアント ID とシークレットを指定します。(Databricks サービス プリンシパルの管理の詳細については、Databricks Web サイトの「[サービス プリンシパルの管理](https://docs.databricks.com/aws/ja/admin/users-groups/manage-service-principals)」を参照してください。)
    5. (任意) ワークブックを開いたときや、抽出を更新、Tableau Server にサインイン、または Tableau Server にパブリッシュするときなど、毎回接続の始めに実行する初期 SQL コマンドを指定するには、\[初期 SQL\] を選択します。詳細については、[初期 SQL の実行](https://help.tableau.com/current/pro/desktop/ja-jp/connect_basic_initialsql.htm)を参照してください。
    6. \[サインイン\] を選択します。
        
        Tableau が接続できない場合は、認証資格情報が正しいことを確認します。引き続き接続に失敗する場合は、コンピューターにおけるサーバーの検出に問題があります。サポートが必要な場合は、ネットワーク管理者またはデータベース管理者にお問い合わせください。
2. データ ソース ページで次の手順を行います。
    
    1. (任意) ページ上部にある既定のデータ ソース名を選択し、Tableau で使用する一意のデータ ソース名を入力します。たとえば、データの他のユーザーが、どのデータ ソースに接続するか推測するのに役立つ命名規則を使用します。
    2. \[スキーマ\] で、スキーマを選択するかテキスト ボックスを使用して、名前でスキーマを検索します。
    3. \[表\] で、表を選択するかテキスト ボックスを使用して、名前で表を検索します。
    4. キャンバスにテーブルをドラッグしてから、シート タブを選択して分析を開始します。
        
        カスタム SQL を使用して、データ ソース全体ではなく、特定のクエリに接続します。詳細については、[カスタム SQL クエリへの接続](https://help.tableau.com/current/pro/desktop/ja-jp/customsql.htm)を参照してください。

## Mac でのサインイン

Mac で Tableau Desktop を使用するには、サーバー名を入力して接続するとき、「mydb」や「mydb.test」などの相対ドメイン名ではなく、「mydb.test.ourdomain.lan」などの完全修飾ドメイン名を使用してください。

また、Mac コンピューターの \[検索ドメイン\] リストにドメインを追加し、接続する際には、サーバー名のみを提供する必要があります。\[検索ドメイン\] リストを更新するには、\[システム環境設定\] > \[ネットワーク\] > \[詳細\] に移動し、\[DNS\] タブを開きます。

## Databricks のベスト プラクティスとトラブルシューティング

ワークブック、接続、および Tableau の一般的なパフォーマンスを最適化する方法の詳細については、[ワークブックのパフォーマンスの最適化](https://help.tableau.com/current/pro/desktop/ja-jp/performance_tips.htm)にさまざまなアドバイスが掲載されています。

## 関連項目

- [データ ソースの設定](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
- [グラフの構築とデータの分析](https://help.tableau.com/current/pro/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。

- Tableau で Databricks のクラスターを使用する場合のベスト プラクティスとトラブルシューティングについては、Databricks ドキュメントの「[Tableau と Databricks の接続](https://docs.databricks.com/user-guide/bi/tableau.html)」を参照してください。