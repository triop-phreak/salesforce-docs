---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 95ffd6351dfcd883bda24c822c60c12499b8937653771f76e2a737b288b42160
title: Salesforce Marketing Cloud Connector 4.0
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/salesforce-marketing-cloud-connector/4.0/index.md
canonical_url: https://docs.mulesoft.com/jp/salesforce-marketing-cloud-connector/4.0/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 57e897be4037c5e4873f0e1def41a219117b57837d419c31594a982f6d60ef75
description: MuleSoft Documentation Site
products:
  - Salesforce Marketing Cloud Connector
release: "4.0"
latest: false
---
# Salesforce Marketing Cloud Connector 4.0

Salesforce Marketing Cloud 用 Anypoint Connector (Marketing Cloud Connector) を使用すると、Marketing Cloud API Web サービス (現在は Marketing Cloud API といい、Salesforce Marketing Cloud ともいいます) に接続できます。このコネクタは、Salesforce Marketing Cloud の機能を利用した便利な操作を公開します。

リリースノート: [Salesforce Marketing Cloud Connector リリースノート](https://docs.mulesoft.com/jp/release-notes/connector/salesforce-mktg-connector-release-notes-mule-4)​  
Exchange: [Salesforce Marketing Cloud Connector](https://www.mulesoft.com/exchange/com.mulesoft.connectors/mule-sfdc-marketing-cloud-connector/)

## [](#始める前に)始める前に

この情報を使用するには、Salesforce Marketing、Mule Runtime Engine (Mule)、Anypoint Connector、Anypoint Studio、Mule の概念、Mule フローの要素、グローバル要素に精通している必要があります。

対象リソースへの接続をテストするには、ログイン情報が必要です。

ソフトウェアの要件および互換性情報については、「コネクタリリースノート」を参照してください。

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

Salesforce Marketing Cloud Connector の一般的なユースケースを次に挙げます。

- **顧客インサイト**
    
    顧客の購買傾向、ライフスタイル、サブスクリプションなどの顧客の完全な統一ビューを取得して、顧客のジャーニーに継続的にリアルタイムで適応します。
- **パーソナライズ**
    
    SAP、Oracle E-Business Suite、NetSuite、Workday などの外部システムのバックオフィスデータと統合することで、パーソナライズされ、対象を絞り込んだメールキャンペーンを作成します。
- **マーケティングオートメーション**
    
    ビジネスプロセスを自動化することで時間を節約しながら、顧客とエンゲージします。たとえば、顧客への今後のメールをスケジュールできます。

これらのユースケースの例については、​[「Salesforce Marketing Cloud Connector の例」](https://docs.mulesoft.com/jp/salesforce-marketing-cloud-connector/4.0/salesforce-mktg-connector-examples)​を参照してください。

## [](#pom-ファイル情報)POM ファイル情報

```xml
<dependency>
  <groupId>com.mulesoft.connectors</groupId>
  <artifactId>mule-sfdc-marketing-cloud-connector</artifactId>
  <version>x.x.x</version>
  <classifier>mule-plugin</classifier>
</dependency>
```

`x.x.x`​ を使用しているコネクタに対応するバージョンに置き換えます。最新の ​`pom.xml`​ ファイル情報を取得する手順は、次のとおりです。

1. [Anypoint Exchange](https://www.mulesoft.com/exchange/)​ に移動します。
2. Exchange で、​**\[Login (ログイン)\]**​ をクリックし、Anypoint Platform のユーザー名とパスワードを指定します。
3. Exchange で、「​`<connector-name>`​」を検索します。
4. コネクタを選択します。
5. 画面の右上付近にある ​**\[Dependency Snippets (連動関係スニペット)\]**​ をクリックします。

## [](#このコネクタの新機能)このコネクタの新機能

このコネクタバージョンには、2.x バージョンと同じ操作がありますが、それらの一部は異なる方法でグループ化されています。また、このコネクタでは FuelSDK も使用されなくなりました。代わりに SOAP 要求自体が実行されます。

## [](#studio-プロジェクトでコネクタを追加して設定する)Studio プロジェクトでコネクタを追加して設定する

Studio プロジェクトでコネクタを追加する手順は、次のとおりです。

1. Studio で Mule プロジェクトを作成します。
2. \[Mule Palette (Mule パレット)\] ビューで、​**\[(X) Search in Exchange ((X) Exchange 内を検索)\]**​ をクリックします。
3. **\[Add Modules to Project (モジュールをプロジェクトに追加)\]**​ で、検索項目に「marketing」と入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ で、このコネクタの名前をクリックします。
5. **\[Add (追加)\]**​ をクリックします。
6. **\[Finish (完了)\]**​ をクリックします。

### [](#studio-でコネクタを設定する)Studio でコネクタを設定する

1. コネクタを Studio キャンバスにドラッグします。
2. コネクタのグローバル要素を作成するには、次の項目を入力します。
    
    - 基本認証 (ユーザー名/パスワード):
        
        - **Username (ユーザー名)**​ - セッションの初期化に使用するユーザー名。
        - **Password (パスワード)**​ - ユーザーの認証に使用するパスワード。
        - **Service URL (サービス URL)**​ - コネクタからアクセスする Salesforce Marketing Cloud のサービスの URL。
            
            ![user-pass-config](/mulesoft/current/ja-jp/salesforce-marketing-cloud-connector/4.0/_images/salesforce-mktg-3-user-pass-config.png)
    - OAuth クライアントログイン情報認証の場合:
        
        - **Service URL (サービス URL)**​ - コネクタがアクセスする Salesforce Marketing Cloud サービスの URL。 ​**\* \*​Client Id (クライアント ID)** - インストール済みパッケージのクライアント ID。
        - **Client secret (クライアントシークレット)**​ - インストール済みパッケージのクライアントシークレット。
        - **Token url (トークン URL)**​ - アクセストークンを提供するエンドポイントの URL。
            
            ![user-pass-config](/mulesoft/current/ja-jp/salesforce-marketing-cloud-connector/4.0/_images/salesforce-mktg-3-oauth-client-credentials-config.png)

### [](#ユースケース-オブジェクトを作成する)ユースケース - オブジェクトを作成する

1. **\[File (ファイル)\]**​ > ​**\[New (新規)\]**​ > ​**\[Mule Project (Mule プロジェクト)\]**​ を選択して新しい Mule プロジェクトを作成します。
2. プロジェクトの名前を入力して、​**\[Finish (完了)\]**​ をクリックします。
3. pom.xml ファイルを開き、Mule Salesforce Marketing Connector の以下の連動関係を追加します。ここで、​`x.x.x`​ は現在のコネクタバージョンです。
    
    ```xml
    <dependency>
        <groupId>org.mule.connectors</groupId>
        <artifactId>mule-module-sfdc-marketing-cloud-connector</artifactId>
        <version>x.x.x</version>
        <classifier>mule-plugin</classifier>
    </dependency>
    ```
4. プロジェクトの構造内で移動して、​`src/main/app/smc-usecase-create-object.xml`​ をダブルクリックします。
5. \[Mule Palette (Mule パレット)\] ビューで ​**\[HTTP\]**​ コンポーネントを探します。
6. **Listener**​ 操作をキャンバスにドラッグします。
7. **\[Transform Message\]**​ コンポーネントを探して、​**\[Listener\]**​ の後にドラッグします。
8. **\[Salesforce Marketing Cloud\]**​ を探して、​**\[Create entities\]**​ 操作を ​**\[Transform Message\]**​ の後にドラッグします。
9. フローに ​**\[Transform Message\]**​ コンポーネントを ​**\[Create\]**​ の後に追加します。
10. **\[Listener\]**​ コンポーネントをダブルクリックします。
    
    ![HTTP リスナーコンポーネント](/mulesoft/current/ja-jp/salesforce-marketing-cloud-connector/4.0/_images/salesforce-mktg-3-http-listener-config.png)
11. **\[Connector configuration (コネクタ設定)\]**​ 項目の横にある​![プラスボタン](/mulesoft/current/ja-jp/salesforce-marketing-cloud-connector/4.0/_images/salesforce-mktg-as-plus-button.png)​をクリックします。
12. **\[Host (ホスト)\]**​ に「localhost」、​**\[Port (ポート)\]**​ に「​`8081`​」を指定して、​**\[OK\]**​ をクリックします。
13. **\[Path (パス)\]**​ に「​`/create`​」を指定します。
14. **\[Create (作成)\]**​ をダブルクリックします。
    
    ![SMC Create の設定](/mulesoft/current/ja-jp/salesforce-marketing-cloud-connector/4.0/_images/salesforce-mktg-3-smc-create-config.png)
15. \[Connector configuration (コネクタ設定)\] の横にある​![プラスボタン](/mulesoft/current/ja-jp/salesforce-marketing-cloud-connector/4.0/_images/salesforce-mktg-as-plus-button.png)​をクリックします。
    
    ![SMC user-pass の設定](/mulesoft/current/ja-jp/salesforce-marketing-cloud-connector/4.0/_images/salesforce-mktg-3-user-pass-config.png)
16. 必須項目に組織のログイン情報を指定して、​**\[OK\]**​ をクリックします。
17. **\[Object type (オブジェクト種別)\]**​ ドロップダウンから、\[​`List`​ (リスト)\] を選択します。
18. **\[Transform Message\]**​ (フローの ​**\[Create\]**​ の左側) をダブルクリックして、以下のとおり設定します。
    
    ![前のメッセージの変換](/mulesoft/current/ja-jp/salesforce-marketing-cloud-connector/4.0/_images/salesforce-mktg-3-transform-before-config.png)
19. **\[Transform Message\]**​ (フローの ​**\[Create\]**​ の右側) をダブルクリックして、以下のとおり設定します。
    
    ![後のメッセージの変換](/mulesoft/current/ja-jp/salesforce-marketing-cloud-connector/4.0/_images/salesforce-mktg-3-transform-after-config.png)
20. アプリケーションをデプロイします。
21. REST クライアントを使用して、POST 要求に ​`listName=testlist`​ のパラメーターペイロードを指定し、​`x-www-form-urlencoded to localhost:8081/create`​ に対して実行します。
    
    例: `curl -d listName=MyName-Test localhost:8081/create`​。
22. インスタンスに移動してリストが作成されたことを確認します。

Upload や Delete などの他のコネクタ操作についても同様のフローを使用できますが、Salesforce Marketing Cloud でオブジェクト種別を作成するオブジェクトの名前に変更し、必要に応じて Transform Message コンポーネントの項目をマップし直す必要があります。

### [](#ユースケース-xml)ユースケース: XML

各自のコードをアプリケーションの XML 表現と比較します。

```xml
<?xml version="1.0" encoding="UTF-8"?>
<mule xmlns:sfdc-marketing-cloud="http://www.mulesoft.org/schema/mule/sfdc-marketing-cloud"
xmlns:ee="http://www.mulesoft.org/schema/mule/ee/core"
xmlns:http="http://www.mulesoft.org/schema/mule/http"
xmlns="http://www.mulesoft.org/schema/mule/core"
xmlns:doc="http://www.mulesoft.org/schema/mule/documentation"
xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
xsi:schemaLocation="
http://www.mulesoft.org/schema/mule/http
http://www.mulesoft.org/schema/mule/http/current/mule-http.xsd
http://www.mulesoft.org/schema/mule/ee/core
http://www.mulesoft.org/schema/mule/ee/core/current/mule-ee.xsd
http://www.mulesoft.org/schema/mule/core
http://www.mulesoft.org/schema/mule/core/current/mule.xsd
http://www.mulesoft.org/schema/mule/http
http://www.mulesoft.org/schema/mule/http/current/mule-http.xsd
http://www.mulesoft.org/schema/mule/ee/core
http://www.mulesoft.org/schema/mule/ee/core/current/mule-ee.xsd
http://www.mulesoft.org/schema/mule/sfdc-marketing-cloud
http://www.mulesoft.org/schema/mule/sfdc-marketing-cloud/current/mule-sfdc-marketing-cloud.xsd">
	<configuration-properties file="mule-app.properties" />
	<http:listener-config name="HTTP_Listener_config" doc:name="HTTP Listener config">
		<http:listener-connection host="localhost" port="8081" />
	</http:listener-config>

	<sfdc-marketing-cloud:config
    name="Salesforce_Marketing_Cloud_Config"
    doc:name="Salesforce Marketing Cloud Config" >
		<sfdc-marketing-cloud:basic-connection
      username="${config.username}"
      password="${config.password}"
      serviceUrl="${config.endpoint}" />
	</sfdc-marketing-cloud:config>
	<flow name="smc-usecase-create-objectFlow">
		<http:listener doc:name="Listener"
      config-ref="HTTP_Listener_config"
      path="/create"/>
		<ee:transform doc:name="Transform Message" >
			<ee:message >
				<ee:set-payload ><![CDATA[%dw 2.0
output application/java
---
[{
	ListName: payload.listName
}]]]></ee:set-payload>
			</ee:message>
		</ee:transform>
		<sfdc-marketing-cloud:create
      doc:name="Create"
      config-ref="Salesforce_Marketing_Cloud_Config"
      objectType="List"/>
		<ee:transform doc:name="Transform Message">
			<ee:message >
				<ee:set-payload ><![CDATA[%dw 2.0
output application/json
---
payload]]></ee:set-payload>
			</ee:message>
		</ee:transform>
	</flow>
</mule>
```

## [](#既知の問題と制限事項)既知の問題と制限事項

Salesforce Marketing Cloud Connector には、次のような場合を含めて、いくつか制限があります。

- 複雑な項目内でサブクラスの操作
- 階層から項目の取得
- Automation オブジェクトを返すための試行。

### [](#複雑な項目内のサブクラスの操作)複雑な項目内のサブクラスの操作

Salesforce Marketing Cloud の一定のオブジェクトには基本クラスに属する複雑な項目があります (Recurrence 項目など)。DataSense では基本クラスに固有の項目しか表示できません。

基本クラスのサブクラスに属する他の項目を使用するには、Transform Message コンポーネントに目的の項目を手動で追加します。サブクラスを使用することを Salesforce Marketing Cloud に知らせ、追加した項目を認識させるために、このサブクラスの名前を値とする文字列型の concreteClassType という項目を追加する必要があります。

この手順を詳述した例については、​[「複雑な項目にサブクラスをデータ型として指定」](#providing-subclass)​を参照してください。

### [](#retrieve-操作の制限)Retrieve 操作の制限

Retrieve 操作では、SQL クエリのようなやり方でレコードを取得できます。Retrieve 操作を使用する場合、Salesforce Marketing Cloud によって階層内の項目の取得が妨げられます。たとえば、Subscriber オブジェクトの構造は複雑です。

![Subscriber の構造](/mulesoft/current/ja-jp/salesforce-marketing-cloud-connector/4.0/_images/salesforce-mktg-as-subscriber-structure.png)

API では、​`EmailAddress`​ や ​`SubscriberKey`​ といった第 1 レベルの項目のみ照会でき、​`Attributes.Name`​ のような項目は照会できません。

`Retrieve`​ 操作では、データを照会するための検索条件がサポートされます。ただし、検索条件の動作は SQL 検索条件とは異なります。たとえば、​`WHERE 1=1`​ などの句は SQL では動作しますが、Salesforce Marketing Cloud では API でサポートされないため、エラーになります。この例では、等号の左にあるオペランドは Salesforce データエクステンション (SFDE) の有効なプロパティである必要があります。

`WHERE 1=1`​ 句を使用して要求を実行すると、検索条件でプロパティが想定されます。次の要求に変換されます。

`<Filter xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:type="SimpleFilterPart"> <Property>1</Property> <SimpleOperator>equals</SimpleOperator> <Value>1</Value> </Filter>`​。

応答は次のようになります。

​\`<OverallStatus>Error: The Filter Property '1' is not a retrievable property.</OverallStatus>\`​。

クエリの結果を絞り込む場合、WHERE 句でサポートされるのは次の演算子のみです。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">演算子</th>
<th class="tableblock halign-left valign-top">Salesforce Marketing API の同等の演算子</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">=</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">equals</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">&lt;&gt;</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">notEquals</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">&gt;</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">greaterThan</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">&gt;=</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">greaterThanOrEqual</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">&lt;</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">lessThan</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">⇐</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">lessThanOrEqual</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">like</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">like</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">このコネクタは、ネイティブの Salesforce OQL ではなく DSQL クエリ構文を使用し、Salesforce サーバーに SQL クエリをそのまま送信しません。代わりに、クエリを解析して XML オブジェクトに変換してからクエリを送信します。このため、上記の表に含まれない検索条件や、TOP(x)、LIMIT、OFFSET、ALIAS、JOIN などの SQL 構文機能はサポートされません。詳細は、 <a href="https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieverequest.html#properties">『Salesforce API ガイド』</a>​を参照してください。</td></tr></tbody></table>

### [](#automation-オブジェクトが含まれるサーバー側の結果)Automation オブジェクトが含まれるサーバー側の結果

Automation オブジェクトが含まれるサーバー側の結果によって例外がスローされます。Automation オブジェクトで操作 (Create や Delete など) を実行すると、返された結果に実行した Automation オブジェクトの構造が含まれます。サーバーは Automation オブジェクトに isPlatformObject という追加項目も返しますが、WSDL で認識されません。

この問題を回避するには、どの操作でも Automation オブジェクトを直接非同期に使用します。操作が非同期の場合は、操作で即時に ​`Operation Queued`​ (操作をキューに追加済み) という応答を受信します。

詳細は、​[「非同期操作」](#asynchronous-operations)​を参照してください。

## [](#一般的なユースケース)一般的なユースケース

次の一般的なユースケースでは、Salesforce Marketing Cloud Connector 操作を使用します。

- `Configure action`​ 操作 - Marketing Cloud API SOAP Web サービスに接続した状態で、\[Action (アクション)\] パラメーターの値として \[Create (作成)\]、\[Delete (削除)\]、\[Update (更新)\] を指定した Configure メソッドをコールする。
- `Create entities`​ 操作 - Marketing Cloud API Web サーバーに新しいオブジェクトを作成する。
- `Delete objects`​ 操作 - Marketing Cloud API Web サーバーの既存のオブジェクトを削除する。
- `Perform operation`​ - Marketing Cloud API SOAP Web サービスに接続した状態で、\[Action (アクション)\] パラメーターの値として \[GetMaxCount (最大数を取得)\]、\[Start (開始)\]、\[Stop (停止)\] を指定した Perform メソッドをコールする。
- `Retrieve entities`​ 操作 - SQL クエリのような方法で Marketing Cloud API Web サーバーからオブジェクトを取得する。
- `Schedule start`​ 操作 - Marketing Cloud API SOAP Web サービスに接続した状態で、\[Action (アクション)\] パラメーターの値として \[Start (開始)\] を指定した Schedule メソッドをコールする。
- `Update entities`​ 操作 - Marketing Cloud API Web サーバーの既存のオブジェクトを更新する。
- `Upsert entities`​ 操作 - オブジェクトがまだ存在しない場合は Marketing Cloud API Web サーバーにオブジェクトを作成し、サーバーに既存のオブジェクトが存在する場合は更新する。

### [](#プロキシの追加)プロキシの追加

プロキシサーバーを使用するには、設定の ​**\[Advanced (詳細)\]**​ タブで次の設定プロパティを設定します。

![Schedule Start の自動化](/mulesoft/current/ja-jp/salesforce-marketing-cloud-connector/4.0/_images/salesforce-mktg-3-proxy.png)

### [](#providing-subclass)複雑な項目にサブクラスをデータ型として指定

サブスクライバーのリストに毎分メールを送信する既存の自動化をスケジュールするとします。このためには、フロー変数を使用して、スケジュール参照をコネクタに追加します。

![Schedule Start の自動化](/mulesoft/current/ja-jp/salesforce-marketing-cloud-connector/4.0/_images/salesforce-mktg-3-schedule-start-automation.png)

**\[ScheduleDefinition\]**​ の ​**\[Recurrence (繰り返し)\]**​ 項目を使用して、メールの送信間隔などの情報を提供します。​**\[Recurrence (繰り返し)\]**​ 項目は、構造のない複雑な項目です。

Recurrence の代わりに MinutelyRecurrence を指定するには、次の作業を行います。

- MinutelyRecurrence クラスに属する項目を手動で追加する。
- 値がサブクラスの名前である文字列型の concreteClassType という項目を追加する。

この例の ScheduleDefinition のマッピングは次のようになります。

![スケジュールの定義](/mulesoft/current/ja-jp/salesforce-marketing-cloud-connector/4.0/_images/salesforce-mktg-3-schedule-definition-transform-config.png)

このマップに ​`minuteInterval`​ という項目がありますが、この項目は ​`MinutelyRecurrence`​ という Recurrence のサブクラスに属しています。

コネクタで MinutelyRecurrence オブジェクトを使用するには、concreteClassType 項目を追加し、値に ​`MinutelyRecurrence`​ を指定する必要もあります。

### [](#asynchronous-operations)非同期操作

大半の操作はデフォルトで同期的に行われ、コネクタが操作の結果を待機します。Marketing Cloud API の操作に関する詳細は、Salesforce Marketing Cloud のメソッドのドキュメントを参照してください。

操作が非同期で行われるよう指定するには、操作の Options パラメーターを使用します。

次の例では、ペイロードに提供される Automation オブジェクトのリストを作成します。操作で Automation オブジェクトを直接処理すると、未知の項目が存在した場合に例外がスローされるため、この例では CreateOptions パラメーターを使用して非同期でコールを実行します。この例では、​`vars`​ という変数に CreateOptions 値が指定されています。

![Create の自動化](/mulesoft/current/ja-jp/salesforce-marketing-cloud-connector/4.0/_images/salesforce-mktg-3-create-automation-config.png)

vars の CreateOptions のこのマッピングは次のようになります。

- requestType 項目がコールの種別 (SYNCHRONOUS または ASYNCHRONOUS) を判断します。
- conversationID 項目が非同期コールに一意の ID を割り当てます。

conversationID、callsInConversation、sequenceCode 項目を使用して、非同期コールをグループ化できます。たとえば、サーバーに対して 5 つの非同期コールを実行順序を指定して同時に実行するとします。次の手順を実行します。

1. 同じ conversationID を各コールに割り当てる。
2. callsInConversation 項目を 5 に設定する。
3. sequenceCode 項目を使用してコールの順序を指定します。

次の例では、コールが 1 回であるため、callsInConversation と sequenceCode に 1 の値を渡します。

![CreateOptions](/mulesoft/current/ja-jp/salesforce-marketing-cloud-connector/4.0/_images/salesforce-mktg-as-create-automation-options.png)

Options パラメーターにはこの例で示したもの以外にも機能があります。詳細は、Salesforce Marketing Cloud オブジェクトのドキュメントを参照してください。

## [](#関連情報)関連情報

- [Salesforce Get Started with the SOAP Web Services API (Salesforce の SOAP Web サービス API の使用開始)](https://developer.salesforce.com/docs/atlas.en-us.mc-apis.meta/mc-apis/getting_started_developers_and_the_exacttarget_api.htm)
- [Salesforce API Integration (Salesforce API インテグレーション)](https://developer.salesforce.com/docs/atlas.en-us.mc-app-development.meta/mc-app-development/api-integration.htm)​。
- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)