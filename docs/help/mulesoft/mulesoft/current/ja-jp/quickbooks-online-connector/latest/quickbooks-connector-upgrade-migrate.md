---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 298c6d463aea3d06291923f6e4c7f715ac80d14dc05f591e4f04c0dccaac5033
title: Quickbooks Connector のバージョン 2.0 へのアップグレードおよび移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/quickbooks-online-connector/latest/quickbooks-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/jp/quickbooks-online-connector/latest/quickbooks-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7302890ec2a6d2775afc07cb9cd823b5e779cf545191b94fc3d93ea47d505a3b
description: MuleSoft Documentation Site
products:
  - QuickBooks Online Connector
release: "2.0"
latest: true
---
# Quickbooks Connector のバージョン 2.0 へのアップグレードおよび移行

Quickbooks 用 Anypoint Connector (Quickbooks Connector) をバージョン 2.x にアップグレードします。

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
<p>1.x</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.x</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#このリリースでの変更)このリリースでの変更

このリリースには、次の変更が含まれています。

- 一部の操作に対する次の変更
    
    - [変更された操作名](#changed_operations)
    - **Get query**​ 操作では、​`/query`​ エンドポイントに対して HTTP POST 要求ではなく HTTP GET 要求を行うようになりました。
    - **Get invoice by invoice id**​ 操作では、​`/invoice/{invoiceId}`​ エンドポイントに対して HTTP POST 要求ではなく HTTP GET 要求を行うようになりました。
    - **Upload**​ 操作では、​**File\_content\_0-Body**​ パラメーター、​**File\_content\_0-Filename**​ パラメーター、および ​**File\_metadata\_0-Body**​ パラメーターが使用されるようになりました。
    - **Content type (コンテンツタイプ)**​ パラメーターがすべての操作から削除されました。
    - **Accept (受け入れ)**​ パラメーターがすべての操作から削除されました。
    - **Body (本文)**​ パラメーターが一部の操作に追加されました。
- [追加されたソース](#new_sources)

## [](#changed_operations)操作の変更

次の表に、操作名の変更を示します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Quickbooks 1.x の操作</th>
<th class="tableblock halign-left valign-top">Quickbooks 2.0 の変更</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Account Post2</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Create account</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Account Update</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Create account update</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Attachable Post3</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Create attachable</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Batch Post</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Create batch</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bill Post3</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Create bill</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Billpayment Post3</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Create billpayment</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Class Post3</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Create class</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Creditmemo Post3</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Create creditmemo</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Customer Post3</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Create customer</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Department Post3</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Create department</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Deposit Post3</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Create deposit</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Employee Post3</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Create employee</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Estimate Post3</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Create estimate</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Invoice Post4</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Create invoice</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Item Post3</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Create item</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Journalentry Post3</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Create journalentry</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Payment Post3</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Create payment</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Paymentmethod Post3</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Create paymentmethod</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Preferences Post</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Create preferences</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Purchase Post3</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Create purchase</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Purchaseorder Post3</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Create purchaseorder</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Query Post32</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get query</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Refundreceipt Post3</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Create refundreceipt</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Salesreceipt Post4</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Create salesreceipt</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Taxagency Post</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Create taxagency</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Taxservice Taxcode Post</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Create taxservice taxcode</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Term Post3</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Create term</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Timeactivity Post4</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Create timeactivity</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Transfer Post3</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Create transfer</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Upload Post</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Create upload</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Vendor Post3</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Create vendor</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Vendorcredit Post3</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Create vendorcredit</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Account Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get account by account id</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Attachable Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get attachable by attachable id</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bill Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get bill by bill id</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Billpayment Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get billpayment by billpayment id</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Cdc Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get cdc</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Class Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get class by class id</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Companyinfo By Companyid Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get companyinfo by company id</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Creditmemo Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get creditmemo by creditmemo id</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Customer Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get customer by customer id</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Department Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get department by department id</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Deposit Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get deposit by deposit id</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Employee Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get employee by employee id</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Estimate Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get estimate by estimate id</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Exchangerate Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get exchangerate</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Invoice Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get invoice by invoice id</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Item ID Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get item by item id</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Journalentry Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get journalentry by journalentry id</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Payment174Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get payment by payment id</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Paymentmethod Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get paymentmethod by paymentmethod id</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Preferences Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get preferences</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Purchase Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get purchase by purchase id</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Purchaseorder Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get purchaseorder by purchaseorder id</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Refundreceipt Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get refundreceipt by refundreceipt id</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reports Account List Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get reports account list</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reports Aged Payable Detail Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get reports aged payable detail</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reports Aged Payables Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get reports aged payables</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reports Aged Receivable Detail Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get reports aged receivable detail</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reports Aged Receivables Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get reports aged receivables</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reports Balance Sheet Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get reports balance sheet</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reports Cash Flow Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get reports cash flow</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reports Class Sales Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get reports class sales</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reports Customer Balance Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get reports customer balance</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reports Customer Balance Detail Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get reports customer balance detail</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reports Customer Income Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get reports customer income</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reports Customer Sales Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get reports customer sales</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reports Department Sales Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get reports department sales</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reports General Ledger Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get reports general ledger</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reports Inventory Valuation Summary Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get reports inventory valuation summary</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reports Item Sales Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get reports item sales</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reports Profit And Loss Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get reports profit and loss</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reports Profit And Loss Detail Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get reports profit and loss detail</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reports Transaction List Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get reports transaction list</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reports Trial Balance Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get reports trial balance</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reports Vendor Balance Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get reports vendor balance</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reports Vendor Balance Detail Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get reports vendor balance detail</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Reports Vendor Expenses Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get reports vendor expenses</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Salesreceipt Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get salesreceipt by salesreceipt id</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Taxagency Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get taxagency by taxagency id</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Taxcode Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get taxcode by taxcode id</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Taxrate Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get taxrate by taxrate id</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Term Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get term by term id</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Transfer Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get transfer by transfer id</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Vendor Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get vendor by vendor id</strong>​ に変更されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Vendorcredit Get</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作名が ​<strong>Get vendorcredit by vendorcredit id</strong>​ に変更されました。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#new_sources)新規ソース

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Quickbooks ソース</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">パラメーター</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">On new customer</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい顧客ごとにイベントをトリガーします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Configuration (設定)</p>
</li>
<li>
<p>Created time (作成時刻)</p>
</li>
<li>
<p>Config Ref (設定参照)</p>
</li>
<li>
<p>Primary Node Only (プライマリノードのみ)</p>
</li>
<li>
<p>Scheduling Strategy (スケジュール戦略)</p>
</li>
<li>
<p>Streaming Strategy (ストリーミング戦略)</p>
</li>
<li>
<p>Redelivery Policy (再配信ポリシー)</p>
</li>
<li>
<p>Reconnection Strategy (再接続戦略)</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">On new invoice</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい請求書ごとにイベントをトリガーします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Configuration (設定)</p>
</li>
<li>
<p>Created time (作成時刻)</p>
</li>
<li>
<p>Config Ref (設定参照)</p>
</li>
<li>
<p>Primary Node Only (プライマリノードのみ)</p>
</li>
<li>
<p>Scheduling Strategy (スケジュール戦略)</p>
</li>
<li>
<p>Streaming Strategy (ストリーミング戦略)</p>
</li>
<li>
<p>Redelivery Policy (再配信ポリシー)</p>
</li>
<li>
<p>Reconnection Strategy (再接続戦略)</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">On new item</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい品目ごとにイベントをトリガーします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Configuration (設定)</p>
</li>
<li>
<p>Created time (作成時刻)</p>
</li>
<li>
<p>Config Ref (設定参照)</p>
</li>
<li>
<p>Primary Node Only (プライマリノードのみ)</p>
</li>
<li>
<p>Scheduling Strategy (スケジュール戦略)</p>
</li>
<li>
<p>Streaming Strategy (ストリーミング戦略)</p>
</li>
<li>
<p>Redelivery Policy (再配信ポリシー)</p>
</li>
<li>
<p>Reconnection Strategy (再接続戦略)</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">On updated customer</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>更新された顧客ごとにイベントをトリガーします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Configuration (設定)</p>
</li>
<li>
<p>Last Updated Time (最終更新時刻)</p>
</li>
<li>
<p>Config Ref (設定参照)</p>
</li>
<li>
<p>Primary Node Only (プライマリノードのみ)</p>
</li>
<li>
<p>Scheduling Strategy (スケジュール戦略)</p>
</li>
<li>
<p>Streaming Strategy (ストリーミング戦略)</p>
</li>
<li>
<p>Redelivery Policy (再配信ポリシー)</p>
</li>
<li>
<p>Reconnection Strategy (再接続戦略)</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">On updated invoice</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>更新された請求書ごとにイベントをトリガーします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Configuration (設定)</p>
</li>
<li>
<p>Last Updated Time (最終更新時刻)</p>
</li>
<li>
<p>Config Ref (設定参照)</p>
</li>
<li>
<p>Primary Node Only (プライマリノードのみ)</p>
</li>
<li>
<p>Scheduling Strategy (スケジュール戦略)</p>
</li>
<li>
<p>Streaming Strategy (ストリーミング戦略)</p>
</li>
<li>
<p>Redelivery Policy (再配信ポリシー)</p>
</li>
<li>
<p>Reconnection Strategy (再接続戦略)</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">On updated item</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>更新された品目ごとにイベントをトリガーします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Configuration (設定)</p>
</li>
<li>
<p>Last Updated Time (最終更新時刻)</p>
</li>
<li>
<p>Config Ref (設定参照)</p>
</li>
<li>
<p>Primary Node Only (プライマリノードのみ)</p>
</li>
<li>
<p>Scheduling Strategy (スケジュール戦略)</p>
</li>
<li>
<p>Streaming Strategy (ストリーミング戦略)</p>
</li>
<li>
<p>Redelivery Policy (再配信ポリシー)</p>
</li>
<li>
<p>Reconnection Strategy (再接続戦略)</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

## [](#アップグレード前提条件)アップグレード前提条件

アップグレードを実行する前に、次の作業を行う必要があります。

1. 以前のバージョンに復元する必要がある場合に備えて、ファイル、データ、設定のバックアップを作成します。
2. Quickbooks Connector v2.x をインストールし、以前に Quickbooks Connector v1.x に含まれていた Quickbooks 操作を置き換えます。

## [](#アップグレード手順)アップグレード手順

以下の手順でアップグレードを実行します。

1. Anypoint Studio で、Mule プロジェクトを作成します。
2. **\[Mule Palette (Mule パレット)\]**​ で、​**\[Search in Exchange (Exchange 内を検索)\]**​ をクリックします。
3. **\[Add Dependencies to Project (連動関係をプロジェクトに追加)\]**​ で、検索項目に「​`quickbooks`​」と入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ で、​**\[Quickbooks Connector\]**​ を選択して ​**\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。
6. Mule プロジェクトの ​`pom.xml`​ ファイルで ​`quickbooks-connector`​ 連動関係のバージョンが ​`2.x.x`​ であることを確認します。

Studio はコネクタを自動的にアップグレードします。

### [](#アップグレードを確認する)アップグレードを確認する

コネクタの最新バージョンをインストールしたら、次の手順に従ってアップグレードを確認します。

1. Studio の ​**\[Problems (問題)\]**​ または ​**\[Console (コンソール)\]**​ ビューでエラーがないことを確認します。
2. プロジェクトの ​`pom.xml`​ ファイルに問題がないことを確認します。
3. 接続をテストして、操作が機能することを確認します。

## [](#トラブルシューティング)トラブルシューティング

パラメーターおよびメタデータのキャッシュに問題がある場合は、Studio を再起動してください。

### [](#アップグレードの復元)アップグレードの復元

以前のバージョンの Quickbooks Connector に戻す必要がある場合、プロジェクトの ​`pom.xml`​ ファイルの ​`quickbooks-connector`​ 連動関係バージョンを前のバージョンに変更します。

Anypoint Studio でプロジェクトの ​`pom.xml`​ ファイルを更新する必要があります。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)