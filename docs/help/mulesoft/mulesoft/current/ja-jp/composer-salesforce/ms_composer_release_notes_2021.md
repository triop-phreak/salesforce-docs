---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0b7b9e3f95de8da42be655713dc18c1eff3150dbb1ef0606c8e355a84179134d
title: MuleSoft Composer for Salesforce のリリースノート - 2021
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/composer-salesforce/ms_composer_release_notes_2021.md
canonical_url: https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_release_notes_2021
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 50091b4687cd54638d53da230d3c5a63f251cad25a25bec801214fe3545ba79b
description: MuleSoft Documentation Site
products:
  - Composer for Salesforce
latest: true
---
# MuleSoft Composer for Salesforce のリリースノート - 2021

MuleSoft Composer for Salesforce を使用して、コネクテッドエクスペリエンスをすばやくビルドします。開発リソースがデータのロック解除、アプリケーションの統合、および真の顧客価値を作り出すビジネスプロセスの自動化を行うのを待機する必要はありません。

新しいバージョンがリリースされると自動的に使用できるようになります。新しいバージョンに移行するためにタスクを実行する必要はありません。

日付別の既知の問題のリストについては、​[「MuleSoft Composer for Salesforce の既知の問題」](https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_release_notes_ki)​を参照してください。

## [](#2021-年-12-月-21-日)2021 年 12 月 21 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Asana とコンポーザー間の接続を確立するときにエラーが表示されていた Asana Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-12452</p></td>
</tr>
</tbody>
</table>

## [](#2021-年-12-月-16-日)2021 年 12 月 16 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- Google Sheets Connector で Create/Update Row アクション使用するときに複数のデータ行を転送できるようになりました。

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">これまで、Google Sheets Connector では、Google スプレッドシートがトリガーである場合、割り当てられたデータ型 (​<code>int</code>​ (整数) や ​` <code>​bool</code> (ブール)) に関係なく、すべての出力項目が ​<code>text</code>​ (テキスト) として返されていました。そのため、アクションでトリガーデータピルをテキスト以外の項目にマップしようとすると、エラーが発生していました。現在、トリガー項目で元のデータ型が保持されるようになり、後続のアクションで適切にマップできます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-227701、COCN-575</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">スペースが含まれるドキュメントのメタデータが失敗する Google Sheets Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">COCN-742</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ライブラリの連動関係がアップグレードされました。</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

## [](#2021-年-12-月-9-日)2021 年 12 月 9 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Xero Connector のメタデータページネーションの問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CSCA-1106</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Xero Connector の ​<strong>Get contact by ID</strong>​ および ​<strong>Search contacts</strong>​ アクションのサンプルデータ要求が失敗する問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CSCA-1044</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Xero API の対応する項目名に合わせて Xero Connector の項目表示ラベルが修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CSCA-1043</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Xero Connector の項目表示ラベルが修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CSCA-1040</p></td>
</tr>
</tbody>
</table>

## [](#2021-年-12-月-2-日)2021 年 12 月 2 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- NetSuite Connector で ​**\[Job (ジョブ)\]**​ レコードタイプがサポートされるようになりました。
- NetSuite Connector で ​**Update Record**​ アクションの ​**\[ID Type (ID 種別)\]**​ 項目の ​**\[External (外部)\]**​ 値がサポートされるようになりました。
- NetSuite Connector で ​**Delete Record**​ アクションの ​**\[ID Type (ID 種別)\]**​ 値がサポートされるようになりました。
- NetSuite Connector で ​**\[Assembly Item (アセンブリ項目)\]**​ レコードタイプがサポートされるようになりました。

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">一部のメタデータサブカテゴリが空の場合、フローでメタデータが更新されることがあります。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-23496</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">空の値が含まれるカスタム項目を処理するときの問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-23068</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite XML 要求で runServerSuiteScriptAndTriggerWorkflows フラグが必要なくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-22758</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">日時カスタム項目を処理するときの問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">COCN-735</p></td>
</tr>
</tbody>
</table>

## [](#2021-年-12-月-1-日)2021 年 12 月 1 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- Jira Connector のすべての操作の入力項目でスペースがサポートされるようになりました。
- Jira Connector のアクションで \[​`Comment`​ (コメント)\] 項目がサポートされるようになりました。

## [](#2021-年-11-月-23-日)2021 年 11 月 23 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Connector で For Each ブロックをフローコントロールに追加するときに、For Each ブロックにオブジェクト API 参照名ではなくオブジェクト表示ラベル名が表示されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">COCN-745</p></td>
</tr>
</tbody>
</table>

## [](#2021-年-11-月-8-日)2021 年 11 月 8 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- MuleSoft Composer for Salesforce を使用して、再接続が不要な更新トークンを発行することで、失われた OAuth 接続を修正できるようになりました。

## [](#2021-年-11-月-4-日)2021 年 11 月 4 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Jira Connector のアクションカードで、​<strong>[Summary (概要)]</strong>​ 項目が ​<strong>[Priority (優先度)]</strong>​ 項目の下に表示されるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CSCA-1055</p></td>
</tr>
</tbody>
</table>

## [](#2021-年-10-月-28-日)2021 年 10 月 28 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- **\[Composer Flows (コンポーザーフロー)\]**​ ページで、フローが実行に失敗した場合に、問題をトラブルシューティングできるよう、詳細なエラーメッセージが表示されるようになりました。
- 新しいシステムである Zuora に接続できるようになりました。
    
    各コネクタについての詳細は、​[製品ドキュメント](https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_reference)​を参照してください。

## [](#2021-年-10-月-27-日)2021 年 10 月 27 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- コネクタでオブジェクトのリストのマッピングの制限が引き上げられました。選択したオブジェクトのリストの項目だけでなく、任意の最上位項目をマッピングできるようになりました。

## [](#2021-年-10-月-21-日)2021 年 10 月 21 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- メニューから \[fx\] を選択したときに表示される ​**\[Custom Expression Editor (カスタム式エディター)\]**​ ウィンドウを使用してアクションのカスタム式を作成および編集できるようになりました。

## [](#2021-年-10-月-20-日)2021 年 10 月 20 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- Stripe Connector で新しいアクション ​**Create Product**​ と新しいトリガー ​**New Refund**​ がサポートされるようになりました。

## [](#2021-年-10-月-14-日)2021 年 10 月 14 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 新しいシステムである QuickBooks Online を接続できるようになりました。
    
    各コネクタについての詳細は、​[製品ドキュメント](https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_reference)​を参照してください。

## [](#2021-年-10-月-7-日)2021 年 10 月 7 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 新しいシステムである Zendesk に接続できるようになりました。
    
    各コネクタについての詳細は、​[製品ドキュメント](https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_reference)​を参照してください。

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">テスト中にエラーが発生した場合、デバッグ情報ファイルをダウンロードしてサポートに連絡できるように、手順とリンクが ​<strong>[Test stopped unexpectedly (テストが予期せず停止した)]</strong>​ ウィンドウに表示されるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CAPO-364</p></td>
</tr>
</tbody>
</table>

## [](#2021-年-9-月-27-日)2021 年 9 月 27 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- NetSuite Connector で、ユーザーは内部 ID を使用せずに指定カスタム値を使用して、値をカスタム選択リストにマップできるようになりました。

## [](#2021-年-9-月-14-日)2021 年 9 月 14 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- MuleSoft Composer for Salesforce で、日付項目の値を選択するための ​**\[Pick from Calendar (カレンダーから選択)\]**​ オプションがサポートされるようになりました。

## [](#2021-年-9-月-9-日)2021 年 9 月 9 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

- ドラッグアンドドロップまたはモーダルを使用してコンポーザーキャンバスのカードを再編成できるようになりました。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">問題</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ID</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Connector でサービス組織の 500 件の取引先責任者レコードを更新または作成するときに一部のレコードが処理されなかった問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">COCN-446</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Invoice (請求書)]</strong>​ オブジェクトの Salesforce Connector で ​<strong>Create Record</strong>​ アクションを使用したときに ​<strong>[Invoice (請求書)]</strong>​ 項目が使用できなかった問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">COCN-530</p></td>
</tr>
</tbody>
</table>

## [](#2021-年-9-月-8-日)2021 年 9 月 8 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- Workday Connector で Workday R1.2021 バージョンがサポートされるようになりました。

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">検証エラーの問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">COCN-43、COCN-37</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Reason (理由)]</strong>​ 項目が表示されない原因となっていた問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">COCN-600</p></td>
</tr>
</tbody>
</table>

## [](#2021-年-9-月-2-日)2021 年 9 月 2 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- Slack Connector でテキストの書式設定にマークダウンがサポートされるようになりました。

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">10,000 件を超えるチャネルが含まれるワークスペースで ​<strong>Create Message</strong>​ アクションを使用したときに、チャネル名を選択しても失敗しなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">COCN-512</p></td>
</tr>
</tbody>
</table>

## [](#2021-年-8-月-30-日)2021 年 8 月 30 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- NetSuite Connector で NetSuite Financial オブジェクトがサポートされるようになりました。この機能をサポートするために新しいレコードタイプが使用できるようになりました。

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Slack Connector で、数百件のチャネルが含まれるワークスペースに接続したときに、​<strong>Create message</strong>​ アクション中にチャネル名を選択しても失敗しなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">COCN-539</p></td>
</tr>
</tbody>
</table>

## [](#2021-年-8-月-17-日)2021 年 8 月 17 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- リストが返されるフローでステップをテストする場合、そのリストの最大項目数は 5 個です。

## [](#2021-年-8-月-11-日)2021 年 8 月 11 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 以前は、フローをテストするときに、テストはエラーで停止するか手動で終了しなかった場合、5 分後に自動的に終了していました。テスト時間が 10 分間に更新されました。
- 次の Jira Connector のトリガーおよびアクションの名前が変更されました。
    
    - トリガー
        
        - **Update issue**​ が ​**Update issue with Custom Fields**​ になりました
        - **New issue**​ が ​**New issue with Custom Fields**​ になりました
    - アクション: **Update/edit issue**​ が ​**Update issue with Custom Fields**​ になりました
- Jira Connector で次のトリガーおよびアクションがサポートされるようになりました。
    
    - トリガー
        
        - **Updated issue with Standard Fields only**
        - **New issue with Standard Fields only**
    - アクション: **Update issue with Standard Fields only**
- Xero Connector で ​**Create or update contact**​ アクションの ​**\[Contact persons (取引先責任者の個人)\]**​ 項目がサポートされるようになりました。

## [](#2021-年-8-月-6-日)2021 年 8 月 6 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- Xero Connector で ​**Create or update invoice**​ アクションがサポートされるようになりました。さらに、​**\[Contact persons (取引先責任者の個人)\]**​ 項目が ​**Create or update contact**​ アクションでサポートされるようになりました。

## [](#2021-年-7-月-22-日)2021 年 7 月 22 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- ドラッグアンドドロップまたはモーダルを使用してコンポーザーキャンバスのカードを再編成できるようになりました。

## [](#2021-年-7-月-15-日)2021 年 7 月 15 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- **Get records**​ アクションが NetSuite Connector で使用できるようになりました。このアクションでは、指定された条件に基づいて NetSuite レコードのリストを返し、カスタム検索を有効にします。

## [](#2021-年-7-月-19-日)2021 年 7 月 19 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 新しいシステムである ServiceNow に接続できるようになりました。
    
    各コネクタについての詳細は、​[製品ドキュメント](https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_reference)​を参照してください。

## [](#2021-年-7-月-15-日-2)2021 年 7 月 15 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- **Get records**​ アクションが NetSuite Connector で使用できるようになりました。このアクションでは、指定された条件に基づいて NetSuite レコードのリストを返し、カスタム検索を有効にします。

## [](#2021-年-7-月-8-日)2021 年 7 月 8 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 新しいシステムである Xero に接続できるようになりました。
    
    各コネクタについての詳細は、​[製品ドキュメント](https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_reference)​を参照してください。
- 次のトリガーが Google Sheets Connector で使用できるようになりました。
    
    - New row in sheet
    - Updated row in sheet
    - New spreadsheet

## [](#2021-年-6-月-4-日)2021 年 6 月 4 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 新しいシステムである Microsoft Teams に接続できるようになりました。
    
    各コネクタについての詳細は、​[製品ドキュメント](https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_reference)​を参照してください。

## [](#2021-年-7-月-1-日)2021 年 7 月 1 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 新しいシステムである Jira に接続できるようになりました。
    
    各コネクタについての詳細は、​[製品ドキュメント](https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_reference)​を参照してください。
- NetSuite Connector でアクションおよびトリガーにカスタムレコードタイプがサポートされるようになりました。

## [](#2021-年-6-月-4-日-2)2021 年 6 月 4 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 新しいシステムである Microsoft Teams に接続できるようになりました。
    
    各コネクタについての詳細は、​[製品ドキュメント](https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_reference)​を参照してください。

## [](#2021-年-6-月-2-日)2021 年 6 月 2 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 次のシステム、Asana と Twilio に接続できるようになりました。
    
    各コネクタについての詳細は、​[製品ドキュメント](https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_reference)​を参照してください。

## [](#2021-年-5-月-19-日)2021 年 5 月 19 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

新しいシステムである Stripe に接続できるようになりました。

\+ 各コネクタについての詳細は、​[製品ドキュメント](https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_reference)​を参照してください。

## [](#2021-年-5-月-6-日)2021 年 5 月 6 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

**\[Expand all (すべて展開)\]**​ または ​**\[Collapse all (すべて折りたたむ)\]**​ ボタンを使用して、キャンバスですべてのカードを展開したりすべてのカードを折りたたんだりできるようになりました。

## [](#2021-年-4-月-13-日)2021 年 4 月 13 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

次のシステム、Slack と NetSuite に接続できるようになりました。

各コネクタについての詳細は、​[製品ドキュメント](https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_reference)​を参照してください。

- 接続を作成するためのユーザーインターフェースが理解しやすくなりました。

## [](#2021-年-3-月-25-日)2021 年 3 月 25 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

アクティブ化されていないフローでは、トリガーステップを削除して置き換えることができます。

## [](#2021-年-3-月-15-日)2021 年 3 月 15 日

MuleSoft Composer for Salesforce が正式リリースされました。