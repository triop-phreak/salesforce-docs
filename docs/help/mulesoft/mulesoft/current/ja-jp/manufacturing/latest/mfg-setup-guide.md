---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e6054a1cdf6786b47408a2ec1495deb7e68e80f9e02ee119c0f073fc29e7a85a
title: アクセラレーター設定ガイド
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/manufacturing/latest/mfg-setup-guide.md
canonical_url: https://docs.mulesoft.com/jp/manufacturing/latest/mfg-setup-guide
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 95c676bff45f6579a7d3dae464d77f919c5627475ee13d579b046c02982e775c
description: MuleSoft Documentation Site
products:
  - Manufacturing
release: "1.4"
latest: true
---
# アクセラレーター設定ガイド

このページには、このソリューションで提供されるユースケースを実装するために必要なさまざまなシステムおよび製品の設定に関する指針が記載されています。

## [](#salesforce-manufacturing-cloud)Salesforce Manufacturing Cloud

エンドツーエンドで機能するために、顧客、商品、販売注文の同期のユースケースで作成する必要のあるカスタム項目に関する指標を以下に示します。

## [](#カスタム項目)カスタム項目

対応するオブジェクトで次の項目を作成する必要があります。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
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
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">取引先</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global_Customer_Id__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">36</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Y</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Y</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">注文</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global_SalesOrder_Id__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">36</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Y</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Y</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">注文</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Total_Tax__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Currency (通貨)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10,2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Y</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Y</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">注文</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">OrderTotalAmount__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Formula (Currency) (数式 (通貨))</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10,2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Y</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Y</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">注文総額は、Shipping<em>c、Total_Tax</em>c、TotalAmount の合計です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Product2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global_Product_Id__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">36</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Y</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Y</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

## [](#anypoint-mq-設定)Anypoint MQ 設定

[MFG Common Resources (MFG 共通リソース) プロジェクト](https://anypoint.mulesoft.com/exchange/org.mule.examples/mfg-common-resources-src/)​の Anypoint-MQ-Queues-Exchanges Postman コレクションにより、アクセラレーターコンポーネントで必要なすべての MQ の宛先が事前に作成されます。

コレクションでは、まず開発環境テンプレートを Postman ワークスペースに割り当てて適切な値を割り当てる必要があります。正常に実行されると、次の MQ の宛先が作成されます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">キュー名</th>
<th class="tableblock halign-left valign-top">Exchange へのバインド</th>
<th class="tableblock halign-left valign-top">デッドレターキュー名</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">mfg-customer-update-queue</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">accelerator-customer-update-exchange</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">mfg-customer-update-queue-dlq</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">mfg-product-update-queue</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">accelerator-product-update-exchange</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">mfg-product-update-queue-dlq</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">mfg-order-update-queue</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">accelerator-order-update-exchange</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">mfg-order-update-queue-dlq</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">mfg-rebatepayout-create-queue</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">mfg-rebatepayout-create-exchange</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">mfg-rebatepayout-create-dl-queue</p></td>
</tr>
</tbody>
</table>

## [](#s4hana-での設定)S/4HANA での設定

このユースケースに必要なすべての設定の契約を以下に示します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">通信契約</th>
<th class="tableblock halign-left valign-top">サービス名</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SAP_COM_0008</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ビジネスパートナー - SAP S/4HANA Cloud からクライアントに複製されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SAP_COM_0009</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">商品カタログ - SAP S/4HANA Cloud からクライアントに複製されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SAP_COM_0287</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">販売注文一括複製インテグレーション</p></td>
</tr>
</tbody>
</table>

## [](#通信契約を設定する)通信契約を設定する

販売注文価格設定要素を複製する通信契約 ​SAP\_COM\_0287​ では、次の設定が必要になります。

1. **通信契約**​申請を入力するか、契約を編集または作成します。
2. アウトバウンドサービスセクションで、以下を入力します。

![SAP\_COM\_0287 の設定](https://www.mulesoft.com/ext/solutions/images/mfg-saphana-setup-1.png)

## [](#カスタム項目-2)カスタム項目

ユースケースの対応するオブジェクトの次の項目を作成します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">BusinessPartner</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_MPARTYROLEID_M​_bus</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">40</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Y</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Y</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SalesOrder</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_MORDERID_MFG_SDH</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">40</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Y</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Y</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Product</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_U​nvProductId_​M_PRD</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">40</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Y</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Y</p></td>
</tr>
</tbody>
</table>

## [](#カスタム-cds-ビュー)カスタム CDS ビュー

- 名前: YY1\_J​ournalEntryItem\_Info
- 代表キー: AccountingDocument
- シナリオ: 外部 API
- データソース: I\_J​ournalEntryItem
- 要素:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">別名</th>
<th class="tableblock halign-left valign-top">パス</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">キー</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SourceLedger</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">I_J​ournalEntryItem.SourceLedger</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CHAR (2)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CompanyCode</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">I_J​ournalEntryItem.CompanyCode</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CHAR (4)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FiscalYear</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">I_J​ournalEntryItem.FiscalYear</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">NUMC (4)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AccountingDocument</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">I_J​ournalEntryItem.AccountingDocument</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CHAR (10)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">LedgerGLLineItem</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">I_J​ournalEntryItem.LedgerGLLineItem</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CHAR(6)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Ledger</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">I_J​ournalEntryItem.Ledger</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CHAR(2)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AccountingDocumentType</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">I_J​ournalEntryItem.AccountingDocumentType</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CHAR(2)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Customer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">I_J​ournalEntryItem.Customer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CHAR(10)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_E​xtPaym​ID_MFG_JEI</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">I_J​ournalEntryItem.YY1_SME_E​xtPaym​ID_MFG_JEI</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CHAR(20)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CreationDate</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">I_J​ournalEntryItem._JournalEntry.AccountingDocumentCreationDate</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DATS (8)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">LastChangeDate</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">I_J​ournalEntryItem._JournalEntry.LastChangeDate</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DATS (8)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IsReversed</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">I_J​ournalEntryItem._JournalEntry.IsReversed</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CHAR(1)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ReversalReason</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">I_J​ournalEntryItem._JournalEntry.ReversalReason</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CHAR(2)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ReverseDocument</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">I_J​ournalEntryItem._JournalEntry.ReverseDocument</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CHAR(10)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ClearingDate</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">I_J​ournalEntryItem.ClearingDate</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DATS (8)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ClearingAccountingDocument</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">I_J​ournalEntryItem.ClearingAccountingDocument</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CHAR(10)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ClearingDocumentLastChangeDate</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">I_J​ournalEntryItem._ClearingAccountingDocument.LastChangeDate</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DATS (8)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ClearingDocumentCreationDate</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">I_J​ournalEntryItem._ClearingAccountingDocument.AccountingDocumentCreationDate</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DATS (8)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ClearingDocumentCreationTime</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">I_J​ournalEntryItem._ClearingAccountingDocument.CreationTime</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TIMS (6)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AmountInCompanyCodeCurrency</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">I_J​ournalEntryItem._ClearingAccountingDocument._OperationalAcctgDocItem.AmountInCompanyCodeCurrency</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CURR (23,2)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AmountInTransactionCurrency</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">I_J​ournalEntryItem._ClearingAccountingDocument._OperationalAcctgDocItem.AmountInTransactionCurrency</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CURR (23,2)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TransactionCurrency</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">I_J​ournalEntryItem._ClearingAccountingDocument._OperationalAcctgDocItem.TransactionCurrency</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CUKY (5)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CompanyCodeCurrency</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">I_J​ournalEntryItem._ClearingAccountingDocument._OperationalAcctgDocItem.CompanyCodeCurrency</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CUKY (5)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>

この CDS ビューをインバウンドサービスとして追加して、カスタム通信シナリオを作成する必要があります。パブリッシュされたら、カスタム通信シナリオを使用して通信契約を作成します。その契約には、ジャーナルエントリ項目情報を取得するサービス URL が含まれます。

## [](#関連情報)関連情報

- [前提条件](https://docs.mulesoft.com/jp/manufacturing/latest/prerequisites)
- [MuleSoft Accelerator for Manufacturing](https://docs.mulesoft.com/jp/manufacturing/latest/)