---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 148d46d0a7728343234f3fa3d39d2a28ac4ab6a3a5182ebe505c21b16f6e6569
title: Anypoint Code Builder を使用した Database Connector の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/db-connector/1.14/database-connector-acb.md
canonical_url: https://docs.mulesoft.com/jp/db-connector/1.14/database-connector-acb
source_site: docs.mulesoft.com
content_type: documentation
content_hash: df5a6771849f312d6b40e843f172e74667fcda9d98b7d6f697da66f1d8828529
description: MuleSoft Documentation Site
products:
  - Database Connector
release: "1.14"
latest: true
---
# Anypoint Code Builder を使用した Database Connector の設定

Unresolved include directive in modules/ROOT/pages/database-connector-acb.adoc - include::connectors::partial$configure-acb-connectors-partial.adoc\[\]

## [](#新しいインテグレーションプロジェクトの作成)新しいインテグレーションプロジェクトの作成

Unresolved include directive in modules/ROOT/pages/database-connector-acb.adoc - include::connectors::partial$configure-acb-connectors-partial.adoc\[\]

## [](#インテグレーションプロジェクトへのコネクタの追加)インテグレーションプロジェクトへのコネクタの追加

Unresolved include directive in modules/ROOT/pages/database-connector-acb.adoc - include::connectors::partial$configure-acb-connectors-partial.adoc\[\]

## [](#configuring-trigger)フローのトリガーの設定

トリガー (ソース) は、指定された条件が満たされたときにフローを開始します。 次のトリガーのいずれかを設定して、Database Connector で使用できます。

- **\[Database (データベース)\] > \[On Table Row (テーブルの行)\]**​  
    一定間隔でテーブルから選択し、取得した行ごとに 1 つのメッセージを生成して、フローを開始します。
- **\[HTTP\] > \[Listener\]**​  
    設定されたホストとポートで要求を受信するたびにフローを開始する
- **Scheduler (スケジューラー)**​  
    時間ベースの条件が満たされたときにフローを開始します。
    
    [Scheduler (<scheduler/>)](https://docs.mulesoft.com/anypoint-code-builder/acb-component-scheduler)を参照してください。

たとえば、​**On Table Row**​ ソースを設定する手順は、次のとおりです。

1. **\[On Table Row\]**​ コンポーネントをキャンバスに追加します。
2. キャンバスで ​**\[On Table Row\]**​ コンポーネントをクリックします。
3. **\[General (一般)\]**​ タブで、次の属性を設定します。
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">UI 項目</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Table (テーブル)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">選択元のデータベーステーブルの名前。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Watermark column (ウォーターマーク列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この列から取得された値を使用して次のポーリングのコンテンツが絞り込まれるため、より大きなウォーターマーク値を持つ行のみが処理されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Id column (ID 列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Watermark column (ウォーターマーク列)]</strong>​ と組み合わせて使用されます。これは行 ID とみなす列の名前です。提供した場合、このコンポーネントでは、同じ行が同時ポーリングによって 2 回処理されていないことが確認されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Scheduling strategy (スケジュール戦略)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">時間ベースの条件に基づいてフローの実行をトリガーします。この属性は現在設定 UI で有効になっていません。XML エディターで設定してください。​<a href="#scheduling-strategy">XML でのスケジュール戦略の設定</a>​ を参照してください。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
</tbody>
</table>
4. **\[Advanced (詳細)\]**​ タブを選択して、次の属性を設定します。
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">UI 項目</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Transactional action (トランザクションアクション)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>トランザクションの操作で使用できる結合アクションの種別:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>NONE (デフォルト)</p>
</li>
<li>
<p>ALWAYS_BEGIN</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Transaction type (トランザクション種別)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">作成するトランザクションの種別 ([XA] または [Local (ローカル)])。使用できるかどうかは、Mule Runtime バージョンによって決まります。  <strong>[Local (ローカル)]</strong>​ がデフォルトです。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Primary node only (プライマリノードのみ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">このオプションを選択すると、クラスターで実行されるときに ​<strong>On Table Row</strong>​ トリガーがプライマリノード上でのみ実行されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Redelivery policy (再配信ポリシー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この属性は現在設定 UI で有効になっていません。XML エディターで設定してください。​<a href="https://docs.mulesoft.com/jp/db-connector/1.14/database-documentation#RedeliveryPolicy" class="xref page">「Redelivery Policy (再配信ポリシー)」</a>​を参照してください。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Query timeout (クエリタイムアウト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">JDBC ドライバーが実行中のステートメントをキャンセルしようとするまでの最短時間を指定します。デフォルトでは、タイムアウトは使用されません (​<code>0</code>​)。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Query timeout unit (クエリタイムアウト単位)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用する時間の単位を選択します。デフォルトは [SECONDS (秒)] です。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fetch size (フェッチサイズ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">行が ​<code>ResultSet</code>​ から読み取られるときにデータベースからフェッチする行数を指定します。ストリーミングが ​<code>true</code>​ に設定されている場合、このプロパティは必須です。その場合、デフォルト値の ​<code>10</code>​ が使用されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Max rows (最大行数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">このメッセージプロセッサーで生成される ​<code>ResultSet</code>​ オブジェクトに含めることができる最大行数の制限を設定します。この制限を超えると、超過行は自動的に削除されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reconnection strategy (再接続戦略)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この属性は現在設定 UI で有効になっていません。XML エディターで設定してください。​<a href="https://docs.mulesoft.com/jp/db-connector/1.14/database-documentation#reconnect" class="xref page">「Reconnect (再接続)」</a>​、​<a href="https://docs.mulesoft.com/jp/db-connector/1.14/database-documentation#reconnect-forever" class="xref page">「Reconnect Forever (繰り返し再接続)」</a>​、および​<a href="#configuring-reconnection-strategy">XML での再接続戦略の設定</a>​を参照してください。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>

## [](#configuring-connector-in-xml)XML でのコネクタの設定

Unresolved include directive in modules/ROOT/pages/database-connector-acb.adoc - include::connectors::partial$acb-xml-maven-partial.adoc\[\] Unresolved include directive in modules/ROOT/pages/database-connector-acb.adoc - include::connectors::partial$acb-xml-maven-partial.adoc\[\] Unresolved include directive in modules/ROOT/pages/database-connector-acb.adoc - include::connectors::partial$acb-xml-maven-partial.adoc\[\]

## [](#configuring-database-connection)データベース接続の設定

Database (Database Connector) は、JDBC ドライバーを使用できるあらゆるデータベースに接続できます。次の XML の例は、最も一般的なデータベース (Derby、Microsoft SQL Server、MySQL、Oracle、汎用データベースなど) に接続する方法を示しています。

### [](#configuring-derby)Derby データベース接続の設定

XML エディターでは、この設定は次のように記述されます。

```xml
<db:config name="Database_Config" >
	<db:derby-connection database="derbyDB" />
</db:config>
```

### [](#configuring-generic)汎用接続の設定

XML エディターでは、この設定は次のように記述されます。

```xml
<db:config name="Database_Config">
    <db:generic-connection driverClassName="org.h2.Driver"
    url="jdbc:h2:file:/tmp/datasenseDB"/>
</db:config>
```

### [](#configuring-microsoft-sql)Microsoft SQL Server 接続の設定

XML エディターでは、この設定は次のように記述されます。

```xml
<db:config name="Database_Config">
    <db:mssql-connection
    host="0.0.0.0"
    port="553"
    user="Max"
    password="password"
    databaseName="microsoftDB" />
</db:config>
```

### [](#configuring-mysql)MySQL データベース接続の設定

XML エディターでは、この設定は次のように記述されます。

```xml
<db:config name="Database_Config">
  <db:my-sql-connection
  host="0.0.0.0"
  port="3306"
  user="Max"
  password="POWERS"
  database="mysqlDB"/>
</db:config>
```

### [](#configuring-oracle)Oracle 接続の設定

XML エディターでは、この設定は次のように記述されます。

```xml
<db:config name="Database_Config">
  <db:oracle-connection
  host="192.168.99.100"
  port="1521" instance="xe"
  user="system"
  password="oracle" />
</db:config>
```

## [](#configuring-jdbc)JDBC ドライバーの設定

接続を設定したら、JDBC ドライバーを追加します。次の例は、MySQL データベースのドライバーを追加する方法を示しています。

1. Maven 連動関係をプロジェクトの ​`pom.xml`​ ファイルに追加します。
    
    ```xml
    <dependency>
        <groupId>mysql</groupId>
        <artifactId>mysql-connector-java</artifactId>
        <version>5.1.48</version>
    </dependency>
    ```
2. Mule でドライバーの連動関係を Database Connector に公開するように ​`pom.xml`​ ファイルを設定します。
    
    ```xml
    <build>
        <plugins>
            <!-- Only used to declare the shared libraries-->
            <plugin>
                <groupId>org.mule.tools.maven</groupId>
                <artifactId>mule-maven-plugin</artifactId>
                <version>1.0.0</version>
                <configuration>
                    <sharedLibraries>
                        <sharedLibrary>
                            <groupId>mysql</groupId>
                            <artifactId>mysql-connector-java</artifactId>
                        </sharedLibrary>
                    </sharedLibraries>
                </configuration>
            </plugin>
        </plugins>
    </build>
    ```

## [](#adding-components-to-project)プロジェクトへのコンポーネントの追加

Unresolved include directive in modules/ROOT/pages/database-connector-acb.adoc - include::connectors::partial$configure-acb-connectors-partial.adoc\[\]

## [](#configuring-component-attributes)コンポーネント属性の設定

Unresolved include directive in modules/ROOT/pages/database-connector-acb.adoc - include::connectors::partial$configure-acb-connectors-partial.adoc\[\]

### [](#configuring-bulk-delete)Bulk Delete 操作の設定

この操作は、異なるパラメーターバインドと 1 つのデータベースステートメントを使用して、何度も削除操作を実行できます。

1. **\[Bulk delete\]**​ 操作をキャンバスに追加します。
2. キャンバスで ​**\[Bulk delete\]**​ コンポーネントをクリックします。
    
    Unresolved include directive in modules/ROOT/pages/database-connector-acb.adoc - include::connectors::partial$acb-config-db-general-tab.adoc\[\]
3. **\[Advanced (詳細)\]**​ タブを選択して、次の属性を設定します。
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">UI 項目</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Transactional action (トランザクションアクション)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>トランザクションに関する操作で実行できる結合アクションの種別。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>ALWAYS_JOIN​</p>
</li>
<li>
<p>JOIN_IF_POSSIBLE​ (デフォルト)</p>
</li>
<li>
<p>NOT_SUPPORTED</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Query timeout (クエリタイムアウト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">JDBC ドライバーが実行中のステートメントをキャンセルしようとするまでの最短時間を指定します。デフォルトでは、タイムアウトは使用されません (​<code>0</code>​)。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Query timeout unit (クエリタイムアウト単位)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用する時間の単位を選択します。デフォルトは [SECONDS (秒)] です。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fetch size (フェッチサイズ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">行が ​<code>ResultSet</code>​ から読み取られるときにデータベースからフェッチする行数を指定します。ストリーミングが ​<code>true</code>​ に設定されている場合、このプロパティは必須です。その場合、デフォルト値の ​<code>10</code>​ が使用されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Max rows (最大行数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">このメッセージプロセッサーで生成される ​<code>ResultSet</code>​ オブジェクトに含めることができる最大行数の制限を設定します。この制限を超えると、超過行は自動的に削除されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">パラメーターの型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/db-connector/1.14/database-documentation#ParameterType" class="xref page">[Parameter Type (パラメーター種別)</a>]​ の配列。このパラメーターを使用して、必要に応じて (1 つまたは複数の) パラメーターの種別をクエリ内で指定できます。値を指定した場合、すべてのパラメーターを参照しなくてもよくなりますが、入力値に含まれないパラメーターは参照できません。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>

### [](#configure-bulk-insert)Bulk Insert 操作の設定

この操作は、異なるパラメーターバインドと 1 つのデータベースステートメントを使用して、何度も挿入を実行できます。これにより、1 つの挿入操作を何度も実行する場合よりもパフォーマンスが向上します。

1. **\[Bulk insert\]**​ 操作をキャンバスに追加します。
2. キャンバスで ​**\[Bulk insert\]**​ コンポーネントをクリックします。 Unresolved include directive in modules/ROOT/pages/database-connector-acb.adoc - include::connectors::partial$acb-config-db-general-tab.adoc\[\] Unresolved include directive in modules/ROOT/pages/database-connector-acb.adoc - include::connectors::partial$acb-config-db-general-tab.adoc\[\]

### [](#configuring-bulk-update)Bulk Update 操作の設定

この操作は、異なるパラメーターバインドと 1 つのデータベースステートメントを使用して、何度も更新を実行できます。これにより、1 つの更新操作を何度も実行する場合よりもパフォーマンスが向上します。

1. **\[Bulk update\]**​ 操作をキャンバスに追加します。
2. キャンバスで ​**\[Bulk update\]**​ コンポーネントをクリックします。 Unresolved include directive in modules/ROOT/pages/database-connector-acb.adoc - include::connectors::partial$acb-config-db-general-tab.adoc\[\] Unresolved include directive in modules/ROOT/pages/database-connector-acb.adoc - include::connectors::partial$acb-config-db-general-tab.adoc\[\]

### [](#configuring-delete)Delete 操作の設定

この操作は、データベースのデータを削除します。

Unresolved include directive in modules/ROOT/pages/database-connector-acb.adoc - include::connectors::partial$acb-config-db-general-tab.adoc\[\] Unresolved include directive in modules/ROOT/pages/database-connector-acb.adoc - include::connectors::partial$acb-config-db-general-tab.adoc\[\]

### [](#configuring-execute-ddl)Execute DDL 操作の設定

この操作は、データベースに対して DDL クエリを実行できます。

1. **\[Execute DDL\]**​ 操作をキャンバスに追加します。
2. キャンバスで ​**\[Execute DDL\]**​ コンポーネントをクリックします。
3. **\[General (一般)\]**​ タブの ​**\[SQL Query Text (SQL クエリテキスト)\]**​ で、実行する SQL クエリのテキストを追加します。 Unresolved include directive in modules/ROOT/pages/database-connector-acb.adoc - include::connectors::partial$acb-config-db-general-tab.adoc\[\]

### [](#configuring-execute-script)Execute Script 操作の設定

この操作は、1 つのデータベースステートメントで SQL スクリプトを実行します。スクリプトは提供された場合、パラメーターバインドなしで実行されます。

1. **\[Execute Script\]**​ 操作をキャンバスに追加します。
2. キャンバスで ​**\[Execute Script\]**​ コンポーネントをクリックします。
3. **\[General (一般)\]**​ タブで、次の属性を設定します。
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">UI 項目</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SQL Query Text (SQL クエリテキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">実行する SQL クエリのテキスト。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Script path (スクリプトパス)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">読み込むファイルの場所を指定します。ファイルはクラスパスまたはディスク上のリソースを参照できます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>

Unresolved include directive in modules/ROOT/pages/database-connector-acb.adoc - include::connectors::partial$acb-config-db-general-tab.adoc\[\]

### [](#configuring-insert)Insert 操作の設定

この操作は、データベースにデータを挿入します。

1. **\[Insert\]**​ 操作をキャンバスに追加します。
2. キャンバスで ​**\[Insert\]**​ コンポーネントをクリックします。 Unresolved include directive in modules/ROOT/pages/database-connector-acb.adoc - include::connectors::partial$acb-config-db-general-tab.adoc\[\] Unresolved include directive in modules/ROOT/pages/database-connector-acb.adoc - include::connectors::partial$acb-config-db-general-tab.adoc\[\]

### [](#configuring-query-single)Query Single 操作の設定

この操作は、データベースレコードから 1 つのデータレコードを選択します。複数の行を返す SQL クエリを指定した場合、最初のレコードのみが処理されて返されます。この操作ではストリーミングは使用されません。つまり、​**Query Single**​ 操作の実行直後に、選択したレコードの完全なコンテンツがメモリに読み込まれます。

1. **\[Query Single\]**​ 操作をキャンバスに追加します。
2. キャンバスで ​**\[Query Single\]**​ コンポーネントをクリックします。 Unresolved include directive in modules/ROOT/pages/database-connector-acb.adoc - include::connectors::partial$acb-config-db-general-tab.adoc\[\] Unresolved include directive in modules/ROOT/pages/database-connector-acb.adoc - include::connectors::partial$acb-config-db-general-tab.adoc\[\]

### [](#configuring-select-operation)Select 操作の設定

この操作は、データベースからデータを照会します。すべての結果が一度に読み込まれることでパフォーマンスとメモリの問題が発生することを防止するため、結果は自動的にストリーミングされます。つまり、必要に応じて ​_fetchSize_​ 行分のページが読み込まれます。この操作がトランザクション (​**Try**​ スコープコンポーネントなど) の内部で実行されて、データがコンシュームされる前にトランザクションが終了した場合、読み込まれていない結果にアクセスしようとするとエラーとなります。

1. **\[Select\]**​ 操作をキャンバスに追加します。
2. キャンバスで ​**\[Select\]**​ コンポーネントをクリックします。 Unresolved include directive in modules/ROOT/pages/database-connector-acb.adoc - include::connectors::partial$acb-config-db-general-tab.adoc\[\] Unresolved include directive in modules/ROOT/pages/database-connector-acb.adoc - include::connectors::partial$acb-config-db-general-tab.adoc\[\]

### [](#configuring-stored-procedure)Stored Procedure 操作の設定

この操作は、データベースでストアドプロシージャーを呼び出します。ストアドプロシージャーが 1 つ以上の ​`ResultSet`​ インスタンスを返した場合、結果はすべて一度には読み込まれません。パフォーマンスとメモリの問題が発生することを防止するため、結果は自動的にストリーミングされます。この動作は、​`_fetchSize_`​ 行分のページが必要に応じて遅延して読み込まれることを意味します。​**Stored procedure**​ 操作がトランザクション (​**Try**​ スコープコンポーネントなど) の内部で実行されて、データがコンシュームされる前にトランザクションが終了した場合、読み込まれていない結果にアクセスしようとするとエラーとなります。

1. **\[Stored Procedure\]**​ 操作をキャンバスに追加します。
2. キャンバスで ​**\[Stored Procedure\]**​ コンポーネントをクリックします。
3. **\[General (一般)\]**​ タブで、次の属性を設定します。
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">UI 項目</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SQL Query Text (SQL クエリテキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">実行する SQL クエリのテキスト。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Input Parameters (入力パラメーター)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">JDBC プリペアードステートメントに設定する入力パラメーターの名前をキーとするマップ。SQL テキスト内でコロンプレフィックスを使用して各パラメーターを参照する必要があります (例: <code>where id = :myParamName</code>​)。マップの値には、各パラメーターの実際の割り当てが含まれます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Input-Output Parameters (入力-出力パラメーター)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この属性は現在設定 UI で有効になっていません。XML エディターで設定してください。​<a href="https://docs.mulesoft.com/jp/db-connector/1.14/database-documentation#storedProcedure" class="xref page">「Stored Procedure」</a>​を参照してください。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Output Parameters (出力パラメーター)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この属性は現在設定 UI で有効になっていません。XML エディターで設定してください。​<a href="https://docs.mulesoft.com/jp/db-connector/1.14/database-documentation#storedProcedure" class="xref page">「Stored Procedure」</a>​を参照してください。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>
    
    Unresolved include directive in modules/ROOT/pages/database-connector-acb.adoc - include::connectors::partial$acb-config-db-general-tab.adoc\[\]

### [](#configuring-update-operation)Update 操作の設定

この操作は、データベースのデータを更新します。

1. **\[Update\]**​ 操作をキャンバスに追加します。
2. キャンバスで ​**\[Update\]**​ コンポーネントをクリックします。 Unresolved include directive in modules/ROOT/pages/database-connector-acb.adoc - include::connectors::partial$acb-config-db-general-tab.adoc\[\] Unresolved include directive in modules/ROOT/pages/database-connector-acb.adoc - include::connectors::partial$acb-config-db-general-tab.adoc\[\]

## [](#xml-examples)XML の例

### [](#configuring-reconnection-strategy)XML での再接続戦略の設定

Unresolved include directive in modules/ROOT/pages/database-connector-acb.adoc - include::connectors::partial$acb-xml-examples.adoc\[\]

### [](#configuring-streaming-strategy)XML でのストリーミング戦略の設定

ストリーミング戦略を使用して、Mule によるストリームの処理方法を設定できます。

Unresolved include directive in modules/ROOT/pages/database-connector-acb.adoc - include::connectors::partial$acb-xml-examples.adoc\[\]

### [](#scheduling-strategy)XML でのスケジュール戦略の設定

Unresolved include directive in modules/ROOT/pages/database-connector-acb.adoc - include::connectors::partial$acb-xml-examples.adoc\[\]

## [](#create-new-config-xml)新しい設定 XML ファイルの作成

Unresolved include directive in modules/ROOT/pages/database-connector-acb.adoc - include::connectors::partial$configure-acb-connectors-partial.adoc\[\]

## [](#関連情報)関連情報

Unresolved include directive in modules/ROOT/pages/database-connector-acb.adoc - include::connectors::partial$configure-acb-connectors-partial.adoc\[\] \* [Database Connector リファレンス](https://docs.mulesoft.com/jp/db-connector/1.14/database-documentation) \* [ストリーミング戦略の設定](https://docs.mulesoft.com/mule-runtime/latest/streaming-about)