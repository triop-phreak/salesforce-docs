---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cfbfb615885ca0d9df9ebcab5217f80f84fddfdcd9956ecd22373f41ef10a2ec
title: フローの設定と管理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/composer-salesforce/ms_composer_flows.md
canonical_url: https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_flows
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5c2fe9995535b4468ed1cc487a3393ea711fc4530b8f5172f5cbea7b878226d0
description: MuleSoft Documentation Site
products:
  - Composer for Salesforce
latest: true
---
# フローの設定と管理

[準備チェックリスト](https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_checklist)​に記載された情報を収集したら、フローを​[構築](#ms_composer_using_a_flow_and_creating_trigger.adoc)​、​[アクティブ化](https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_activation)​、​[監視](https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_monitoring)​できます。フローの構築には、新しいフローを作成したり、既存のフローを複製したり、トリガーを追加してテストしたり、フローによって実行される各アクションを実行順序で追加してテストしたり、アクティブ化する前に最終的に新しいフローをテストして完了したりする作業が含まれます。

各トリガーおよびアクションをフローに追加するときに​[テスト](https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_test_flow)​します。

## [](#flow-details-page)フローの詳細ページ

**\[Flow Details (フローの詳細)\]**​ ページにアクセスして、フローの詳細を確認します。

!["MuleSoft Composer for Salesforce の \[Flow Details (フローの詳細)](/mulesoft/current/ja-jp/composer/_images/flow-details-sf.png) ページ"\]

<table>
<tbody><tr>
<td><i class="conum" data-value="1"></i><b>1</b></td>
<td>フローの名前。</td>
</tr>
<tr>
<td><i class="conum" data-value="2"></i><b>2</b></td>
<td>フローの詳細:
<div class="olist loweralpha">
<ol class="loweralpha" type="a">
<li>
<p><strong>Created On (作成日)</strong>​: ブラウザーで設定されているタイムゾーンでの、フローが作成された日付。</p>
</li>
<li>
<p><strong>Flow ID (フロー ID)</strong>​: フローの ID。</p>
</li>
<li>
<p><strong>Flow Owner (フローオーナー)</strong>​: フローのオーナー。</p>
</li>
<li>
<p><strong>Last Modified (最終更新日)</strong>​: ブラウザーで設定されているタイムゾーンでの、フローが最後に更新された日付。</p>
</li>
<li>
<p><strong>Status (状況)</strong>​: フローの状況。状況は [active (アクティブ)] または [inactive (非アクティブ)] です。</p>
</li>
<li>
<p><strong>Last Triggered (最終トリガー)</strong>​: フローが最後にトリガーされた日付。この項目には、イベントポーリングまたはスケジューラーによって最後にフローがトリガーされた時間が表示されます。</p>
</li>
</ol>
</div></td>
</tr>
<tr>
<td><i class="conum" data-value="3"></i><b>3</b></td>
<td>フローの​<strong>実行履歴</strong>​。コンポーザーはフローあたり最大 1000 件のレコードを保存します。含めることができるのは過去 2 週間のデータのみです。たとえば、1 日あたり 10 件のレコードを生成するフローの場合、過去 2 週間のデータの実行履歴 (14 x 10 = 140 件のレコード) を表示できます。1 時間あたり 100 件のレコードを生成するフローの場合、10 時間までの実行履歴を表示できます。スケジューラーでフローをトリガーすると、常に実行履歴にエントリが作成されます。実行履歴のエントリは、レコードが作成または更新されて検索条件が渡されたときにのみイベントトリガーによって追加されます。
<div class="olist loweralpha">
<ol class="loweralpha" type="a">
<li>
<p><strong>Start Date (開始日)</strong>​: ブラウザーで設定されているタイムゾーンでの、フローが開始された日付。</p>
</li>
<li>
<p><strong>End Date (終了日)</strong>​: ブラウザーで設定されているタイムゾーンでの、フローが終了した日付。</p>
</li>
<li>
<p><strong>Status (状況)</strong>​: フローの状況。状況は ​<code>[SUCCESS (成功)]</code>​ または ​<code>[FAILED (失敗)]</code>​ です。</p>
</li>
<li>
<p><strong>Reference ID (参照 ID)</strong>​: フローをトリガーしたレコードまたは実行の ID。イベントトリガーでは、この項目の値は対応する ​<strong>[Record ID (レコード ID)]</strong>​ になります。スケジューラーによってトリガーされたイベントでは、実行インスタンスの ​<strong>[Execution ID (実行 ID)]</strong>​ の一意の値が作成されます。</p>
</li>
<li>
<p><strong>Error (エラー)</strong>​: フローが失敗した場合は、失敗の内容を示すエラーメッセージが返されます。</p>
</li>
</ol>
</div></td>
</tr>
<tr>
<td><i class="conum" data-value="4"></i><b>4</b></td>
<td>フローのアクション。アクティブなフローは削除、複製、または表示できます。非アクティブなフローは編集できませんので注意してください。</td>
</tr>
<tr>
<td><i class="conum" data-value="5"></i><b>5</b></td>
<td><strong>[Run History (実行履歴)]</strong>​ アクション。​<strong>[Run History (実行履歴)]</strong>​ セクションを更新したり、指定した条件でセクションを絞り込んだりできます。</td>
</tr>
</tbody></table>

include:composer::\_partials/see-also.adoc\[\]