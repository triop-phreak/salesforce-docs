---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f6445a1fe9f9004dd55dcf98c911caa837cdd46f4f43f3ba9bb39eacad6f05ed
title: オブジェクトのマッピング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/retail/2.7/cim-mappings.md
canonical_url: https://docs.mulesoft.com/jp/retail/2.7/cim-mappings
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 42331217aa0d877983e9e1735c65a8719029f2b5c2ed907b7957d2fb3c06a4fe
description: MuleSoft Documentation Site
products:
  - Retail
release: "2.7"
latest: false
---
# オブジェクトのマッピング

## [](#顧客プロファイルの同期)顧客プロファイルの同期

### [](#ソース-種別のマッピング)ソース-種別のマッピング

次の表には、各システムの顧客または個人の表現が CIM 種別にどのようにマッピングされるのかがまとめられています。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">ソースシステム</th>
<th class="tableblock halign-left valign-top">ソース種別</th>
<th class="tableblock halign-left valign-top">CIM 種別</th>
<th class="tableblock halign-left valign-top">マッピングのメモ</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2C Commerce</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Customer Profile (顧客プロファイル)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Individual (個人)Customer (顧客)</p>
<p class="tableblock">Contact Address (取引先責任者住所)</p>
<p class="tableblock">Contact Email (取引先責任者メール)</p>
<p class="tableblock">Contact Phone (取引先責任者電話)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 つの B2C 顧客プロファイルは、複数の CIM オブジェクトにマッピングされます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="3"><p class="tableblock">B2B Commerce
Sales Cloud
Service Cloud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Person Account (個人取引先)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Individual (個人)</p>
<p class="tableblock">CustomerContactAddress</p>
<p class="tableblock">Contact Email (取引先責任者メール)</p>
<p class="tableblock">Contact Phone (取引先責任者電話)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">個人取引先は、レコードタイプとして表され、取引先および取引先責任者にマッピングされます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account (取引先)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">OrganizationCustomerContact Address</p>
<p class="tableblock">Contact Email (取引先責任者メール)</p>
<p class="tableblock">Contact Phone (取引先責任者電話)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">取引先は取引先責任者とは別にマッピングされます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Contact (取引先責任者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Individual (個人)</p>
<p class="tableblock">Contact Address (取引先責任者住所)</p>
<p class="tableblock">Contact Email (取引先責任者メール)</p>
<p class="tableblock">Contact Phone (取引先責任者電話)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">個人取引先の場合と同様のマッピングですが、個人レベルのみです。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Marketing Cloud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Subscriber (購読者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Individual (個人)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">データエクステンションが必要です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SAP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Customer (顧客)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">IndividualCustomer</p>
<p class="tableblock">Contact Address (取引先責任者住所)</p>
<p class="tableblock">Contact Email (取引先責任者メール)</p>
<p class="tableblock">Contact Phone (取引先責任者電話)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#対象種別のマッピング)対象種別のマッピング

次の表には、各システムの顧客または個人の表現が CIM 種別からどのようにマッピングされるのかがまとめられています。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">対象システム</th>
<th class="tableblock halign-left valign-top">CIM 種別</th>
<th class="tableblock halign-left valign-top">対象種別</th>
<th class="tableblock halign-left valign-top">マッピングのメモ</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2C Commerce</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Customer (顧客)</p>
<p class="tableblock">Individual (個人)</p>
<p class="tableblock">Contact Address (取引先責任者住所)</p>
<p class="tableblock">Contact Email (取引先責任者メール)</p>
<p class="tableblock">Contact Phone (取引先責任者電話)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Customer (顧客)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">関連項目のみ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MDM</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">すべての種別</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">対応する種別</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1:1 のマッピング。リレーションには結合テーブルを使用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="3"><p class="tableblock">B2B Commerce
Sales Cloud
Service Cloud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CustomerIndividual</p>
<p class="tableblock">Contact Address (取引先責任者住所)</p>
<p class="tableblock">Contact Email (取引先責任者メール)</p>
<p class="tableblock">Contact Phone (取引先責任者電話)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">PersonAccount</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">関連項目のみ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CustomerOrganization</p>
<p class="tableblock">Contact Address (取引先責任者住所)</p>
<p class="tableblock">Contact Email (取引先責任者メール)</p>
<p class="tableblock">Contact Phone (取引先責任者電話)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account (取引先)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">住所項目は直接マッピングされます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Individual (個人)</p>
<p class="tableblock">Contact Address (取引先責任者住所)</p>
<p class="tableblock">Contact Email (取引先責任者メール)</p>
<p class="tableblock">Contact Phone (取引先責任者電話)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Contact (取引先責任者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">個人取引先の場合と同様のマッピングですが、個人レベルのみです。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Marketing Cloud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Individual (個人)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Subscriber (購読者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">関連項目のみ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SAP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CustomerIndividual</p>
<p class="tableblock">Contact Address (取引先責任者住所)</p>
<p class="tableblock">Contact Email (取引先責任者メール)</p>
<p class="tableblock">Contact Phone (取引先責任者電話)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Customer (顧客)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">関連項目のみ</p></td>
</tr>
</tbody>
</table>

## [](#販売注文の同期)販売注文の同期

### [](#ソース-種別のマッピング-2)ソース-種別のマッピング

次の表には、各システムの販売注文の表現が CIM 種別にどのようにマッピングされるのかがまとめられています。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">ソースシステム</th>
<th class="tableblock halign-left valign-top">ソース種別</th>
<th class="tableblock halign-left valign-top">CIM 種別</th>
<th class="tableblock halign-left valign-top">マッピングのメモ</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2C Commerce</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Order (注文)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SalesOrder</p>
<p class="tableblock">SalesOrderProduct</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">注文品目は販売注文商品として追加されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OFBiz</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Order (注文)</p>
<p class="tableblock">OrderLineItem</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SalesOrder</p>
<p class="tableblock">SalesOrderProduct</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TBD</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SAP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Order (注文)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SalesOrder</p>
<p class="tableblock">SalesOrderProduct</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">注文品目は販売注文商品として追加されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TBD</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SalesOrder</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TBD</p></td>
</tr>
</tbody>
</table>

### [](#対象種別のマッピング-2)対象種別のマッピング

次の表には、各システムの販売注文の表現が CIM 種別からどのようにマッピングされるのかがまとめられています。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">対象システム</th>
<th class="tableblock halign-left valign-top">CIM 種別</th>
<th class="tableblock halign-left valign-top">対象種別</th>
<th class="tableblock halign-left valign-top">マッピングのメモ</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2C Commerce</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SalesOrder</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Order (注文)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">注文状況の更新のみが行われます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OFBiz</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SalesOrder</p>
<p class="tableblock">SalesOrderPRoduct</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Order (注文)</p>
<p class="tableblock">OrderLineItems</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">注文状況の更新のみが行われます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SAP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SalesOrder</p>
<p class="tableblock">SalesOrderProduct</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Order (注文)</p>
<p class="tableblock">OrderLineItems</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">関連項目のみ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SalesOrder</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TBD</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TBD</p></td>
</tr>
</tbody>
</table>

## [](#商品の同期)商品の同期

### [](#ソース-種別のマッピング-3)ソース-種別のマッピング

次の表には、各システムの商品の表現が CIM 種別にどのようにマッピングされるのかがまとめられています。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">ソースシステム</th>
<th class="tableblock halign-left valign-top">Source Type (ソース種別)</th>
<th class="tableblock halign-left valign-top">CIM 種別</th>
<th class="tableblock halign-left valign-top">マッピングのメモ</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2C Commerce</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Product (商品)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Product (商品)</p>
<p class="tableblock">ProductCategory</p>
<p class="tableblock">ProductCatalog</p>
<p class="tableblock">PriceBook</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">関連項目のみ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OFBiz</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Product (商品)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Product (商品)</p>
<p class="tableblock">ProductCategory</p>
<p class="tableblock">ProductCatalog</p>
<p class="tableblock">PriceBook</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">関連項目のみ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SAP S/4HANA</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Product (商品)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Product (商品)ProductCategory</p>
<p class="tableblock">ProductCatalog</p>
<p class="tableblock">PriceBook</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">関連項目のみ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Product (商品)</p>
<p class="tableblock">Pricebook (価格表)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Product (商品)</p>
<p class="tableblock">ProductCategory</p>
<p class="tableblock">ProductCatalog</p>
<p class="tableblock">PriceBook</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">関連項目のみ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PIM</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Product (商品)</p>
<p class="tableblock">ProductCategory</p>
<p class="tableblock">ProductCatalog</p>
<p class="tableblock">PriceBook</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Product (商品)</p>
<p class="tableblock">ProductCategory</p>
<p class="tableblock">ProductCatalog</p>
<p class="tableblock">PriceBook</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1:1 のマッピング。リレーションには結合テーブルを使用します。</p></td>
</tr>
</tbody>
</table>

### [](#対象種別のマッピング-3)対象種別のマッピング

次の表には、各システムの商品の表現が CIM 種別からどのようにマッピングされるのかがまとめられています。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">対象システム</th>
<th class="tableblock halign-left valign-top">CIM 種別</th>
<th class="tableblock halign-left valign-top">対象種別</th>
<th class="tableblock halign-left valign-top">マッピングのメモ</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2C Commerce</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Product (商品)</p>
<p class="tableblock">ProductCategory</p>
<p class="tableblock">ProductCatalog</p>
<p class="tableblock">PriceBook</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Product (商品)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">関連項目のみ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OFBiz</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Product (商品)</p>
<p class="tableblock">ProductCategory</p>
<p class="tableblock">ProductCatalog</p>
<p class="tableblock">PriceBook</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Product (商品)</p>
<p class="tableblock">ProductCategory</p>
<p class="tableblock">ProductCatalog</p>
<p class="tableblock">PriceBook</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">関連項目のみ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SAP S/4HANA</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Product (商品)</p>
<p class="tableblock">PriceBook</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Product (商品)</p>
<p class="tableblock">PricingCondition</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">関連項目のみ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Product (商品)</p>
<p class="tableblock">ProductCategory</p>
<p class="tableblock">ProductCatalog</p>
<p class="tableblock">PriceBook</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Product (商品)</p>
<p class="tableblock">PriceBook</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">関連項目のみ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PIM</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Product (商品)</p>
<p class="tableblock">ProductCategory</p>
<p class="tableblock">ProductCatalog</p>
<p class="tableblock">PriceBook</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Product (商品)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">関連項目のみ</p></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [前提条件](https://docs.mulesoft.com/jp/retail/2.7/prerequisites)
- [MuleSoft Accelerator for Retail](https://docs.mulesoft.com/jp/retail/2.7/)