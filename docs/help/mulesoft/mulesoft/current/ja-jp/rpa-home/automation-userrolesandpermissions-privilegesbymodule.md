---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9be6b746a587c802db100d72a249c076891ee88e3490754bbace8c7b1428981e
title: モジュールごとの権限のリスト
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-home/automation-userrolesandpermissions-privilegesbymodule.md
canonical_url: https://docs.mulesoft.com/jp/rpa-home/automation-userrolesandpermissions-privilegesbymodule
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e353a8634aa1382f2aaa9139975cb17db78dd3fb450a2810774e2aa6fd49d55e
description: MuleSoft Documentation Site
products:
  - RPA
latest: true
---
# モジュールごとの権限のリスト

RPA Manager には、個々のユーザーに割り当てることができる次の権限があります。

モジュールを開くには、名前の末尾が ​**Open (オープン)**​ の権限が必要です。

末尾が ​**Administration (管理)**​ の権限では、ユーザーは対応するモジュールのすべてのオブジェクト種別を作成、変更、削除できます。 これがモジュールの 1 つのオブジェクト種別にのみ適用される場合、対応する権限の末尾は ​**Create (作成)**​、​**Edit (編集)**​、​**Delete (削除)**​ になります。

**「Global <…​> View (グローバル <…​> 表示)」**​という名前の権限では、ユーザーは関連するビューのすべてのプロセスを表示できます。この権限のないユーザーは、プロジェクトチームに属しているプロセスのみを表示できます。

ロールをユーザーに割り当てると、そのロールに含まれているすべての権限がユーザーに付与されます。これらの権限は、ユーザーのプロファイルの ​**\[権限\]**​ 項目には表示されません。

## [](#organization-management-モジュールの権限)Organization Management モジュールの権限

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 66.6667%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>権限</strong></th>
<th class="tableblock halign-left valign-top"><strong>許可されるアクション</strong>​</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Organization Management Open (Organization Management のオープン)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Organization Management</strong>​ モジュールのすべてのビューを開く</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Organization Management Administration (Organization Management の管理)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Organization Management</strong>​ モジュールのオブジェクトを作成、変更、削除する。</p></td>
</tr>
</tbody>
</table>

## [](#user-management-モジュールの権限)User Management モジュールの権限

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 66.6667%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>権限</strong></th>
<th class="tableblock halign-left valign-top"><strong>許可されるアクション</strong>​</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>User Management Open (User Management のオープン)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>User Management</strong>​ モジュールのすべてのビューを開く。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>User Management Administration (User Management の管理)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>User Management</strong>​ モジュールのオブジェクトを作成、変更、削除する。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>User Api Key Create (ユーザー API キーの作成)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユーザー API キーを作成する。この権限と​<strong>「User Management Administration (User Management の管理)」</strong>​権限を組み合わせると、別のユーザーのユーザーキーを作成できます。​<strong>「User API Key Create (ユーザー API キーの作成)」</strong>​権限を持つユーザーのみが自分で API キーを作成できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>User Api Key Edit (ユーザー API キーの編集)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユーザー API キーを変更する。この権限は、​<strong>「User Management Administration (User Management の管理)」</strong>​権限と組み合わせる必要があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>User Api Key Delete (ユーザー API キーの削除)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユーザー API キーを削除する。この権限は、​<strong>「User Management Administration (User Management の管理)」</strong>​権限と組み合わせる必要があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>User Group Create (ユーザーグループの作成)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユーザーグループを作成する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>User Group Edit (ユーザーグループの編集)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユーザーグループを変更する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>User Group Delete (ユーザーグループの削除)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユーザーグループを削除する</p></td>
</tr>
</tbody>
</table>

## [](#bot-management-モジュールの権限)Bot Management モジュールの権限

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 66.6667%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>権限</strong></th>
<th class="tableblock halign-left valign-top"><strong>許可されるアクション</strong>​</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Robot Management Open (Robot Management のオープン)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bot Management</strong>​ モジュールのすべてのビューを開く。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Robot Management Administration (Robot Management の管理)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bot Management</strong>​ モジュールのオブジェクトを作成、変更、削除する。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Service Time Create (サービス時間の作成)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ボットサービス時間を作成する。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Service Time Edit (サービス時間の編集)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ボットサービス時間を編集する。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Service Time Delete (サービス時間の削除)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ボットサービス時間を削除する。</p></td>
</tr>
</tbody>
</table>

## [](#process-evaluation-モジュールの権限)Process Evaluation モジュールの権限

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 66.6667%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>権限</strong></th>
<th class="tableblock halign-left valign-top"><strong>許可されるアクション</strong>​</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Process Evaluation Open (Process Evaluation のオープン)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[プロセス評価]</strong>​ ビューを開く。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Process Evaluation Administration (プロセス評価の管理)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Process Evaluation</strong>​ モジュールのオブジェクトを作成、変更、削除する。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Global Process Evaluation View (グローバルプロセス評価の表示)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">現在のユーザーがプロセスチームに属しているかどうかに関係なく、​<strong>[プロセス評価]</strong>​ ビューのすべてのプロセスを表示する。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Evaluation Criteria Open (評価条件のオープン)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[評価条件]</strong>​ ビューを開く。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Create Evaluation Criteria (評価条件の作成)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">評価条件を作成する。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Edit Evaluation Criteria (評価条件の編集)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">評価条件を変更する。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Delete Evaluation Criteria (評価条件の削除)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">評価条件を削除する。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Process Evaluation Approval to a CoE (CoE へのプロセス評価承認)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">センターオブエクセレンスにプロセス自動化を割り当てる。センターオブエクセレンスは、​<strong>User Management</strong>​ モジュールの ​<code>[Center of Excellence (センターオブエクセレンス)]</code>​ が割り当てられたユーザーグループです。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Process Evaluation Approval to a Project Manager (プロジェクトマネージャーへのプロセス評価承認)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">プロジェクトマネージャーにプロセス自動化を割り当てる。プロジェクトマネージャーとは、​<code>「Project Management (プロジェクト管理)」</code>​権限を持つユーザーです。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Open Evaluation Templates (評価テンプレートのオープン)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[評価テンプレート]</strong>​ ビューを開く。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Create Evaluation Templates (評価テンプレートの作成)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">評価テンプレートを作成およびコピーする。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Edit Evaluation Templates (評価テンプレートの編集)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">評価テンプレートを変更する。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Delete Evaluation Templates (評価テンプレートの削除)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">評価テンプレートを削除する。</p></td>
</tr>
</tbody>
</table>

## [](#process-automation-モジュールの権限)Process Automation モジュールの権限

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 66.6667%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>権限</strong></th>
<th class="tableblock halign-left valign-top"><strong>許可されるアクション</strong>​</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Process Automation Open (プロセス自動化のオープン)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Process Automation</strong>​ モジュールのすべてのビューを開く。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Process Create (プロセスの作成)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">プロセスプロジェクトを作成およびコピーする。プロジェクトをコピーするには、​<code>「Builder Usage (Builder の使用)」</code>​権限も必要です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Project Management (プロジェクト管理)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">プロセスプロジェクトのプロジェクトマネージャーとして機能する。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Change Process Owner (プロセスオーナーの変更)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">プロセスプロジェクトのプロセスオーナーを変更する。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Change Project Manager (プロジェクトマネージャーの変更)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">プロセスプロジェクトのプロジェクトマネージャーを変更する。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Application Create (アプリケーションの作成)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[プロセスアプリケーション]</strong>​ ビューでアプリケーションを作成する。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Application Edit (アプリケーションの編集)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[プロセスアプリケーション]</strong>​ ビューでアプリケーションを変更する。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Application Delete (アプリケーションの削除)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[プロセスアプリケーション]</strong>​ ビューでアプリケーションを削除する。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Global Variables Create for Production phase (本番フェーズのグローバル変数の作成)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[グローバル変数]</strong>​ ビューで、本番フェーズのプロジェクト設定で使用するグローバル変数を作成する。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Global Variables Create for Test phase (テストフェーズのグローバル変数の作成)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[グローバル変数]</strong>​ ビューで、テストフェーズのプロジェクト設定で使用するグローバル変数を作成する。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Global Variables Delete (グローバル変数の削除)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[グローバル変数]</strong>​ ビューでグローバル変数を削除する。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Global Variables Edit for Production phase (本番フェーズのグローバル変数の編集)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[グローバル変数]</strong>​ ビューで、本番フェーズのプロジェクト設定で使用するグローバル変数を編集する。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Global Variables Edit for Test phase (テストフェーズのグローバル変数の編集)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[グローバル変数]</strong>​ ビューで、テストフェーズのプロジェクト設定で使用するグローバル変数を編集する。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Process Recording (プロセスのレコーディング)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Process Recorder を使用する。</p></td>
</tr>
</tbody>
</table>

## [](#process-operations-モジュールの権限)Process Operations モジュールの権限

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 66.6667%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>権限</strong></th>
<th class="tableblock halign-left valign-top"><strong>許可されるアクション</strong>​</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Process Execution Plans Open (プロセス実行プランのオープン)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[プロセス実行プラン]</strong>​ ビューを開く。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Global Process Execution Plans View (グローバルプロセス実行プランの表示)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">現在のユーザーがプロセスチームのメンバーかどうかに関係なく、​<strong>[プロセス実行プラン]</strong>​ ビューのすべてのプロセスを表示する。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Process Deployment Map Open (プロセスデプロイメントマップのオープン)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[デプロイメントマップ]</strong>​ ビューを開く。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Upcoming Process Changes Open (予定されているプロセスの変更のオープン)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[予定されているプロセスの変更]</strong>​ ビューを開く。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Upcoming Process Changes Administration (予定されているプロセスの変更の管理)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[予定されているプロセスの変更]</strong>​ ビューでオブジェクトを管理する。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Finance Analysis Open (財務分析のオープン)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">現在のユーザーがプロセスチームのメンバーであるプロセスが含まれる ​<strong>[財務分析]</strong>​ ビューを開く。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Global Finance Analysis View (グローバル財務分析の表示)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">現在のユーザーがプロセスチームのメンバーかどうかに関係なく、すべてのプロセスが含まれる ​<strong>[財務分析]</strong>​ ビューを開く。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Finance Analysis Edit (財務分析の編集)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">財務分析を変更する。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Billing Report Open (請求レポートのオープン)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[利用状況概要]</strong>​ ビューを開く。</p></td>
</tr>
</tbody>
</table>

## [](#process-monitoring-モジュールの権限)Process Monitoring モジュールの権限

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 66.6667%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>権限</strong></th>
<th class="tableblock halign-left valign-top"><strong>許可されるアクション</strong>​</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Process Monitoring Open (Process Monitoring のオープン)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Process Monitoring</strong>​ モジュールのすべてのビューを開く。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Robot State and Operation Open (ロボットの状態と操作のオープン)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Robot State and Operation (ロボットの状態と操作)]</strong>​ ビューを開く。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Process Streaming Open (プロセスストリーミングのオープン)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[プロセスストリーミング]</strong>​ ビューを開く。</p></td>
</tr>
</tbody>
</table>

## [](#my-rpa-モジュールの権限)My RPA モジュールの権限

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 66.6667%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>権限</strong></th>
<th class="tableblock halign-left valign-top"><strong>許可されるアクション</strong>​</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Global Process Evaluation View (グローバルプロセス評価の表示)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユーザーがプロセスチームに属しているかどうかに関係なく、​<strong>[プロセス評価]</strong>​ および ​<strong>[私の RPA]</strong>​ &gt; ​<strong>[チームバックログ]</strong>​ ビューのすべてのプロセスを表示する。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Unprocessed Task List Open (未処理タスクリストのオープン)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Unprocessed Tasks (未処理タスク)]</strong>​ ビューを開く。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Unprocessed Task List Open (未処理タスクリストの編集)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Unprocessed Tasks (未処理タスク)]</strong>​ ビューを変更する。</p></td>
</tr>
</tbody>
</table>

## [](#dashboard-モジュールの権限)Dashboard モジュールの権限

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 66.6667%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>権限</strong></th>
<th class="tableblock halign-left valign-top"><strong>許可されるアクション</strong>​</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Dashboard Open (ダッシュボードのオープン)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Dashboard</strong>​ モジュールのすべてのビューを開く。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Dashboard Administration (ダッシュボードの管理)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Dashboard</strong>​ モジュールのオブジェクトを作成、変更、削除する。</p></td>
</tr>
</tbody>
</table>

## [](#alerting-モジュールの権限)Alerting モジュールの権限

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 66.6667%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>権限</strong></th>
<th class="tableblock halign-left valign-top"><strong>許可されるアクション</strong>​</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Alerting Open (アラートのオープン)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Alerting</strong>​ モジュールのすべてのビューを開く。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Alerting Administration (アラートの管理)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Alerting</strong>​ モジュールのオブジェクトを作成、変更、削除する。</p></td>
</tr>
</tbody>
</table>

## [](#rpa-builder-カテゴリの権限)RPA Builder カテゴリの権限

**アクティビティライブラリ**​は、RPA Builder のみで管理されます。

[RPA Builder でアクティビティライブラリを使用する](https://docs.mulesoft.com/rpa-builder/latest/activity-library)​方法について確認してください。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 66.6667%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>権限</strong></th>
<th class="tableblock halign-left valign-top"><strong>許可されるアクション</strong>​</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Builder Usage (Builder の使用)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Builder を使用する。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Activity Library Administration (アクティビティライブラリの管理)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Builder で​<strong>アクティビティライブラリ</strong>​を管理する。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Activity Library Open (アクティビティライブラリのオープン)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Builder で​<strong>アクティビティライブラリ</strong>​を開く。</p></td>
</tr>
</tbody>
</table>