---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 835adc74be699c0f666552c40eef96d555dca97df71fe47eecda17b592282bdb
title: NetSuite Connector 11.x へのアップグレードおよび移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/netsuite-connector/11.10/netsuite-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/jp/netsuite-connector/11.10/netsuite-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8bb4bd469a6539f0adb3e285367646d0532fc387716c53cd831cd39ceb48a970
description: MuleSoft Documentation Site
products:
  - NetSuite Connector
release: "11.10"
latest: true
---
# NetSuite Connector 11.x へのアップグレードおよび移行

NetSuite Connector をバージョン 11.x にアップグレードして新機能を使用します。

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
<p>10.x</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>11.x</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#このリリースでの変更)このリリースでの変更

NetSuite Connector 10.x では、入力として Java オブジェクトを受信し、NetSuite が理解できるようにオブジェクトを内部的に XML に変換してメタデータを解決していました。NetSuite Connector 11.x では、変換しなくても XML メタデータが直接解決されます。

この変更により、コネクタ操作の入力および出力メタデータが変更され、対応する SOAP API 操作のリクエストボディおよびレスポンスボディと同様になりました。Studio の DataSense エクスプローラーを使用して、メタデータ項目をドラッグアンドドロップできます。これにより、対応する名前空間とタグが自動的に生成されます。

また、バージョン 11 では、REST ベースの操作が除外されています。

## [](#changed-sources)ソースの変更

**On Deleted Object**​、​**On Modified Object**​、および ​**On New Object**​ ソースの ​**\[Page Size (ページサイズ)\]**​ 項目が削除されました。各ソースで出力メタデータの 1 つのレコードのみが返されるようになりました。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">NetSuite Connector 11.10 では、​<strong>On Deleted Object</strong>​ ソースでページサイズがサポートされます。</td></tr></tbody></table>

## [](#changed_operations)操作の変更

### [](#高度な操作)高度な操作

高度な操作の変更は次のとおりです。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">操作</th>
<th class="tableblock halign-left valign-top">変更</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Change Email</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">出力メタデータの NetsuiteSoapAttributes オブジェクトを返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Change Password</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">出力メタデータの NetsuiteSoapAttributes オブジェクトを返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Account Governance Info</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">出力メタデータの GetAccountGovernanceInfoResult オブジェクトを返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Data Center URLs</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">出力メタデータの NetsuiteSoapAttributes オブジェクトを返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Integration Governance Info</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">出力メタデータの GetIntegrationGovernanceInfoResult オブジェクトを返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Server Time</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">出力メタデータの NetsuiteSoapAttributes オブジェクトを返します。</p></td>
</tr>
</tbody>
</table>

### [](#非同期操作)非同期操作

各操作で出力メタデータの NetsuiteSoapAttributes オブジェクトが返されるようになりました。非同期操作の他の変更は次のとおりです。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">操作</th>
<th class="tableblock halign-left valign-top">変更</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Async Add List</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Record Type (レコードタイプ)] 項目と [Records (レコード)] 項目が削除されました。入力メタデータの [Message (メッセージ)] 項目で関連する値を指定するようになりました。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Async Delete List</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Deleted Base Ref Types (削除される基本参照種別)] 項目が削除されました。入力メタデータの [Message (メッセージ)] 項目で関連する値を指定するようになりました。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Async Delete List Records</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作は削除されました。同等の機能を得るには、Async Delete List 操作を使用して、入力メタデータの [Message (メッセージ)] 項目で recordRef または baseRefType を指定します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Async Get List</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Retrieved Base Ref Types (取得される基本参照種別)] 項目が削除されました。入力メタデータの [Message (メッセージ)] 項目で関連する値を指定するようになりました。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Async Get List Records</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作は削除されました。同等の機能を得るには、Get List 操作を使用して、入力メタデータの [Message (メッセージ)] 項目でレコードタイプとして ​<code>FILE</code>​ を指定します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Async Initialize List</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Initialize Records (レコードを初期化)] 項目が削除されました。入力メタデータの [Message (メッセージ)] 項目で関連する値を指定するようになりました。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Async Search</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Search Record (検索レコード)] 項目と [Criteria (条件)] 項目が削除されました。入力メタデータの [Message (メッセージ)] 項目で関連する値を指定するようになりました。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Async Update List</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Record Type (レコードタイプ)] が [Type (タイプ)] に名称変更されました。レコード属性が削除されました。入力メタデータの [Message (メッセージ)] 項目で関連する値を指定するようになりました。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Async Upsert List</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Record Type (レコードタイプ)] が [Type (タイプ)] に名称変更されました。レコード属性が削除されました。入力メタデータの [Message (メッセージ)] 項目で関連する値を指定するようになりました。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Check Async Status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変更はありません。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Async Result</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変更はありません。</p></td>
</tr>
</tbody>
</table>

### [](#招待者操作)招待者操作

各招待者操作で出力メタデータの NetsuiteSoapAttributes オブジェクトが返されるようになりました。招待者操作の他の変更は次のとおりです。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">操作</th>
<th class="tableblock halign-left valign-top">変更</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Invitee Status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Event ID (イベント ID)] 項目と [Status (状況)] 項目が削除されました。入力メタデータの [Message (メッセージ)] 項目でこれらの値を指定するようになりました。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Invitee Status List</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Record Type (レコードタイプ)] 項目と [Invitee Statuses (招待者の状況)] 項目が削除されました。入力メタデータの [Message (メッセージ)] 項目でこれらの値を指定するようになりました。</p></td>
</tr>
</tbody>
</table>

### [](#項目操作)項目操作

各項目操作で XML メタデータの NetSuiteSoapAttributes オブジェクトが返されるようになりました。招待者操作の他の変更は次のとおりです。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">操作</th>
<th class="tableblock halign-left valign-top">変更</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Budget Exchange Rates</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された期間の予算換算レートのリストを返す新しい操作。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Customization Id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">特定のカスタマイズ種別で使用できるカスタマイズの ID を返す新しい操作。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Currency Rate</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Rate Filter (レート検索条件)] 項目が削除されました。入力メタデータの [Message (メッセージ)] 項目でこの値を指定するようになりました。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Item Availability</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Record (レコード)] 項目と [If Modified Since (更新基準日)] 項目が削除されました。入力メタデータの [Message (メッセージ)] 項目でこれらの値を指定するようになりました。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Posting Transaction Summary</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>[Fields (項目)] 項目、[Filters (検索条件)] 項目、[Page Index (ページインデックス)] 項目が削除されました。入力メタデータの [Message (メッセージ)] 項目でこれらの値を指定するようになりました。</p>
</li>
<li>
<p>出力メタデータのペイロードの postingTransactionSummaryList オブジェクトを返します。</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

### [](#レコード操作)レコード操作

レコード操作の変更は次のとおりです。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">操作</th>
<th class="tableblock halign-left valign-top">変更</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Add File</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作は削除されました。同等の機能を得るには、Add 操作を使用して、入力メタデータの [Message (メッセージ)] 項目でレコードタイプとして ​<code>FILE</code>​ を指定します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Add List</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>[Record Maps (レコードのマップ)] 項目が削除されました。入力メタデータの [Message (メッセージ)] 項目でこの値を指定するようになりました。</p>
</li>
<li>
<p>出力メタデータのペイロードの addListResponse オブジェクトを返します。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Add Record</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Add に名称変更されました。</p>
</li>
<li>
<p>[Attributes (属性)] 項目が削除されました。入力メタデータの [Message (メッセージ)] 項目で関連する値を指定するようになりました。</p>
</li>
<li>
<p>出力メタデータの NetsuiteSoapAttributes オブジェクトを返します。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Add Record Objects</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この操作は削除されました。同等の機能を得るには、Add List 操作を使用します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attach Record</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Attach に名称変更されました。</p>
</li>
<li>
<p>[Source (ソース)] 項目、[Destination (宛先)] 項目、[Contact (連絡先)] 項目が削除されました。入力メタデータの [Message (メッセージ)] 項目で関連する値を指定するようになりました。</p>
</li>
<li>
<p>出力メタデータの NetsuiteSoapAttributes オブジェクトを返します。関連付けられたオブジェクトはペイロードとして返します。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Delete</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>[Base Ref (基本参照)] 項目が削除されました。入力メタデータの [Message (メッセージ)] 項目で関連する値を指定するようになりました。</p>
</li>
<li>
<p>出力メタデータのペイロードの deleteResponse オブジェクトを返します。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Delete List</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>[Deleted Base Ref Types (削除される基本参照種別)] 項目が削除されました。入力メタデータの [Message (メッセージ)] 項目で関連する値を指定するようになりました。</p>
</li>
<li>
<p>出力メタデータの NetsuiteSoapAttributes オブジェクトを返します。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Delete Record</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作は削除されました。同等の機能を得るには、Delete 操作を使用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Delete Records List</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作は削除されました。同等の機能を得るには、Delete List 操作を使用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Detach Record</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Detach に名称変更されました。</p>
</li>
<li>
<p>[Source (ソース)] 項目と [Destination (宛先)] 項目が削除されました。入力メタデータの [Message (メッセージ)] 項目で関連する値を指定するようになりました。</p>
</li>
<li>
<p>出力メタデータの NetsuiteSoapAttributes オブジェクトを返します。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>[Base Ref (基本参照)] 項目が削除されました。入力メタデータの [Message (メッセージ)] 項目で関連する値を指定するようになりました。</p>
</li>
<li>
<p>出力メタデータのペイロードの要求されたレコードを返します。ペイロード項目は、指定されたレコードタイプによって異なります。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Custom Record</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作は削除されました。同等の機能を得るには、Get 操作を使用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Deleted Records</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>[Record Type (レコードタイプ)] 項目、[Page Index (ページインデックス)] 項目、[Deleted Date (削除日)] 項目が削除されました。入力メタデータの [Message (メッセージ)] 項目で関連する値を指定するようになりました。</p>
</li>
<li>
<p>出力メタデータの NetsuiteSoapAttributes オブジェクトを返します。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get List</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>[References (参照)] 項目が削除されました。入力メタデータの [Message (メッセージ)] 項目で関連する値を指定するようになりました。</p>
</li>
<li>
<p>出力メタデータのペイロードの getListResponse オブジェクトを返します。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Record</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作は削除されました。同等の機能を得るには、Get 操作を使用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Records</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">出力メタデータの NetsuiteSoapAttributes オブジェクトを返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Select Value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">出力メタデータのペイロードの getSelectValueResponse オブジェクトを返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get Saved Search</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>[Record Type (レコードタイプ)] 項目が [​<code>Search Type</code>​ (検索種別)] に名称変更されました。</p>
</li>
<li>
<p>出力メタデータの NetsuiteSoapAttributes オブジェクトを返します。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Initialize</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>[Record to Initialize (初期化するレコード)] 項目が削除されました。入力メタデータの [Message (メッセージ)] 項目で関連する値を指定するようになりました。</p>
</li>
<li>
<p>出力メタデータの NetsuiteSoapAttributes オブジェクトを返します。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Initialize List</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>[Initialize Records (レコードを初期化)] 項目が削除されました。入力メタデータの [Message (メッセージ)] 項目で関連する値を指定するようになりました。</p>
</li>
<li>
<p>出力メタデータの NetsuiteSoapAttributes オブジェクトを返します。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">検索</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>[Key (キー)] 項目と [Search Record (検索レコード)] 項目が削除されました。入力メタデータの [Message (メッセージ)] 項目で関連する値を指定するようになりました。</p>
</li>
<li>
<p>検索対象 (レコードまたは行) に応じて、出力メタデータのペイロードの recordList または searchRowList オブジェクトを返します。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update List</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>[Record Maps (レコードのマップ)] 項目が削除されました。入力メタデータの [Message (メッセージ)] 項目で関連する値を指定するようになりました。</p>
</li>
<li>
<p>出力メタデータの NetsuiteSoapAttributes オブジェクトを返します。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Record</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>[Attributes (属性)] 項目が削除されました。入力メタデータの [Message (メッセージ)] 項目で関連する値を指定するようになりました。</p>
</li>
<li>
<p>出力メタデータの NetsuiteSoapAttributes オブジェクトを返します。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Records List</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この操作は削除されました。同等の機能を得るには、Update List 操作を使用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Upsert List</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>[Record Maps (レコードのマップ)] 項目が削除されました。入力メタデータの [Message (メッセージ)] 項目で関連する値を指定するようになりました。</p>
</li>
<li>
<p>出力メタデータの NetsuiteSoapAttributes オブジェクトを返します。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Upsert Record</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>操作名が Upsert に変更され、[Attributes (属性)] 項目が削除されました。入力メタデータの [Message (メッセージ)] 項目で関連する値を指定するようになりました。</p>
</li>
<li>
<p>出力メタデータの NetsuiteSoapAttributes オブジェクトを返します。</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

## [](#アップグレード手順)アップグレード手順

以前のバージョンのコネクタからアップグレードする場合は、Anypoint Studio の右下隅にある「​`Updates Available`​ (変更あり)」ポップアップメッセージをクリックして画面の指示に従うことができます。

次の手順に従ってアップグレードを実行することもできます。

1. Anypoint Studio で、Mule プロジェクトを作成します。
2. **\[Mule Palette (Mule パレット)\]**​ で、​**\[Search in Exchange (Exchange 内を検索)\]**​ をクリックします。
3. **\[Add Dependencies to Project (連動関係をプロジェクトに追加)\]**​ で、検索項目に「​`netsuite`​」と入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ で、​**\[NetSuite\]**​ を選択して ​**\[Add (追加)\]**​ をクリックします。  
    Studio はコネクタを自動的にアップグレードします。
5. **\[Finish (完了)\]**​ をクリックします。
6. Mule プロジェクトの ​`pom.xml`​ ファイルで、NetSuite Connector 連動関係バージョンが ​`11.0.0`​ であることを確認します。

## [](#アップグレード後のタスク)アップグレード後のタスク

- 設定で ​**\[Request Based (要求ベース)\]**​ または ​**\[Token (トークン)\]**​ 認証が使用されていることを確認します。
- このバージョンのコネクタのエラーコードに関する軽微な変更に対処するようにエラー処理が更新されていることを確認します。
- 更新された操作とソースは、​[「操作の変更」](#changed_operations)​および​[「変更されたソース」](#changed-sources)​を参照してください。  
    影響のある操作やソースをインテグレーションで使用している場合は、必要な変更を加えて新しいインターフェースに準拠してください。
- 公開済みのクラスのパッケージが ​`com.mulesoft.connector.netsuite.extension.api`​ に変更されたため、操作の入力用のオブジェクトを作成するすべての DataWeave マッピングを更新する必要があります。  
    また、オブジェクトの出力を変換するマッピングも更新する必要があります。

## [](#アップグレードを確認する)アップグレードを確認する

コネクタの最新バージョンをインストールしたら、アップグレードを確認します。

1. Studio の ​**\[Problems (問題)\]**​ または ​**\[Console (コンソール)\]**​ ビューでエラーがないことを確認します。
2. プロジェクトの ​`pom.xml`​ ファイルに問題がないことを確認します。
3. 接続をテストして、操作が機能することを確認します。

## [](#アップグレードの復元)アップグレードの復元

以前のバージョンの NetSuite Connector に戻す必要がある場合、プロジェクトの ​`pom.xml`​ で ​`mule-netsuite-connector`​ 連動関係バージョン ​`10.0.0`​ を以前のバージョンに変更します。 また、操作に加えた変更を以前の状態に戻します。

## [](#関連情報)関連情報

[MuleSoft ヘルプセンター](https://help.mulesoft.com)