---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8d86b05784532bc94d4c8efe6082e4b423d1cb45ea4fe4a59eb1f8c0bdcae4b3
title: カスタムダッシュボードのテーブルの設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/monitoring/dashboard-custom-config-table.md
canonical_url: https://docs.mulesoft.com/jp/monitoring/dashboard-custom-config-table
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1a3d21b15471613038e64ee63cd114b7c37245dd9ddfc08b42b1719edd9f84e1
description: MuleSoft Documentation Site
products:
  - 監視
latest: true
---
# カスタムダッシュボードのテーブルの設定

[![](https://docs.mulesoft.com/mulesoft/current/ja-jp/_/img/icons/info.svg)](/jp/monitoring/#billing)

Anypoint Monitoring で、カスタムダッシュボードのテーブルを設定できます。高度または基本メトリクスクエリや時間範囲のような、他のチャートと共通のプロパティを設定するだけでなく、次のこともできます。

- 時系列データを表形式にレイアウトし、集計データを表示する。
- 色分けしたしきい値を追加して、値が特定の範囲より上、範囲内、範囲より下のいずれであるかを示す。
- 列内の値から指定された Web ページへのリンクを指定する。
- ページネーションプロパティを設定する。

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

## [](#options-オプション-データおよびページネーション設定)Options (オプション) (データおよびページネーション設定)

\[Options (オプション)\] 設定タブで、カスタムダッシュボードのテーブルのレイアウト、列、およびページネーションオプションを設定できます。

### [](#データ設定-options-オプション-タブ)データ設定 (\[Options (オプション)\] タブ)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top" colspan="2">値の設定</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Time Series to Rows (時系列 - 行)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>特定の期間における特定のメトリクスの値を含むテーブルを作成します。[Time Series to Columns (時系列 - 列)] と同様、最初の列である [Time (時刻)] はタイムスタンプ (​<code>2018-04-25 06:37:40</code>​ など) です。ただし、後続の列は [Metric (メトリクス)] (​<code>worker-0</code>​ など、特定のメトリクスをリスト) と [Value (値)] (その期間のメトリクスの値をリスト) です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Time Series to Columns (時系列 - 列)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>特定の期間における特定のメトリクスの値を表示するテーブルを作成します。[Time Series to Rows (時系列 - 行)] と同様、最初の列である [Time (時刻)] はタイムスタンプです。ただし、メトリクス (​<code>worker-0</code>​ など) ごとに列があり、特定の期間のメトリクスの値がリストされます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Time Series to Aggregations (時系列 - 集約)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>時系列を、特定のメトリクスの合計、平均などを計算するテーブルに変換します。最初の列の [Metric (メトリクス)] は ​<code>worker-0</code>​ などのメトリクスで、後続の列は特定のメトリクスの Avg (平均)、Min (最小)、Max (最大)、Total (合計)、Current (現在)、Count (件数) の値の組み合わせです。</p>
</div>
<div class="paragraph">
<p>この例では色分けされた​<a href="#thresholds">しきい値</a>​を使用しています ([Avg (平均)] および [Max (最大)] セルの色と [Min (最小)] の値の色を参照)。</p>
</div></div></td>
</tr>
</tbody>
</table>

\[Time Series to Aggregations (時系列 - 集約)\] を選択した場合、事前定義した列をテーブルに追加できます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top" colspan="2">集約用の列</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Auto (自動)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">列とその順序はデータクエリによって決まります。[Time Series to Rows (時系列 - 行)]、[Time Series to Columns (時系列 - 列)]、[Annotations (アノテーション)]、または [Table (テーブル)] が選択されている場合にのみ指定できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Avg (平均)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">特定のメトリクスについて記録されたデータを平均します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Min (最小)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">特定のメトリクスの最小記録値を提供します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Max (最大)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">特定のメトリクスの最大記録値を提供します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Total (合計)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">テーブルに記録されたすべての値の合計を提供します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Current (現在)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">特定のメトリクスの現在の値を表示します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Count (数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メトリクスに関して収集されたデータポイントの総数を提供します。</p></td>
</tr>
</tbody>
</table>

### [](#ページング-options-オプション-タブ)ページング (\[Options (オプション)\] タブ)

\[Options (オプション)\] 設定タブで、テーブルのページネーションプロパティを設定して、ページが長くなりすぎず、管理しやすくなるようにします。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top" colspan="2">ページングプロパティ</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Rows per Page (ページあたりの行数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 ページに許容されるテーブル行数。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Scroll (スクロール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">テーブルをスクロール可能にするためのチェックボックス。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Font Size (フォントサイズ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">デフォルトフォントサイズのパーセント (80% ～ 250%)。</p></td>
</tr>
</tbody>
</table>

設定を完了したら、別の設定タブを開くか、\[Save Changes (変更を保存)\] をクリックできます。設定を終了してダッシュボードに戻るには、\[​`X`​\] をクリックします。

## [](#column-styles-列スタイル-オプションデータ型しきい値リンク)Column Styles (列スタイル) (オプション、データ型、しきい値、リンク)

\[Column Styles (列スタイル)\] 設定タブで、テーブル列を作成し (\[+Add (+追加)\])、1 つ以上のルールを適用できます。ルールは、\[Column Styles (列スタイル)\] ペインの左側にリストされます。

ルールを削除するには、ルールをクリックし、画面左下近くにある \[Remove Rule (ルールを削除)\] ボタンを見つけてクリックする必要があります。

### [](#オプション-column-styles-列スタイル-タブ)オプション (\[Column Styles (列スタイル)\] タブ)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top" colspan="2">オプション</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apply To Columns Named (指定した列に適用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ルールを適用する列を識別します。名前、またはテーブルの 1 つ以上の列の名前と一致する正規表現 (regex) を指定する必要があります。regex の場合、構文 ​<code>/my.*regex/</code>​ に従います。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Column Header (列ヘッダー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">列のタイトルを指定します。たとえば、データを集計するテーブルに [​<code>Avg</code>​ (平均)] 列を追加する場合、その列名を「​<code>Average</code>​」 (平均) に変えることがあります。正規表現に ​<code>$1</code>​ などの文字列を使用できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Render Value As Link (値をリンクとして表示)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">列内の値を、​<a href="#settings_link">リンク</a>​設定で設定可能なリンクとして処理します。</p></td>
</tr>
</tbody>
</table>

### [](#settings_link)リンク (\[Column Styles (列スタイル)\] タブ)

\[Column Styles (列スタイル)\] 設定タブで、値から指定された Web ページへのリンクを設定できます。

リンク設定は、​_\[Render Value As Link (値をリンクとして表示)\]_​ がオンの場合にのみ使用できます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top" colspan="2">リンク</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">URL</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>列の値をクリックすると開くことができる URL を指定します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Tooltip (ツールチップ)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>リンクの説明を指定します。このテキストは、エンドユーザーがリンクを含むセルにカーソルを置くと表示されます。URL で使用したものと同じ変数を使用します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Open In New Tab (新しいタブで開く)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">値がクリックされると、Web コンテンツを新しいブラウザータブに表示します。</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top" colspan="2">型</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Type (型)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">列内の値のデータ型。有効な値は、Number (数値)、String (文字列)、Date (日付)、Hidden (非表示) です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Unit (単位)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">値に使用する測定単位の表示ラベル (​<code>bytes</code>​ (バイト) や ​<code>megabytes/second</code>​ (MB/秒) など)。値にこの表示ラベルを追加する前に、値のデータ型を把握することが重要です。多種多様な単位を使用できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Decimals (小数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">小数で許容される精度のレベル。たとえば、​<code>2</code>​ にすると、値 ​<code>10.12345</code>​ が ​<code>10.12</code>​ に制限されます。</p></td>
</tr>
</tbody>
</table>

### [](#thresholds)しきい値 (\[Column Styles (列スタイル)\] タブ)

\[Column Styles (列スタイル)\] 設定タブで、\[Type (データ型)\] が \[Number (数値)\] に設定されている場合、データのしきい値を設定できます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top" colspan="2">Thresholds (しきい値)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Thresholds (しきい値)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カンマ区切り値 (​<code>50000000,100000000</code>​ など)。2 つの値の間の値を警告値として扱うこともできます。最初の値未満の値を受け入れ可能とし、2 つ目の値より大きい値をエラーとして扱うこともできます。しきい値は、​<em>指定された [Unit (単位)] がテーブルで MB や GB に変換される場合も含め</em>​、データに使用する測定単位 (​<code>byte</code>​ (バイト) など) に合わせる必要があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Color Mode (色モード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">色分けをセル内の値、セル、行全体に適用するかどうか、または色分けを無効にするかどうかを示します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Color (色)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定されたしきい値設定より小さい値 (左側の色ボックス)、間の値 (中央の色ボックス)、大きい値の色分けに使用する色。たとえば、緑の値で OK、黄色で警告、赤でエラーを表すことができます。色分けを反転させることもできます。</p></td>
</tr>
</tbody>
</table>

設定を完了したら、別の設定タブを開くか、\[Save Changes (変更を保存)\] をクリックできます。設定を終了してダッシュボードに戻るには、\[​`X`​\] をクリックします。