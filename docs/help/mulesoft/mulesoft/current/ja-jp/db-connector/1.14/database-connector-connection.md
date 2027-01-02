---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6eabb3b671f599edc17eae25ec6cb56a9010414b0865603f6446eb741adc3a4e
title: データベース接続の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/db-connector/1.14/database-connector-connection.md
canonical_url: https://docs.mulesoft.com/jp/db-connector/1.14/database-connector-connection
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e0c83c0c1d7921d096da54d79bc82461aac7c4e58d800a27d958476550fa506e
description: MuleSoft Documentation Site
products:
  - Database Connector
release: "1.14"
latest: true
---
# データベース接続の設定

データベース用 Anypoint Connector (Database Connector) は、JDBC ドライバーを使用できるあらゆるデータベースに接続できます。次の例は、最も一般的なデータベース (Derby、Microsoft SQL Server、MySQL、Oracle、汎用データベースなど) に接続する方法を示しています。また、高度なユースケースとして、Anypoint Studio と XML エディターの両方で、グローバルデータソースへの接続、JDBC ドライバーの設定、接続プーリングの設定、TNS を使用した Oracle データベースへの接続を行う方法も示しています。

## [](#データソース参照接続の設定)データソース参照接続の設定

Database Connector では、​**\[Generic Connection (汎用接続)\]**​ 項目の設定時に指定したパラメーター値を使用して、JDBC データソースを生成します。独自のデータソースを作成し、そのデータソースを使用してデータベースに接続する場合は、​**\[Data Source Reference Connection (データソース参照接続)\]**​ 項目を設定します。

次の例は、Anypoint Studio を使用して Derby データベースへのデータソース参照接続を設定する方法を示しています。

1. Studio の ​`src/main/resources`​ フォルダーで、Derby データベースに接続するカスタム ​`enhydra`​ データソースを定義する ​`datasource-config.xml`​ bean ファイルを作成します。
    
    datasource-config.xml ファイル
    
    ```xml
    <?xml version="1.0" encoding="UTF-8"?>
    <beans xmlns="http://www.springframework.org/schema/beans"
           xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                 xsi:schemaLocation="
                   http://www.springframework.org/schema/beans http://www.springframework.org/schema/beans/spring-beans-current.xsd">
    <bean id="jdbcDataSource" class="org.enhydra.jdbc.standard.StandardDataSource"
     destroy-method="shutdown">
       <property name="driverName" value="org.apache.derby.jdbc.EmbeddedDriver"/>
       <property name="url" value="jdbc:derby:muleEmbeddedDB;create=true"/>
    </bean>
    </beans>
    ```
2. Mule フローに戻り、​**\[Global Elements (グローバル要素)\]**​ ビューに移動して、​**\[Create (作成)\]**​ をクリックして ​**\[Choose Global Type (グローバル種別の選択)\]**​ ウィンドウを開きます。
3. **\[Filter (検索条件)\]**​ 項目に「​`spring`​」と入力し、​**\[Spring Config (Spring 設定)\]**​ を選択して ​**\[OK\]**​ をクリックします。
4. **\[Spring Config (Spring 設定)\]**​ ウィンドウの ​**\[Files (ファイル)\]**​ 項目で、Spring Module を使用して Spring 設定ファイルを参照する ​`datasource-config.xml`​ を追加します。
5. **\[OK\]**​ をクリックします。

次のスクリーンショットは設定を示しています。

![Spring 設定データソース](/mulesoft/current/ja-jp/db-connector/1.14/_images/database-spring-configuration.png)

Figure 1. Spring 設定データソース

1. **\[Global Elements (グローバル要素)\]**​ ビューで ​**\[Create (作成)\]**​ をクリックして ​**\[Choose Global Type (グローバル種別の選択)\]**​ ウィンドウを開きます。
2. **\[Filter (検索条件)\]**​ 項目に「​`database`​」と入力し、​**\[Database Config (データベース設定)\]**​ を選択して ​**\[OK\]**​ をクリックします。
3. **\[Database Config (データベース設定)\]**​ ウィンドウの ​**\[Connection (接続)\]**​ 項目で ​**\[Data Source Reference Connection (データソース参照接続)\]**​ を選択します。
4. **\[Configure (設定)\]**​ をクリックし、必要な JDBC ドライバーを追加して、次のいずれかを選択します。  
    
    - **Use local file (ローカルファイルを使用)**​  
        ローカルファイルを使用してライブラリをインストールします。
    - **Add Maven dependency (Maven 連動関係を追加)**​  
        Maven 連動関係をインストールしてプロジェクトに追加します。
5. **\[Data source ref (データソース参照)\]**​ で、​`datasource-config.xml`​ bean ファイルに作成された bean ID ​`jdbcDataSource`​ を追加します。
6. **\[Test Connection (接続をテスト)\]**​ をクリックして、Mule がデータベースに接続できることを確認します。
7. **\[OK\]**​ をクリックします。

次のスクリーンショットは設定を示しています。

![データソース参照接続のグローバル設定](/mulesoft/current/ja-jp/db-connector/1.14/_images/database-datasource-connection.png)

Figure 2. データソース参照接続

XML エディターでは、Spring 設定とデータベース設定は次のように記述されます。

```xml
<spring:config name="datasource" files="datasource-config.xml" />

<db:config name="Database_Config">
   <db:data-source-connection dataSourceRef="jdbcDataSource" />
</db:config>
```

## [](#data-source-connection-xa)XA トランザクションモードでのデータソース参照接続

Mule アプリケーションで XA トランザクションにバインドされている操作が必要であり、使用しているデータベース設定で接続プーリングが有効である場合は、データソース参照接続のデフォルト接続プール実装は Enhydra XAPool になります。

Enhydra XAPool は、プリペアードステートメントをサポートしません。これらの操作を実行するには、Bitronix 接続プールを使用してください。詳細は、​[『Bitronix トランザクションマネージャーの設定』](https://docs.mulesoft.com/mule-runtime/latest/using-bitronix-to-manage-transactions#configuring-the-bitronix-transaction-manager)​ドキュメントを参照してください。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">XA トランザクションを使用するには、アプリケーションの JDBC データソース Spring Bean 設定ファイルで ​<code>XADataSource</code>​ オブジェクトを指定する必要があります。</td></tr></tbody></table>

XA トランザクションモードで Derby データベースの​**データソース参照接続**​を設定する例を示します。

1. Studio で、​`src/main/resources`​ フォルダーに ​`datasource-config.xml`​ Spring Bean ファイルを作成します。
2. `org.enhydra.jdbc.standard.Standard`​ クラスの最後に ​`XADataSource`​ オブジェクトを追加します (例: `class="org.enhydra.jdbc.standard.StandardXaDataSource`​)。
    
    datasource-config.xml ファイル
    
    ```xml
    <?xml version="1.0" encoding="UTF-8"?>
    <beans xmlns="http://www.springframework.org/schema/beans"
           xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                 xsi:schemaLocation="
                   http://www.springframework.org/schema/beans http://www.springframework.org/schema/beans/spring-beans-current.xsd">
    
        <bean id="jdbcDataSource" class="org.enhydra.jdbc.standard.StandardXaDataSource" destroy-method="shutdown">
            <property name="driverName" value="org.apache.derby.jdbc.EmbeddedDriver"/>
            <property name="url" value="jdbc:derby:muleEmbeddedDB;create=true"/>
        </bean>
    
    </beans>
    ```
3. Mule フローに戻り、​**\[Global Elements (グローバル要素)\]**​ > ​**\[Create (作成)\]**​ を選択して ​**\[Choose Global Type (グローバル種別の選択)\]**​ ウィンドウを開きます。
4. **\[Filter (検索条件)\]**​ に「​`spring`​」と入力し、​**\[Spring Config (Spring 設定)\]**​ を選択して ​**\[OK\]**​ をクリックします。
5. **\[Spring Config (Spring 設定)\]**​ の ​**\[Files (ファイル)\]**​ で、Spring Module を使用して Spring 設定ファイルを参照する ​`datasource-config.xml`​ を追加します。
6. **\[OK\]**​ をクリックします。

![「Files (ファイル)」 項目で datasource-config.xml が設定された 「Spring Config (Spring 設定)」 ウィンドウ](/mulesoft/current/ja-jp/db-connector/1.14/_images/database-spring-configuration.png)

1. **\[Global Elements (グローバル要素)\]**​ で ​**\[Create (作成)\]**​ をクリックして ​**\[Choose Global Type (グローバル種別の選択)\]**​ ウィンドウを開きます。
2. **\[Filter (検索条件)\]**​ に「​`database`​」と入力し、​**\[Database Config (データベース設定)\]**​ を選択して ​**\[OK\]**​ をクリックします。
3. **\[Database Config (データベース設定)\]**​ > ​**\[Connection (接続)\]**​ で ​**\[Data Source Reference Connection (データソース参照接続)\]**​ を選択します。
4. **\[Configure (設定)\]**​ をクリックし、必要な JDBC ドライバーを追加して、次のいずれかを選択します。  
    
    - **Use local file (ローカルファイルを使用)**​  
        ローカルファイルを使用してライブラリをインストールします。
    - **Add Maven dependency (Maven 連動関係を追加)**​  
        Maven 連動関係をインストールしてプロジェクトに追加します。
5. **\[Data source ref (データソース参照)\]**​ で、​`datasource-config.xml`​ bean ファイルに作成された bean ID ​`jdbcDataSource`​ を追加します。
6. **\[Advanced (詳細)\]**​ タブで、​**\[Pooling profile (プーリングプロファイル)\]**​、​**\[Column types (列の型)\]**​、​**\[Reconnection (再接続)\]**​ の各項目を設定します。
7. **\[Test Connection (接続をテスト)\]**​ をクリックして、Mule がデータベースに接続できることを確認します。
8. **\[OK\]**​ をクリックします。

XML エディターでは、Spring 設定とデータベース設定は次のように記述されます。

```xml
<spring:config name="spring-beans" files="datasource-spring-beans.xml"/>

<db:config name="db-datasource">
    <db:data-source-connection dataSourceRef="jdbcDataSource">
        <reconnection failsDeployment="true">
            <reconnect frequency="4000" count="4"/>
        </reconnection>
        <db:column-types>
            <db:column-type id="124"
                            typeName="column_type"
                            className="class_name"/>
        </db:column-types>
        <db:pooling-profile maxPoolSize="6" minPoolSize="1"
                            acquireIncrement="2"
                            maxWait="1" maxWaitUnit="MINUTES"/>
    </db:data-source-connection>
</db:config>
```

## [](#derby-接続の設定)Derby 接続の設定

Derby データベースに接続するには、​**\[Derby Connection (Derby 接続)\]**​ 項目種別を使用します。

次の例は、Anypoint Studio で接続を設定する方法を示しています。

1. Studio で、​**\[Global Elements (グローバル要素)\]**​ ビューに移動します。
2. **\[Create (作成)\]**​ をクリックして、​**\[Choose Global Type (グローバル種別の選択)\]**​ ビューを開きます。
3. **\[Filter (検索条件)\]**​ 項目に「​`database`​」と入力し、​**\[Database Config (データベース設定)\]**​ を選択して ​**\[OK\]**​ をクリックします。
4. **\[Database Config (データベース設定)\]**​ ウィンドウの ​**\[Connection (接続)\]**​ 項目で ​**\[Derby Connection (Derby 接続)\]**​ を選択します。
5. **\[Configure (設定)\]**​ をクリックし、必要な Derby JDBC ドライバーを追加して、次のいずれかを選択します。  
    
    - **Add recommended library (推奨されるライブラリを追加)**​  
        推奨されるライブラリをインストールします。
    - **Use local file (ローカルファイルを使用)**​  
        ローカルファイルを使用してライブラリをインストールします。
    - **Add Maven dependency (Maven 連動関係を追加)**​  
        Maven 連動関係をインストールしてプロジェクトに追加します。
6. **\[Database (データベース)\]**​ を ​`derbyDB`​、​**\[Subsub protocol (Subsub プロトコル)\]**​ を ​`directory`​ に設定します。
7. **\[Transactions (トランザクション)\]**​ タブで、必要に応じて、データベースに接続するときのトランザクション分離 (XA トランザクション) を指定します。
8. **\[Advanced (詳細)\]**​ タブで、必要に応じて接続プーリングおよび再接続情報 (再接続戦略を含む) を指定します。
9. **\[Test Connection (接続をテスト)\]**​ をクリックして、Mule がデータベースに接続できることを確認します。
10. **\[OK\]**​ をクリックします。

次のスクリーンショットは、Studio の設定を示しています。

![Derby 接続のグローバル設定](/mulesoft/current/ja-jp/db-connector/1.14/_images/database-derby-connection.png)

Figure 3. Derby 接続の設定

XML エディターでは、この設定は次のように記述されます。

```xml
<db:config name="Database_Config" >
		<db:derby-connection database="derbyDB" />
	</db:config>
```

## [](#汎用接続の設定)汎用接続の設定

次のデータベースに接続するには、​**\[Generic Connection (汎用接続)\]**​ 項目種別を使用します。

- MuleSoft で特定の接続種別が提供されていないデータベース
- 接続種別に含まれないカスタムオプションを使用するサポート対象データベース

次の例は、Anypoint Studio で H2 データベースに接続する方法を示しています。

1. Studio で、​**\[Global Elements (グローバル要素)\]**​ ビューに移動します。
2. **\[Create (作成)\]**​ をクリックして、​**\[Choose Global Type (グローバル種別の選択)\]**​ ビューを開きます。
3. **\[Filter (検索条件)\]**​ 項目に「​`database`​」と入力し、​**\[Database Config (データベース設定)\]**​ を選択して ​**\[OK\]**​ をクリックします。
4. **\[Database Config (データベース設定)\]**​ ウィンドウの ​**\[Connection (接続)\]**​ 項目で ​**\[Generic Connection (汎用接続)\]**​ を選択します。
5. **\[Configure (設定)\]**​ をクリックし、必要な JDBC ドライバーを追加して、次のいずれかを選択します。  
    
    - **Use local file (ローカルファイルを使用)**​  
        ローカルファイルを使用してライブラリをインストールします。
    - **Add Maven dependency (Maven 連動関係を追加)**​  
        Maven 連動関係をインストールしてプロジェクトに追加します。
6. **\[URL\]**​ を ​`jdbc:h2:file:/tmp/datasenseDBand`​、​**\[Driver class name (ドライバークラス名)\]**​ を ​`org.h2.Driver`​ に設定します。
7. **\[Test Connection (接続をテスト)\]**​ をクリックして、データベースとの接続を検証します。
8. **\[OK\]**​ をクリックします。

次のスクリーンショットは、Studio の設定を示しています。

![汎用接続のグローバル設定](/mulesoft/current/ja-jp/db-connector/1.14/_images/database-generic-connection.png)

Figure 4. 汎用接続の設定

XML エディターでは、この設定は次のように記述されます。

```xml
<db:config name="Database_Config">
    <db:generic-connection driverClassName="org.h2.Driver"
    url="jdbc:h2:file:/tmp/datasenseDB"/>
</db:config>
```

## [](#microsoft-sql-server-接続の設定)Microsoft SQL Server 接続の設定

Microsoft SQL Server データベースに接続するには、​**\[Microsoft SQL Server Connection (Microsoft SQL Server 接続)\]**​ 項目種別を使用します。

次の例は、Anypoint Studio で接続を設定する方法を示しています。

1. Studio で、​**\[Global Elements (グローバル要素)\]**​ ビューに移動します。
2. **\[Create (作成)\]**​ をクリックして、​**\[Choose Global Type (グローバル種別の選択)\]**​ ビューを開きます。
3. **\[Filter (検索条件)\]**​ 項目に「​`database`​」と入力し、​**\[Database Config (データベース設定)\]**​ を選択して ​**\[OK\]**​ をクリックします。
4. **\[Database Config (データベース設定)\]**​ ウィンドウの ​**\[Connection (接続)\]**​ 項目で ​**\[Microsoft SQL Server Connection (Microsoft SQL Server 接続)\]**​ を選択します。
5. **\[Configure (設定)\]**​ をクリックし、必要な Microsoft SQL Server ドライバーを追加して、次のいずれかを選択します。  
    
    - **Add recommended library (推奨されるライブラリを追加)**​  
        推奨されるライブラリをインストールします。
    - **Use local file (ローカルファイルを使用)**​  
        ローカルファイルを使用してライブラリをインストールします。
    - **Add Maven dependency (Maven 連動関係を追加)**​  
        Maven 連動関係をインストールしてプロジェクトに追加します。
6. **\[Host (ホスト)\]**​ を ​`0.0.0.0`​、​**\[Port (ポート)\]**​ を ​`553`​、​**\[User (ユーザー)\]**​ を ​`Max`​、​**\[Password (パスワード)\]**​ を ​`password`​、​**\[Database name (データベース名)\]**​ を ​`microsoftDB`​ に設定します。
7. **\[Transactions (トランザクション)\]**​ タブで、必要に応じて、データベースに接続するときのトランザクション分離 (XA トランザクション) を指定します。
8. **\[Advanced (詳細)\]**​ タブで、必要に応じて接続プーリングおよび再接続情報 (再接続戦略を含む) を指定します。
9. **\[Test Connection (接続をテスト)\]**​ をクリックして、Mule がデータベースに接続できることを確認します。
10. **\[OK\]**​ をクリックします。

次のスクリーンショットは、Studio の設定を示しています。

![Microsoft SQL Server 接続のグローバル設定](/mulesoft/current/ja-jp/db-connector/1.14/_images/database-mssql-connection.png)

Figure 5. Microsoft SQL Server 接続の設定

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

## [](#mysql-データベース接続の設定)MySQL データベース接続の設定

MySQL データベースに接続するには、​**\[MySQL Connection (MySQL 接続)\]**​ 項目種別を使用します。

次の例は、Anypoint Studio で接続を設定する方法を示しています。

1. Studio で、​**\[Global Elements (グローバル要素)\]**​ ビューに移動します。
2. **\[Create (作成)\]**​ をクリックして、​**\[Choose Global Type (グローバル種別の選択)\]**​ ビューを開きます。
3. **\[Filter (検索条件)\]**​ 項目に「​`database`​」と入力し、​**\[Database Config (データベース設定)\]**​ を選択して ​**\[OK\]**​ をクリックします。
4. **\[Database Config (データベース設定)\]**​ ウィンドウの ​**\[Connection (接続)\]**​ 項目で ​**\[MySQL Connection (MySQL 接続)\]**​ を選択します。
5. **\[Configure (設定)\]**​ をクリックし、必要な MySQL JDBC ドライバーを追加して、次のいずれかを選択します。  
    
    - **Add recommended library (推奨されるライブラリを追加)**​  
        推奨されるライブラリをインストールします。
    - **Use local file (ローカルファイルを使用)**​  
        ローカルファイルを使用してライブラリをインストールします。
    - **Add Maven dependency (Maven 連動関係を追加)**​  
        Maven 連動関係をインストールしてプロジェクトに追加します。
6. **\[Host (ホスト)\]**​ を ​`0.0.0.0`​、​**\[Port (ポート)\]**​ を ​`3306`​、​**\[User (ユーザー)\]**​ を ​`Max`​、​**\[Password (パスワード)\]**​ を ​`password`​、​**\[Database (データベース)\]**​ を ​`someSchema`​ に設定します。
7. **\[Transactions (トランザクション)\]**​ タブで、必要に応じて、データベースに接続するときのトランザクション分離 (XA トランザクション) を指定します。
8. **\[Advanced (詳細)\]**​ タブで、必要に応じて接続プーリングおよび再接続情報 (再接続戦略を含む) を指定します。
9. **\[Test Connection (接続をテスト)\]**​ をクリックして、Mule がデータベースに接続できることを確認します。
10. **\[OK\]**​ をクリックします。

次のスクリーンショットは、Studio の設定を示しています。

![MySQL 接続のグローバル設定](/mulesoft/current/ja-jp/db-connector/1.14/_images/database-mysql-connection.png)

Figure 6. MySQL 接続の設定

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

## [](#oracle-接続の設定)Oracle 接続の設定

Oracle データベースに接続するには、​**\[Oracle Connection (Oracle 接続)\]**​ 項目種別を使用します。

次の例は、Anypoint Studio で接続を設定する方法を示しています。

1. Studio で、​**\[Global Elements (グローバル要素)\]**​ ビューに移動します。
2. **\[Create (作成)\]**​ をクリックして、​**\[Choose Global Type (グローバル種別の選択)\]**​ ビューを開きます。
3. **\[Filter (検索条件)\]**​ 項目に「​`database`​」と入力し、​**\[Database Config (データベース設定)\]**​ を選択して ​**\[OK\]**​ をクリックします。
4. **\[Database Config (データベース設定)\]**​ ウィンドウの ​**\[Connection (接続)\]**​ 項目で ​**\[Oracle Connection (Oracle 接続)\]**​ を選択します。
5. **\[Configure (設定)\]**​ をクリックし、必要な Oracle JDBC ドライバーを追加して、次のいずれかを選択します。  
    
    - **Use local file (ローカルファイルを使用)**​  
        ローカルファイルを使用してライブラリをインストールします。
    - **Add Maven dependency (Maven 連動関係を追加)**​  
        Maven 連動関係をインストールしてプロジェクトに追加します。
6. **\[Host (ホスト)\]**​ を ​`192.168.99.100`​、​**\[Port (ポート)\]**​ を ​`1521`​、​**\[User (ユーザー)\]**​ を ​`system`​、​**\[Password (パスワード)\]**​ を ​`oracle`​、​**\[Instance (インスタンス)\]**​ を ​`xe`​ に設定します。
7. **\[Transactions (トランザクション)\]**​ タブで、必要に応じて、データベースに接続するときのトランザクション分離 (XA トランザクション) を指定します。
8. **\[Advanced (詳細)\]**​ タブで、必要に応じて接続プーリングおよび再接続情報 (再接続戦略を含む) を指定します。
9. **\[Test Connection (接続をテスト)\]**​ をクリックして、Mule がデータベースに接続できることを確認します。
10. **\[OK\]**​ をクリックします。

次のスクリーンショットは、Studio の設定を示しています。

![Oracle 接続のグローバル設定](/mulesoft/current/ja-jp/db-connector/1.14/_images/database-oracle-connection.png)

Figure 7. Oracle 接続の設定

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

## [](#jdbc-ドライバーの設定)JDBC ドライバーの設定

接続を設定したら、JDBC ドライバーを追加します。次の例は、MySQL データベースのドライバーを追加する方法を示しています。

1. Studio で、次のいずれかのオプションを使用してドライバーを追加します。
    
    - **\[Database Config (データベース設定)\]**​ ウィンドウで ​**\[Configure (設定)\]**​ をクリックし、​**\[Add Maven dependency (Maven 連動関係を追加)\]**​ を選択して、連動関係を選択します。
        
        ![Maven 連動関係の選択](/mulesoft/current/ja-jp/db-connector/1.14/_images/database-dependency.png)
        
        Figure 8. Maven 連動関係の選択
    - 連動関係をプロジェクトの ​`pom.xml`​ ファイルに直接追加します。
        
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

## [](#接続プールの設定)接続プールの設定

接続の確立には、コネクタ、リレーショナルデータベース管理システム (RDBMS) ネットワーク、および処理オーバーヘッドの点でコストがかかります。Database Connector ではプーリングプロファイルを使用して接続プールをビルドできます。これは、コネクタで必要な操作を実行するために使用できる確立済みの接続のグループです。これを使用すると、コネクタで新しい接続を毎回確立する必要はありません。

アプリケーションのグローバル要素で ​**\[Pooling profile (プーリングプロファイル)\]**​ 項目を設定する場合は、​**\[Test connection on checkout (チェックアウト時に接続をテスト)\]**​ 項目をオフにして接続プーリングでのコネクタのパフォーマンスを向上します。この項目をデフォルト (​`TRUE`​) として選択したままにしていると、接続がプールからチェックアウトされるたびに、接続プールでデータベースに対する接続確認が実行されるため、各操作の完了までにかかる時間が増加します。

すべての接続種別で ​**\[Pooling profile (プーリングプロファイル)\]**​ 項目の設定が受け入れられます。JDBC では、プーリングはデータソースレベルで実行されるため、プーリングを有効にするには、グローバルデータソースを設定する必要があります。

次の例は、​**\[Test connection on checkout (チェックアウト時に接続をテスト)\]**​ 項目を ​`FALSE`​ に設定して Oracle データベース接続用のプーリングプロファイルを設定する方法を示しています。

1. **\[Database Config (データベース設定)\]**​ ウィンドウの ​**\[Advanced (詳細)\]**​ タブの ​**\[Pooling profile (プーリングプロファイル)\]**​ で ​**\[Edit inline (インライン編集)\]**​ を選択します。
2. 次の項目を設定します。
    
    - **Max pool size (最大プールサイズ)**​: `30`
    - **Min pool size (最小プールサイズ)**​: `4`
    - **Acquire Increment (取得増分)**​: `1`
    - **Prepared statement cache size (プリペアードステートメントのキャッシュサイズ)**​ ​`5`
    - **Max wait (最大待機)**​: `0`
    - **Max wait unit (最大待機単位)**​: `SECONDS (Default)`
    - **Max idle time (最大アイドル時間)**​ ​`60`
    - **Max statements (最大ステートメント)**​ ​`0`

1. **\[Test connection on checkout (チェックアウト時に接続をテスト)\]**​ をオフにします。  
    これにより、この項目は ​`FALSE`​ として設定されます。
2. **\[Column types (列の型)\]**​ で、​**\[Edit inline (インライン編集)\]**​ を選択します。
3. (​**+**​) プラス記号をクリックして、列の型を追加します。
4. **\[Column Type (列の型)\]**​ ウィンドウで ​**\[Id\]**​ を ​`2003`​、​**\[Type name (型名)\]**​ を ​`1000`​ に設定し、​**\[Finish (完了)\]**​ をクリックします。
5. ステップ 5 を繰り返します。
6. 新しい列型を追加するには、​**\[Id\]**​ を ​`2002`​、​**\[Type name (型名)\]**​ を ​`PHONE_NUMBER_ARRAY`​ に設定し、​**\[Finish (完了)\]**​ をクリックします。

次のスクリーンショットは、Studio の設定を示しています。

![「Pooling Profile (プーリングプロファイル)」 項目の設定](/mulesoft/current/ja-jp/db-connector/1.14/_images/database-pooling-configuration.png)

Figure 9. プーリングプロファイルの設定

XML エディターでは、​`<db:pooling-profile>`​ および ​`testConnectionOnCheckout="false`​ の設定は次のように記述されます。

```xml
<db:config name="dbConfig">
		<db:oracle-connection host="localhost" user="myuser" password="mypass" serviceName="orclpdb1">
			<db:pooling-profile minPoolSize="4" maxPoolSize="30" testConnectionOnCheckout="false" acquireIncrement="1" maxWait="0" maxWaitUnit="SECONDS" preparedStatementCacheSize="5"/>
			<db:column-types>
				<db:column-type id="2003" typeName="PHONE_NUMBER" />
				<db:column-type id="2002" typeName="PHONE_NUMBER_ARRAY" />
			</db:column-types>
		</db:oracle-connection>
	</db:config>
```

## [](#tns-名を使用した-oracle-接続の設定)TNS 名を使用した Oracle 接続の設定

次の例は、​`tnsnames.ora`​ ファイルを使用する Oracle データベースに接続する ​**\[Generic Connection (汎用接続)\]**​ 項目を設定する方法を示しています。 ファイアウォールで Mule Runtime Engine をデータベースから分離している場合、TNS 接続で ​`ENABLE=BROKEN`​ パラメーターを使用してキープアライブ接続を有効にします。 キープアライブ接続を設定しない場合、非アクティブタイマーの期限切れにより接続のトラフィックがドロップする可能性があります。

1. Studio で、​**\[Global Elements (グローバル要素)\]**​ ビューに移動します。
2. **\[Create (作成)\]**​ をクリックして、​**\[Choose Global Type (グローバル種別の選択)\]**​ ビューを開きます。
3. **\[Filter (検索条件)\]**​ 項目に「​`database`​」と入力し、​**\[Database Config (データベース設定)\]**​ を選択して ​**\[OK\]**​ をクリックします。
4. **\[Database Config (データベース設定)\]**​ ウィンドウの ​**\[Connection (接続)\]**​ 項目で ​**\[Generic Connection (汎用接続)\]**​ を選択します。
5. **\[Configure (設定)\]**​ をクリックし、必要な JDBC ドライバーを追加して、次のいずれかを選択します。  
    
    - **Use local file (ローカルファイルを使用)**​  
        ローカルファイルを使用してライブラリをインストールします。
    - **Add Maven dependency (Maven 連動関係を追加)**​  
        Maven 連動関係をインストールしてプロジェクトに追加します。
6. 接続の ​**\[URL\]**​ を ​`jdbc:oracle:thin:${oracle.user}/${oracle.password}@(DESCRIPTION=(ENABLE=BROKEN)(FAILOVER=ON)(ADDRESS_LIST=(ADDRESS=(PROTOCOL=TCP)(HOST=${oracle.host1})(PORT=${oracle.port}))(ADDRESS=(PROTOCOL=TCP)(HOST=${oracle.host2})(PORT=${oracle.port})))(CONNECT_DATA=(SERVICE_NAME=${oracle.service})))`​ に設定します。
7. **\[Driver class name (ドライバークラス名)\]**​ を ​`oracle.jdbc.driver.OracleDriver`​ に設定します。
8. **\[Test Connection (接続をテスト)\]**​ をクリックして、データベースとの接続を検証します。
9. **\[OK\]**​ をクリックします。

次のスクリーンショットは、Studio の設定を示しています。

![TNS 設定を使用した Oracle データベース](/mulesoft/current/ja-jp/db-connector/1.14/_images/database-oracle-tns.png)

Figure 10. TNS 設定を使用した Oracle

XML エディターでは、この設定は次のように記述されます。

```xml
<db:config name="Database_Config">
    <db:generic-connection driverClassName="oracle.jdbc.driver.OracleDriver"
    url="jdbc:oracle:thin:${oracle.user}/${oracle.password}@(DESCRIPTION=(ENABLE=BROKEN)(FAILOVER=ON)(ADDRESS_LIST=(ADDRESS=(PROTOCOL=TCP)(HOST=${oracle.host1})(PORT=${oracle.port}))(ADDRESS=(PROTOCOL=TCP)(HOST=${oracle.host2})(PORT=${oracle.port}))(CONNECT_DATA=(SERVICE_NAME=${oracle.service})))` and *Driver class name* to `oracle.jdbc.driver.OracleDriver"/>
</db:config>
```

## [](#キャッシュクエリテンプレートサイズを設定する)キャッシュクエリテンプレートサイズを設定する

次の例は、接続の ​**\[Cache Query Template Size (キャッシュクエリテンプレートサイズ)\]**​ 項目を設定する方法を示しています。

1. Studio で \[Database Global Configuration (データベースグローバル設定)\] ウィンドウを開きます。
2. **\[Advanced (詳細)\]**​ タブを選択します。
3. **\[Cache Query Template Size (キャッシュクエリテンプレートサイズ)\]**​ 項目を目的の値に設定します。

![50 に設定された \[Cache Query Template Size (キャッシュクエリテンプレートサイズ)\] 項目](_images/database-cachequery.png)

## [](#関連情報)関連情報

- [Database Connector リファレンス](https://docs.mulesoft.com/jp/db-connector/1.14/database-documentation)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)