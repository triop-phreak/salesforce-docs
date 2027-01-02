---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bf61517f369c99fbfd8d5174ef081a1cfd6c5a8a458f36f67b216315d02971a7
title: Zuora Connector の 6.0.x へのアップグレードおよび移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/zuora-connector/latest/zuora-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/jp/zuora-connector/latest/zuora-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 045b6b3a7f922909982009a4f685abc05788f7f62999f1a2b49ffb277cc0402b
description: MuleSoft Documentation Site
products:
  - Zuora Connector
release: "6.0"
latest: true
---
# Zuora Connector の 6.0.x へのアップグレードおよび移行

Zuora 用 Anypoint Connector (Zuora Connector) をバージョン 6.0.x にアップグレードします。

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
<p>5.x.x</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>6.0.x</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#このリリースでの変更)このリリースでの変更

このリリースには、新規および変更された操作、メタデータ、項目、値が含まれています。

## [](#新規操作)新規操作

Zuora Connector 6.0.0 には、次の新しい操作が含まれています。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 75%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top" colspan="2">Zuora 6.0.0 の新しい操作</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Name (名前)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">説明</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Generate an OAuth token</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">生成されるベアラートークンを使用して OAuth クライアントを Zuora REST API で認証することができます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Object POSTFeature</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、/v1/object/feature エンドポイントに対する HTTP POST 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get workflow task usage</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された期間内でのワークフロータスクの日別使用状況を取得します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Object PUTFeature</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、/v1/object/feature/{id} エンドポイントに対する HTTP PUT 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PUT Rev Pro Accounting Codes</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Zuora 請求の特定の製品料金プランチャージ ID に対応する Zuora 収益勘定コードを更新します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update subscription custom fields of a specified subscription version</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定されたバージョンのカスタム項目を更新します。</p></td>
</tr>
</tbody>
</table>

## [](#削除された操作)削除された操作

Zuora Connector 6.0.0 では、次の操作が削除されました。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 75%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top" colspan="2">Zuora 6.0.0 で削除された操作</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Name (名前)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">説明</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Import usage file</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、/usage-imports エンドポイントに対する HTTP POST 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create usage records</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、/usage エンドポイントに対する HTTP POST 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Request breakdown of credit memo items by order</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">注文別に分類された、指定したクレジットメモ項目を取得します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Request breakdown of invoice items by order</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">注文別に分類された、指定した請求書項目を取得します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Delete schema of Usage custom field definition</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、/fields/definitions/Usage エンドポイントに対して HTTP DELETE 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRUD: Delete payment method snapshot</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この REST API リファレンスでは、支払方法スナップショットを削除する方法について説明します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Usage custom field definition</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、/fields/definitions/Usage エンドポイントに対して HTTP GET 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get rating results by account</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、/rating/rated-results/account/{accountNumber} エンドポイントに対する HTTP GET 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get rating results by charge</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、/rating/rated-results/charge/{chargeNumber} エンドポイントに対する HTTP GET 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get rating results by subscription</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、/rating/rated-results/subscription/{subscriptionNumber} エンドポイントに対する HTTP GET 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get rated usage by account</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、/rating/rated-usages/account/{accountNumber} エンドポイントに対する HTTP GET 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get rated usage by charge</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、/rating/rated-usages/charge/{chargeNumber} エンドポイントに対する HTTP GET 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get rated usage by subscription</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、/rating/rated-usages/subscription/{subscriptionNumber} エンドポイントに対する HTTP GET 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get status of usage import</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get details of usage import</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Download usage import failure file</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、/usage-imports/{id}/errors エンドポイントに対する HTTP GET 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Download usage import file</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、/usage-imports/{id}/import-file エンドポイントに対する HTTP GET 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get status of usage import</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、/usage-imports/{id}/status エンドポイントに対する HTTP GET 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Download usage file template</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、/usage-imports/templates/html エンドポイントに対する HTTP GET 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Query usage records in stream</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、/usage/stream-query エンドポイントに対して HTTP GET 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get breakdown of credit memo by order</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">注文別に分類された指定されたクレジットメモを取得します。1 つのクレジットメモ項目を注文関連項目のリストに分類することができます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get breakdown of invoice by order</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">注文別に分類された指定された請求書を取得します。1 つの請求書項目を注文関連項目のリストに分類することができます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get rated result for order</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された注文のすべてのサブスクリプションの評価結果を取得します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用状況カスタム項目定義のスキーマを設定します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作では、/fields/definitions/Usage エンドポイントに対して HTTP PUT 要求を行います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update usage record</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された使用状況レコードの特定の情報を更新します。</p></td>
</tr>
</tbody>
</table>

## [](#操作パラメーターの変更)操作パラメーターの変更

次の操作が変更されています。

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
<th class="tableblock halign-left valign-top" colspan="3">Zuora 5.x に存在</th>
<th class="tableblock halign-left valign-top" colspan="3">Zuora 6.x で変更された操作</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作名</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力パラメーター</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">出力パラメーター</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作名</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力パラメーター</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">出力パラメーター</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Credit Memo From Charge</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Credit Memo From Charge</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">taxStatus (追加) taxMessage (追加)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Credit Memo</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Credit Memo</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">taxStatus (追加) taxMessage (追加)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Credit Memo</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Credit Memo</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">taxStatus (追加) taxMessage (追加)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apply Credit Memo</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apply Credit Memo</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">taxStatus (追加) taxMessage (追加)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Unapply Credit Memo</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Unapply Credit Memo</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">taxStatus (追加) taxMessage (追加)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cancel Credit Memo</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cancel Credit Memo</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">taxStatus (追加) taxMessage (追加)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Post Credit Memo</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Post Credit Memo</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">taxStatus (追加) taxMessage (追加)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Unpost Credit Memo</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Unpost Credit Memo</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">taxStatus (追加) taxMessage (追加)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Credit Memos</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Credit Memos</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">taxStatus (creditmemos に追加) taxMessage (creditmemos に追加)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Debit Memo From Charge</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Debit Memo From Charge</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>accountNumber (追加) (条件によっては必須)
accountId (条件によっては必須)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Debit Memo From Charge</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Debit Memo From Charge</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">taxStatus (追加) taxMessage (追加)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Debit Memo</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Debit Memo</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">taxStatus (追加) taxMessage (追加)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Debit Memo</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Debit Memo</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">taxStatus (追加) taxMessage (追加)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cancel Debit Memo</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cancel Debit Memo</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">taxStatus (追加) taxMessage (追加)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Post Debit Memo</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Post Debit Memo</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">taxStatus (追加) taxMessage (追加)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Unpost Debit Memo</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Unpost Debit Memo</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">taxStatus (追加) taxMessage (追加)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Debit Memos</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Debit Memos</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">taxStatus (debitmemos に追加) taxMessage (debitmemos に追加)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Credit Memo From Invoice</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Credit Memo From Invoice</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>items (quantity に追加)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">taxStatus (追加) taxMessage (追加)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Debit Memo From Invoice</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Debit Memo From Invoice</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>items (quantity に追加)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">taxStatus (追加) taxMessage (追加)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Submit Data Query</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>outputFormat (JSON)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Submit Data Query</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>TSV (outputFormat に追加) DSV (outputFormat に追加)
outputFormat (JSONL)
columnSeparator (追加)
useIndexJoin (追加)
readDeleted (追加)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Subscription</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Subscription</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">gatewayId (追加) paymentMethodId (追加)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cancel Authorization</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>accountId
   accountNumber</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cancel Authorization</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>paymentGatewayId (追加) (省略可能)
accountId (変更) (省略可能)
accountNumber (変更) (省略可能)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Return Hosted Pages</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>pageSize
nextPage</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Return Hosted Pages</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>pageSize (削除)
nextPage (削除)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Preview Order</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Preview Order</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">description (追加)
paymentMethod (newSubscriptionOwnerAccount に追加)
chargeModelData (various fields に追加)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Preview Order Asynchronously</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Preview Order Asynchronously</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">description (追加)
paymentMethod (newSubscriptionOwnerAccount に追加)
chargeModelData (various fields に追加)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Order</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Order</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">description (追加)
paymentMethod (various fields に追加)
chargeModelData (various fields に追加)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Order Asynchronously</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Order Asynchronously</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">description (追加)
paymentMethod (various fields に追加)
chargeModelData (various fields に追加)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get All Orders</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get All Orders</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>description (orders に追加)
paymentMethod (newSubscriptionOwnerAccount に追加)
chargeModelData (pricing に追加)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Orders By Subscription Owner</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Orders By Subscription Owner</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>description (orders に追加)
paymentMethod (newSubscriptionOwnerAccount に追加)
chargeModelData (pricing に追加)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Orders By Subscription Number</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Orders By Subscription Number</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>description (orders に追加)
paymentMethod (newSubscriptionOwnerAccount に追加)
chargeModelData (pricing に追加)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Orders By Invoice Owner</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Orders By Invoice Owner</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>description (orders に追加)
paymentMethod (newSubscriptionOwnerAccount に追加)
chargeModelData (pricing に追加)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get An Order</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get An Order</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>description (order に追加)
paymentMethod (newSubscriptionOwnerAccount に追加)
chargeModelData (pricing に追加)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Order Metrics For Evergreen Subscription</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Order Metrics For Evergreen Subscription</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>description (order に追加)
paymentMethod (newSubscriptionOwnerAccount に追加)
chargeModelData (pricing に追加)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Account</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Account</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">paymentMethod (追加)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Payment Method</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Payment Method</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">IBAN (追加)
businessIdentificationCode (追加)
accountNumber (追加)
identityNumber (追加)
bankCode (追加)
branchCode (追加)
SEPA (type に追加)
Betalingsservice (type に追加)
Autogiro (type に追加)
Bacs (type に追加)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Query Custom Object Records</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Query Custom Object Records</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ids (追加されたクエリパラメーター)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update invoices</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update invoices</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">invoiceDate (invoices に追加)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Crud: Post or Cancel Build Run</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Crud: Post or Cancel Build Run</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>invoiceDate (追加)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Sequence Set</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Sequence Set</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>payment (sequenceSets に追加)
refund (sequenceSets に追加)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">payment (sequenceSets に追加)
  refund (sequenceSets に追加)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Sequence Set</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Sequence Set</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>payment (追加)
refund (追加)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Sequence Set</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Sequence Set</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">payment (sequenceSets に追加)
  refund (sequenceSets に追加)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Sequence Set</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Sequence Set</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">payment (sequenceSets に追加)
  refund (sequenceSets に追加)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Custom Object Definition</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Custom Object Definition</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>required (追加)
Zuora-Version (追加されたヘッダーパラメーター)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">required (追加)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get All Custom Object Definitions</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get All Custom Object Definitions</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Zuora-Version (追加されたヘッダーパラメーター)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">filterable (追加)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Custom Object Definition</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Custom Object Definition</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>filterable (追加)
Zuora-Version (追加されたヘッダーパラメーター)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">filterable (追加)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Custom Object Definition</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Custom Object Definition</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Zuora-Version (追加されたヘッダーパラメーター)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">filterable (追加)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Delete Custom Object Definition</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Delete Custom Object Definition</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Zuora-Version (追加されたヘッダーパラメーター)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Custom Object Records</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Custom Object Records</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Zuora-Version (追加されたヘッダーパラメーター)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Query Custom Object Records</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Query Custom Object Records</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Zuora-Version (追加されたヘッダーパラメーター)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Custom Object Record</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Custom Object Record</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Zuora-Version (追加されたヘッダーパラメーター)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Custom Object Record</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Custom Object Record</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Zuora-Version (追加されたヘッダーパラメーター)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Individual Fields In A Custom Object Record</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Individual Fields In A Custom Object Record</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Zuora-Version (追加されたヘッダーパラメーター)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Delete Custom Object Record</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Delete Custom Object Record</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Zuora-Version (追加されたヘッダーパラメーター)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Or Delete Custom Object Records As A Batch</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Or Delete Custom Object Records As A Batch</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Zuora-Version (追加されたヘッダーパラメーター)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Invoice</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Invoice</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>invoiceDate (追加)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Refund Credit Memo</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Refund Credit Memo</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>gatewayOptions (追加)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Refund Payment</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Refund Payment</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>gatewayOptions (追加)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Preview Subscription</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Preview Subscription</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>chargeModelConfiguration (chargeOverrides に追加)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Subscription</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Subscription</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>chargeModelConfiguration (chargeOverrides に追加)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Subscription</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Subscription</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>chargeModelConfiguration (chargeOverrides と chargeUpdateDetails に追加)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Subscription By Account</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Subscription By Account</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>chargeModelConfiguration (ratePlanCharges に追加)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Subscriptions By Key</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Subscriptions By Key</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>chargeModelConfiguration (ratePlanCharges に追加)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Subscriptions By Key And Version</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Subscriptions By Key And Version</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>chargeModelConfiguration (ratePlanCharges に追加)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">All Actions Operations</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">All Actions Operations</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>rejectUnknownFields (追加されたクエリパラメーター)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">All Crud Post Operations</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">All Crud Post Operations</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>rejectUnknownFields (追加されたクエリパラメーター)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">All Crud Put Operations</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">All Crud Put Operations</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>rejectUnknownFields (追加されたクエリパラメーター)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
</tbody>
</table>

## [](#アップグレード前提条件)アップグレード前提条件

アップグレードを実行する前に、次の作業を行う必要があります。

1. 以前のバージョンに復元する必要がある場合に備えて、ファイル、データ、設定のバックアップを作成します。
2. Zuora Connector をインストールして、以前は Zuora Connector 5.x.x に含まれていた Zuora 操作を置き換えます。

## [](#アップグレード手順)アップグレード手順

以下の手順に従って、Zuora Connector 6.0.0 へのアップグレードを実行します。

1. Studio で Mule プロジェクトを作成します。
2. \[Mule Palette (Mule パレット)\] ビューで、​**\[Search in Exchange (Exchange 内を検索)\]**​ をクリックします。
3. \[Add Modules to Project (モジュールをプロジェクトに追加)\] で、検索項目に「Zuora」と入力します。
4. \[Available modules (使用可能なモジュール)\] で、​**\[Zuora Connector\]**​ を検索して ​**\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。
6. `pom.xml`​ で ​`zuora-connector`​ 連動関係バージョンが ​`6.0.0`​ であることを確認します。

Anypoint Studio はコネクタを自動的にアップグレードします。

## [](#アップグレードを確認する)アップグレードを確認する

コネクタの最新バージョンをインストールしたら、次の手順に従ってアップグレードを確認します。

1. Anypoint Studio で、​**\[Problems (問題)\]**​ ビューまたは ​**\[Console (コンソール)\]**​ ビューにエラーがないことを確認します。  
    
    - アプリケーションを Anypoint Platform から実行している場合、出力は Anypoint Studio のコンソールウィンドウに表示される。
    - コマンドラインから Mule を使用してアプリケーションを実行している場合、アプリケーションログは OS コンソールに表示される。
        
        アプリケーションのログファイル (​`log4j2.xml`​) でログファイルパスがカスタマイズされていない場合、デフォルトの場所 ​`MULE_HOME/logs/<app-name>.log`​ でアプリケーションログを表示することもできます。
2. プロジェクトの ​`pom.xml`​ をチェックして、問題がないことを確認します。
3. 接続をテストして、操作が機能することを確認します。

## [](#トラブルシューティング)トラブルシューティング

パラメーターのキャッシュおよびメタデータのキャッシュで問題がある場合、Anypoint Studio の再起動をお試しください。

## [](#アップグレードの取り消し)アップグレードの取り消し

前のバージョンの Zuora Connector に戻す必要がある場合、プロジェクトの ​`pom.xml`​ で ​`zuora-connector`​ 連動関係バージョン ​`6.0.0`​ を前のバージョンに変更します。

Anypoint Studio でプロジェクトの ​`pom.xml`​ を更新する必要があります。

## [](#関連情報)関連情報

[MuleSoft ヘルプセンター](https://help.mulesoft.com)