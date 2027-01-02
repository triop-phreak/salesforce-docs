---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fb1c28e3c1d12aa84116d6f24fa984cdb8570402c9c6a1398a25a1ab633872a1
title: Teradata
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/examples_teradata.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/examples_teradata.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6cb7e42c125f77e9a503c6f27a490091402d263a36acaf3344491a2d312859cf
description: Connect Tableau to a Teradata database or Unity server and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# Teradata

このトピックでは、Tableau を Teradata データベースまたは Teradata Unity サーバーに接続し、データ ソースを設定する方法について説明します。

## はじめる前に

開始する前に、次の接続情報を収集します。

- Teradata データベースの場合: 接続するサーバーの名前
- Teradata Unity サーバーの場合:接続するサーバーの URL
- 認証方法: Teradata データベース、LDAP、または統合認証
- 環境によっては、ユーザー名とパスワード
- 暗号化接続が必要ですか?
- (任意) Tableau が接続するたびにクエリ バンディングと初期 SQL ステートメントを実行する

### 必要なドライバー

このコネクタにはデータベースとやり取りするためのドライバーが必要です。ドライバーがコンピューターにインストールされていない場合、Tableau によって[「ドライバー ダウンロード」](https://www.tableau.com/ja-jp/support/drivers)ページへのリンクを含むメッセージが接続ダイアログ ボックスに表示されます。このページで、ドライバーのリンクとインストール手順を確認できます。

## 接続してデータ ソースを設定する

1. Tableau を起動し、\[接続\] の下で \[Teradata\] を選択します。データ接続の完全なリストについては、\[サーバーへ\] で \[詳細\] を選択します。その後、次を実行します。
    
    1. 接続先データベースをホストするサーバーの名前を入力します。
        
        注: \[サーバー\] テキスト ボックスに適切な URL を入力すると Teradata Unity サーバーに接続することができます。
    2. サーバーにサインインする方法を選択します。ビルトインの \[Teradata データベース認証\]、\[LDAP\]、または \[統合認証\] を使用するかどうかを指定します。
        
        Teradata サーバーがパスワードで保護されていて Kerberos 環境でない場合、\[Teradata データベース\] または \[LDAP\] を選択し、ユーザー名とパスワードを入力する必要があります。
    3. 暗号化接続が必要な場合は、\[暗号化が必要\] チェック ボックスをオンにします。
    4. (任意) \[クエリ バンディングおよび初期 SQL\] を選択します。
    5. \[サインイン\] を選択します。
        
        Tableau が接続できない場合は、認証資格情報が正しいことを確認します。引き続き接続に失敗する場合は、コンピューターにおけるサーバーの検出に問題があります。サポートが必要な場合は、ネットワーク管理者またはデータベース管理者にお問い合わせください。
2. データ ソース ページで次の手順を行います。
    
    1. (任意) ページ上部にある既定のデータ ソース名を選択し、Tableau で使用する一意のデータ ソース名を入力します。たとえば、データの他のユーザーが、どのデータ ソースに接続するか推測するのに役立つ命名規則を使用します。
    2. \[データベース\] ドロップダウン リストで、検索アイコンを選択するかテキスト ボックスにスキーマ名を入力して検索アイコンを選択し、データベースを選択します。
    3. \[表\] テキスト ボックスで、検索アイコンを選択するか表名を入力して検索アイコンを選択し、表を選択します。
        
        データベース内のストアド プロシージャを指定することもできます。詳細および Teradata データベース固有の制約の一覧については、[ストアド プロシージャの使用](https://help.tableau.com/current/pro/desktop/ja-jp/connect_basic_stored_procedures.htm)を参照してください。
    4. キャンバスに表またはストアド プロシージャをドラッグし、シート タブを選択して分析を開始します。
        
        カスタム SQL を使用して、データ ソース全体ではなく、特定のクエリに接続します。詳細については、[カスタム SQL クエリへの接続](https://help.tableau.com/current/pro/desktop/ja-jp/customsql.htm)を参照してください。

## Mac でのサインイン

Mac で Tableau Desktop を使用するには、サーバー名を入力して接続するとき、「mydb」や「mydb.test」などの相対ドメイン名ではなく、「mydb.test.ourdomain.lan」などの完全修飾ドメイン名を使用してください。

また、Mac コンピューターの \[検索ドメイン\] リストにドメインを追加し、接続する際には、サーバー名のみを提供する必要があります。\[検索ドメイン\] リストを更新するには、\[システム環境設定\] > \[ネットワーク\] > \[詳細\] に移動し、\[DNS\] タブを開きます。

## パフォーマンス向上のためにクエリ バンドを使用する

Teradata データベースに接続する場合、必要に応じて接続時に実行するクエリ バンド ステートメントを定義できます。これらのステートメントはパフォーマンスを向上し、データベースのビルトイン セキュリティ ルールを活用します。

クエリ バンドを使用して、Teradata 環境にパラメーターを渡すことができます。これらのクエリ バンドを使用して、データベースに存在するセキュリティ ルールに基づいてデータをフィルターするようにワークブックを設定します。たとえば、現在のユーザーの Tableau Server ユーザー名を渡して、ビューがロードされたときにそのユーザーに固有のデータのみを表示することができます。クエリ バンドは、パフォーマンスを向上するためにも使用できます。Teradata への接続時に、クエリ バンドに渡す属性の名前と Tableau の対応する値の間のマップを定義できます。

**注:** この機能は、現在 Web 作成ではサポートされていません。

**クエリ バンディングを設定するには**

1. データ ソース ページで、\[データ\] > \[クエリ バンディングおよび初期 SQL\] を選択します。
2. 表示されたダイアログ ボックスの \[クエリ バンディング\] とラベル付けされた上部のテキスト ボックスに名前/値のペアを指定します。\[挿入\] ドロップダウン メニューを使用して Tableau の値を追加できます。次の表に Tableau の値について説明します。<table class="FormatA" style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-collapse: collapse;"><colgroup><col title="1" style="width: 25%;"><col title="2" style="width: 50%;"><col title="3" style="width: 25%;"></colgroup><thead><tr><th style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">値</th><th style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">説明</th><th style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">例</th></tr></thead><tbody><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><code>&lt;TableauMode&gt;</code></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">クエリの生成時の Tableau の操作モード。この値は、メタデータの取得時の "Connect" または実際のデータの取得時の "Analytical" のいずれかです。</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Connect または Analytical</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><code>&lt;LoginUser&gt;</code></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">データベースにサインインしている人のユーザー名。</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">jsmith</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><code>&lt;ServerUser&gt;</code></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><p>サインインしているサーバー ユーザー。ドメイン名は含まれません。</p><p class="note"><strong>注:</strong>&nbsp;<code>ProxyUser</code> は <code>ServerUser</code> と同じ値を返します。ただし、<code>ProxyUser</code> は偽装を設定し、クエリ バンド パラメーターの中の Tableau Server ユーザーを保存します。セキュリティのためにクエリ バンディングを使用している場合は、代わりに <code>ProxyUser</code> を使用することをお勧めします。これにより、結果が異なるユーザー間で共有されないようになります。<code>ServerUser</code> は監査目的でのみ使用してください。</p></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">jsmith</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><code>&lt;ServerUserFull&gt;</code></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><p>ドメイン名を含む、サインインしているサーバー ユーザー (サーバーが Active Directory を使用している場合)。</p><p class="note"><strong>注:</strong>&nbsp;<code>ProxyUserFull</code> は <code>ServerUserFull</code> と同じ値を返します。ただし、<code>ProxyUserFull</code> は偽装を設定し、クエリ バンド パラメーターの中の Tableau Server ユーザーを保存します。セキュリティのためにクエリ バンディングを使用している場合は、代わりに <code>ProxyUserFull</code> を使用することをお勧めします。これにより、結果が異なるユーザー間で共有されないようになります。<code>ServerUserFull</code> は監査目的でのみ使用してください。</p></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">domain.lan\jsmith</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><code>&lt;ProxyUser&gt;</code></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><p>サーバーでの偽装の設定時に使用します。現在のサーバー ユーザーのユーザー名を指定します。</p></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">jsmith</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><code>&lt;ProxyUserFull&gt;</code></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><p>サーバーでの偽装の設定時に使用します。現在のサーバー ユーザーのユーザー名とドメイン名を指定します。</p></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">domain.lan\jsmith</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><code>&lt;TableauApp&gt;</code></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Tableau アプリケーションの名前。</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> Professional または Tableau Server</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><code>&lt;TableauVersion&gt;</code></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Tableau アプリケーションのバージョン。</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">6100.11.0428.0300</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><code>&lt;WorkbookName&gt;</code></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">ワークブックの名前。これはワークブックに埋め込まれたデータ ソースでのみ機能することに注意してください。</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">財務分析</td></tr></tbody></table>

クエリ バンド ステートメントの例は次のとおりです。この例では、現在のサーバー ユーザーのユーザー名を渡しています。

ApplicationName=<TableauApp>Version=<TableauVersion>ProxyUser=<ProxyUser>TableauMode=<TableauMode>

Tableau により、入力したステートメントのエラーがチェックされます。それが有効な場合は、テキスト ボックスの下部に緑色のチェックマークが表示されます。

![クエリ バンドを検証し、初期 SQL を入力するためのダイアログ。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/connectionex_teradata2.png)

## 初期 SQL コマンドを使用する

Teradata データベースに接続する場合、必要に応じて接続時に 1 回実行する SQL コマンドを指定できます。これらのコマンドを接続に追加する方法の詳細については、[初期 SQL の実行](https://help.tableau.com/current/pro/desktop/ja-jp/connect_basic_initialsql.htm)を参照してください。

**注:** Tableau は、初期 SQL ペイロードが1回のクエリで配信できないことを検出する場合、クエリを別々のステートメントに分割するよう試みます。ここで、各ステートメントはセミコロンで終え、続けて改行記号を入れ、その間に他の文字 (余分なスペースなど) を入れません。セミコロンが文字列リテラル内などステートメント内にある場合、その箇所でステートメントを分割するのは安全でない可能性があるため、この要件は重要です。Tableau で指定する初期 SQL コードでエラーが返され、その初期 SQL が Teradata データベースにより有効と判断される場合、Tableau はクエリを正しく分割できていない可能性があります。これが起こった場合は、手動で Tableau の SQL コードを再度初期設定してください。

## 関連項目

- [データ ソースの設定](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
- [グラフの構築とデータの分析](https://help.tableau.com/current/pro/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。