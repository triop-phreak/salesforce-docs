---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9bc63572d264a5a1f68858b3c338734c82ca863f6d4a80387c324d01dcadba4d
title: MuleSoft Composer for Salesforce のリリースノート - 2024
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/composer-salesforce/ms_composer_release_notes_2024.md
canonical_url: https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_release_notes_2024
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 726e5ead8dbb520bce12d87385a64e57f2a2732dcfea65e5b11e5798c57030fb
description: MuleSoft Documentation Site
products:
  - Composer for Salesforce
latest: true
---
# MuleSoft Composer for Salesforce のリリースノート - 2024

MuleSoft Composer for Salesforce を使用して、コネクテッドエクスペリエンスをすばやくビルドします。開発リソースがデータのロック解除、アプリケーションの統合、および真の顧客価値を作り出すビジネスプロセスの自動化を行うのを待機する必要はありません。

新しいバージョンがリリースされると自動的に使用できるようになります。新しいバージョンに移行するためにタスクを実行する必要はありません。

日付別の既知の問題のリストについては、​[「MuleSoft Composer for Salesforce の既知の問題と制限事項」](https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_release_notes_ki)​を参照してください。

## [](#20240709)2024/07/09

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday Connector で、Workday 接続が含まれるエラーハンドラーのあるフローをテストしても、[processing (処理中)] 状況のままになって、「​<code>Test failed because of external errors. Please try again. (外部エラーのためテストに失敗しました。もう一度お試しください。)</code>​」というエラーで誤って失敗したりすることがなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15239656</p></td>
</tr>
</tbody>
</table>

## [](#20240517)2024/05/17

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
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite Connector で在庫レコードのカスタム値の取得に失敗しなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15138793</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite Connector の ​<strong>[Get Records (レコードの取得)]</strong>​ アクションで、複数の選択リストが含まれる項目の値の​<code>内部 ID</code>​ が返されるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15194262</p></td>
</tr>
</tbody>
</table>

## [](#20240321)2024/03/21

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- コネクタアクションとトリガーの説明がそれぞれの名前の直下に表示されるようになりました。

## [](#20240315)2024/03/15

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
<td class="tableblock halign-left valign-top"><p class="tableblock">アクセストークンが期限切れになった後に、Salesforce Marketing Cloud Connector でアクセストークンが適切に更新されるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14979479</p></td>
</tr>
</tbody>
</table>

## [](#20240311)2024/03/11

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Jira Connector で、意図したとおりにコンポーザーの新しい接続を作成できるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15070963</p></td>
</tr>
</tbody>
</table>

## [](#20240228)2024/02/28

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 Business Central Connector で、接続の作成時に ​<code>[Invalid Connection (無効な接続)]</code>​ エラーで誤って失敗しなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14824218</p></td>
</tr>
</tbody>
</table>

## [](#20240109)2024/01/09

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 次のコネクタのトリガーで ​**\[Polling Frequency (ポーリング頻度)\]**​ 項目が必須になりました。
    
    - Microsoft Dynamics 365 Business Central
    - Workday
    - Xero
        
        この項目により、アクティブなフローのレコードの変更を検索するためにコンポーザーが基盤となるシステム API に対して要求を実行する頻度を選択できます。