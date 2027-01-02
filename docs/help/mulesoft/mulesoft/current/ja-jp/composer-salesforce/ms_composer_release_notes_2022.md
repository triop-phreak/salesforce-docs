---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5fce7881c59d6241dd9261845bdc006a12380bf595f4971bf1081cc215d35519
title: MuleSoft Composer for Salesforce のリリースノート - 2022
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/composer-salesforce/ms_composer_release_notes_2022.md
canonical_url: https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_release_notes_2022
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b72935f9a9fe5c6e3da85d3f14bfd9df8fd154f1acf5916a7b66e1d6aed50e5d
description: MuleSoft Documentation Site
products:
  - Composer for Salesforce
latest: true
---
# MuleSoft Composer for Salesforce のリリースノート - 2022

MuleSoft Composer for Salesforce を使用して、コネクテッドエクスペリエンスをすばやくビルドします。開発リソースがデータのロック解除、アプリケーションの統合、および真の顧客価値を作り出すビジネスプロセスの自動化を行うのを待機する必要はありません。

新しいバージョンがリリースされると自動的に使用できるようになります。新しいバージョンに移行するためにタスクを実行する必要はありません。

日付別の既知の問題のリストについては、​[「MuleSoft Composer for Salesforce の既知の問題と制限事項」](https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_release_notes_ki)​を参照してください。

## [](#2022-年-12-月-23-日)2022 年 12 月 23 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Connector で OAuth 2.0 接続を使用しているときに、​<strong>Upload file</strong>​ および ​<strong>Download file</strong>​ アクションで ​<code>NullPointerException</code>​ が誤ってスローされることはなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12236769</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-12-月-15-日)2022 年 12 月 15 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- **\[On New Message (新規メッセージ)\]**​ トリガーが再び Slack Connector に使用できるようになりました。トリガーには次の機能強化が加えられています。
    
    - **\[Created (作成済み)\]**​ 項目で日付ピッカーがサポートされるようになりました。
    - **\[Limit (制限)\]**​ 項目では数値のみがサポートされるようになりました。
    - **\[Limit (制限)\]**​ 項目のデフォルト値が ​`100`​ になりました。
    - トリガーから返されるメッセージが時刻の昇順に表示されるようになりました。
- Slack Connector で、​**\[Conversation ID (会話 ID)\]**​ 項目の名前が ​**\[Conversation Name (会話名)\]**​ に変更されました。さらに、この項目がドロップダウンでもサポートされるようになりました。

## [](#2022-年-12-月-14-日)2022 年 12 月 14 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 値が null または空の可能性があるスコープでデータピルを使用しようとすると、ユーザーに警告するメッセージが表示されるようになりました。

## [](#2022-年-12-月-13-日)2022 年 12 月 13 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- Salesforce Connector で、API が ​`ApiFault`​ エラーを返したときに、コンポーザーのログに拡張されたエラーコードとメッセージが含まれるようになりました。

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow Connector で、​<strong>New/Updated Record</strong>​ トリガーはすべて適切なタイムスタンプのメッセージを取得するようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12176039</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow Connector で、作業負荷の高いシナリオで突然切断されることはなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12035222</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow Connector で、報告されたセキュリティの脆弱性に対処するために、componentorg.apache.commons ライブラリがバージョン 1.10.0 にアップグレードされました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11913979</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow Connector で、報告されたセキュリティの脆弱性に対処するために、org.springframework ライブラリがバージョン 5.3.20 にアップグレードされました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12150392</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Connector で、トリガーと ​<strong>Get records</strong>​ アクションでブールパラメーターの ​<code>isTrue</code>​ および ​<code>isFalse</code>​ 演算子がサポートされるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11752116</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Connector で、​<strong>Delete record</strong>​ アクションが「​<code>Retrieving metadata for the step failed. Try saving and refreshing the page. (ステップのメタデータの取得に失敗しました。ページを保存して更新してみてください)</code>​」というエラーを誤ってスローすることはなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12211471</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Connector で、ウォーターマークが適切に使用されていない場合に、トリガーでデータが失われる可能性がなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12128874</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Jira Connector で、報告されたセキュリティの脆弱性に対処するために、com.fasterxml.jackson.core ライブラリがバージョン 2.14.1 にアップグレードされました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11933499</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Jira Connector で、報告されたセキュリティの脆弱性に対処するために、org.apache.commons-text ライブラリがバージョン 1.10.0 にアップグレードされました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12004679</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-12-月-12-日)2022 年 12 月 12 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Zendesk Connector で、報告されたセキュリティの脆弱性に対処するために、com.fasterxml.jackson.core ライブラリがバージョン 2.13.4.1 にアップグレードされました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11933496</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Zendesk Connector で、CloudHub にデプロイされているときに Zendesk トリガーが長時間アイドル状態になっても、接続は切断されなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12040415</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-12-月-7-日)2022 年 12 月 7 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">以前は、非アクティブ化されたフローが再度アクティブ化された場合、そのフローは、フローが非アクティブ化されている間に発生したイベントを誤って取得していました。フローが非アクティブ化されると、そのフローのオブジェクトストアデータが消去され、再アクティベーション時にそのフローが最初から開始されるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12120985</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-11-月-29-日)2022 年 11 月 29 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- HTTP Connector で、OAuth 2.0 認証コード許可接続プロバイダーは ​**Token Exchange (トークンエクスチェンジ)**​、​**Token Refresh (トークン更新)**​、​**Token Revoke (トークン取り消し)**​ のカスタムリクエストヘッダーを設定する機能をサポートするようになりました。
    
    Fortnox や QuickBooks などの一部のシステムでは、OAuth ダンス中にリクエストヘッダーとしてログイン情報を送信する必要があります。カスタムリクエストヘッダーで、HTTP Connector を使用してこれらのシステムに接続できるようになりました。

## [](#2022-年-11-月-17-日)2022 年 11 月 17 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- エラーが発生したときに、​**\[Run History (実行履歴)\]**​ ページにステップ名、ステップ番号、コネクタタイプ、エラーメッセージが表示されるようになり、フロー内の問題をトラブルシューティングできるようになりました。

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite Connector で、同じカスタムリスト項目が 1 つのレコード内の複数の項目間にある場合、マッピングが適切に機能するようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12041041</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-11-月-8-日)2022 年 11 月 8 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- Marketo と Snowflake の 2 つの新しいシステムに接続できるようになりました。

各コネクタについての詳細は、​[製品ドキュメント](https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_reference)​を参照してください。

## [](#2022-年-11-月-3-日)2022 年 11 月 3 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 次のレコードタイプが NetSuite Connector で使用できるようになりました。
    
    - DEPARTMENT
    - LOCATION
    - PRICE\_LEVEL
    - SUBSIDIARY
- HTTP Connector で、OAuth2 認証コード接続プロバイダーの接続テストが有効になりました。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite Connector で、報告されたセキュリティの脆弱性に対処するために、Jackson Databind ライブラリがバージョン 2.13.4.2 にアップグレードされました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11963381</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Jira に接続するときに、エラーが発生した場合に HTTP Connector がエラーメッセージを取得するようになりました。以前は、エラーは Jira ログにのみ記録されていました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11816468</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Shopify に接続するときに、HTTP Connector フローテストが無期限に実行されエラーが返されることはなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11821763、W-11819981</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-11-月-1-日)2022 年 11 月 1 日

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Slack Connector で、​<strong>On New Message</strong>​ トリガーが無効になり、使用できなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11972430</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-10-月-31-日)2022 年 10 月 31 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- テンプレートから新しいフローを作成できるようになりました。このリリースには、次のテンプレートのサポートが含まれています。
    
    - Create Or Update Jira Issue for Associated Change Request in Salesforce (Salesforce の関連付けられた変更要求に対する Jira の課題を作成または更新)
    - Create Or Update Jira Issue for Associated Work Plan in Salesforce (Salesforce の関連付けられた作業プランに対する Jira の課題を作成または更新)
    - Create Or Update Jira Issue for Associated Work Step in Salesforce (Salesforce の関連付けられた作業ステップに対する Jira の課題を作成または更新)
    - Create Change Request in Salesforce for Associated Jira Issue (関連付けられた Jira の課題に対する Salesforce の変更要求を作成)
    - Update Change Request in Salesforce for Associated Jira Issue (関連付けられた Jira の課題に対する Salesforce の変更要求を更新)
    - Create Work Plan in Salesforce for Associated Jira Issue (関連付けられた Jira の課題に対する Salesforce の作業プランを作成)
    - Update Work Plan in Salesforce for Associated Jira Issue (関連付けられた Jira の課題に対する Salesforce の作業プランを更新)
    - Create Work Step in Salesforce for Associated Jira Issue (関連付けられた Jira の課題に対する Salesforce の作業ステップを作成)
    - Update Work Step in Salesforce for Associated Jira Issue (関連付けられた Jira の課題に対する Salesforce の作業ステップを更新)
    - Create or Update Incident and Asset for Associated ServiceNow Incident (関連付けられた ServiceNow インシデントに対するインシデントとアセットを作成または更新)
    - Create or Update ServiceNow Incident for Associated Incident in Salesforce (Salesforce の関連付けられたインシデントに対する ServiceNow インシデントを作成または更新)
    - Create Configuration Item for Associated Incident Asset in Salesforce (Salesforce の関連付けられたインシデントアセットに対する設定項目を作成)
    - Create or Update Netsuite Credit Memo for Associated Posted Credit Memo in Salesforce (Salesforce の関連付けられた転記済みクレジットメモに対する Netsuite クレジットメモを作成または更新)
    - Create or Update Netsuite Customer for Associated Account in Salesforce (Salesforce の関連付けられた取引先に対する NetSuite 顧客を作成または更新)
    - Create or Update Netsuite Customer Payment for Associated Processed Payment in Salesforce (Salesforce の関連付けられた処理済み支払に対する Netsuite 顧客支払を作成または更新)
    - Create or Update NetSuite Inventory Item for Associated Active Product in Salesforce (Salesforce の関連付けられたアクティブな商品に対する NetSuite 在庫品目を作成または更新)
    - Create or Update Netsuite Invoice for Associated Posted Invoice in Salesforce (Salesforce の関連付けられた転記済み請求書に対する Netsuite 請求書を作成または更新)
    - Create or Update Netsuite Sales Order for Associated Activated Order in Salesforce (Salesforce の関連付けられたアクティブ化済み注文に対する Netsuite 販売注文を作成または更新)
    
    テンプレートは、フローをビルドするために活用できるパターンです。すべてのステップと項目のマッピングは事前に定義されているため、テンプレートを選択し、使用されるさまざまなコネクタの不足情報 (接続シークレットなど) を入力して、後でカスタマイズ可能なフローを作成できます。テンプレートは事前ビルド済みのフローであるため、アクセスに対する壁が低く、フローをアクティブ化するまでの時間が短縮されるだけでなく、フローのベストプラクティスも含まれています。
- コンポーザーフロー内からデータピルを使用して、項目入力としてバイナリファイルを転送できるようになりました。たとえば、Salesforce インスタンス間でファイルの同期を維持する場合、​**Download file**​ アクションと ​**Upload file**​ アクションを使用して、あるインスタンスからバイナリファイルコンテンツをダウンロードし、後でその同じファイルコンテンツを別のインスタンスにアップロードできます。
- MuleSoft Automation を促進するために、MuleSoft Composer for Salesforce のサブスクリプション価格設定方法が再評価されました。この機能強化を有効にするために、新しいタブ ​**\[Usage Summary (利用状況概要)\]**​ が Mulesoft Composer for Salesforce ランディングページに追加されました。​**\[Usage Summary (利用状況概要)\]**​ タブでは、組織のフローごとに毎月のタスクとクレジットの利用状況を確認できます。
- 次の新規アクションが Jira Connector で使用できるようになりました。
    
    - **Create project**
    - **Get project**
    - **Update project**
    - **List attachments**
    - **Upload attachments**
    - **Get attachments**
- 次のトリガーが Jira Connector で使用できるようになりました。
    
    - **Issue updated with Custom Fields**​ は、​**Issue with Custom Fields was updated or created**​ に名前が変更されました
    - **Issue updated with Standard Fields only**​ は、​**Issue with Standard Fields only was updated or created**​ に名前が変更されました

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Jira Connector で、結果の絞り込みが削除され、項目が選択されているときにテストは失敗しなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11510054</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Jira Connector で、ドロップダウンに表示される Jira プロジェクトの数は制限されていました。すべての Jira プロジェクトがドロップダウンで取得されるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11912169</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-10-月-27-日)2022 年 10 月 27 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- アクションを作成するときの条件ステートメントや If/Else ステートメントで、​`and`​、​`or`​、​`not`​ などのカスタムロジックを追加できるようになりました。
- RPA Connector で、RPA プロセスを呼び出さずに、サンプルデータを使用して RPA プロセスをテストできるようになりました。
- RPA Connector で、RPA 組織に接続済みで ​**\[RPA Process (RPA プロセス)\]**​ 項目のドロップダウンにプロセスが表示されない場合、​**\[Create an invokable run config from MuleSoft RPA (MuleSoft RPA から呼び出し可能な実行設定を作成)\]**​ ボタンをクリックして、RPA 組織に直接接続してプロセスを表示できるようになりました。
- RPA Connector で、​**\[RPA Process (RPA プロセス)\]**​ ドロップダウンを選択すると、表示される値が ​**<カテゴリ> / <プロセス名>**​ 形式でリストされるようになりました。例: **Claims (クレーム) / Check for updates (更新の確認)**​。

## [](#2022-年-10-月-26-日)2022 年 10 月 26 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 次の新規トリガーが HubSpot Connector で使用できるようになりました。
    
    - **On New Records**
    - **On New or Updated Record**
- HubSpot Connector で、ツールチップが更新され、トリガーとアクションの両方が改善されました。
- Stripe Connector で、​**Find Customer**​ アクションは動的メタデータをサポートするようになりました。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Stripe Connector で、​<code>componentcom.fasterxml.jackson.core : jackson-databind : 2.13.2.2</code>​ で見つかったセキュリティの脆弱性が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11853409</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-10-月-20-日)2022 年 10 月 20 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- Workday Connector で、​**On New or Updated Records**​ トリガーと ​**Get Worker Details ID**​ アクションで Workday API からの複雑なオブジェクトの配列値を有効にする次の項目を ​**WORKER**​ オブジェクトで使用できるようになりました。
    
    - **Email Addresses (メールアドレス)**
    - **Job Addresses (勤務先住所)**
    - **Persona Addresses (ペルソナ住所)**
    - **Supervisor Organization Chain (スーパーバイザー組織チェーン)**

## [](#2022-年-10-月-17-日)2022 年 10 月 17 日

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Jira Connector で、​<strong>Get Issue in Jira</strong>​ アクションの不要な ​<strong>[Select Fields (項目を選択)]</strong>​ ボタンが削除されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11649482</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-10-月-13-日)2022 年 10 月 13 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- レンチアイコンをクリックして ​**\[Export (エクスポート)\]**​ を選択することで、フローを JSON ファイルとしてエクスポートして、トラブルシューティングの目的でフローをサポートと共有できるようになりました。

## [](#2022-年-10-月-12-日)2022 年 10 月 12 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- for each ループで選択した文字列のリストをループする場合、ループ内の複数のカードで 1 つの文字列値を使用できるようになりました。
- 次のレコードタイプが NetSuite Connector で使用できるようになりました。
    
    - PARTNER
    - LEAD
    - PROSPECT

## [](#2022-年-10-月-10-日)2022 年 10 月 10 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- RPA Connector で、JSON インジェクションを防ぐために JSON サニタイザーが実装されました。

## [](#2022-年-10-月-7-日)2022 年 10 月 7 日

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
<td class="tableblock halign-left valign-top"><p class="tableblock">コンポーザーの ​<strong>[Run History (実行履歴)]</strong>​ ページにエラーが不必要に表示され、期限切れのアクセストークンに関するメール通知が送信される問題が修正されました。このエラーは表示されず、メールは送信されないようになりました。この修正を実装するには、フローを無効にしてから再度アクティブ化します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11649482</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-10-月-6-日)2022 年 10 月 6 日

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
<td class="tableblock halign-left valign-top"><p class="tableblock">MUnit テスト中に ​<code>InterruptedException</code>​ が発生していた Google Sheets Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10887516</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ヘッダーのない最初の列に値が含まれている場合に、​<strong>Create row</strong>​ アクションが正しく機能しない Google Sheets Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10933097</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Google Sheets Connector で、com.fasterxml.jackson.core ライブラリがバージョン 2.13.4 にアップグレードされました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11719209</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-9-月-29-日)2022 年 9 月 29 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- HTTP Connector での認証用の OAuth 2.0 認証コード許可で、認証ヘッダーの ​**\[Authorization Header Name (認証ヘッダー名)\]**​、​**\[Authorization Header Value Prefix (認証ヘッダー値プレフィックス)\]**​、および ​**\[Authorization Header Custom Value Prefix (認証ヘッダーカスタム値プレフィックス)\]**​ 項目のカスタマイズがサポートされるようになりました。

## [](#2022-年-9-月-9-日)2022 年 9 月 9 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- HTTP Connector で、認証用の OAuth 2.0 認証コード許可がサポートされるようになりました。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite Connector の ​<strong>Get Records</strong>​ アクションで CURRENCY および ​CURRENCY_RATE​ オブジェクトが機能しない問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11722063</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-9-月-7-日)2022 年 9 月 7 日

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
<td class="tableblock halign-left valign-top"><p class="tableblock">他のユーザーが作成した一部のフローをユーザーがアクティブ化または削除できない問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11668733</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-9-月-6-日)2022 年 9 月 6 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- コンポーザーフロー内からデータピルを使用して、項目入力としてバイナリファイルを転送できるようになりました。たとえば、Box インスタンス間でファイルの同期を維持する場合、あるインスタンスからバイナリファイルコンテンツをダウンロードし、後でその同じファイルコンテンツを別のインスタンスにアップロードできます。
- HTTP Connector で報告されたセキュリティの脆弱性に対処するために、​`jackson.databind`​ ライブラリがバージョン 2.13.4 にアップグレードされました。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">OCS 接続でテスト接続が更新をトリガーしなかった HTTP Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11469764</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Shopify からの OAuth 2.0 更新トークンが無効であった HTTP Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11437322</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">エスケープシーケンス (復帰の ​<code>\r</code>​ など) を含む項目が正しく解析されない HTTP Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11072611</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ネストされた項目である配列の場合でも、サンプルデータ出力が複数のレコードを返す Quickbooks Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11388800</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-8-月-31-日)2022 年 8 月 31 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- \[Pick from List (リストから選択)\] をサポートするアクションの項目で選択リストマッピングが有効になりました。選択リストマッピングを使用すると、あるアプリケーションのデータを別のアプリケーションで必要な対応するデータにマップできます。これにより、類似した項目で異なる値が含まれる 2 つのアプリケーションを接続し、それらの項目の値をアプリケーション間で調整できます。出力項目 (データピル) の可能な値が入力項目の可能な値にどのようにマップされるかを決定できます。フロー間でマッピングを再利用できます。

## [](#2022-年-8-月-29-日)2022 年 8 月 29 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 新しいシステムである Microsoft Dynamics 365 Business Central を接続できるようになりました。
    
    各コネクタについての詳細は、​[製品ドキュメント](https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_reference)​を参照してください。
- データピル検索が使用できるようになりました。この機能を使用して、特定のデータピルがフローで使用されている場所を確認できます。

## [](#2022-年-8-月-19-日)2022 年 8 月 19 日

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
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow Connector で、大規模なテーブルでのタイムアウトを回避するために ​<strong>[Read Timeout (読み取りタイムアウト)]</strong>​ 項目が 5 ～ 15 秒ごとに更新される。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11601586</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-8-月-15-日)2022 年 8 月 15 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 組織内のすべてのフローを表示および管理する権限をすべてのユーザーが持つようになりました。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite Connector で、​<code>[Account ID (アカウント ID)]</code>​ 項目で小文字の値が使用されている接続が失敗しなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11469671</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-8-月-8-日)2022 年 8 月 8 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 次のレコードタイプが NetSuite Connector で使用できるようになりました。
    
    - SERVICE\_RESALE\_ITEM
    - TIME\_SHEET
    - TIME\_BILL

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
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite Connector で、​<code>[Account ID (アカウント ID)]</code>​ 項目で小文字の値が使用されている接続が失敗しなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11469671</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-8-月-3-日)2022 年 8 月 3 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 新しいシステムである MuleSoft Robotic Process Automation (RPA) を接続できるようになりました。
    
    各コネクタについての詳細は、​[製品ドキュメント](https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_reference)​を参照してください。

## [](#2022-年-8-月-2-日)2022 年 8 月 2 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- Salesforce Connector で、トリガーの条件を指定できるようになりました。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">表示ラベルが ServiceNow Connector で正しく大文字化されるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10575461</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-7-月-13-日)2022 年 7 月 13 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 接続を削除すると、選択した接続を使用しているアクティブなフローと非アクティブなフローのリストが表示されるようになりました。このリストを使用して、接続の状況に応じて、異なる操作を実行します。
    
    - どのフローでも使用されていない場合、接続を削除できます。
    - 非アクティブなフローで使用されている場合、この接続を使用している非アクティブなフローの名前と数が記載されたリストが表示されます。この接続を削除すると、リストに記載されたフローの影響します。非アクティブなフローを再び開いた場合は、新しい接続を選択する必要があります。
    - アクティブなフローと非アクティブなフローで使用されている場合、この接続を使用しているアクティブなフローと非アクティブなフローの名前、数、状況が記載されたリストが表示されます。接続を削除することを選択すると、再度の確認が表示されます。接続を削除する前に、コンポーザーで最初にフローの停止が試みられます。

## [](#2022-年-6-月-28-日)2022 年 6 月 28 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- NetSuite Connector と Salesforce Connector で、空の項目値はデフォルトで無視されます。空の値をクリアするには、​`[Clear on Null Values (null 値でクリア)]`​ オプションを選択できるようになりました。

## [](#2022-年-6-月-6-日)2022 年 6 月 6 日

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday Connector で、ユーザーが ​<code>Performance_Management</code>​ サービスにアクセスできない場合でも接続検証に成功するようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11193505</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Spring Framework ライブラリを ​<code>org.springframework:spring-context:5.3.18</code>​ から ​<code>org.springframework:spring-context:5.3.20</code>​ にアップグレードすることで、Workday Connector の報告されていたセキュリティの脆弱性が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11195299</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-5-月-31-日)2022 年 5 月 31 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- NetSuite Connector で、空の項目値はデフォルトで無視されます。空の値をクリアするには、​`[Clear on Null Values (null 値でクリア)]`​ オプションを選択できるようになりました。

## [](#2022-年-5-月-20-日)2022 年 5 月 20 日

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Description (説明)]</strong>​ 項目に空白値があると無効な入力エラーが返される Jira Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11107531</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-5-月-17-日)2022 年 5 月 17 日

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
<td class="tableblock halign-left valign-top"><p class="tableblock">プレーンテキスト文字列のマークアップをクリーンアップすると null ポインター例外が発生する Slack Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11031313</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-5-月-11-日)2022 年 5 月 11 日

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
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow Connector で、WebService でアクセスできるすべてのテーブルのメタデータが自動的に読み込まれるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10919969</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow Connector で、連動関係のセキュリティの脆弱性にパッチ (​<code>org.springframework : spring-beans : 5.3.17</code>​) が適用されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10981860</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow Connector で、連動関係のセキュリティの脆弱性にパッチ (​<code>org.springframework : spring-context : 5.2.7.RELEASE</code>​) が適用されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11001899</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-5-月-5-日)2022 年 5 月 5 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 次のオブジェクトが NetSuite Connector で使用できるようになりました。
    
    - Service Item for Sale
    - Service Item for Purchase
    - Return Authorization

オブジェクトはすべて大文字で表示され、アンダースコアが付けられます。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">カスタムオブジェクトを選択するために以前に変更されたトリガーを使用する場合に NetSuite Connector で発生する null ポインター例外の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10995359</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-4-月-29-日)2022 年 4 月 29 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

Workday 財務管理サービスを有効にするために次のアクションが Workday Connector に追加されました。

- **Create Object**
- **Update Object**
- **Get Object**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">file (ファイル) データ型の値が含まれる項目を絞り込むことができない Workday Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10574439 COCN-667</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday Connector で、​<strong>Job Requisition</strong>​ アクションを編集するときに ​<strong>[Position Time Type (役職時間種別)]</strong>​ 項目をリストとして選択するか、データピルとして設定できるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10574489 COCN-605</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday Connector の API から汎用エラーメッセージが返されるときに、コンポーザーに有益なエラーメッセージが表示されるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10574413 COCN-705</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday Connector の検証エラーメッセージがより具体的なコンテンツになるように改善されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10574467 COCN-632</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday Connector の ​<strong>Create Worker</strong>​ アクションで ​<strong>[Position Title (肩書)]</strong>​、​<strong>[Supervisory Organization (監督組織)]</strong>​、​<strong>[Location (場所)]</strong>​ 項目が省略可能になりました。ただし、​<strong>Position</strong>​ オブジェクトで ​<strong>[Location (場所)]</strong>​ 値が設定されていない場合、​<strong>[Location (場所)]</strong>​ 項目は必須です。この項目がないと、Create Worker API 操作に失敗します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10574483 COCN-612</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Jira Connector でページネーションが有効になり、​<strong>Create issue with custom fields</strong>​ アクションを使用するときに ​<strong>[Reporter (報告者)]</strong>​ および ​<strong>[Assignee (割り当て先)]</strong>​ 項目ですべての割り当て可能なユーザーをフェッチできるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10934109</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-4-月-28-日)2022 年 4 月 28 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 新しいシステムである HTTP を接続できるようになりました。
    
    各コネクタについての詳細は、​[製品ドキュメント](https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_reference)​を参照してください。

## [](#2022-年-4-月-26-日)2022 年 4 月 26 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 有効になっていると、15 分ごとまたはフローの実行時に実行をチェックします。フローが失敗すると、コンポーザーはフローのオーナーにメールを送信します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">JIRA Connector で、引用符が含まれる文字列値を ​<strong>[Description (説明)]</strong>​ 項目に入力しても、無効な JSON 解析要求が発生しないくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11037529</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-4-月-22-日)2022 年 4 月 22 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- Google スプレッドシートおよび Slack Connector で、特定のトリガー、アクション、項目にマウスポインターを置いて、アプリケーション内コンテキストヘルプを表示できるようになりました。

## [](#2022-年-4-月-18-日)2022 年 4 月 18 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- **カスタム式エディター**​で、数式を使用してデータ型を変換し、正確に書式設定できるようになりました。

## [](#2022-年-4-月-12-日)2022 年 4 月 12 日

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Update Job Requisition</strong>​ アクションの ​<strong>[Currency (通貨)]</strong>​ および ​<strong>[Pay Plan (支払プラン)]</strong>​ 項目の値がアルファベット順に並び替えられない Workday Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10663753</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-4-月-4-日)2022 年 4 月 4 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 新しいシステムである Google カレンダーを接続できるようになりました。
    
    各コネクタについての詳細は、​[製品ドキュメント](https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_reference)​を参照してください。

## [](#2022-年-3-月-31-日)2022 年 3 月 31 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 新しいシステムである Gmail を接続できるようになりました。
    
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Create Row</strong>​ アクションの空のリスト項目に関する Google Sheets Connector のエラーメッセージが更新されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10574328</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ヘッダーのない列にヘッダーのある次の列のヘッダーが正しく割り当てられない Google Sheets Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10899109</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-3-月-28-日)2022 年 3 月 28 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 次のオブジェクトが NetSuite Connector で使用できるようになりました。
    
    - Vendor
    - Vendor Bill
    - Purchase Order

## [](#2022-年-3-月-23-日)2022 年 3 月 23 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- Xero Connector で ​**On New or Update Invoice**​ トリガーおよび ​**Get Invoices**​ アクションを使用できるようになりました。

## [](#2022-年-3-月-22-日)2022 年 3 月 22 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- コンポーザーで​**カスタム式エディター**​を使用して式を作成し、関数を適用できるようになりました。このリリースでは、基本的な算術演算子と関数 (string、date、number など) がサポートされています。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">項目値にスペースが含まれているとフロートリガーがアクティブ化されない Jira Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10830185、W-10824255</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-3-月-14-日)2022 年 3 月 14 日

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
<td class="tableblock halign-left valign-top"><p class="tableblock">デフォルト値が設定されていないブール項目が含まれているオブジェクトでメタデータが返されない Salesforce Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10808550</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-3-月-9-日)2022 年 3 月 9 日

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
<td class="tableblock halign-left valign-top"><p class="tableblock">アクセストークンを削除した後に ​<strong>[Session Management (セッション管理)]</strong>​ ページで残りのアクセストークンが更新されない Salesforce Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10718676</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-3-月-2-日)2022 年 3 月 2 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- Zendesk Connector で ​**Get Organization by ID**​ アクションを使用できるようになりました。このアクションは、指定された ID 検索条件に基づいて組織を返します。

## [](#2022-年-2-月-21-日)2022 年 2 月 21 日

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Type of Record (レコードタイプ)]</strong>​ 項目が ​<code>NON_INVENTORY_SALE_ITEM</code>​ に設定されているトリガーで他のレコードタイプのデータが返される NetSuite Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10674134</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-2-月-7-日)2022 年 2 月 7 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- Stripe Connector の ​**Create Product**​ アクションで ​**\[Images (画像)\]**​ 項目が使用できるようになりました。この項目では、アクションに追加される最大 8 個の画像の URL をアタッチできます。
- QuickBooks Connector の ​**Create Invoice**​ アクションで次の項目が使用できるようになりました。
    
    - **Transaction Tax Code (トランザクション税コード)**
    - **Item Tax Code (品目税コード)**

## [](#2022-年-1-月-27-日)2022 年 1 月 27 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 日時ピッカーを使用できるようになりました。データ型が ​`date`​ (日付) または ​`time`​ (時刻) の項目で ​**\[Pick from Calendar (カレンダーから選択)\]**​ または ​**\[Search Data Pills (データピルを検索)\]**​ を実行できるようになりました。日付ピッカーでは、デフォルトでコンポーザー組織設定に設定されたタイムゾーンを使用します。
- **\[Flow Details (フロー詳細)\]**​ ページで、​**\[Created on (作成日)\]**​ と ​**\[Last Modified (最終更新日)\]**​ の日付がコンポーザー組織に設定されたタイムゾーンで表示されるようになりました。
- エラーが発生したときにエラーに関する追加情報がある場合、エラーメッセージの ​**\[More details (詳細)\]**​ リンクをクリックできます。​**\[Error (エラー)\]**​ ウィンドウで、問題をトラブルシューティングしたり ​**\[Trace ID (追跡 ID)\]**​ をコピーしてサポートに提供したりできます。​**\[Contact MuleSoft Support Team (MuleSoft サポートチームに問い合わせる)\]**​ ボタンをクリックしてサポートに直接問い合わせることもできます。

## [](#2022-年-1-月-25-日)2022 年 1 月 25 日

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Google Sheets Connector の ​<strong>Update row</strong>​ アクションでデータピルが ​<strong>[Row number (行番号)]</strong>​ 項目の入力として受け入れられません。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">COCN-910</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-1-月-19-日)2022 年 1 月 19 日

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
<td class="tableblock halign-left valign-top"><p class="tableblock">ライブラリの連動関係がアップグレードされました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">COCN-873</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-1-月-13-日)2022 年 1 月 13 日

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
<td class="tableblock halign-left valign-top"><p class="tableblock">ライブラリの連動関係がアップグレードされました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">COCN-894</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-1-月-7-日)2022 年 1 月 7 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- MuleSoft Composer for Salesforce で、​`list of strings`​ データピルがサポートされるようになりました。文字、日付、ブール、数値を項目に入力できるようになりました。一致する文字列のリストがドロップダウンで返されます。

## [](#2022-年-1-月-5-日)2022 年 1 月 5 日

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
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite Connector のメタデータの解決が失敗し、空のエラーメッセージが表示される問題が修正されました。このエラーが発生しなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">COCN-875</p></td>
</tr>
</tbody>
</table>