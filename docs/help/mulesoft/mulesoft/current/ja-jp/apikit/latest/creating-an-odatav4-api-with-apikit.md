---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8b37979c7cd71d57a90abaae69849e95838850c92de51c785c1702b26dfe598a
title: OData V4 API の構築、実装、テスト
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/apikit/latest/creating-an-odatav4-api-with-apikit.md
canonical_url: https://docs.mulesoft.com/jp/apikit/latest/creating-an-odatav4-api-with-apikit
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a4235ecc50e8da840f23e640ae44aefcd63dff8536223dc3c664ea010fc23303
description: MuleSoft Documentation Site
products:
  - APIkit
release: 4.x
latest: true
---
# OData V4 API の構築、実装、テスト

HTTP ベースのデータサービスを使用して、​[OData MySQL サンプル](#apikit-for-odata-4-implementation-example)​で MySQL データベースを照会できます。

## [](#始める前に)始める前に

APIkit で OData REST API を作成および使用するには、次のソフトウェアをインストールする必要があります。

- OData プラグイン
- Mule Runtime Engine 4.3.0 以降
- Anypoint Studio 7.9.0 以降

さらに、[OData 4 実装サンプル](https://github.com/mulesoft/docs-apikit/raw/refs/heads/v4.x/examples/apikit-odata4-example.zip)をダウンロードして、`apikit-odata4-example.jar` ファイルを展開する必要があります。

## [](#apikit-for-odata-を使用した-odata-v4-api-のスキャフォールディング)APIkit for OData を使用した OData V4 API のスキャフォールディング

1. Studio で、​**\[File (ファイル)\]**​ > ​**\[New (新規)\]**​ > ​**\[Mule Project (Mule プロジェクト)\]**​ を選択します。
2. **\[Project Name (プロジェクト名)\]**​ 項目で、Mule プロジェクトの名前を入力します。
3. **\[Finish (完了)\]**​ をクリックします。
4. `src/main/resources/api`​ で、​`.csdl.xml`​ 拡張子の付いた新しいファイルを作成します。  
    
    例: `odata-metadata.csdl.xml`​。
    
    ```xml
    <?xml version="1.0" encoding="UTF-8"?>
    <edmx:Edmx Version="4.0" xmlns:edmx="http://docs.oasis-open.org/odata/ns/edmx">
      <edmx:DataServices>
        <Schema xmlns="http://docs.oasis-open.org/odata/ns/edm" Namespace="odata4.namespace">
          <EntityType Name="Customers"> (1)
            <Key> (2)
              <PropertyRef Name="CustomerID" />
            </Key>
            <Property Name="CompanyName" Type="Edm.String" MaxLength="40" Unicode="false" />
            <Property Name="ContactName" Type="Edm.String" MaxLength="30" Unicode="false" />
            <Property Name="ContactTitle" Type="Edm.String" MaxLength="30" Unicode="false" />
            <Property Name="CustomerID" Type="Edm.String" Nullable="false" MaxLength="5" Unicode="false" />
            <NavigationProperty Name="Orders" Type="Collection(odata4.namespace.Orders)"/>
          </EntityType>
          <EntityType Name="Orders">
            <Key>
              <PropertyRef Name="OrderID" />
              <PropertyRef Name="ShipName" />
            </Key>
            <Property Name="Freight" Type="Edm.Decimal" Precision="19" Scale="4" />
            <Property Name="OrderDate" Type="Edm.DateTimeOffset" Unicode="false" />
            <Property Name="OrderID" Type="Edm.Int32" Nullable="false" Unicode="false" />
            <Property Name="CustomerID" Type="Edm.String" MaxLength="5"/>
            <Property Name="Price" Type="Edm.Single" Unicode="false" />
            <Property Name="Priority" Type="Edm.Int16" Unicode="false" />
            <Property Name="ShipAddress" Type="Edm.String" MaxLength="60" Unicode="false" />
            <Property Name="ShipName" Type="Edm.String" Nullable="false" MaxLength="40" Unicode="false" />
            <NavigationProperty Name="Customer" Type="odata4.namespace.Customers">
            	<ReferentialConstraint Property="CustomerID" ReferencedProperty="CustomerID" />
            </NavigationProperty>
          </EntityType>
          <EntityContainer Name="OData4EntityContainer"> (3)
            <EntitySet Name="Customers" EntityType="odata4.namespace.Customers"> (4)
            	<NavigationPropertyBinding Path="Orders" Target="Orders"/>
            </EntitySet>
            <EntitySet Name="Orders" EntityType="odata4.namespace.Orders"/>
          </EntityContainer>
        </Schema>
      </edmx:DataServices>
    </edmx:Edmx>
    ```
    
    <table>
<tbody><tr>
<td><i class="conum" data-value="1"></i><b>1</b></td>
<td><code>EntityType</code>​ は、種別とそのプロパティを定義します。</td>
</tr>
<tr>
<td><i class="conum" data-value="2"></i><b>2</b></td>
<td><code>key</code>​ は、どのプロパティまたはプロパティのセットがエンティティのキーであるかを定義します。
<div class="paragraph">
<p>たとえば、エンティティセット ​<code>Orders</code>​ は、2 つのキー ​<code>OrderID</code>​ と ​<code>ShipName</code>​ で構成されます。</p>
</div></td>
</tr>
<tr>
<td><i class="conum" data-value="3"></i><b>3</b></td>
<td><code>EntityContainer</code>​ は、公開エンティティのセットを定義します。
<div class="paragraph">
<p>この例では、​<code>Orders</code>​ と ​<code>Customers</code>​ です。</p>
</div></td>
</tr>
<tr>
<td><i class="conum" data-value="4"></i><b>4</b></td>
<td><code>EntitySet</code>​ には名前と EntityType が含まれます。
<div class="paragraph">
<p>それらを ​<code>schema</code>​ 名前空間で定義する必要があります。</p>
</div></td>
</tr>
</tbody></table>
5. **Package Explorer**​ で、​`odata-metadata.csdl.xml`​ ファイルを右クリックし、​**\[Generate Mule OData 4 API (Mule OData 4 API を生成)\]**​ を選択します。
    
    ![\[Generate Mule OData 4 API (Mule OData 4 API を生成)\] オプションへのパスが強調表示されています](_images/generate-odata-v4-api.png)
6. APIkit は、​`.csdl.xml`​ メタデータファイルに基づいて対応するフローを生成します。
    
    ![\`csdl.xml\` メタデータファイルから作成された 3 つのフローが強調表示されています。](/mulesoft/current/ja-jp/apikit/latest/_images/generated-odata-4-flow.png)
    
    <table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>メッセージを受信し、操作を正しいハンドラーに転送するメインフロー。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td>各エンティティの ​<code>GET</code>​、​<code>PUT</code>​、​<code>POST</code>​、​<code>DELETE</code>​ 操作を含む 5 つのフロー。</td></tr><tr><td><i class="conum" data-value="3"></i><b>3</b></td><td>エンティティのコレクションを取得する ​<code>GET</code>​ 操作を含むフロー。</td></tr></tbody></table>

## [](#odata-システムクエリオプションの処理)OData システムクエリオプションの処理

各 ​**On Entity Request**​ および ​**On Entity Collection Request**​ リスナー内で、各 OData クエリオプション (​`$select`​、​`$orderby`​、​`$count`​ など) にマップする ​`systemQueryOptions`​ 属性にアクセスできます。たとえば、​`$select`​ 値にアクセスするには、次の式を使用します。

```none
#[attributes.odataRequestAttributes.systemQueryOptions.select]
```

![\[Output (出力)\] タブで、属性の下の Mule メッセージ内の \[odataRequestAttributes\] が強調表示されています](_images/odata-query-option-attributes.png)

## [](#apikit-for-odata-4-実装例)APIkit for OData 4 実装例

1. 完全な [apikit-odata4-example](https://github.com/mulesoft/docs-apikit/raw/refs/heads/v4.x/examples/apikit-odata4-example.zip) をダウンロードして、`apikit-odata4-example.jar` ファイルを展開します。
2. ダウンロードしたサンプルを Studio にインポートします。
3. src/main/resources/example.sql ファイル内の SQL ステートメントを実行して、MySQL データベースにデータベース、テーブル、およびテストデータを作成します。
4. Studio でアプリケーションを実行します。

Studio がアプリケーションをデプロイしたら、次のクエリの例を使用して OData サービスを照会できます。

### [](#get-要求の例)GET 要求の例

要求

```curl
curl --location --request GET 'localhost:8081/api/Customers('BLAUS')'
```

応答

```JSON
{
  "@odata.context": "http://localhost:8081/api/$metadata#Customers/$entity",
  "CompanyName": "Blauer See Delikatessen",
  "ContactName": "Hanna Moos",
  "ContactTitle": "Sales Representative",
  "CustomerID": "BLAUS"
}
```

#### [](#複合キーを含む-get-要求の例)複合キーを含む GET 要求の例

要求

```curl
curl --location --request GET 'localhost:8081/api/Orders(OrderID=10315,ShipName='Island Trading')
```

応答

```JSON
{
  "@odata.context": "http://localhost:8081/api/$metadata#Orders/$entity",
  "Freight": 41.76,
  "OrderDate": "1996-09-26T00:00:00Z",
  "OrderID": "10315",
  "Price": null,
  "Priority": 1,
  "ShipAddress": "Garden house Crowther Way",
  "ShipName": "Island Trading"
}
```

### [](#作成の例)作成の例

この例では、クライアントは新しいエンティティを作成するための 1 つまたは複数のキーを提供します。

顧客の要求の POST

```curl
curl --location --request POST 'http://localhost:8081/api/Customers' \
--header 'Content-Type: application/json' \
--data-raw '{
   "CompanyName": "Mulesoft",
   "ContactName": "Customer 123",
   "CustomerID": "NW123"
}'
```

注文の POST

```curl
curl --location --request POST 'http://localhost:8081/api/Orders' \
--header 'Content-Type: application/json' \
--data-raw '{
   "Freight": 32.38,
   "OrderID": 100000,
   "ShipAddress": "Unknown St. 123",
   "ShipName": "Order 100000"
}'
```

### [](#更新の例)更新の例

OData V4 は提供された項目のみを変更するため、PATCH を使用してエンティティを更新することをお勧めします。

PATCH

```curl
curl --location --request PATCH 'http://localhost:8081/api/Customers('\''BOTTM'\'')' \
--header 'Content-Type: application/json' \
--data-raw '{
   "ContactName": "James Bottom"
}'
```

```curl
curl --location --request PATCH 'http://localhost:8081/api/Orders(OrderID=10251,ShipName='\''Victuailles en stock'\'')' \
--header 'Content-Type: application/json' \
--data-raw '{
   "ShipAddress": "Unknown Av. 1234"
}'
```

OData V4 はエンティティ全体を新しいエンティティに置き換えるため、PUT を使用してエンティティを更新することをお勧めしません。これは、データが失われる可能性があるためです。

PUT

```curl
curl --location --request PUT 'http://localhost:8081/api/Customers('\''LONEP'\'')' \
--header 'Content-Type: application/json' \
--data-raw '{
   "CompanyName": "New Lonesome Pine Restaurant",
   "ContactName": "Fran C. Wilson",
   "CustomerID": "LONEP"
}'
```

```curl
curl --location --request PUT 'http://localhost:8081/api/Orders(OrderID=11056,ShipName='\''Eastern Connection'\'')' \
--header 'Content-Type: application/json' \
--data-raw '{
   "Freight": 27.52,
   "OrderDate": "1998-05-28T00:00:00",
   "OrderID": 11056,
   "Priority": 2,
   "ShipAddress": "45 King George",
   "ShipName": "Eastern Connection"
}'
```

### [](#削除の例)削除の例

エンティティを削除する例を次に示します。

DELETE

```curl
curl --location --request DELETE 'http://localhost:8081/api/Customers('\''NW123'\'')'
```

```curl
curl --location --request DELETE 'http://localhost:8081/api/Orders(OrderID=11056,ShipName='\''Eastern Connection'\'')'
```

### [](#apikit-for-odata-4-のクライアント側ページネーション)APIkit for OData 4 のクライアント側ページネーション

HTTP クエリパラメーター ​`$skip`​ と ​`$top`​ を使用してページを要求するようにクライアントを設定できます。

- `$top`​ システムクエリパラメーターでは、コレクションから返される項目の数を制限する負以外の整数 ​_n_​ を指定します。
- `$skip`​ システムクエリパラメーターでは、照会されたコレクションの最初の ​_n_​ 項目を結果から除外する負以外の整数 ​_n_​ を指定します。

次に例を示します。

```curl
curl -X GET ‘localhost:8081/api/Customers?$skip=1&$top=5’
```

2 番目の位置から始まる 5 件のレコードを返します。

### [](#apikit-for-odata-4-のサーバー側ページネーション)APIkit for OData 4 のサーバー側ページネーション

サーバー側ページネーションにより、クライアント側ページネーションから取得されたデータ要求のサブセットを、固定値の ​`pageSize`​ パラメーターを使用して制御できます。応答データセットを個別のページに分割することで、データの読みやすさを改善します。サーバーは、ページサイズを定義します。このページサイズは、サーバーが要求で返す最大レコード数です。

#### [](#odata-4-でのサーバー側ページネーション)OData 4 でのサーバー側ページネーション

OData は、​`@odata.nextLink`​ を定義することで、応答には要求されたエンティティコレクションのサブセットのみが含まれていることを示します。そのため、​`@odata.nextLink`​ には、クライアントが要求したコレクションの次のサブセットを取得できるようにする URL が含まれます。この URL には、次のページが開始されるサーバーを示す ​`$skiptoken`​ パラメーターが含まれます。

#### [](#apikit-for-odata-4-のサーバー側ページネーションの実装)APIkit for OData 4 のサーバー側ページネーションの実装

Anypoint Studio の ​**\[Responses (応答)\]**​ タブで ​`<apikit-odata:request-entity-collection-listener>`​ を使用して一連の項目を定義することで、サーバー側ページネーションを実装できます。

![\[Entity Collection Request (エンティティコレクション要求)\] タブで pageSize が ${service.orders.pageSize} に設定されています](_images/pagesize.png)

`pageSize`​ に値を入力すると、APIkit は項目の XML 表現を作成します。

```xml
<apikit-odata:request-entity-collection-listener config-ref="odata-metadata-config" path="/Orders" method="GET" >
        <apikit-odata:collection-success-response >
            <apikit-odata:entity-collection-success-response pageSize="${service.orders.pageSize}"/>
        </apikit-odata:collection-success-response>
    <apikit-odata:request-entity-collection-listener>
```

#### [](#サーバー側ページネーションのページサイズまたはトークン項目)サーバー側ページネーションのページサイズまたはトークン項目

`ページサイズ`​は、​`request-entity-collection`​ リスナーが各要求で取得できる最大レコード数を表します。 数値によるページネーションを使用できない場合は、開発者が対応するフローでページネーションを生成できるように、​`[Token (トークン)] 項目`​でトークンを設定します。 APIkit for OData では、このトークン値が ​`@odata.nextLink`​ URL の ​`$skiptoken=<Token_Value>`​ クエリパラメーターに含まれています。

## [](#関連情報)関連情報

- [APIkit for OData v4 Module リファレンス](https://docs.mulesoft.com/jp/apikit/latest/apikit-odatav4-extension-reference)
- [エラー処理リファレンス](https://docs.mulesoft.com/jp/apikit/latest/apikit-odatav4-error-handling-reference)
- [Deploy to CloudHub](https://docs.mulesoft.com/cloudhub/deploying-to-cloudhub)