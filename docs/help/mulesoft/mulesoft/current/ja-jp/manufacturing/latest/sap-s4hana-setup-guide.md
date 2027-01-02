---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3ec012ef8190ef6ded9ed91bfaf91a2f0c6992d12cf77cf73779c31c239ff642
title: 販売リベート管理に関する SAP S4HANA セットアップガイド
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/manufacturing/latest/sap-s4hana-setup-guide.md
canonical_url: https://docs.mulesoft.com/jp/manufacturing/latest/sap-s4hana-setup-guide
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 554b222223c5e7f448ac296e17e6d23d459e79669ed4df9626bd5a29ed2298ac
description: MuleSoft Documentation Site
products:
  - Manufacturing
release: "1.4"
latest: true
---
# 販売リベート管理に関する SAP S4HANA セットアップガイド

## [](#通信契約)通信契約

このユースケースに必要な設定の契約を以下に示します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">通信契約</th>
<th class="tableblock halign-left valign-top">サービス名</th>
<th class="tableblock halign-left valign-top">プロトコル</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SAP_COM_0002</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Journal Entry - Post (Synchronous) (ジャーナルエントリ - POST (同期))</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SOAP</p></td>
</tr>
</tbody>
</table>

## [](#カスタム項目)カスタム項目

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
<th class="tableblock halign-left valign-top">SAP 項目名</th>
<th class="tableblock halign-left valign-top">データ型</th>
<th class="tableblock halign-left valign-top">長さ</th>
<th class="tableblock halign-left valign-top">一意</th>
<th class="tableblock halign-left valign-top">ExternalID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">リベート支払</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">YY1_SME_E​xtPaym​ID_MFG</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">20</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Y</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Y</p></td>
</tr>
</tbody>
</table>

この項目は、前のセクションで説明されている SOAP サービスで使用することもできます。これを行うには、Fiori アプリケーションのカスタム項目、ロジック、セクション SOAP API を使用します。サービスを見つけて、有効にします。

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