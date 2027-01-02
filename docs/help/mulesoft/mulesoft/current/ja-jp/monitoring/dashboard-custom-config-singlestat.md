---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 157fd545a70eaa0d6c2df420b0fa5fe0b2c0b0cafc3420c811a3fe620bc72ae5
title: カスタムダッシュボードの Singlestat の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/monitoring/dashboard-custom-config-singlestat.md
canonical_url: https://docs.mulesoft.com/jp/monitoring/dashboard-custom-config-singlestat
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6f74849aa1e843ddd0aa8f3434a8e912dbe734ee91b7dcce70e9818ce5beccc7
description: MuleSoft Documentation Site
products:
  - 監視
latest: true
---
# カスタムダッシュボードの Singlestat の設定

[![](https://docs.mulesoft.com/mulesoft/current/ja-jp/_/img/icons/info.svg)](/jp/monitoring/#billing)

Anypoint Monitoring のカスタムダッシュボードでは、特定の時間範囲における Mule アプリケーション環境の 1 つの測定基準 (応答時間やヒープ使用状況など) に関する Singlestat チャートを設定できます。

## [](#基本および高度なデータクエリの-general-一般-設定)基本および高度なデータクエリの \[General (一般)\] 設定

**\[General (一般)\]**​ タブの設定には、時系列データを設定するための​[基本](#mode_basic)​および​[高度な](#mode_advanced)​クエリ (またはモード) が含まれます。タイトルと短い説明は、両方の設定で共有されます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top" colspan="2">基本モードおよび高度なモード設定</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Title (タイトル)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">UI に表示するタイトル。デフォルトは「Panel Title」 (パネルタイトル) です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">説明</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">UI でユーザーが情報 (​<code>i</code>​) アイコンにカーソルを置いたときに表示する短い説明。</p></td>
</tr>
</tbody>
</table>

その他の設定は、設定モード (基本または高度) に固有です。

### [](#mode_basic)基本モード

**\[General (一般)\]**​ 設定タブでは、基本クエリが特定の環境のリソース (デプロイ済みアプリケーションまたは API) に関する 1 つのメトリクスを選択します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top" colspan="2">基本モードの設定</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Panel Type (パネル種別)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ドロップダウンメニューから、リソースについて表示するパネルの種別 (​<code>Application Panel</code>​、​<code>API Panel</code>​、または ​<code>API Analytics Panel</code>​ (非推奨)) を選択します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Metric (メトリクス)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ドロップダウンメニューには、次のメトリクス種別が含まれます。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Inbound response metrics and averages (インバウンド応答メトリクスおよび平均)</p>
</li>
<li>
<p>JVM metrics (JVM メトリクス)</p>
</li>
<li>
<p>Outbound response metrics and averages (アウトバウンド応答メトリクスおよび平均)</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>基本メトリクスのリストについては、​<a href="https://docs.mulesoft.com/jp/monitoring/dashboard-config-ref#metrics" class="xref page">基本モードのメトリクス</a>​を参照してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Environment (環境)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションまたは API がデプロイされる環境。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">リソース</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">デプロイ済みのアプリケーション。</p>
<p class="tableblock">このオプションは、​<code>Application Panel</code>​ をパネル種別として選択した場合にのみ使用できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">デプロイ済みの API。</p>
<p class="tableblock">このオプションは、​<code>API Panel</code>​ または ​<code>API Analytics Panel</code>​ (非推奨) をパネル種別として選択した場合にのみ使用できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Version / Instance (バージョン / インスタンス)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API をデプロイする Mule バージョンまたはインスタンス。</p>
<p class="tableblock">このオプションは、​<code>API Panel</code>​ または ​<code>API Analytics Panel</code>​ (非推奨) をパネル種別として選択した場合にのみ使用できます。</p></td>
</tr>
</tbody>
</table>

設定を完了したら、​**\[Save Changes (変更を保存)\]**​ をクリックします。

設定を終了してダッシュボードに戻るには、​**\[X\]**​ をクリックします。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">JVM メトリクスを使用してアプリケーションパネルを作成する場合、このパネルをサポートするクエリは、アプリケーションの worker-id のみを使用します。後々このパネルを変更する際、リソース項目にクエリのコンテンツが入力されます。一部のアプリケーションは worker-id を共有するため、セレクターに表示されるリソースが、元々選択したリソースとは異なるように見えることがあります。ただし、すべてのリソースが同じワーカーを共有するため、セレクターに異なるリソース名が表示されていても、クエリには正しい情報が保持されています。</td></tr></tbody></table>

### [](#mode_advanced)高度なモード

**\[General (一般)\]**​ 設定タブの高度な設定では、チャートに対して 1 つ以上の詳細に調整されたクエリがサポートされます。

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">基本設定に戻ると、高度な設定のクエリのいくつかは削除されます。</td></tr></tbody></table>

![高度な設定モードが有効になっています。](/mulesoft/current/ja-jp/monitoring/_images/config-general-advanced.png)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top" colspan="2">アプリケーションの高度なモードの設定</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">From (送信元)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>チャートに追加可能な JVM および Mule アプリケーションのプロパティ (​<code>jvm.memory</code>​ や ​<code>app_inbound_metric</code>​ など) をリストします。</p>
</div>
<div class="paragraph">
<p>この項目では、文字を入力すると一致候補が表示されます。たとえば、「​<code>jvm.c</code>​」と入力すると、それらの文字が含まれるすべての値 (​<code>jvm.classloading</code>​ や ​<code>jvm.cpu.operatingsystem</code>​ など) のリストが表示されます。</p>
</div>
<div class="paragraph">
<p>高度なメトリクスのリストについては、​<a href="https://docs.mulesoft.com/jp/monitoring/dashboard-config-ref#metrics_advanced" class="xref page">高度なモードのメトリクス</a>​を参照してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Where</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>選択された ​<strong>[From]</strong>​ データソースを絞り込むための条件付きロジックをサポートします。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>1 つ以上の検索条件タグ (​<code>app_id</code>​、​<code>env_id</code>​、​<code>org_id</code>​、​<code>worker_id</code>​ など) を選択します。</p>
</li>
<li>
<p>次のような演算子を使用できます。<br></p>
<div class="ulist">
<ul>
<li>
<p><code>=</code>​ 左側の値が右側の値と一致する。</p>
</li>
<li>
<p><code>&lt;</code>​ 左側の値は右側の値より小さい。</p>
</li>
<li>
<p><code>&gt;</code>​ 左側の値は右側の値より大きい。</p>
</li>
</ul>
</div>
</li>
<li>
<p>式間に論理 ​<code>AND</code>​ または ​<code>OR</code>​ 演算子を使用して、複数の絞り込み式が含まれるクエリを作成することもできます。</p>
<div class="paragraph">
<p>例:</p>
</div>
</li>
<li>
<p><code>Where env_id = Sandbox</code>​</p>
</li>
<li>
<p><code>Where env_id = Sandbox AND app_id= app3</code>​</p>
</li>
<li>
<p><code>Where env_id = Sandbox OR env_id= Production</code>​</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>括弧内で ​<code>AND</code>​ または ​<code>OR</code>​ 条件をグループ化することは​<em>許可されていません</em>​。たとえば、​<code>Where env_id = Sandbox AND (app_id= app3 OR app_id=app2)</code>​ は許可されていません。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Select</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1 つ以上の ​<code>field</code>​ (項目) 設定を追加して、​<strong>From</strong>​ データから項目を選択し、操作を適用する関数 (​<code>heap_total</code>​ の ​<code>mean</code>​ (平均) など) を作成します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Group By</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>選択された期間 (​<code>$_interval</code>​、​<code>1s</code>​ (1 秒)、​<code>10m</code>​ (10 分)、​<code>1h</code>​ (1 時間))、検索条件タグ (​<code>tag(env_id)</code>​ など)、入力オプション (​<code>none</code>​ (なし)、​<code>null</code>​、​<code>0</code>​、​<code>previous</code>​ (前回)、​<code>linear</code>​ (線形)) でデータをグループ化します。</p>
</div>
<div class="paragraph">
<p>次の値と引数が有効です。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>time($_interval)</code>​: 期間が自動設定されます。または、期間を指定できます (​<code>1m</code>​ (1 分)、​<code>5m</code>​ (5 分)、​<code>10m</code>​ (10 分)、​<code>15m</code>​ (15 分)、​<code>1h</code>​ (1 時間) のいずれか)。</p>
</li>
<li>
<p><code>fill()</code>​: 有効値は ​<code>none</code>​ (なし)、​<code>null</code>​、​<code>0</code>​、​<code>previous</code>​ (前回)、​<code>linear</code>​ (線形)。</p>
</li>
<li>
<p><code>LIMIT</code>​: 数値 (N)。この N を使用して、結果をクエリで返された最初の N 件のデータポイント (系列とタイムスタンプ値の組み合わせ) に制限します。</p>
</li>
<li>
<p><code>SLIMIT</code>​: 数値 (N)。この N を使用して、クエリで返された最初の N 系列からすべてのデータポイント (系列とタイムスタンプ値の組み合わせ) を返します。</p>
</li>
<li>
<p><code>ORDER BY time DESC</code>​: 結果を新しい順に返します。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Alias By</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リテラル文字列 (​<code>my string</code>​ など) またはサポートされている変数 (​<code>$tag_worker_id</code>​ や ​<code>$tag_env_id</code>​ など) を使用してメトリクスの表示ラベルを作成できます。</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top" colspan="2">API の高度なモード設定</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">From (送信元)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>http_summary_metric</code>​</p>
</div>
<div class="paragraph">
<p>高度なメトリクスのリストについては、​<a href="https://docs.mulesoft.com/jp/monitoring/dashboard-config-ref#metrics_advanced" class="xref page">高度なモードのメトリクス</a>​を参照してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Where</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>選択された ​<strong>[From]</strong>​ データソースを絞り込むための条件付きロジックを指定します。</p>
</div>
<div class="paragraph">
<p>1 つ以上の検索条件タグ (​<code>api_id</code>​、​<code>org_id</code>​、​<code>api_version_id</code>​、​<code>method</code>​、​<code>status code</code>​ など) を選択できます。例: <code>Where status_code = 200</code>​。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Select</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>HTTP の概要から項目 (​<code>request_size_average</code>​、​<code>response_time_max</code>​、​<code>response_time_sum</code>​ など) を選択し、操作 (​<code>response_time_average</code>​ の ​<code>mean</code>​ (平均) など) を適用する関数を作成します。1 つ以上の ​<code>field</code>​ (項目) 設定を追加できます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Group by</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>選択された期間 (​<code>$_interval</code>​、​<code>1s</code>​ (1 秒)、​<code>10m</code>​ (10 分)、​<code>1h</code>​ (1 時間))、検索条件タグ (​<code>tag(api_id)</code>​ など)、入力オプション (​<code>none</code>​ (なし)、​<code>null</code>​、​<code>0</code>​、​<code>previous</code>​ (前回)、​<code>linear</code>​ (線形)) でデータをグループ化します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Alias by</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>リテラル文字列 (​<code>my string</code>​ など) またはサポートされている変数 (​<code>$tag_api_id</code>​ など) を使用してメトリクスの表示ラベルを作成できます。別名は常に ​<code>$tag</code>​ で開始する必要があります。構文は ​<code>$tag_yourTagName</code>​ です。</p>
</div>
<div class="paragraph">
<p>タグを別名として使用するには、そのタグがクエリで ​<code>group by</code>​ に使用されている必要があります。</p>
</div></div></td>
</tr>
</tbody>
</table>

設定を完了したら、​**\[Save Changes (変更を保存)\]**​ をクリックします。

設定を終了してダッシュボードに戻るには、​**\[X\]**​ をクリックします。

## [](#time-range-時間範囲-上書き時間シフト情報表示)Time Range (時間範囲) (上書き、時間シフト、情報表示)

\[Time Range (時間範囲)\] 設定では、ダッシュボード UI でエンドユーザーが選択した​_相対_​時間範囲 (過去 30 分など) を上書きする方法を提供します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top" colspan="2">[Time Range (時間範囲)] 設定</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Override Relative Time (相対時間を上書き)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">統計の対象となる時間の量。たとえば、過去 1 時間 (​<code>1h</code>​) や過去 30 分間 (​<code>30m</code>​) などです。この設定で上書きされるのは、ダッシュボード UI でエンドユーザーが選択した​<em>相対</em>​時間範囲のみです。これらのユーザーがダッシュボードで​<em>絶対時間および日付範囲</em>​を選択した場合、時間範囲上書きの設定は無効化されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Add Time Shift (時間シフトを追加)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">対象となる期間がどれくらい前に終了したか。たとえば、1 秒前の場合は ​<code>1s</code>​ を指定します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Hide Time Override Info (時間上書き情報を非表示)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Singlestat またはテーブルに設定に関する情報 (​<code>30 minutes, ending 1 second ago</code>​ (30 分、1 秒前に終了) など) を表示するかどうかを示します。</p></td>
</tr>
</tbody>
</table>

設定を完了したら、\[Save Changes (変更を保存)\] をクリックできます。設定を終了してダッシュボードに戻るには、\[​`X`​\] をクリックします。

## [](#options-オプション-タブ)\[Options (オプション)\] タブ

**\[Options (オプション)\]**​ タブには、Singlestat の​[値](#value_singlestat)​、フォント、​[色指定](#color_singlestat)​、​[スパークライン](#spark_singlestat)​、​[ゲージアイコン](#gauge_singlestat)​の設定が含まれます。

### [](#value_singlestat)Singlestat の \[Value (値)\] 設定

Singlestat の値を設定します。\[Value (値)\] 設定には、必要な値の種別 (平均など)、測定単位などが含まれます。

![\[Singlestat\] オプションの例](_images/singlestat-config-options.png)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top" colspan="2">Values (値)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Stat (統計)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Singlestat で表示される値。次の設定を指定できます。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Min (最小): 指定されたメトリクスについて記録された値の最小値。</p>
</li>
<li>
<p>Max (最大): 指定されたメトリクスについて記録された値の最大値。</p>
</li>
<li>
<p>Average (平均): 指定されたメトリクスについて記録された値の平均。</p>
</li>
<li>
<p>Current (現在): 指定されたメトリクスの現在の値。</p>
</li>
<li>
<p>Total (合計): 指定されたメトリクスについて記録された値の合計。</p>
</li>
<li>
<p>Name (名前): メトリクスの名前 (​<code>worker-0</code>​ など)。</p>
</li>
<li>
<p>First (最初): 指定されたメトリクスについて記録された最初の値。</p>
</li>
<li>
<p>Delta (デルタ): 系列内の増分による増加の合計。</p>
</li>
<li>
<p>Difference (差): [Current (現在)] の値 (最終値) と [First (最初)] の値の差。</p>
</li>
<li>
<p>Range (範囲): Min (最小) と Max (最大) の差。</p>
</li>
<li>
<p>Time of Last Point (最終ポイントの時刻): 最後の測定値のタイムスタンプ。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Prefix (プレフィックス)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Singlestat 値の先頭に付加されるテキスト。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Postfix (ポストフィックス)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Singlestat 値に付加されるテキスト。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Unit (単位)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Singlestat 値で表示する測定単位 (​<code>percent (0-100)</code>​ (パーセント 0 ～ 100) など)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Decimals (小数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">凡例とツールチップの自動小数精度を上書きします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Font Size (フォントサイズ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Stat (統計)、Prefix (プレフィックス)、Postfix (ポストフィックス) のフォントサイズを選択します。</p></td>
</tr>
</tbody>
</table>

### [](#color_singlestat)Coloring (色指定) と Thresholds (しきい値)

色分けしたしきい値を Singlestat に追加して、値が期待される制限を超えているか、制限内かを表示できます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top" colspan="2">Coloring (色指定)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Background (背景)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Thresholds (しきい値)]</strong>​ 設定で決定された背景色を追加します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value (値)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Thresholds (しきい値)]</strong>​ 設定で決定された色に合う現在の Singlestat 値の色を適用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Thresholds (しきい値)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">数値範囲 (​<code>10,20</code>​ など) を使用してしきい値を設定し、2 つの数値間の値 (左側の数値より小さく、右側の数値より大きい) を識別します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Colors (色)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Thresholds (しきい値)]</strong>​ 設定未満の値、設定内の値、または設定を超える値の色を設定します。必要に応じて色を反転させることができます。</p></td>
</tr>
</tbody>
</table>

### [](#spark_singlestat)Spark Lines (スパークライン)

データの視覚表現を提供する Singlestat のスパークライン設定を指定します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top" colspan="2">Spark Lines (スパークライン)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Show (表示)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">スパークラインを表示または非表示にするためのチェックボックス。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Full Height (全体の高さ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Singlestat の全体の高さを対象にします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Line Color (線の色)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">スパークラインの色を選択します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fill Color (塗りつぶし色)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">スパークライン未満の領域の色を選択します。</p></td>
</tr>
</tbody>
</table>

### [](#gauge_singlestat)Gauge (ゲージ)

Singlestat の値を表す弧状のゲージを表示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top" colspan="2">Gauge (ゲージ)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Show (表示)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ゲージを表示または非表示にするためのチェックボックス。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Min (最小)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">最小値 (パーセントを表示するゲージの ​<code>0</code>​ など) を設定します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Max (最大)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">最大値 (パーセントを表示するゲージの ​<code>100</code>​ など) を設定します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Threshold Labels (しきい値の表示ラベル)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Threshold (しきい値)] 設定を表示または非表示にするためのチェックボックス。</p></td>
</tr>
</tbody>
</table>

設定を完了したら、\[Save Changes (変更を保存)\] をクリックできます。設定を終了してダッシュボードに戻るには、​**\[X\]**​ をクリックします。

## [](#value-mappings-値マッピング)Value Mappings (値マッピング)

**\[Value Mappings (値マッピング)\]**​ 設定タブで、概要統計の人間が読み取り可能な表示ラベルを指定できます。

![\[Value mapping (値マッピング)\] の例](_images/singlestat-config-value-mapping.png)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top" colspan="2">[Range to Text (テキストに対する範囲)] 設定</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value to Text (テキストに対する値)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">数値をテキスト説明にマップします (​<code>0</code>​ を ​<code>Error</code>​、​<code>1</code>​ を ​<code>Success</code>​ など)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Range to Text (テキストに対する範囲)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">数値範囲をテキスト説明にマップします (​<code>5</code>​ ～ ​<code>10</code>​ をテキスト ​<code>Warning</code>​ など)。</p></td>
</tr>
</tbody>
</table>

設定を完了したら、​**\[Save Changes (変更を保存)\]**​ をクリックします。

設定を終了してダッシュボードに戻るには、​**\[X\]**​ をクリックします。