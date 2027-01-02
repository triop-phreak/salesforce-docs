---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ff2c580091a0d13f928ee33fb0b5ad631445abd946ec3b90f8113f1a5e2f11be
title: Salesforce カスタマイズガイド
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/retail/3.0/sfdc-customization-guide.md
canonical_url: https://docs.mulesoft.com/jp/retail/3.0/sfdc-customization-guide
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ce04afaafe67444a9e0faa5e2b656bde04cca3b89d049b319cf5dbd3888e8c9e
description: MuleSoft Documentation Site
products:
  - Retail
release: "3.0"
latest: false
---
# Salesforce カスタマイズガイド

エンドツーエンドで機能するために、顧客プロファイルと販売注文の同期のユースケースで作成する必要のあるカスタム項目に関する指標を以下に示します。

## [](#作成する項目)作成する項目

ユースケースの対応するオブジェクトの次の項目を作成する必要があります。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Salesforce オブジェクト</th>
<th class="tableblock halign-left valign-top">項目名</th>
<th class="tableblock halign-left valign-top">データ型</th>
<th class="tableblock halign-left valign-top">長さ</th>
<th class="tableblock halign-left valign-top">一意</th>
<th class="tableblock halign-left valign-top">ExternalId</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account (取引先)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global_Customer_Id__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">36</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Y</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Y</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Contact (取引先責任者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global_Individual_Id__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">36</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Y</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Y</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Order (注文)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global_SalesOrder_Id__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">36</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Y</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Y</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Product2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global_Product_Id__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">36</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Y</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Y</p></td>
</tr>
</tbody>
</table>

## [](#更新する項目)更新する項目

ユースケースの次の項目の注文オブジェクトを更新する必要があります。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目名</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">更新される値</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Type (種別)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Picklist (選択リスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ADD_ON​、CANCELLATION、INITIAL、JOURNAL、RENEWAL、RETURN、SUBSCRIPTION、UPGRADE</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Status (状況)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Picklist (選択リスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CANCELLED、CREATED、CONFIRMED、DELIVERED、​IN_CART​、​IN_TRANSIT​、INVOICED、LOST、​PARTIALLY_SHIPPED​、​PICKUP_AVAILABLE​、PROCESSING、REJECTED、RETURNED</p></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [前提条件](https://docs.mulesoft.com/jp/retail/3.0/prerequisites)
- [MuleSoft Accelerator for Retail](https://docs.mulesoft.com/jp/retail/3.0/)