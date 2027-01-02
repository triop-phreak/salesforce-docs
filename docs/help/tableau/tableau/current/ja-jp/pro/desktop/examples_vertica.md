---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 684b9584f15a76539576ab2c5d2a26c5657fb7a4ba6d08ae259d33e2834aa1cb
title: Vertica
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/examples_vertica.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/examples_vertica.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 169acd6db4c75ec0609d50cb04bf8d02149291e93f051913c0cca46420386789
description: Connect Tableau to a Vertica database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[メイン コンテンツに進む](#main-content)

# Vertica

この記事では、Tableau を Vertica データベースに接続してデータ ソースを設定する方法について説明します。

## はじめる前に

開始する前に、次の接続情報を収集します。

- 接続するデータベースをホストするサーバーの名前
- データベース名
- ユーザー名とパスワード
- (オプション) Tableau が接続するたびに初期 SQL ステートメントを実行する

### 必要なドライバー

このコネクタにはデータベースとやり取りするためのドライバーが必要です。ドライバーがコンピューターにインストールされていない場合、Tableau によって[「ドライバー ダウンロード」](https://www.tableau.com/ja-jp/support/drivers)ページへのリンクを含むメッセージが接続ダイアログ ボックスに表示されます。このページで、ドライバーのリンクとインストール手順を確認できます。

## 接続してデータ ソースを設定する

1. Tableau を起動し、\[接続\] の下で \[Vertica\] を選択します。データ接続の完全なリストについては、\[サーバーへ\] で \[詳細\] を選択します。その後、次を実行します。
    
    1. データベースをホストするサーバーの名前および接続するデータベースの名前を入力します。
    2. ユーザー名およびパスワードを入力します。
    3. (任意) ワークブックを開いたときや、抽出を更新、Tableau Server にサインイン、または Tableau Server にパブリッシュするときなど、毎回接続の始めに実行する初期 SQL コマンドを指定するには、\[初期 SQL\] を選択します。詳細については、[初期 SQL の実行](https://help.tableau.com/current/pro/desktop/ja-jp/connect_basic_initialsql.htm)を参照してください。
    4. \[サインイン\] を選択します。
        
        Tableau が接続できない場合は、認証資格情報が正しいことを確認します。引き続き接続に失敗する場合は、コンピューターにおけるサーバーの検出に問題があります。サポートが必要な場合は、ネットワーク管理者またはデータベース管理者にお問い合わせください。
2. データ ソース ページで次の手順を行います。
    
    1. (任意) ページ上部にある既定のデータ ソース名を選択し、Tableau で使用する一意のデータ ソース名を入力します。たとえば、データの他のユーザーが、どのデータ ソースに接続するか推測するのに役立つ命名規則を使用します。
    2. \[スキーマ\] ドロップダウン リストから、スキーマを選択するかテキスト ボックスを使用して、名前でスキーマを検索します。
    3. \[表\] で、表を選択するかテキスト ボックスを使用して、名前で表を検索します。
    4. 表をキャンバスにドラッグしてから、シート タブを選択して分析を開始します。
        
        カスタム SQL を使用して、データ ソース全体ではなく、特定のクエリに接続します。詳細については、[カスタム SQL クエリへの接続](https://help.tableau.com/current/pro/desktop/ja-jp/customsql.htm)を参照してください。

## Mac でのサインイン

Mac で Tableau Desktop を使用するには、サーバー名を入力して接続するとき、「mydb」や「mydb.test」などの相対ドメイン名ではなく、「mydb.test.ourdomain.lan」などの完全修飾ドメイン名を使用してください。

また、Mac コンピューターの \[検索ドメイン\] リストにドメインを追加し、接続する際には、サーバー名のみを提供する必要があります。\[検索ドメイン\] リストを更新するには、\[システム環境設定\] > \[ネットワーク\] > \[詳細\] に移動し、\[DNS\] タブを開きます。

## 関連項目

- [データ ソースの設定](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
- [グラフの構築とデータの分析](https://help.tableau.com/current/pro/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。

[Vertica と Tableau のソリューションの概要 (英語)](https://www.tableau.com/ja-jp/learn/whitepapers/vertica-tableau-solution-overview) - Tableau ホワイトペーパーをお読みください (登録またはサインインが必要です)。

[Vertica Integration with Tableau: Connection Guide](https://www.vertica.com/kb/Vertica-Integration-with-Tableau-Desktop-Connection-Guide/Content/Partner/Vertica-Integration-with-Tableau-Desktop-Connection-Guide.htm) - Vertica Web サイトにある Vertica ナレッジベースの記事をお読みください。