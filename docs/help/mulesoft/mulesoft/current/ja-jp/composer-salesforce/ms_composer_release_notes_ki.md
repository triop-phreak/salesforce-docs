---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4f2837cf5da6f5fb412b4e418e0433bc39f89db3465651287c14f6083cf4c958
title: MuleSoft Composer for Salesforce の既知の問題と制限事項
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/composer-salesforce/ms_composer_release_notes_ki.md
canonical_url: https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_release_notes_ki
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7ab59cc461b4426706bc2a18928f2200fb540903e9503b3a528fdab99142f908
description: MuleSoft Documentation Site
products:
  - Composer for Salesforce
latest: true
---
# MuleSoft Composer for Salesforce の既知の問題と制限事項

次のリストに、MuleSoft Composer for Salesforce の既知の問題と制限事項を示します。リストは、既知の問題または制限事項が発生した日付順になっています。

## [](#20240819)2024/08/19

### [](#salesforce)Salesforce

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Connector で、ループの次の要素を処理するときに ​<code>[SALESFORCE:CONNECTIVITY Failed to get next element (SALESFORCE:CONNECTIVITY で次の要素を取得できませんでした)]</code>​ エラーがスローされることがあります。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">フローを再実行して取得できなかったイベントをキャッチします。詳細は、 <a href="https://help.salesforce.com/s/issue?id=a028c00000zLDsc">「known issue (既知の問題)」</a>​を参照してください。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16418279</p></td>
</tr>
</tbody>
</table>

## [](#20240507)2024/05/07

### [](#netsuite)NetSuite

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">レコードタイプを選択するときに、大量のメタデータがあると、メタデータリゾルバーがコンポーザーで求められる 3 分の時間制限内にデータを解析できず、​<code>[Netsuite: Retrieving metadata for the step failed (Netsuite: ステップのメタデータの取得に失敗しました)]</code>​ エラーが発生することがあります。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">詳細は、 <a href="https://help.salesforce.com/s/issue?id=a028c00000zHtne">ナレッジ記事</a>​を参照してください。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15586159</p></td>
</tr>
</tbody>
</table>

## [](#20231031)2023/10/31

### [](#コンポーザープラットフォーム)コンポーザープラットフォーム

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">呼び出し可能フローをテストするときに、出力項目の値がカスタム式によって生成されている場合や、値が ​<code>List&lt;Object&gt;</code>​ または ​<code>List&lt;Primitive&gt;</code>​ データ型である場合、フローの最終出力ステップでテスト出力データが表示されません。データピルや変数を参照する出力項目には、テスト出力が正常に表示されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
</tbody>
</table>

## [](#20230531)2023/05/31

### [](#sap-s4hana-cloud)SAP S/4HANA Cloud

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">アクションまたはトリガーを追加するときに、​<strong>[Service (サービス)]</strong>​ 項目のドロップダウンメニューが空で表示され、コネクタ設定を完了できない場合がある。</p>
<p class="tableblock">同様に、設定中に​<code>「Retrieving metadata for the step failed (ステップのメタデータの取得失敗)」</code>​エラーが発生する可能性がある。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">これは断続的に発生する問題であり、しばらくすると解決されるはずです。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13527982</p></td>
</tr>
</tbody>
</table>

## [](#20230322)2023/03/22

### [](#google-bigquery)Google BigQuery

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列) または Date (日付) データ型の入力パラメーター値は、式エディターを使用して、単一引用符で囲んで指定する必要があります。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12696210</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-8-月-3-日)2022 年 8 月 3 日

### [](#rpa)RPA

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">既存のフローが構築されたものとは異なる RPA に接続している場合、現在の RPA プロセスが新しい組織のプロセスに自動的にマップされない。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>次の手順を実行します。</p>
</div>
<div class="olist arabic">
<ol class="arabic">
<li>
<p>フローでステップを削除します。</p>
</li>
<li>
<p>フローでステップを再追加します。</p>
</li>
<li>
<p>プロセスリストを更新します。</p>
</li>
<li>
<p>新しいプロセスを選択します。</p>
</li>
</ol>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA から JSON を取得するときに、リストをサポートするコネクタにオブジェクトのリストを渡すことができる。たとえば、NetSuite に作業指示品目のリストを渡すことができます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA から JSON を取得するときに、リストの反復処理時にリストのプリミティブ値を使用できない。たとえば、文字列のリストを反復処理できますが、生成された値を使用しては何もできません。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-7-月-13-日)2022 年 7 月 13 日

### [](#コンポーザープラットフォーム-2)コンポーザープラットフォーム

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続を削除すると、その接続を使用するフローが存在しないことがコンポーザーによって確認される。その接続を使用するフローが存在する場合は、​<strong>[Delete Connection (接続を削除)]</strong>​ ウィンドウのリストに表示されます。  ただし、ごくまれに、2022 年 7 月 12 日より前に作成または編集されたフローがリストに表示されない場合があります。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

## [](#2022-年-4-月-29-日)2022 年 4 月 29 日

### [](#workday)Workday

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Invoice</strong>​ オブジェクトで、金額のデータ型 ​<code>number</code>​ を含むすべての項目が文字列として送信される。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カスタム式エディターを使用すると、型キャスト関数 ​<code>fromStringToNumber</code>​ を使用して、データ型を ​<code>string</code>​ から ​<code>number</code>​ に変更できます。次に例を示します。<br></p>
<p class="tableblock"><code>Unit Cost=fromStringToNumber(Sales Price)</code><br></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

## [](#2022-年-4-月-28-日)2022 年 4 月 28 日

### [](#http)HTTP

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Example Request (要求の例)]</strong>​ 項目のテキストを変更した後に、​<strong>[HTTP Request (HTTP 要求)]</strong>​ 項目がクリアされない。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アクションを再ビルドします。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11052290</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">一部の API エンドポイントは入力としてリストが要求される。コンポーザーでは、別のリストからのリストの作成のみがサポートされる。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リストを返す前のステップをフローに追加し、それを HTTP 要求で必要なリストのベースとして使用します。</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続をテストするときに、​<strong>[Request Method (要求メソッド)]</strong>​ 項目が ​<code>GET</code>​ に設定されている場合でも ​<strong>[Request Body (リクエストボディ)]</strong>​ 項目が表示される。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

## [](#2022-年-1-月-5-日)2022 年 1 月 5 日

### [](#netsuite-2)NetSuite

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">フローのテスト中にコンポーザーでエラーが発生する。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Chrome ブラウザーで、​<strong>[デベロッパーツール]</strong>​ をクリックして ​<strong>[ネットワーク]</strong>​ をクリックします。Chrome の ​<strong>[ネットワーク]</strong>​ タブで、もう一度フローをテストします。​<code>INSUFFICIENT PERMISSIONS</code>​ エラーが発生した場合、次の手順を完了します。<br></p>
</div>
<div class="olist arabic">
<ol class="arabic">
<li>
<p>NetSuite で、ロール設定にアクセスします。</p>
</li>
<li>
<p><strong>[Permissions (権限)]</strong>​ をクリックし、​<strong>[Setup (設定)]</strong>​ をクリックします。</p>
</li>
<li>
<p>以下の権限が ​<strong>[Full (フル)]</strong>​ に設定されていいることを確認します。</p>
<div class="ulist">
<ul>
<li>
<p>Control SuiteScript and Workflow Triggers in Web Service Request (Web サービス要求での SuiteScript およびワークフロートリガーの制御)</p>
</li>
<li>
<p>SOAP Web Service (SOAP Web サービス)</p>
</li>
<li>
<p>User Access Tokens (ユーザーアクセストークン)</p>
</li>
<li>
<p>Custom Body Fields (カスタム本文項目)</p>
</li>
<li>
<p>Custom Column Fields (カスタム列項目)</p>
</li>
<li>
<p>Custom Entity (カスタムエンティティ)</p>
</li>
<li>
<p>Custom Item Fields (カスタムアイテム項目)</p>
</li>
<li>
<p>Custom Item Number Fields (カスタムアイテム番号項目)</p>
</li>
<li>
<p>Custom Lists (カスタムリスト)</p>
</li>
<li>
<p>Custom Record Types (カスタムレコードタイプ)</p>
</li>
<li>
<p>Custom Transaction Fields (カスタムトランザクション項目)</p>
</li>
</ul>
</div>
</li>
<li>
<p>NetSuite 接続を再確立します。エラーが引き続き表示される場合は、サポートにお問い合わせください。</p>
</li>
</ol>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
</tbody>
</table>

## [](#2021-年-7-月-1-日)2021 年 7 月 1 日

### [](#jira)Jira

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>現時点では、以下の標準項目はサポートされていない。<br></p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>Affects version (影響バージョン)</strong>​</p>
</li>
<li>
<p><strong>Fix version (修正バージョン)</strong>​</p>
</li>
<li>
<p><strong>Environment (環境)</strong>​</p>
</li>
<li>
<p><strong>Component (コンポーネント)</strong>​</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>以下のリストコンポーネントを含むカスタム項目が表示されない。<br></p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>Text field (multi-line) (テキスト項目 (複数行))</strong>​</p>
</li>
<li>
<p><strong>Labels (ラベル)</strong>​</p>
</li>
<li>
<p><strong>Checkboxes (チェックボックス)</strong>​</p>
</li>
<li>
<p><strong>Radio Buttons (ラジオボタン)</strong>​</p>
</li>
<li>
<p><strong>Select list (multiple-choice) (選択リスト (複数選択))</strong>​</p>
</li>
<li>
<p><strong>Select list (cascading) (選択リスト (カスケード))</strong>​</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Status (状況)]</strong>​ 項目で、​<strong>[In Progress (進行中)]</strong>​ の値が 2 回表示されることがある。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Jira でケースを作成した後に、​<strong>[Update issue (問題を更新)]</strong>​ アクションで ​<strong>[Reporter (報告者)]</strong>​ 項目の値が更新されない。さらに、​<strong>[Update issue (問題を更新)]</strong>​ アクションが成功するには、この項目の値を空白にする必要がある。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Reporter (報告者)]</strong>​ 項目の値を更新するには、Jira でケースレコードを手動で更新します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">カスタム項目が表示されない。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続を削除し、Jira アカウントを再認証して、Jira 接続をリセットします。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">問題を作成するときに、出力メタデータで 400 エラーが発生する場合がある。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">このエラーは無視してください。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
</tbody>
</table>

## [](#2021-年-6-月-2-日)2021 年 6 月 2 日

### [](#コンポーザープラットフォーム-3)コンポーザープラットフォーム

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">別のタブでフローを編集していないのに、​<strong>[Already editing somewhere? (すでにどこかで編集していますか?)]</strong>​ ダイアログが表示される。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コンポーザーからログアウトしてから、もう一度ログインして作業を再開します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CAPO-47</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Custom Expression Editor (カスタム式エディター)]</strong>​ で ​<strong>[fromDateToTime]</strong>​ または ​<strong>[fromStringToDateTime]</strong>​ 関数を使用すると、返される値が 1 日ずれる。たとえば、「​<code>04/27/2022 T00:00:00Z</code>​」と入力すると、返される値が ​<code>4/26/2022 5:00:00 PM</code>​ になる。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

## [](#2021-年-5-月-19-日)2021 年 5 月 19 日

### [](#slack)Slack

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Slack の ​<strong>[Create Message (メッセージを作成)]</strong>​ アクションを選択すると、公開チャネルのみが表示される。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CCONN-765</p></td>
</tr>
</tbody>
</table>

## [](#2021-年-4-月-13-日)2021 年 4 月 13 日

### [](#netsuite-3)NetSuite

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite データピルがテキストも含まれる Slack メッセージで使用されていると、Slack フローへの NetSuite のテストが失敗します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CPLAT-1288</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユーザーが NetSuite の ​<strong>Update Record</strong>​ アクションで項目のマッピングを完了していない場合は、テストが開始されません。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CPLAT-1292</p></td>
</tr>
</tbody>
</table>

## [](#2021-年-3-月-15-日)2021 年 3 月 15 日

### [](#コンポーザープラットフォーム-4)コンポーザープラットフォーム

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Recently Viewed (最近参照したデータ)]</strong>​ リストページに ​<strong>[New Flow (新規フロー)]</strong>​ ボタンが表示されない場合は、​<strong>[All (すべて)]</strong>​ ページに切り替えてください。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CAPP-1625</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">コンポーザーに最初にログインしたときに ​<strong>[Home (ホーム)]</strong>​ ページコンテンツではなく空白領域が表示された場合は、ブラウザーの Cookie をクリアして再読み込みしてください。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CAPP-2051</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">作成後に、トリガーまたはアクションから ​<strong>[Add Connection (接続を追加)]</strong>​ ボタンにアクセスできません。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続を同じシステム種別の新しい接続に変更する手順は、次のとおりです。<br></p>
</div>
<div class="olist arabic">
<ol class="arabic">
<li>
<p>フローの最後にアクションを追加します。これにより、​<strong>[Add Connection (接続を追加)]</strong>​ ボタンが表示されます。</p>
</li>
<li>
<p>新しい接続を作成します。</p>
</li>
<li>
<p>追加したアクションを削除します。</p>
</li>
<li>
<p>新しい接続に変更するトリガーまたはアクションで、変更アイコン (3 つのドット) をクリックします。</p>
</li>
<li>
<p><strong>[Change Connection (接続を変更)]</strong>​ をクリックします。新しい接続がリストされます。</p>
</li>
</ol>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">トリガーを作成したら、そのステップを削除できなくなります。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>たとえば Salesforce から Workday に切り替えるなど、データ取得元を変更するには、新しいフローを作成します。</p>
</div>
<div class="paragraph">
<p>同じデータ取得元のインスタンスを変更するが、そのソースの接続がまだ存在していない場合は、次の手順を実行します。<br></p>
</div>
<div class="olist arabic">
<ol class="arabic">
<li>
<p>フローの最後にアクションを追加します。このアクションで、必要な接続を作成します。</p>
</li>
<li>
<p>アクションを削除します。</p>
</li>
<li>
<p>トリガーを開いて ​<strong>[Change Connection (接続を変更)]</strong>​ を使用して新しい接続に変更します。</p>
</li>
</ol>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CAPP-1550</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce アクション ​<strong>Get records</strong>​ の一環として、[Date (日付)] 項目に基づいて照会することはできません。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CPLAT-1126</p></td>
</tr>
</tbody>
</table>

### [](#google-スプレッドシート)Google スプレッドシート

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Google スプレッドシートワークシートの名前にスペースが含まれていると、テスト中にエラーが発生する可能性があります。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">スペースを削除して、テストを再実行してくださいい。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CCONN-735</p></td>
</tr>
</tbody>
</table>

### [](#salesforce-2)Salesforce

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">コンポーザーで、ユーザーオブジェクトの一部の必須 Boolean 項目の値が設定されない。関連するステップでそれらの値を設定する必要があります。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CAPP-2009</p></td>
</tr>
</tbody>
</table>

### [](#tableau)Tableau

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">同じ Tableau データ取得元には 1 つのフローしか追加できない。コンポーザー外の複数のフローまたはアプリケーションがほぼ同時にデータ取得元にアクセスすると、Composer エラーが発生する。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CCONN-714</p></td>
</tr>
</tbody>
</table>