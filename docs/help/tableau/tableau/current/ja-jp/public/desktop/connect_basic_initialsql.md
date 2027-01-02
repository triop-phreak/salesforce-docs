---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c6cfd77b2a1d19072658ec7107c39124d6f176248b8cd3e38fdcfd69b6e35fb0
title: 初期 SQL の実行
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/connect_basic_initialsql.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/connect_basic_initialsql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0de4ee32345cdab728e77562ed60b7570655ea3c9d771d6fc530b3990316c896
description: Run an initial SQL command when connecting to a database, including parameters and deferred execution.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# 初期 SQL の実行

**注**: Tableau Prep Builder バージョン 2019.2.2 以降では、初期 SQL の使用がサポートされていますが、Tableau Desktop でサポートされているのと同じオプションがすべてサポートされているわけではありません。Tableau Prep Builder での初期 SQL の使用の詳細については、Tableau Prep Builder Salesforce のヘルプの「[初期 SQL を使用した接続のクエリ](https://help.tableau.com/current/prep/ja-jp/prep_connect.htm#initial_SQL)」を参照してください。

一部のデータベースに接続する場合、データベースへの接続時に実行またはキャッシュされた値を使用する初期 SQL コマンドを指定できます。データベースへの接続は、ワークブックを開いたとき、抽出を更新したとき、Tableau Server へにサインインしたとき、Tableau Server にパブリッシュしたときなどに行われます。

**注:** 初期 SQL はカスタム SQL 接続とは異なります。カスタム SQL 接続はクエリの発行対象となる関係 (表) を定義します。詳細については、[「カスタム SQL クエリへの接続」](https://help.tableau.com/current/pro/desktop/ja-jp/customsql.htm)を参照してください。

このコマンドを使用すると、次を実行できます。

- セッション中に使用する一時表の設定。
- カスタム データ環境の設定。

\[サーバー接続\] ダイアログ ボックスまたは \[データ ソース\] ページでは初期 SQL コマンドを追加するオプションを利用できます。

注: データ ソースが初期 SQL ステートメントの実行をサポートしている場合、\[サーバー接続\] ダイアログ ボックスの左下隅に \[初期 SQL\] リンクが表示されます。データ ソースの詳細については、[「サポートされるコネクタ」](https://help.tableau.com/current/pro/desktop/ja-jp/exampleconnections_overview.htm)を参照してください。

## 初期 SQL を使用するには

1. \[サーバー接続\] ダイアログ ボックスで、\[初期 SQL\] をクリックします。または \[データ ソース\] ページで、接続先のデータベースに応じ、\[データ\] > \[初期 SQL\] か、\[データ\] > \[クエリ バンディングおよび初期 SQL\] を選択します。
2. \[初期 SQL\] ダイアログ ボックスに SQL コマンドを入力します。\[挿入\] ドロップダウン メニューを使用すると、データ ソースにパラメーターを渡すことができます。
    
    ![SQL ステートメントを入力するためのテキスト フィールドを備えた初期 SQL セットアップ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/connect_basic_initialsql.png)

**注:** Tableau はステートメントのエラーを調べません。この SQL ステートメントは、接続時にデータベースに送信されます。

ソフトウェア ライセンスにより、接続への初期 SQL の使用が制限される場合があります。Tableau Server にパブリッシュする場合、初期 SQL ステートメントを許可するようにサーバーが設定されている必要があります。既定では、ワークブックを Web ブラウザーに読み込んだときにこれらのステートメントを実行できるようにサーバー ソフトウェアが設定されています。

管理者は、`tsm configuration set` コマンドを使用して、初期 SQL ステートメントを無視するようにサーバーを設定することができます。

`tsm configuration set -k vizqlserver.initialsql.disabled -v true`

サーバーで初期 SQL ステートメントが許可されていない場合、ワークブックは開きますが初期 SQL コマンドは送信されません。

`tsm configuration set` コマンドの詳細については、[「Tableau Server ヘルプ」](https://help.tableau.com/current/server/ja-jp/cli_configuration_tsm.htm#TSMSet)を参照してください。

## 初期 SQL ステートメントのパラメーター

初期 SQL ステートメントのデータ ソースにパラメーターを渡すことができます。次のリストに、初期 SQL ステートメントでパラメーターを使用するいくつかの利点を示します。

- TableauServerUser または TableauServerUserFull パラメーターを使用して偽装を設定できます。
- データ ソースでパラメータ―がサポートされている場合は、ユーザーが表示権限を持つデータのみが表示されるように、行レベルのセキュリティ (たとえば、Oracle VPD や SAP Sybase ASE など) を設定できます。
- ログに、Tableau バージョンやワークブック名などの詳細を提供できます。

次のパラメーターは初期 SQL ステートメントでサポートされます。

<table class="table--plain">
                    <tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">パラメーター</span>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">説明</span>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">返される値の例</span>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">TableauServerUser</span>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">現在のサーバー ユーザーのユーザー名。サーバーで擬装を設定する際に使用します。ユーザーが Tableau Server にサインインしていない場合は、空の文字列を返します。</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">jsmith</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">TableauServerUserFull</span>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">現在のサーバー ユーザーのユーザー名およびドメイン。サーバーで擬装を設定する際に使用します。ユーザーが Tableau Server にサインインしていない場合は、空の文字列を返します。</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">domain.lan\jsmith</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">TableauApp</span>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau アプリケーションの名前。</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> Professional</p>
                                <p>Tableau Server</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">TableauVersion</span>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau アプリケーションのバージョン。</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">9.3</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><span class="uicontrol">WorkbookName</span>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Tableau ワークブックの名前。埋め込みデータ ソースが入ったワークブックでのみ使用します。</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">財務分析</td>
                        </tr>
                    </tbody>
                </table>

> [!WARNING]
> 
> **警告:**Tableau Desktop にはドメインが含まれていません。委任を使用しておらず、tsm 設定「set -k DelegationUseFullDomainName=-v true--force-keys」を設定している場合は、これを含めることができます

次の例は、初期 SQL ステートメントでパラメーターを使用できるさまざまな方法を示しています。

- この例では、Microsoft SQL Server でセキュリティ コンテキストを設定します。
    
    `EXECUTE AS USER = [TableauServerUser] WITH NO REVERT;`
- この例では、DataStax データ ソースでパラメーターを使用して、ログに詳細を追加したり、データを追跡するためのセッション変数を設定したりする方法を説明しています。
    
    `SET TABLEAUVERSION [TableauVersion];`
- この例を使用すると、Oracle VPD に低レベルのセキュリティを設定する際に役立ちます。
    
    `begin`
    
     `DBMS_SESSION.SET_IDENTIFIER([TableauServerUser]);`
    
    `end;`
    
    注:Oracle PL/SQL ブロックでは、ブロックを終了するために、末尾にセミコロンを付ける必要があります。正しい構文については、Oracle ドキュメントを参照してください。

### サーバーに対する実行の保留

初期 SQL ステートメントを遅延させて、サーバー上でのみ実行することができます。サーバーへの実行を保留する理由の 1 つに、偽装を設定したコマンドを実行するパーミッションを持っていない場合があります。サーバー上でのみ実行されるコマンドを囲うには <ServerOnly></ServerOnly> タグを使用します。

例:

CREATE TEMP TABLE TempTable(x varchar(25));
INSERT INTO TempTable VALUES (1);
<ServerOnly>INSERT INTO TempTable Values(2);</ServerOnly>

### セキュリティと偽装

初期 SQL ステートメントで TableauServerUser パラメーターまたは TableauServerUserFull パラメーターを使用すると、他のユーザーと共有できない専用接続が作成されます。これによりキャッシュの共有も制限でき、セキュリティが向上しますが、パフォーマンスが低下する可能性があります。

**注:**Tableau Bridge では、初期 SQL を使用した SQL 擬装はサポートされていません。

## MySQL および Oracle 接続で「表を作成する」際のトラブルシューティング

#### MySQL 接続で、初期 SQL を使用してテーブルを作成してもテーブルが一覧表示されない

MySQL に接続して初期 SQL ステートメントを実行すると、Tableau でのクエリの構築方法が原因でテーブルが表示されない場合があります。

CREATE TABLE TestV1.testtable77(testID int);

この問題を解決するには、次のように `IF NOT EXISTS` を SQL ステートメントに追加します。

CREATE TABLE IF NOT EXISTS TestV1.TestTable(testID int);

#### Oracle 接続で、初期 SQL を使用してテーブルを作成すると Tableau が停止する

Oracle に接続して初期 SQL ステートメントを実行すると、Tableau でのクエリの構築方法が原因で Tableau が車輪のマークが回転した状態のまま停止します。

CREATE TABLE TEST\_TABLE (TESTid int)

この問題を解決するには、次の SQL ステートメントを使用します。

BEGIN
EXECUTE IMMEDIATE 'create table test\_table(testID int)';
EXCEPTION
WHEN OTHERS THEN NULL;
END;