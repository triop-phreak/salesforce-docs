---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bad2864ed5fd4fbbbe36b9125e0dad6c67757751a8365592834a53ff64479764
title: SAP SuccessFactors Connector 3.2
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/sap-successfactors-connector/3.2/index.md
canonical_url: https://docs.mulesoft.com/jp/sap-successfactors-connector/3.2/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 00910ff79ac325f79048550d4e7886e52ad40e779d35a060dd2ea9a3036ba909
description: MuleSoft Documentation Site
products:
  - SAP SuccessFactors Connector
release: "3.2"
latest: false
---
# SAP SuccessFactors Connector 3.2

SAP SuccessFactors 用 Anypoint Connector (SuccessFactors Connector) では、SuccessFactors によって公開されている OData API を使用してエンティティをクエリ、作成、更新、削除できます。

このコネクタでは、次の操作を実行できます。

- エンティティを作成、更新、削除する
- 単一エンティティの取得または複数エンティティのクエリを行う

ソフトウェアの要件および互換性については、​[『SAP SuccessFactors Connector リリースノート』](https://docs.mulesoft.com/jp/release-notes/connector/sap-successfactors-connector-release-notes-mule-4)​を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- SAP SuccessFactors
- Mule Runtime Engine (Mule)
- Anypoint Connector
- Anypoint Studio の基礎

このコネクタを使用するには、以下が必要です。

- 開発者アカウントまたは他の有効な SAP SuccessFactors インスタンス
- MuleSoft Enterprise ライセンス

## [](#サポートされている操作)サポートされている操作

SuccessFactors Connector では、次のアウトバウンド操作がサポートされています。

- Create Entity
- Delete Entity
- Get Entity by ID
- Query
- Update
- Update Entity
- Upsert Entity

## [](#studio-プロジェクトへのコネクタの追加)Studio プロジェクトへのコネクタの追加

Anypoint Studio には、Studio プロジェクトにコネクタを追加する 2 つの方法があります。Studio タスクバーの Exchange ボタンから追加するか、\[Mule Palette (Mule パレット)\] ビューから追加します。

### [](#exchange-を使用してコネクタを追加する)Exchange を使用してコネクタを追加する

1. Studio で Mule プロジェクトを作成します。
2. Studio タスクバーの左上にある Exchange アイコン ​**(X)**​ をクリックします。
3. Exchange で、​**\[Login (ログイン)\]**​ をクリックし、Anypoint Platform のユーザー名とパスワードを指定します。
4. Exchange で、「​`success`​」を検索します。
5. コネクタを選択して ​**\[Add to project (プロジェクトに追加)\]**​ をクリックします。
6. 画面の指示に従ってコネクタをインストールします。

### [](#studio-でコネクタに追加する)Studio でコネクタに追加する

1. Studio で Mule プロジェクトを作成します。
2. \[Mule Palette (Mule パレット)\] ビューで、​**\[(X) Search in Exchange ((X) Exchange 内を検索)\]**​ をクリックします。
3. **\[Add Modules to Project (モジュールをプロジェクトに追加)\]**​ で、検索項目に「​`success`​」と入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ で、このコネクタの名前をクリックします。
5. **\[Add (追加)\]**​ をクリックします。
6. **\[Finish (完了)\]**​ をクリックします。

## [](#successfactors-connector-のグローバル要素を設定する)SuccessFactors Connector のグローバル要素を設定する

Mule アプリケーションで SuccessFactors Connector を使用するには、アプリケーションで必要な任意の数の SuccessFactors Connector インスタンスで使用できるグローバル SuccessFactors 設定要素を設定します。

1. キャンバスの下部にある ​**\[Global Elements (グローバル要素)\]**​ タブをクリックします。
2. \[Global Configuration Elements (グローバル設定要素)\] 画面で ​**\[Create (作成)\]**​ をクリックして ​**\[Choose Global Type (グローバル種別の選択)\]**​ ウィンドウを開きます。
    
    ![「Global Element Configuration (グローバル要素設定)」 ウィザード](/mulesoft/current/ja-jp/sap-successfactors-connector/3.2/_images/sap-successfactors-global-config-wizard.png)
3. **\[Choose Global Type (グローバル種別の選択)\]**​ ウィンドウで、次の操作を実行します。
    
    1. **\[Connector Configuration (コネクタ設定)\]**​ を展開します。
    2. **\[SuccessFactors Connector Config (SuccessFactors Connector 設定)\]**​ を選択します。
    3. **\[OK\]**​ をクリックします。
        
        \[Basic Connection (基本接続)\] の次の設定ダイアログウィンドウが表示されます。
        
        ![「Basic Connection (基本接続)」 画面](/mulesoft/current/ja-jp/sap-successfactors-connector/3.2/_images/sap-successfactors-basic-config.png)
4. 次のプロパティを設定します。
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">パラメーター</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Company ID (会社 ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">会社 ID。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">User Name (ユーザー名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続するためのユーザー名。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Password (パスワード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続するためのパスワード。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Data Center’s Endpoint URL (データセンターのエンドポイント URL)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuccessFactors Web API URL。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enable Session Reuse (セッション再利用を有効化)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セッションが存続します。</p></td>
</tr>
</tbody>
</table>
    
    注意:
    
    - 上記の \[Basic configuration (基本設定)\] 画面のプレースホルダー値は、プロジェクトの ​`src/main/resources`​ フォルダーの設定ファイル ​`mule-artifact.properties`​ を参照します。
    - ログイン情報をグローバル設定プロパティに入力するか、それらの値を含む設定ファイルを参照することができます。
    - メンテナンスの簡略化とプロジェクトの再利用性の向上のために、設定ファイルを使用するのが最善です。これらの値を別個のファイルに保存しておくと、アクセスログイン情報が異なるさまざまな環境にデプロイする必要がある場合に便利です。
5. **\[OK\]**​ をクリックして、グローバルコネクタ設定を保存します。

## [](#ユースケース-studio-でセットアップおよび実行する)ユースケース: Studio でセットアップおよび実行する

1. Anypoint Studio で、​**\[File (ファイル)\] > \[New (新規)\] > \[Mule Project (Mule プロジェクト)\]**​ をクリックします。
2. プロジェクト名を指定して、​**\[Finish (完了)\]**​ をクリックします。
3. `http`​ を検索し、HTTP Connector をキャンバスにドラッグします。
4. \[Connector Configuration (コネクタ設定)\] の横にある緑のプラス記号をクリックし、メニューで ​**\[OK\]**​ をクリックしてデフォルト値を受け入れます。
5. SuccessFactors Connector の操作をキャンバスにドラッグします。
6. \[Connector Configuration (コネクタ設定)\] の横にある緑のプラスをクリックし、アクセスログイン情報を指定します。
7. 認証の接続戦略をクリックします。
8. 次のプロパティを設定します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">パラメーター</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Company ID (会社 ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">会社 ID。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">User Name (ユーザー名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続するためのユーザー名。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Password (パスワード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続するためのパスワード。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Data Center’s Endpoint URL (データセンターのエンドポイント URL)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuccessFactors Web API URL。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enable Session Reuse (セッション再利用を有効化)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セッションが存続します。</p></td>
</tr>
</tbody>
</table>

\+ . **\[OK\]**​ をクリックします。

## [](#フローの実行方法)フローの実行方法

1. Package Explorer で、プロジェクトの名前を右クリックし、​**\[Run As (別のユーザーとして実行)\] > \[Mule Application (Mule アプリケーション)\]**​ をクリックします。
2. アプリケーションの起動時にコンソールを確認します。エラーが発生していない場合、次のようなメッセージが表示されます。

```text
************************************************************
INFO  2019-07-14 22:12:42,003 [main] org.mule.module.launcher.DeploymentDirectoryWatcher:
++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
+ Mule is up and kicking (every 5000ms)                    +
++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
INFO  2019-07-14 22:12:42,006 [main] org.mule.module.launcher.StartupSummaryDeploymentListener:
**********************************************************
*  - - + DOMAIN + - -               * - - + STATUS + - - *
**********************************************************
* default                           * DEPLOYED           *
**********************************************************

************************************************************************
* - - + APPLICATION + - -   * - - + DOMAIN + - -  * - - + STATUS + - - *
************************************************************************
* myapp                     * default             * DEPLOYED           *
************************************************************************
```

## [](#例-successfactors)例: SuccessFactors

この例では、SuccessFactors Connector の使用について説明します。

このデモプロジェクトを構築して実行するには、以下が必要です。

- Mule 4.1.1 以降の Anypoint Studio。
- SuccessFactors Connector v3.0.0 以降。
- OData API 要求を送信するための SuccessFactors ログイン情報。

### [](#フローのテスト方法)フローのテスト方法

1. Anypoint Studio の ​**\[File (ファイル)\]**​ メニューで、デモプロジェクトをワークスペースにインポートします。
2. `/src/main/app/mule-app.properties`​ ファイルで基本ログイン情報を指定します。
3. Studio でプロジェクトを実行します。
4. ブラウザーで ​`localhost:8081`​ と入力し、デモの選択メニューにアクセスします。
5. 必要に応じて、次のパラメーターを設定できます。
    
    - **Connection Timeout (接続タイムアウト)**​  
        サーバーに初めて接続するときのタイムアウト。 ​**Read Timeout (読み取りタイムアウト)**​  
        サーバーからのデータの読み取りを待機するときのタイムアウト。

`http://localhost:8081`​ の選択メニューを使用して、フローをテストできます。

## [](#ユースケース-successfactors-の操作)ユースケース: SuccessFactors の操作

![Studio 7 の操作フロー](/mulesoft/current/ja-jp/sap-successfactors-connector/3.2/_images/sap-successfactors-ops-1.png)

![Studio 7 の操作フロー](/mulesoft/current/ja-jp/sap-successfactors-connector/3.2/_images/sap-successfactors-ops-2.png)

```xml
<?xml version="1.0" encoding="UTF-8"?>

<mule xmlns:ee="http://www.mulesoft.org/schema/mule/ee/core"
xmlns:successfactors="http://www.mulesoft.org/schema/mule/successfactors"
xmlns:http="http://www.mulesoft.org/schema/mule/http"
xmlns="http://www.mulesoft.org/schema/mule/core"
xmlns:doc="http://www.mulesoft.org/schema/mule/documentation"
xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="
http://www.mulesoft.org/schema/mule/ee/core
http://www.mulesoft.org/schema/mule/ee/core/current/mule-ee.xsd
http://www.mulesoft.org/schema/mule/core
http://www.mulesoft.org/schema/mule/core/current/mule.xsd
http://www.mulesoft.org/schema/mule/http
http://www.mulesoft.org/schema/mule/http/current/mule-http.xsd
http://www.mulesoft.org/schema/mule/successfactors
http://www.mulesoft.org/schema/mule/successfactors/current/mule-successfactors.xsd">
  <http:listener-config name="HTTP_Listener_config" doc:name="HTTP Listener config" >
      <http:listener-connection host="0.0.0.0" port="8081" />
  </http:listener-config>
  <successfactors:config name="SuccessFactors_Configuration" doc:name="SuccessFactors Configuration" >
      <successfactors:basic-connection
              companyId="${config.companyId}"
              userName="${config.userName}"
              password="${config.password}"
              endpointUrl="${config.endpointUrl}"/>
      </successfactors:config>
      <configuration-properties file="automation-credentials.properties"/>

      <flow name="Query">
           <http:listener doc:name="Listener" config-ref="HTTP_Listener_config" path="/list"/>
           <successfactors:query entitySetName="VendorInfo" doc:name="Query"
	   config-ref="SuccessFactors_Configuration" />
           <ee:transform doc:name="Transform Message">
               <ee:message >
                   <ee:set-payload ><![CDATA[%dw 2.0
   output application/json
   ---
   payload]]></ee:set-payload>
               </ee:message>
           </ee:transform>
           <logger level="INFO" doc:name="Logger" message="#[payload]"/>
       </flow>

           <flow name="Create-Entry">
           <http:listener doc:name="Listener" config-ref="HTTP_Listener_config" path="/createVendor"/>
           <ee:transform doc:name="Transform Message">
               <ee:message >
                   <ee:set-payload ><![CDATA[%dw 2.0
   output application/java
   ---
   {
       vendorCode: "XYZ123ABC",
       effectiveStartDate: "2018-07-08T00:00:00"  as DateTime,
       effectiveStatus: "I"
   }]]></ee:set-payload>
               </ee:message>
           </ee:transform>
           <successfactors:create-entity doc:name="Create entity"
	   config-ref="SuccessFactors_Configuration" entitySetName="VendorInfo"/>
           <ee:transform doc:name="Transform Message" >
               <ee:message >
                   <ee:set-payload ><![CDATA[%dw 2.0
   output application/json
   ---
   payload]]></ee:set-payload>
               </ee:message>
           </ee:transform>
           <logger level="INFO" doc:name="Logger" message="#[payload]"/>
       </flow>

           <flow name="Get-Entity-by-Id">
           <http:listener doc:name="Listener" config-ref="HTTP_Listener_config" path="/getById"/>
           <ee:transform doc:name="Transform Message">
               <ee:message>
                   <ee:set-payload><![CDATA[%dw 2.0
   output application/java
   ---
   {
   	effectiveStartDate: attributes.queryParams.effectiveStartDate as DateTime,
   	vendorCode: attributes.queryParams.vendorCode
   }]]></ee:set-payload>
               </ee:message>
           </ee:transform>
   		<successfactors:get-entity-by-id entitySetName="VendorInfo" doc:name="Get entity by id"
		config-ref="SuccessFactors_Configuration" />
           <ee:transform doc:name="Transform Message">
               <ee:message >
                   <ee:set-payload ><![CDATA[%dw 2.0
   output application/json
   ---
   payload]]></ee:set-payload>
               </ee:message>
           </ee:transform>
           <logger level="INFO" doc:name="Logger" message="#[payload]"/>
       </flow>

       <flow name="Delete-Entry">
           <http:listener doc:name="Listener" config-ref="HTTP_Listener_config" path="/deleteVendor"/>
           <ee:transform doc:name="Transform Message">
               <ee:message >
                   <ee:set-payload ><![CDATA[%dw 2.0
   output application/java
   ---
   {
       effectiveStartDate: attributes.queryParams.effectiveStartDate as DateTime,
       vendorCode: attributes.queryParams.vendorCode as String
   }]]></ee:set-payload>
               </ee:message>
           </ee:transform>
           <successfactors:delete-entity entitySetName="VendorInfo" doc:name="Delete entity"
	   config-ref="SuccessFactors_Configuration" />
           <ee:transform doc:name="Transform Message">
               <ee:message >
                   <ee:set-payload ><![CDATA[%dw 2.0
   output application/json
   ---
   payload]]></ee:set-payload>
               </ee:message>
           </ee:transform>
           <logger level="INFO" doc:name="Logger" message="#[payload]"/>
       </flow>
</mule>
```

## [](#検索条件としてクエリを使用する)検索条件としてクエリを使用する

1. Anypoint Studio の ​**\[Filter (検索条件)\]**​ 項目で、​**\[Query (クエリ)\]**​ 値を使用します。これにより、独自の検索条件を作成できます。
2. **\[Value (値)\]**​ 項目で、 [「ODATA URI Conventions (ODATA URI 変換)」](https://www.odata.org/documentation/odata-version-2-0/uri-conventions/)​サイトの項目 4.5 で説明されている形式を使用して検索条件オプションを入力します。  
    クエリに ​**\[Entity set name (エンティティセット名)\]**​ を追加する必要はありません。リストから選択する必要があります。

例:

- `startswith(username, 'Mule') eq true`
- `startswith(username, 'JA') eq true or endswith(username, 'n3') eq true`
- `username eq 'Mike'`

\[Query (クエリ)\] の値は ​**\[Filter (検索条件)\]**​ 項目にのみ使用されます。コネクタによって実際のクエリが作成されます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Exchange の SuccessFactors Connector](https://www.mulesoft.com/exchange/com.mulesoft.connectors/mule-sap-successfactors-connector/)
- [SuccessFactors HCM スイートサイト](https://help.sap.com/viewer/p/SAP_SUCCESSFACTORS_HCM_SUITE)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)