---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 93dad2ad14ae07f49c05fef019d793b1ba9bd71622d126e85c58746d46517a01
title: Anypoint Studio を使用した Commerce Cloud B2C Shop Connector 2.0 の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/commerce-cloud-shop-api-connector/2.0/shop-api-connector-studio.md
canonical_url: https://docs.mulesoft.com/jp/commerce-cloud-shop-api-connector/2.0/shop-api-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ff68b87c8d8d5502f5e1a67eb78489c066cdbe858dbdda60cdd22c37efa070d5
description: MuleSoft Documentation Site
products:
  - Salesforce Commerce Cloud B2C Shop API Connector
release: "2.0"
latest: false
---
# Anypoint Studio を使用した Commerce Cloud B2C Shop Connector 2.0 の設定

Anypoint Studio (Studio) エディターは、Mule アプリケーション、プロパティ、および設定ファイルの設計と更新に役立ちます。

Studio でコネクタを追加および設定する手順は、次のとおりです。

1. [Mule プロジェクトを作成します](#create-mule-project)​。
2. [コネクタを Mule プロジェクトに追加します](#add-connector-to-project)​。
3. [コネクタのフローの入力元を設定します](#configure-input-source)​。
4. [フローにコネクタの操作を追加します](#add-connector-operation)​。
5. [コネクタのグローバル要素を設定します](#configure-global-element)​。
6. [その他のコネクタ項目を設定します](#configure-other-fields)​。

[「アプリケーションログの表示」](#view-app-log)​で説明されているように、コネクタを実行するときに、アプリケーションログを表示して問題を確認できます。

Studio で初めてコネクタを設定する場合は、​[「Anypoint Studio を使用したコネクタの設定」](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)​を参照してください。 このトピックを参照した後、コネクタ項目についての詳細情報が必要な場合は、​[「Commerce Cloud B2C Shop コネクタリファレンス」](https://docs.mulesoft.com/jp/commerce-cloud-shop-api-connector/2.0/shop-api-connector-reference)​を参照してください。

## [](#始める前に)始める前に

連動関係エラーを回避するには、必要に応じて Maven ​`settings.xml`​ ファイルを更新します。詳細は、​[『Maven リファレンス』](https://docs.mulesoft.com/mule-runtime/latest/maven-reference)​を参照してください (すでに参照している場合は無視してください)。

## [](#create-mule-project)Mule プロジェクトを作成する

Studio で、コネクタを追加および設定する新しい Mule プロジェクトを作成します。

1. Studio で、​**\[File (ファイル)\] > \[New (新規)\] > \[Mule Project (Mule プロジェクト)\]**​ を選択します。
2. Mule プロジェクトの名前を入力して、​**\[Finish (完了)\]**​ をクリックします。

## [](#add-connector-to-project)コネクタを Mule プロジェクトに追加する

Salesforce Commerce Cloud B2C Shop API 用 Anypoint Connector (B2C Shop Connector) を Mule プロジェクトに追加して、XML コードにコネクタの名前空間およびスキーマの場所を自動的に入力し、プロジェクトの ​`pom.xml`​ ファイルに必須の連動関係を追加します。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[(X) Search in Exchange ((X) Exchange 内を検索)\]**​ をクリックします。
2. **\[Add Modules to Project (モジュールをプロジェクトに追加)\]**​ で、検索項目に「​`commerce cloud b2c shop`​」と入力します。
3. **\[Available modules (使用可能なモジュール)\]**​ で \[Commerce Cloud B2C Shop Connector\] をクリックします。
4. **\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。

Studio でコネクタを Mule プロジェクトに追加しても、Studio ワークスペースの他のプロジェクトはそのコネクタを使用できません。

## [](#configure-input-source)ソースの設定

ソースは、指定された条件が満たされたときにフローを開始します。 次のソースのいずれかを Commerce Cloud B2C Shop コネクタで使用するように設定できます。

- **\[HTTP\] > \[Listener\]**​  
    設定されたホストとポートで要求を受信するたびにフローを開始する
- **Scheduler**​  
    時間ベースの条件が満たされたときにフローを開始する

たとえば、HTTP リスナーを設定する手順は、次のとおりです。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[HTTP\] > \[Listener\]**​ を選択します。
2. **\[Listener\]**​ を Studio キャンバスにドラッグします。
3. **\[Listener (リスナー)\]**​ 設定画面で、必要に応じて ​**\[Display Name (表示名)\]**​ 項目の値を変更します。
4. **\[Path (パス)\]**​ 項目の値を指定します。
5. **\[Connector configuration (コネクタ設定)\]**​ 項目の横にあるプラス記号 (​**+**​) をクリックして、アプリケーション内の HTTP の ​**Listener**​ のすべてのインスタンスで使用できるグローバル要素を設定します。
6. **\[General (一般)\]**​ タブで、コネクタの接続情報を指定します。
7. **\[TLS\]**​ タブで、必要に応じてコネクタの TLS 情報を指定します。TLS 設定の情報については、​[「TLS の設定」](https://docs.mulesoft.com/mule-runtime/latest/tls-configuration)​を参照してください。
8. **\[Advanced (詳細)\]**​ タブで、必要に応じて再接続戦略を含む再接続情報を指定します。再接続戦略についての詳細は、​[「再接続戦略」](https://docs.mulesoft.com/mule-runtime/latest/reconnection-strategy-about)​を参照してください。
9. **\[Test Connection (接続をテスト)\]**​ をクリックして、Mule が指定されたサーバーに接続できることを確認します。
10. **\[OK\]**​ をクリックします。

## [](#add-connector-operation)フローにコネクタの操作を追加する

フローにコネクタの操作を追加すると、そのコネクタで実行する特定の操作をすぐに定義できます。

B2C Shop コネクタの操作を追加する手順は、次のとおりです。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[Commerce Cloud B2C Shop Connector (Commerce Cloud B2C Shop コネクタ)\]**​ を選択し、目的の操作を選択します。
2. その操作を Studio キャンバスの入力元の右にドラッグします。
    
    ![shop connector add operation to flow](/mulesoft/current/ja-jp/commerce-cloud-shop-api-connector/2.0/_images/shop-connector-add-operation-to-flow.png)

## [](#configure-global-element)コネクタのグローバル要素を設定する

コネクタを設定する場合、アプリケーション内のそのコネクタのすべてのインスタンスで使用できるグローバル要素を設定することをお勧めします。 グローバル要素を設定するには、コネクタが対象 Commerce Cloud B2C Shop Connector システムにアクセスするために必要な認証ログイン情報を提供する必要があります。 Commerce Cloud B2C Shop Connector では、2 種類の接続プロバイダーがサポートされています。

1. Customer Auth Connection Provider (顧客認証接続プロバイダー)
2. OAuth2 Application Connection Provider (Oauth2 アプリケーション接続プロバイダー)

Commerce Cloud B2C Shop コネクタのグローバル要素を設定する手順は、次のとおりです。

1. Studio キャンバスでコネクタの名前を選択します。
2. 操作の設定画面で、​**\[Connector configuration (コネクタ設定)\]**​ 項目の横にあるプラス記号 (​**+**​) をクリックし、グローバル要素設定項目にアクセスします。
3. **\[General (一般)\]**​ タブで、接続を設定します。
    
    - [Customer Auth Connection Provider (顧客認証接続プロバイダー)](#ShopConfiguration_CustomersAuth)
    - [OAuth2 Application Connection Provider (Oauth2 アプリケーション接続プロバイダー)](#ShopConfiguration_Oauth2Application)

Unresolved include directive in modules/ROOT/pages/shop-api-connector-studio.adoc - include::connectors::partial$oauth2-description.adoc\[\]

\+ ANT スタイルのプロパティプレースホルダーを含む設定ファイルを参照するか (推奨)、グローバル設定プロパティに認証ログイン情報を入力できます。プロパティプレースホルダーを使用する利点とその設定方法については、​[「Anypoint Connector 設定」](https://docs.mulesoft.com/connectors/introduction/intro-connector-configuration-overview)​を参照してください。

\+ . **\[Advanced (詳細)\]**​ タブで、必要に応じて再接続戦略を含む再接続情報を指定します。

1. **\[Test Connection (接続をテスト)\]**​ をクリックして、Mule が指定されたサーバーに接続できることを確認します。
2. **\[OK\]**​ をクリックします。

### [](#get-shopper-jwt-token)Shopper JWT トークンの取得

Shopper JWT トークンを取得して ​[**\[Commerce Cloud B2C Shop Connector Customer Auth Config (Commerce Cloud B2C Shop Connector の顧客認証設定)\]**](#ShopConfiguration_CustomersAuth)​ で使用する手順は、次のとおりです。

1. **\[Global Element Properties (グローバル要素プロパティ)\]**​ 画面の ​**\[General (一般)\]**​ タブで、​**\[Commerce Cloud B2C Shop Connector Shopper Token (Commerce Cloud B2C Shop コネクタの Shopper トークン)\]**​ を選択して ​**\[OK\]**​ をクリックします。
2. 次のパラメーターを設定します。
    
    <table class="tableblock frame-all grid-all" style="width: 50%;">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目名</th>
<th class="tableblock halign-left valign-top">値</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Base URI (ベース URI)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パラメーターのベース URI。各インスタンスまたはテナントが独自のベース URI を取得します。</p></td>
</tr>
</tbody>
</table>
    
    ![shop connector shopper token config](/mulesoft/current/ja-jp/commerce-cloud-shop-api-connector/2.0/_images/shop-connector-shopper-token-config.jpg)

XML の設定は次のようになります。

```xml
    <commerce-cloud-shopper-api:shopper-token-config name="Commerce_Cloud_B2C_Shop_Connector_Shopper_token" doc:name="Commerce Cloud B2C Shop Connector Shopper token" doc:id="9edebcff-2328-4312-88eb-d8ab4dcbd7cd" >
        <commerce-cloud-shopper-api:shopper-token-connection baseUri="${shopper.baseUri}" />
    </commerce-cloud-shopper-api:shopper-token-config>
```

### [](#ShopConfiguration_CustomersAuth)顧客認証接続プロバイダー設定

**\[Commerce Cloud B2C Shop Connector Customer Auth Config (Commerce Cloud B2C Shop Connector の顧客認証設定)\]**​ で接続を設定する前に、​[Shopper JWT トークンを取得](#get-shopper-jwt-token)​する必要があります。

1. **\[Global Element Properties (グローバル要素プロパティ)\]**​ 画面の ​**\[General (一般)\]**​ タブで、​**\[Commerce Cloud B2C Shop Connector Customer Auth Config (Commerce Cloud B2C Shop コネクタの顧客認証設定)\]**​ を選択して ​**\[OK\]**​ をクリックします。
2. 次のパラメーターを設定します。
    
    <table class="tableblock frame-all grid-all" style="width: 50%;">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目名</th>
<th class="tableblock halign-left valign-top">値</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Base URI (ベース URI)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パラメーターのベース URI。各インスタンスまたはテナントには独自のベース URI があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Authorization (認証)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">認証パラメーターとして Commerce Cloud B2C Shopper JWT トークンを提供します。</p></td>
</tr>
</tbody>
</table>
    
    この例では、ベース URI をアプリケーションプロパティファイルに追加し、プレースホルダーを使用して参照します。
    
    ![shop connector customer auth config](/mulesoft/current/ja-jp/commerce-cloud-shop-api-connector/2.0/_images/shop-connector-customer-auth-config.jpg)
3. **\[Test Connection (接続をテスト)\]**​ をクリックして、設定を確認します。

XML の設定は次のようになります。

```xml
    <commerce-cloud-shopper-api:customer-auth-config name="Commerce_Cloud_Shopper_Connector_Customer_auth_config" doc:name="Commerce Cloud Shopper Connector Customer auth config" doc:id="3513fbf9-98ad-45a0-bd8e-5f01f1f340b2">
        <commerce-cloud-shopper-api:shopper-connection baseUri="${shopper.baseUri}" authorization="#[attributes.headers.Authorization]" />
    </commerce-cloud-shopper-api:customer-auth-config>
```

### [](#ShopConfiguration_Oauth2Application)OAuth2 Application Connection Provider (Oauth2 アプリケーション接続プロバイダー)

Unresolved include directive in modules/ROOT/pages/shop-api-connector-studio.adoc - include::connectors::partial$oauth2-description.adoc\[\]

1. **\[Global Element Properties (グローバル要素プロパティ)\]**​ 画面の ​**\[General (一般)\]**​ タブで、​**\[Commerce Cloud B2C Shop Connector Config (Commerce Cloud B2C Shop コネクタ設定)\]**​ を選択して ​**\[OK\]**​ をクリックします。
2. 次のパラメーターを設定します。
    
    <table class="tableblock frame-all grid-all" style="width: 50%;">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目名</th>
<th class="tableblock halign-left valign-top">値</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Base Uri (ベース URI)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アクセス API URL</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Client Id (クライアント ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Commerce Cloud で作成されたクライアントアカウントの ID</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Client Secret (クライアントシークレット)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Commerce Cloud で作成されたクライアントアカウントのシークレット</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Token url (トークン URL)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アクセストークン URL</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Scopes (スコープ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アクセスのスコープ</p></td>
</tr>
</tbody>
</table>
    
    ![OAuth 2.0 クライアントログイン情報接続の値が含まれた \[Commerce Cloud B2C Shop Connector Config (Commerce Cloud B2C Shop コネクタ設定)\]](_images/shop-connector-oauth2-config.jpg)
    
    この例では、ログイン情報をアプリケーションプロパティファイルに追加し、プレースホルダーを使用して参照します。
3. **\[Test Connection (接続をテスト)\]**​ をクリックして、設定を確認します。

OAuth 2.0 アプリケーション接続プロバイダー設定の XML コードは次のようになります。

```xml
   <commerce-cloud-shopper-api:config name="Commerce_Cloud_B2C_Shop_Connector_Config" doc:name="Commerce Cloud B2C Shop Connector Config" doc:id="b487e17a-b80a-4cf4-a2f3-d24d47690844" >
		<commerce-cloud-shopper-api:am-oauth2-connection baseUri="${shopper.baseUri}" >
			<commerce-cloud-shopper-api:oauth-client-credentials clientId="${shopper.clientId}" clientSecret="${shopper.clientSecret}" tokenUrl="${shopper.tokenUrl}" scopes="${shopper.scopes}" />
		</commerce-cloud-shopper-api:am-oauth2-connection>
	</commerce-cloud-shopper-api:config>
```

## [](#view-app-log)アプリケーションログの表示

問題を確認するため、アプリケーションログを次の方法で表示できます。

- アプリケーションを Anypoint Platform から実行している場合、アプリケーションログ出力は Anypoint Studio のコンソールウィンドウに表示されます。
- コマンドラインから Mule を使用してアプリケーションを実行している場合、アプリケーションログ出力は OS コンソールに表示されます。

アプリケーションのログファイル (​`log4j2.xml`​) でログファイルパスがカスタマイズされていない場合、デフォルトの場所 ​`MULE_HOME/logs/<app-name>.log`​ でアプリケーションログを表示することもできます。 ログパスは、アプリケーションログファイル ​`log4j2.xml`​ で設定できます。

## [](#configure-other-fields)その他のコネクタ項目の設定

グローバル要素と接続情報を設定したら、コネクタの他の項目を設定します。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [コネクタリファレンス](https://docs.mulesoft.com/jp/commerce-cloud-shop-api-connector/2.0/shop-api-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)