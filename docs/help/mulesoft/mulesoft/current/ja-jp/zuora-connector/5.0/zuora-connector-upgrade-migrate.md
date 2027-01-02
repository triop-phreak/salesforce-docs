---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b842aa26f8e993064d0d054d83d760de98a2e24e8d0b9cac62ecae7616dcfb81
title: Zuora - アップグレードと移行 - Mule 4
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/zuora-connector/5.0/zuora-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/jp/zuora-connector/5.0/zuora-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ee23fdd3d75e23674ddea7f13c55e7d03946c9d8a565fccddf09d3f8e0165844
description: MuleSoft Documentation Site
products:
  - Zuora Connector
release: "5.0"
latest: false
---
# Zuora - アップグレードと移行 - Mule 4

Zuora 用 Anypoint Connector (Zuora Connector) をバージョン 5.0.0 にアップグレードします。

## [](#サポートされているアップグレードパス)サポートされているアップグレードパス

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">開始バージョン</th>
<th class="tableblock halign-left valign-top">終了バージョン</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.2.x</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>5.0.0</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#このリリースでの変更)このリリースでの変更

このリリースには、次の変更が含まれています。

- 操作名、メタデータ、項目、値の変更
- AQuA 操作は Zuora Connector から削除されました。AQuA 操作を使用するには、Zuora AQuA Connector をインストールします。

## [](#操作パラメーターの変更)操作パラメーターの変更

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 19.3877%;">
<col style="width: 15.3061%;">
<col style="width: 15.3061%;">
<col style="width: 19.3877%;">
<col style="width: 15.3061%;">
<col style="width: 15.3063%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top" colspan="3">Zuora 4.x 3 に存在+</th>
<th class="tableblock halign-left valign-top">Zuora 5.x で変更された操作</th>
<th class="tableblock halign-left valign-top">操作名</th>
<th class="tableblock halign-left valign-top">入力パラメーター</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">出力パラメーター</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作名</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力パラメーター</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">出力パラメーター</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Account Crud</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Fields (String)</p>
</li>
<li>
<p>Id (ID) (String (文字列))</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Get account</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>id (ID) (String (文字列)) (変更)</p>
</li>
<li>
<p>fields (項目) (String (文字列)) (変更)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Payment Crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Id (ID) (String (文字列))</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Get payment</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">id (ID) (String (文字列)) (変更)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Payment Method Crud</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Fields (String)</p>
</li>
<li>
<p>Id (ID) (String (文字列))</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Get payment method</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>id (ID) (String (文字列)) (変更)</p>
</li>
<li>
<p>fields (項目) (String (文字列))</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Payment Method Snapshot Crud</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Fields (String)</p>
</li>
<li>
<p>Id (ID) (String (文字列))</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Get payment method snapshot</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>id (ID) (String (文字列)) (変更)</p>
</li>
<li>
<p>fields (項目) (String (文字列)) (変更)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Payment Transaction Log Crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Id (ID) (String (文字列))</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Get payment transaction log</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">id (ID) (String (文字列)) (変更)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Refund Crud</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Fields (String)</p>
</li>
<li>
<p>Id (ID) (String (文字列))</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Get refund</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>id (ID) (String (文字列)) (変更)</p>
</li>
<li>
<p>fields (項目) (String (文字列)) (変更)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get A Notification Definition</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Id (ID) (String (文字列))</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変更なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">id (ID) (String (文字列)) (変更)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Account</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account Key (アカウントキー) (String (文字列))</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変更なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account key (アカウントキー) (String (文字列)) (変更)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Account Summary</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account Key (アカウントキー) (String (文字列))</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変更なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account key (アカウントキー) (String (文字列)) (変更)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Accounting Period</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account Id (アカウント ID) (String (文字列))</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変更なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Ap id (会計期間 ID) (String (文字列)) (変更)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Account</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Accounting Request Data (Create Accounting 要求データ) (任意)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変更なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Create Accounting Request Data (Create Accounting 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ))</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Type (型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create accounting period</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Accounting Period Request Data (Create Accounting Period 要求データ) (任意)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変更なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Create Accounting Period Request Data (Create Accounting Period 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ))</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Type (型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Account Crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Account Crud Request Data (Create Account Crud 要求データ) (任意)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Create account</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Create Accounting Period Request Data (Create Accounting Period 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ))</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Type (型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Accounting Code</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Accounting Code Request Data (Create Accounting Code 要求データ) (任意)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変更なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Create Accounting Code Request Data (Create Accounting Code 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ))</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Type (型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create An Email Template</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create An Email Template Request Data (Create An Email Template 要求データ) (任意)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変更なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Create An Email Template Request Data (Create An Email Template 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ))</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Type (型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Credit Balance Adjustment Crud</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Credit Balance Adjustment Crud Request Data (Update Credit Balance Adjustment Crud 要求データ) (任意)</p>
</li>
<li>
<p>Id (ID) (String (文字列))</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Update CreditBalanceAdjustment</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Credit Balance Adjustment Crud Request Data (Update Credit Balance Adjustment Crud 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
<li>
<p>id (ID) (String (文字列)) (変更)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Invoice Adjustment Crud</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Invoice Adjustment Crud Request Data (Update Invoice Adjustment Crud 要求データ) (任意)</p>
</li>
<li>
<p>Id (ID) (String (文字列))</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD:	Update InvoiceAdjustment</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Invoice Adjustment Crud Request Data (Update Invoice Adjustment Crud 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
<li>
<p>id (ID) (String (文字列)) (変更)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Invoice Payment Crud</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Invoice Payment Crud Request Data (Update Invoice Payment Crud 要求データ) (任意)</p>
</li>
<li>
<p>Id (ID) (String (文字列))</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD:	Update InvoicePayment</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Invoice Payment Crud Request Data (Update Invoice Payment Crud 要求データ) (任意)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
<li>
<p>id (ID) (String (文字列)) (変更)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Product Crud</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Product Crud Request Data (Update Product Crud 要求データ) (任意)</p>
</li>
<li>
<p>Id (ID) (String (文字列))</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD:	Update Product</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Product Crud Request Data (Update Product Crud 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
<li>
<p>id (ID) (String (文字列)) (変更)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Product Rate Plan Crud</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Product Rate Plan Crud Request Data (Update Product Rate Plan Crud 要求データ) (任意)</p>
</li>
<li>
<p>Id (ID) (String (文字列))</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD:	Update ProductRatePlan</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Product Rate Plan Crud Request Data (Update Product Rate Plan Crud 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
<li>
<p>id (ID) (String (文字列)) (変更)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Product Rate Plan Charge Crud</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Product Rate Plan Charge Crud Request Data (Update Product Rate Plan Charge Crud 要求データ) (任意)</p>
</li>
<li>
<p>Id (ID) (String (文字列))</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD:	Update ProductRatePlanChargeTier</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Product Rate Plan Crud Request Data (Update Product Rate Plan Crud 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
<li>
<p>id (ID) (String (文字列)) (変更)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Subscription Crud</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Subscription Crud Request Data (Update Subscription Crud 要求データ) (任意)</p>
</li>
<li>
<p>Id (ID) (String (文字列))</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Update Subscription</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Subscription Crud Request Data (Update Subscription Crud 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
<li>
<p>id (ID) (String (文字列)) (変更)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Taxation Item Crud</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Taxation Item Crud Request Data (Update Taxation Item Crud 要求データ) (任意)</p>
</li>
<li>
<p>Id (ID) (String (文字列))</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD:	CRUD: Update Taxation Item</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Taxation Item Crud Request Data (Update Taxation Item Crud 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
<li>
<p>id (ID) (String (文字列)) (変更)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Subscription Crud</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Subscription Crud Request Data (Update Subscription Crud 要求データ) (任意)</p>
</li>
<li>
<p>Id (ID) (String (文字列))</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Update Subscription</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Subscription Crud Request Data (Update Subscription Crud 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
<li>
<p>id (ID) (String (文字列)) (変更)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Account Crud</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Account Crud Request Data (Update Account Crud 要求データ) (任意)</p>
</li>
<li>
<p>Id (ID) (String (文字列))</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Update Account</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Account Crud Request Data (Update Account Crud 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
<li>
<p>id (ID) (String (文字列)) (変更)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Unit Of Measure Crud</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Unit Of Measure Crud Request Data (Update Unit Of Measure Crud 要求データ) (任意)</p>
</li>
<li>
<p>Id (ID) (String (文字列))</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Update UnitOfMeasure</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Unit Of Measure Crud Request Data (Update Unit Of Measure Crud 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
<li>
<p>id (ID) (String (文字列)) (変更)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Amendment Crud</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Amendment Crud Request Data (Update Amendment Crud 要求データ) (任意)</p>
</li>
<li>
<p>Id (ID) (String (文字列))</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Update amendment</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Amendment Crud Request Data (Update Amendment Crud 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
<li>
<p>id (ID) (String (文字列)) (変更)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Contact Crud</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Contact Crud Request Data (Update Contact Crud 要求データ) (任意)</p>
</li>
<li>
<p>Id (ID) (String (文字列))</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Update contact</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Contact Crud Request Data (Update Contact Crud 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
<li>
<p>id (ID) (String (文字列)) (変更)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Refund Crud</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Refund Crud Request Data (Update Refund Crud 要求データ) (任意)</p>
</li>
<li>
<p>Id (ID) (String (文字列))</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Update refund</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Refund Crud Request Data (Update Refund Crud 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
<li>
<p>id (ID) (String (文字列)) (変更)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Usage Crud</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Usage Crud Request Data (Update Usage Crud 要求データ) (任意)</p>
</li>
<li>
<p>Id (ID) (String (文字列))</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Update usage</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Usage Crud Request Data (Update Usage Crud 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
<li>
<p>id (ID) (String (文字列)) (変更)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Invoice Crud</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Invoice Crud Request Data (Update Invoice Crud 要求データ) (任意)</p>
</li>
<li>
<p>Id (ID) (String (文字列))</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Update Invoice</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Invoice Crud Request Data (Update Invoice Crud 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
<li>
<p>id (ID) (String (文字列)) (変更)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Entity Multi Entity</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Entity Multi Entity Request Data (Update Entity Multi Entity 要求データ) (任意)</p>
</li>
<li>
<p>Id (ID) (String (文字列))</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Multi-entity: Update entity</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Entity Multi Entity Request Data (Update Entity Multi Entity 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
<li>
<p>id (ID) (String (文字列)) (変更)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update (更新)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Request Data (Update 要求データ) (任意)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変更なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Data (Update データ) (任意) (削除)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update A Notification Definition</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update A Notification Definition Request Data (Update A Notification Definition 要求データ) (任意)</p>
</li>
<li>
<p>Id (ID) (String (文字列))</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変更なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update A Notification Definition Request Data (Update A Notification Definition 要求データ) (任意) (削除)</p>
</li>
<li>
<p>id (ID) (String (文字列)) (変更)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Account</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Account Request Data (Update Account 要求データ) (任意)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変更なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Account Request Data (Update Account 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Accounting Period</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Accounting Period Request Data (Update Accounting Period 要求データ) (任意)</p>
</li>
<li>
<p>Ap Id (会計期間 ID) (String (文字列))</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変更なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Accounting Period Request Data (Update Accounting Period 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Ap id (会計期間 ID) (String (文字列)) (変更)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update An Accounting Code</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update An Accounting Code Request Data (Update An Accounting Code 要求データ) (任意)</p>
</li>
<li>
<p>Ac Id (勘定コード ID) (String (文字列))</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変更なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update An Accounting Code Request Data (Update An Accounting Code 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Ac id (勘定コード ID) (String (文字列)) (変更)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update An Email Template</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update An Email Template Request Data (Update An Email Template 要求データ) (任意)</p>
</li>
<li>
<p>Id (ID) (String (文字列))</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変更なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update An Email Template Request Data (Update An Email Template 要求データ) (任意) (削除)</p>
</li>
<li>
<p>id (ID) (String (文字列)) (変更)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Basic Information Of A Summary Journal Entry</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Basic Information Of A Summary Journal Entry Request Data (Update Basic Information Of A Summary Journal Entry 要求データ) (任意)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変更なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Basic Information Of A Summary Journal Entry Request Data (Update Basic Information Of A Summary Journal Entr 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Credit Card Payment Method</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Credit Card Payment Method Request Data (Update Credit Card Payment Method 要求データ) (任意)</p>
</li>
<li>
<p>Payment Method Id (支払い方法 ID) (String (文字列))</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変更なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Credit Card Payment Method Request Data (Update Credit Card Payment Method 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Payment method id (支払い方法 ID) (String (文字列))</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Credit Memo</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Credit Memo Request Data (Update Credit Memo 要求データ) (任意)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変更なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Credit Memo Request Data (Update Credit Memo 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Custom Fields On Revenue Items By Revenue Event Number</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Custom Fields On Revenue Items By Revenue Event Number Request Data (Update Custom Fields On Revenue Items By Revenue Event Number 要求データ) (任意)</p>
</li>
<li>
<p>Event Number (イベント番号) (String (文字列))</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変更なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Custom Fields On Revenue Items By Revenue Event Number Request Data (Update Custom Fields On Revenue Items By Revenue Event Number 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Event number (イベント番号) (String (文字列)) (変更)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Custom Fields On Revenue Items By Revenue Schedule Number</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Custom Fields On Revenue Items By Revenue Schedule Number Request Data (Update Custom Fields On Revenue Items By Revenue Schedule Number 要求データ) (任意)</p>
</li>
<li>
<p>Rs Number (収益スケジュール番号) (String (文字列))</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変更なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Custom Fields On Revenue Items By Revenue Schedule Number Request Data (Update Custom Fields On Revenue Items By Revenue Schedule Number 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Rs number (収益スケジュール番号) (String (文字列)) (変更)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Debit Memo</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Debit Memo Request Data (Update Debit Memo 要求データ) (任意)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変更なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Debit Memo Request Data (Update Debit Memo 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Debit Memos</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Debit Memos Request Data (Update Debit Memos 要求データ) (任意)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変更なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Debit Memos Request Data (Update Debit Memos 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Document Properties</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Document Properties Request Data (Update Document Properties 要求データ) (任意)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変更なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Document Properties Request Data (Update Document Properties 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Invoice</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Invoice Request Data (Update Invoice 要求データ) (任意)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変更なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Invoice Request Data (Update Invoice 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Invoices</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Invoices Request Data (Update Invoices 要求データ) (任意)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変更なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Invoices Request Data (Update Invoices 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Order Action Trigger Dates</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Order Action Trigger Dates Request Data (Update Order Action Trigger Dates 要求データ) (任意)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変更なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Update Order Action Trigger Dates Request Data (Update Order Action Trigger Dates 要求データ) (任意) (削除)</p>
</li>
<li>
<p>Content (コンテンツ) (Binary (バイナリ)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型) (HttpResponseAttributes) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Order Custom Fields</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Order Custom Fields Request Data (Update Order Custom Fields 要求データ) (任意)</p></td>
</tr>
</tbody>
</table>

## [](#操作のメタデータの変更)操作のメタデータの変更

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 19.3877%;">
<col style="width: 15.3061%;">
<col style="width: 15.3061%;">
<col style="width: 19.3877%;">
<col style="width: 15.3061%;">
<col style="width: 15.3063%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top" colspan="3">Zuora 4.x 3 に存在するメタデータ+</th>
<th class="tableblock halign-left valign-top">Zuora 5.x のメタデータ</th>
<th class="tableblock halign-left valign-top">操作名</th>
<th class="tableblock halign-left valign-top">入力メタデータ</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">出力メタデータ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作名</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力メタデータ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">出力メタデータ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Submit data query</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">POST Data Query Job</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>useIndexJoin (Boolean (ブール)) (新規)</p>
</li>
<li>
<p>columnSeparator (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create account</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>endingUnit (String)</p>
</li>
<li>
<p>price (String (文字列))</p>
</li>
<li>
<p>startingUnit (String)</p>
</li>
<li>
<p>includedUnits (String)</p>
</li>
<li>
<p>discountAmount (String)</p>
</li>
<li>
<p>discountPercentage (String)</p>
</li>
<li>
<p>overagePrice (String)</p>
</li>
<li>
<p>unusedUnitsCreditRates (String)</p>
</li>
<li>
<p>quantity (String (文字列))</p>
</li>
<li>
<p>priceIncreasePercentage (string)</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create account</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>endingUnit (Number (数値)) (変更)</p>
</li>
<li>
<p>price (Number (数値)) (変更)</p>
</li>
<li>
<p>startingUnit (Number (数値)) (変更)</p>
</li>
<li>
<p>includedUnits (Number (数値)) (変更)</p>
</li>
<li>
<p>discountAmount (Number (数値)) (変更)</p>
</li>
<li>
<p>discountPercentage (Number (数値)) (変更)</p>
</li>
<li>
<p>overagePrice (Number (数値)) (変更)</p>
</li>
<li>
<p>unusedUnitsCreditRates (Number (数値)) (変更)</p>
</li>
<li>
<p>quantity (Number (数値)) (変更)</p>
</li>
<li>
<p>priceIncreasePercentage (Number (数値)) (変更)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amend</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amend</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>ResumeDate (date (日付)) (新規)</p>
</li>
<li>
<p>SuspendDate (Date (日付)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create account crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Create account</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Class_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>CustomerType_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Subsidiary_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Location_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Department_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create credit balance adjustment crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Create credit balance adjustment</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create import crud</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>ImportType (String)</p>
</li>
<li>
<p>File (String (文字列))</p>
</li>
<li>
<p>Name (String (文字列))</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Create import</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>ImportType (String (文字列)) (削除)</p>
</li>
<li>
<p>File (String (文字列)) (削除)</p>
</li>
<li>
<p>Name (String (文字列)) (削除)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create payment method crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">MitProfileAgreedOn (String);</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Create payment method</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>MitProfileAgreedOn (String (文字列)) (削除)</p>
</li>
<li>
<p>BankTransferAccountName (String (文字列)) (新規)</p>
</li>
<li>
<p>BankTransferAccountNumber (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create payment crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Create payment</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Origin_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Transaction_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create product crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Create product</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>ItemType_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create product rate plan charge crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Create product rate plan charge</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>ProductRatePlanChargeTierData (Object (オブジェクト)) (新規)</p>
</li>
<li>
<p>StartingUnit (Number (数値)) (新規)</p>
</li>
<li>
<p>DiscountPercentage (Number (数値)) (新規)</p>
</li>
<li>
<p>EndingUnit (Number (数値)) (新規)</p>
</li>
<li>
<p>Price (Number (数値)) (新規)</p>
</li>
<li>
<p>Currency (String (文字列)) (新規)</p>
</li>
<li>
<p>IsOveragePrice (Boolean (ブール)) (新規)</p>
</li>
<li>
<p>PriceFormat (String (文字列)) (新規)</p>
</li>
<li>
<p>DiscountAmount (Number (数値)) (新規)</p>
</li>
<li>
<p>DeferredRevAccount_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Class_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>RevRecTemplateType_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>RecognizedRevAccount_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Location_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>RevRecEnd_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>RevRecStart_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Department_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>ItemType_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IncludeChildren_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Subsidiary_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create product rate plan crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Create product rate plan</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Class_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IncludeChildren_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Department_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>BillingPeriod_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Price_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Location_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Subsidiary_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>ItemType_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create refund crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Create refund</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SynctoNetSuite_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Origin_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create usage crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Create usage</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Description (String (文字列)) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create order</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create order</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>SubscriptionId (String (文字列)) (新規)</p>
</li>
<li>
<p>OrderId (String (文字列)) (新規)</p>
</li>
<li>
<p>AccountId (String (文字列)) (新規)</p>
</li>
<li>
<p>PaymentId (String (文字列)) (新規)</p>
</li>
<li>
<p>SubscriptionsIds (Array&lt;String&gt; (配列&lt;文字列&gt;)) (新規)</p>
</li>
<li>
<p>CreditMemoIds (Array&lt;String&gt; (配列&lt;文字列&gt;)) (新規)</p>
</li>
<li>
<p>InvoiceIds (Array&lt;String&gt; (配列&lt;文字列&gt;)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create payment method</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Create payment method</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>MitConsentAgreementRef (String (文字列)) (新規)</p>
</li>
<li>
<p>ZipCode (String (文字列)) (新規)</p>
</li>
<li>
<p>MakeDefault (Boolean (ブール)) (新規)</p>
</li>
<li>
<p>BAID (String (文字列)) (新規)</p>
</li>
<li>
<p>City (String (文字列)) (新規)</p>
</li>
<li>
<p>CardHolderInfo (Object (オブジェクト)) (新規)</p>
</li>
<li>
<p>MitProfileAction (String (文字列)) (新規)</p>
</li>
<li>
<p>BankName (String (文字列)) (新規)</p>
</li>
<li>
<p>MitConsentAgreementSrc (String (文字列)) (新規)</p>
</li>
<li>
<p>AddressLine1 (String (文字列)) (新規)</p>
</li>
<li>
<p>AddressLine2 (String (文字列)) (新規)</p>
</li>
<li>
<p>BankAccountNumber (String (文字列)) (新規)</p>
</li>
<li>
<p>State (String (文字列)) (新規)</p>
</li>
<li>
<p>AuthGateway (String (文字列)) (新規)</p>
</li>
<li>
<p>MitNetworkTransactionId (String (文字列)) (新規)</p>
</li>
<li>
<p>Email (String (文字列)) (新規)</p>
</li>
<li>
<p>ExpirationYear (String (文字列)) (新規)</p>
</li>
<li>
<p>BankAccountName (String (文字列)) (新規)</p>
</li>
<li>
<p>MitProfileAgreedOn (String (文字列)) (新規)</p>
</li>
<li>
<p>MitProfileType (String (文字列)) (新規)</p>
</li>
<li>
<p>CardType (String (文字列)) (新規)</p>
</li>
<li>
<p>SecurityCode (String (文字列)) (新規)</p>
</li>
<li>
<p>ExpirationMonth (String (文字列)) (新規)</p>
</li>
<li>
<p>AccountKey (String (文字列)) (新規)</p>
</li>
<li>
<p>BankAccountType (String (文字列)) (新規)</p>
</li>
<li>
<p>Phone (String (文字列)) (新規)</p>
</li>
<li>
<p>PreApprovalKey (String (文字列)) (新規)</p>
</li>
<li>
<p>CardNumber (String (文字列)) (新規)</p>
</li>
<li>
<p>BankABACode (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create stored credential profile</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create stored credential profile</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">NetworkTransactionId (String (文字列)) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cancel authorization</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cancel authorization</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">PaymentGatewayId (String (文字列)) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create payment</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create payment</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Origin_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Transaction_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Refund payment</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Refund payment</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Origin_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncToNetSuite_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Origin_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncToNetSuite_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create subscription</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>TotalContractedValue (String)</p>
</li>
<li>
<p>PaidAmount (String)</p>
</li>
<li>
<p>ContractedMrr (String)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create subscription</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>PaymentMethodId (String (文字列)) (新規)</p>
</li>
<li>
<p>QuoteNumber_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>OpportunityName_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>CPQBundleJsonId_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>QuoteType_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>QuoteBusinessType_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>OpportunityCloseDate_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (名前)</p>
</li>
<li>
<p>Project_NS (String (文字列)) (名前)</p>
</li>
<li>
<p>SalesOrder_NS (String (文字列)) (名前)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (名前)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (名前)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>TotalContractedValue (Number (数値)) (変更)</p>
</li>
<li>
<p>PaidAmount (Number (数値)) (変更)</p>
</li>
<li>
<p>ContractedMrr (Number (数値)) (変更)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Post usage</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">File (String (文字列))</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Post usage</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">File (String (文字列)) (削除)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get account</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get account</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>UnAppliedPaymentAmount (String (文字列)) (新規)</p>
</li>
<li>
<p>TotalDebitMemoBalance (String (文字列)) (新規)</p>
</li>
<li>
<p>UnAppliedCreditMemoAmount (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncToNetSuite_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>CustomerType_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Subsidiary_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Location_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Department_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get account summary</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get account summary</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SalesOrder_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Project_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Department_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Integration_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Location_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Subsidiary_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>CustomerType_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Class_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncToNetSuite_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>QuoteBusinessType_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>QuoteNumber_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>OpportunityName_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>OpportunityCloseDate_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>CpqBundleJsonId_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>QuoteType_QT (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Product</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Product</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>ItemType_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Product Catalog</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Product Catalog</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>ItemType_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get credit memo</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get credit memo</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>TaxStatus (Number (数値)) (新規)</p>
</li>
<li>
<p>TextMessage (String (文字列)) (新規)</p>
</li>
<li>
<p>Transaction_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Origin_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get credit memo item</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get credit memo item</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Description (String (文字列)) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get credit memo items</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get credit memo item</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Description (String (文字列)) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get credit memos</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get credit memos</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>TaxMessage (String (文字列)) (新規)
* SyncDate_NS (String (文字列)) (新規)
* Origin_NS (String (文字列)) (新規)
* IntegrationStatus_NS (String (文字列)) (新規)
* IntegrationId_NS (String (文字列)) (新規)
* Transaction_NS (String (文字列)) (新規)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get debit memo</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get debit memo</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>TaxMessage (String (文字列)) (新規)</p>
</li>
<li>
<p>TaxStatus (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get debit memo item</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get debit memo item</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Description (String (文字列)) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get debit memos</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get debit memo item</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>TaxMessage (String (文字列)) (新規)</p>
</li>
<li>
<p>TaxStatus (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get invoice items</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get invoice items</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get account crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Get account</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Class_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>CustomerType_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Location_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationID_NS​ (String (文字列)) (新規)</p>
</li>
<li>
<p>Department_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncToNetSuite_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Subsidiary_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Retrieve Credit Balance Adjustment crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Retrieve CreditBalanceAdjustment</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Retrieve Invoice crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Retrieve Invoice</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Retrieve Invoice Item Adjustment crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Retrieve InvoiceItemAdjustment</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Retrieve Invoice Item crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Retrieve InvoiceItem</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get payment crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Get payment</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Transaction_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get payment method crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Get payment method</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">BankTransferAccountNumber (String (文字列)) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Retrieve product crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Retrieve Product</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Retrieve product rate plan crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Retrieve Product Rate Plan</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>ItemType_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Subsidiary_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Location_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Price_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>BillingPeriod_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Department_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IncludeChildren_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Class_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>MultiCurrencyPrice_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Retrieve product rate change plan crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Get Product Rate Change Plan</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>DeferredRevAccount_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Class_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>RevRecTemplateType_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>RecognizedRevAccount_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Location_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>RevRecEnd_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>RevRecStart_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Department_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>ItemType_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IncludeChildren_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get refund</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get refund</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncToNetSuite_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Origin_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Retrieve subscription crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Retrieve subscription</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SalesOrder_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Project_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>QuoteNumber_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>OpportunityName_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>CpqBundleJsonId_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>QuoteType_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>QuoteBusinessType_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>OpportunityCloseDate_QT (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Retrieve usage crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Get usage</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SubscriptionNumber (String (文字列)) (新規)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get payment</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get payment</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Origin_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Transaction_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get all payments</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get all payments</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Origin_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Transaction_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get product rate plans</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get product rate plans</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>ItemType_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Subsidiary_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Location_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Price_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>BillingPeriod_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>DeferredRevAccount_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Class_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>RevRecTemplate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>RecognizedRevAccount_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Location_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>RevRecEnd_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>RevRecStart_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Department_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>ItemType_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IncludeChildren_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>MultiCurrencyPrice_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get refund</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get refund</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Origin_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncToNetSuite_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get all refunds</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get all refunds</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Origin_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncToNetSuite_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get subscriptions by account</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get subscriptions by account</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Project_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>QuoteNumber_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>OpportunityName_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>CpqBundleJsonId_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>QuoteType_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>QuoteBusinessType_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>OpportunityCloseDate_QT (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get subscriptions by key</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get subscriptions by key</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Project_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>QuoteNumber_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>OpportunityName_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>CpqBundleJsonId_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>QuoteType_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>QuoteBusinessType_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>OpportunityCloseDate_QT (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get subscriptions by key and version</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get subscriptions by key and version</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Project_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>QuoteNumber_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>OpportunityName_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>CpqBundleJsonId_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>QuoteType_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>QuoteBusinessType_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>OpportunityCloseDate_QT (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get invoices</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get invoices</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get payments</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get payments</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Origin_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Transaction_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update account</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update account</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>SyncToNetSuite_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>CustomerType_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Subsidiary_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Department_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apply credit memo</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apply credit memo</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>TaxStatus (String (文字列)) (新規)</p>
</li>
<li>
<p>TaxMessage (String (文字列)) (新規)</p>
</li>
<li>
<p>Transaction_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Origin_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update credit memo</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update credit memo</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Origin_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Transaction_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Origin_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Transaction_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cancel credit memo</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cancel credit memo</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>TaxMessage (String (文字列)) (新規)</p>
</li>
<li>
<p>TaxStatus (String (文字列)) (新規)</p>
</li>
<li>
<p>Transaction_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Origin_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Post credit memo</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Post credit memo</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>TaxMessage (String (文字列)) (新規)</p>
</li>
<li>
<p>TaxStatus (String (文字列)) (新規)</p>
</li>
<li>
<p>Transaction_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Origin_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">UnApply credit memo</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">UnApply credit memo</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>TaxMessage (String (文字列)) (新規)</p>
</li>
<li>
<p>TaxStatus (String (文字列)) (新規)</p>
</li>
<li>
<p>Transaction_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Origin_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">UnPost credit memo</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">UnPost credit memo</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>TaxMessage (String (文字列)) (新規)</p>
</li>
<li>
<p>TaxStatus (String (文字列)) (新規)</p>
</li>
<li>
<p>Transaction_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Origin_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update debit memo</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update debit memo</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>TaxMessage (String (文字列)) (新規)</p>
</li>
<li>
<p>TaxStatus (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cancel debit memo</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cancel debit memo</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>TaxMessage (String (文字列)) (新規)</p>
</li>
<li>
<p>TaxStatus (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Post debit memo</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Post debit memo</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>TaxMessage (String (文字列)) (新規)</p>
</li>
<li>
<p>TaxStatus (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">UnPost debit memo</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">UnPost debit memo</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>TaxMessage (String (文字列)) (新規)</p>
</li>
<li>
<p>TaxStatus (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update invoice</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update invoice</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update account crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Update account</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Department_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Location_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Subsidiary_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>CustomerType_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Class_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncToNetSuite_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Credit Balance Adjustment crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Update CreditBalanceAdjustment</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update payment crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Update payment</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Transaction_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Origin_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update product crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Update product</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>ItemType_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update product rate plan crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Update ProductRatePlan</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>ItemType_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>MultiCurrencyPrice_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Class_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IncludeChildren_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Department_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>BillingPeriod_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Price_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Location_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Subsidiary_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update product rate plan charge crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Update ProductRatePlanCharge</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>ProductRatePlanChargeTierData (Object (オブジェクト)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>ItemType_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Class_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IncludeChildren_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Department_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>BillingPeriod_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Location_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Subsidiary_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>RevRecStart_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>RevRecEnd_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>RecognizedRevAccount_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>RevRecTemplateType_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>DeferredRevAccount_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update refund crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Update refund</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Origin_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncToNetSuite_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update subscription crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Update subscription</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Project_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SalesOrder_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>QuoteNumber_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>OpportunityName_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>CPQBundleJsonId_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>QuoteType_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>QuoteBusinessType_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>OpportunityCloseDate_QT (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apply payment</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apply payment</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Transaction_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Origin_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update payment</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update payment</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Transaction_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Origin_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Transaction_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Origin_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cancel payment</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cancel payment</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Transaction_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Origin_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Transfer payment</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Transfer payment</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Transaction_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Origin_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">UnApply payment</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">UnApply payment</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Transaction_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Origin_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update subscription</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>AmountWithoutTax(String)</p>
</li>
<li>
<p>Amount(String)</p>
</li>
<li>
<p>TotalDeltaMrr(String)</p>
</li>
<li>
<p>TotalDeltaTcv(String)</p>
</li>
<li>
<p>TaxAmount(String)</p>
</li>
<li>
<p>PaidAmount (String)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update subscription</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>QuoteNumber_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>OpportunityName_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>CPQBundleJsonId_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>QuoteType_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>QuoteBusinessType_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>OpportunityCloseDate_QT (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Project_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SalesOrder_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規);</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>AmountWithoutTax (Number (数値)) (変更)</p>
</li>
<li>
<p>Amount (Number (数値)) (変更)</p>
</li>
<li>
<p>TotalDeltaMrr (Number (数値)) (変更)</p>
</li>
<li>
<p>TotalDeltaTcv (Number (数値)) (変更)</p>
</li>
<li>
<p>TaxAmount (Number (数値)) (変更)</p>
</li>
<li>
<p>PaidAmount (Number (数値)) (変更)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cancel refund</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cancel refund</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>IntegrationStatus_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>IntegrationId_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncDate_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>SyncToNetSuite_NS (String (文字列)) (新規)</p>
</li>
<li>
<p>Origin_NS (String (文字列)) (新規)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update refund</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
</tbody>
</table>

## [](#zuora-connector-5-0-0-の新しい操作)Zuora Connector 5.0.0 の新しい操作

Zuora Connector 5.0.0 には、次の新しい操作が含まれています。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 75%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top" colspan="2">Zuora 5.x の新しい操作</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">名前</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">説明</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Get amendment</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、<code>/v1/object/amendment/{id}</code>​ エンドポイントに対する HTTP GET 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Get bill run</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">請求実行の完了に依存する営業活動は、請求実行クエリで <code>PostInProgress</code>​ が返される間は使用できません。  請求実行が完了すると、クエリによって <code>Posted</code>​ が返されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Get contact</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、<code>/v1/object/contact/{id}</code>​ エンドポイントに対する HTTP GET 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Get invoice</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、<code>/v1/object/invoice/{id}</code>​ エンドポイントに対する HTTP GET 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Get product rate plan charge</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、<code>/v1/object/product-rate-plan-charge/{id}</code>​ エンドポイントに対する HTTP GET 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Get rate plan charge</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、<code>/v1/object/rate-plan-charge/{id}</code>​ エンドポイントに対する HTTP GET 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Get usage</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、<code>/v1/object/get-usage/{id}</code>​ エンドポイントに対する HTTP GET 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Update product rate plan charge tier</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、<code>/v1/object/product-rate-plan-charge-tier/{id}</code>​ エンドポイントに対する HTTP PUT 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Update rate plan charge</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、<code>/v1/object/rate-plan-charge/{id}</code>​ エンドポイントに対する HTTP PUT 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create custom object definition</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された種別のカスタムオブジェクト定義を転記します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create custom object records</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された種別のカスタムオブジェクトレコードを作成します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create usage records</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create usage records</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">DELETE Data Query Job</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[データクエリ](https://docs.mulesoft.com/jp/zuora-connector/5.0/%3Ca href="https://knowledgecenter.zuora.com/DC_D​evelopers/BA_D​ata_Query" class="bare">https://knowledgecenter.zuora.com/DC_D​evelopers/BA_D​ata_Query</a>) ジョブをキャンセルし、Zuora によってクエリが実行されるのを防ぎます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Delete event trigger</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、<code>/events/event-triggers/{id}</code>​ エンドポイントに対する HTTP DELETE 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Delete a workflow by ID</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">その ID を基準に特定のワークフローを削除します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Delete custom object definition</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、<code>/objects/definitions/default/{object}</code>​ エンドポイントに対する HTTP DELETE 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Delete custom object record</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、<code>/objects/records/default/{object}/{id}</code>​ エンドポイントに対する HTTP DELETE 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Delete schema of Usage custom field definition</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、<code>/usage/{id}</code>​ エンドポイントに対する HTTP DELETE 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Delete usage record</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、<code>/usage/{id}</code>​ エンドポイントに対する HTTP DELETE 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Download usage file template</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Download usage file template</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Download usage import failure file</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Download usage import failure file</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Download usage import file</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Download usage import file</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Export a workflow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">JSON ドキュメントのワークフローをエクスポートします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Event Trigger</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、<code>/events/event-trigger/{id}</code>​ エンドポイントに対する HTTP GET 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Event Triggers</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、<code>/events/event-triggers</code>​ エンドポイントに対する HTTP GET 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Usage custom field definition</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Usage custom field definition</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get a task by id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">その ID を基準に特定のワークフローを取得します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get a workflow by ID</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">その ID を基準に特定のワークフローに関する情報を取得します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get all custom object definitions</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">特定のオブジェクト定義に関する情報を取得します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get custom object definition</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">その ID を基準に特定のワークフローに関する情報を取得します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get custom object record</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カスタムレコードに関する情報を取得します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get details of usage import</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get details of usage import</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get rated usage by account</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get rated usage by account</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get rated usage by charge</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get rated usage by charge</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get rated usage by subscription</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get rated usage by subscription</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get rating results by account</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get rated usage by account</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get rating results by charge</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get rated usage by charge</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get rating results by subscription</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get rated usage by subscription</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get status of usage import</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get status of usage import</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get tasks</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">その ID を基準に特定のワークフローを取得します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get usage imports</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、<code>/usage-imports</code>​ エンドポイントに対する HTTP GET 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get usage record</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、<code>/usage-record</code>​ エンドポイントに対する HTTP GET 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get work flows</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">その ID を基準に特定のワークフローを取得します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Import a workflow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ID を基準にワークフローをインポートします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Import usage file</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用状況ファイルをインポートします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">List all settings</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">すべての設定をリストします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Post data query job</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Zuora によって実行される[データクエリ](https://docs.mulesoft.com/jp/zuora-connector/5.0/%3Ca href="https://knowledgecenter.zuora.com/DC_D​evelopers/BA_D​ata_Query" class="bare">https://knowledgecenter.zuora.com/DC_D​evelopers/BA_D​ata_Query</a>) を送信し、クエリジョブを作成します。[Get data query job](#operation/GET_D​ataQueryJob) を使用して、クエリジョブの状況を追跡してクエリ結果の URL を取得できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Post event trigger</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、<code>/events/event-triggers</code>​ エンドポイントに HTTP POST 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Put event trigger</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、<code>/events/event-triggers</code>​ エンドポイントに対する HTTP GET 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Query an accounting code</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、<code>/v1/accounting-codes/{ac-id}</code>​ エンドポイントに HTTP POST 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Query custom object records</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、<code>/custom/query</code>​ エンドポイントに対する HTTP GET 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Query usage records</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、<code>/usage/query</code>​ エンドポイントに対する HTTP GET 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Query usage records in stream</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、<code>/usage/stream-query</code>​ エンドポイントに対する HTTP GET 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Re-open accounting period</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、<code>/v1/accounting-periods/{ap-id}</code>​ エンドポイントに HTTP POST 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Run a workflow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定されたワークフローを実行します。リクエストボディで、ワークフローに渡すパラメーターを含めることができます。ワークフローのタスクによって認識され、選択されるパラメーターについては、最初にパラメーターを定義する必要があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set schema of usage custom field definition</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用状況カスタム項目定義のスキーマを設定します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Submit multiple settings requests as a batch</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">複数の要求をバッチとして送信します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update custom object definition</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、<code>/objects/definition/default/{object}/{id}</code>​ エンドポイントに対する HTTP PUT 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update custom object record</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、<code>/objects/records/default/{object}/{id}</code>​ エンドポイントに対する HTTP PUT 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update individual fields in a custom object record</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">レコードの個別の項目を更新します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Or Delete Custom Object Records As a Batch</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、<code>/workflows/tasks/batch_update</code>​ エンドポイントに対する HTTP PUT 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Tasks In Batch</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、<code>/workflows/tasks/batch_update</code>​ エンドポイントに対する HTTP PUT 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Usage Record</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、<code>/fields/definitions</code>​ Usage エンドポイントに対する HTTP PUT 要求を行います。</p></td>
</tr>
</tbody>
</table>

## [](#zuora-connector-5-0-0-で削除された操作)Zuora Connector 5.0.0 で削除された操作

Zuora Connector から 4 つの操作が削除され、新しい AQuA 用 Anypoint Connector (AQuA Connector) で使用できるようになりました。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 15%;">
<col style="width: 35%;">
<col style="width: 15%;">
<col style="width: 35%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top" colspan="2">Zuora 5.x 2 で削除+</th>
<th class="tableblock halign-left valign-top">Zuora AQuA 1.x での操作名</th>
<th class="tableblock halign-left valign-top">名前</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">説明</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">名前</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">説明</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Aqua_  Delete A Running Job</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">現在のジョブが完了していない場合は削除し、それ以外の場合はエラーがスローされます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Delete a Running Job</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変更なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Aqua_  Get Job Results</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ジョブ ID を使用して集約クエリを取得します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Job Results</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変更なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Aqua_  Get Last Job Completed</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">最後に完了したジョブの詳細を取得します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Last Job Completed</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変更なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Aqua_  Post Query Or Export Deleted Data</p></td>
</tr>
</tbody>
</table>

### [](#crud-操作)CRUD 操作

すべての CRUD 操作が変更され、CRUD が操作名の先頭に追加されました。例をいくつか示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">4.2.x</th>
<th class="tableblock halign-left valign-top">5.0.0</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create import crud operation</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Create Import operation</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Delete bill run crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Delete bill run</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get account crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Get account</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update product crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Update Product</p></td>
</tr>
</tbody>
</table>

### [](#操作名の変更)操作名の変更

一部の操作の名前が更新されています。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">4.2.x</th>
<th class="tableblock halign-left valign-top">5.0.0</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create revenue schedule for invoice item adjustment distribute by date range</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create revenue schedule for invoice item adjustment (distribute by date range)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Remove an event trigger</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DELETE Event Trigger</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Delete usage crud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Delete usage record</p></td>
</tr>
</tbody>
</table>

### [](#項目と値の変更)項目と値の変更

一部の項目およびその対応する値が変更されています。

- `write-off`​ 操作で作成されるクレジット項目操作および課税項目が、それぞれ対応する請求書項目および請求書課税項目に適用されるようになりました。
- 次の項目の値もクレジットメモ項目操作の課税項目に変更されています。
    
    - taxRate  
        この項目の値は `0`​ に設定されるようになりました。
    - exemptAmount  
        この項目の値は `0`​ に設定されるようになりました。
    - taxRateType  
        この項目の値は `null`​ に設定されるようになりました。

## [](#アップグレード前提条件)アップグレード前提条件

アップグレードを実行する前に、次の作業を行う必要があります。

1. 以前のバージョンに復元する必要がある場合に備えて、ファイル、データ、設定のバックアップを作成します。
2. Zuora AQuA Connector をインストールして、以前は Zuora Connector 4.2.x に含まれていた AQuA 操作を置き換えます。

## [](#アップグレード手順)アップグレード手順

以下の手順に従って、Zuora Connector 5.0.0 へのアップグレードを実行します。

1. Studio で Mule プロジェクトを作成します。
2. \[Mule Palette (Mule パレット)\] ビューで、**\[Search in Exchange (Exchange 内を検索)\]**​ をクリックします。
3. \[Add Modules to Project (モジュールをプロジェクトに追加)\] で、検索項目に「Zuora」と入力します。
4. \[Available modules (使用可能なモジュール)\] で、**\[Zuora Connector (Zuora Connector)\]**​ を検索して **\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。
6. pom.xml で `zuora-connector`​ 連動関係バージョンが `5.0.0`​ であることを確認します。

Anypoint Studio はコネクタを自動的にアップグレードします。

## [](#アップグレードを確認する)アップグレードを確認する

コネクタの最新バージョンをインストールしたら、次の手順に従ってアップグレードを確認します。

1. Anypoint Studio で、**\[Problems (問題)\]**​ ビューまたは **\[Console (コンソール)\]**​ ビューにエラーがないことを確認します。
2. プロジェクトの pom.xml を確認し、問題がないことを確認します。
3. 接続をテストして、操作が機能することを確認します。

## [](#トラブルシューティング)トラブルシューティング

パラメーターのキャッシュおよびメタデータのキャッシュで問題がある場合、Anypoint Studio の再起動をお試しください。

## [](#アップグレードの取り消し)アップグレードの取り消し

前のバージョンの Zuora Connector に戻す必要がある場合、プロジェクトの pom.xml で `zuora-connector`​ 連動関係バージョン `5.0.0`​ を前のバージョンに変更します。

Anypoint Studio でプロジェクトの pom.xml を更新する必要があります。

## [](#関連情報)関連情報

[MuleSoft ヘルプセンター](https://help.mulesoft.com)