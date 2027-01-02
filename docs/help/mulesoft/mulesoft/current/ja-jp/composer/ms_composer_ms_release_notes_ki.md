---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 63d4731ec6aed2b9f52ccbdb6b7887bc18c06a4d302692575d6c355c60142bc6
title: MuleSoft Composer の既知の問題と制限事項
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/composer/ms_composer_ms_release_notes_ki.md
canonical_url: https://docs.mulesoft.com/jp/composer/ms_composer_ms_release_notes_ki
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c4700d382d9385f85dd1d6e495bafe6835e9d3f20a89ccad2b2ebf4d1acf4118
description: MuleSoft Documentation Site
products:
  - Composer
latest: true
---
# MuleSoft Composer の既知の問題と制限事項

次のリストに、MuleSoft Composer の既知の問題と制限事項を示します。リストは、既知の問題または制限事項が発生した日付順になっています。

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

## [](#2023-年-3-月-22-日)2023 年 3 月 22 日

### [](#google-bigquery)Google BigQuery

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
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列) または Date (日付) データ型の入力パラメーター値は、式エディターを使用して、単一引用符で囲んで指定する必要があります。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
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