---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5ff33dea9005de7aed1566f5488b1814a0e6f752d9e24dde7427c25463536f0f
title: バッチコンポーネントリファレンス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.4/batch-reference.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.4/batch-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 71d0fb42cdf59a9b338ad5b3b5eb323574181c0dac8bc5a944bdb2bf814cbf32
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.4"
latest: false
---
# バッチコンポーネントリファレンス

Mule バッチコンポーネントでは、デフォルトのコンポーネント設定に対する調整を最小限に抑えてレコードのバッチ処理を管理します。コンポーネントは、処理およびパフォーマンスに関する特定の要件に合わせて高度に設定可能です。

Batch Job コンポーネントには 1 つ以上の Batch Step コンポーネントが含まれている必要があります。必要に応じて、各 Batch Step コンポーネントには 1 つの Batch Aggregator コンポーネントを含めることができます。次の図の Mule フローはバッチコンポーネントを示しています。

![Studio 内の Mule フローのバッチ処理コンポーネント](/mulesoft/current/ja-jp/mule-runtime/4.4/_images/batch-flow-generic-example.png)

Batch Job コンポーネントでは Mule メッセージのペイロードをレコードに分割します。Batch Step コンポーネントおよび Batch Aggregator コンポーネント内で、これらのレコードはキーワード ​`payload`​ で使用でき、Mule 変数は ​`vars`​ キーワードを使用してアクセスすることもできます。ただし、Mule 属性はこれらのコンポーネント内からアクセスできません。どちらのコンポーネントも ​`attributes`​ で ​`null`​ を返します。

このリファレンスでは、読者が Batch Job インスタンスの​[バッチ処理フェーズ](https://docs.mulesoft.com/jp/mule-runtime/4.4/batch-phases)​に精通していることを前提としています。

## [](#ref_batch_job_component)Batch Job コンポーネント (<batch:job />)

このコンポーネントでは、処理用の入力を準備し、その処理の結果が記載されたレポートを出力します。準備は Batch Job インスタンスの ​[Load and Dispatch](https://docs.mulesoft.com/jp/mule-runtime/4.4/batch-phases#phase_load_dispatch)​ フェーズ中に行われ、レポートは ​[On Complete](https://docs.mulesoft.com/jp/mule-runtime/4.4/batch-phases#phase_on_complete)​ フェーズで使用できます。

Studio では、これらのプロパティをコンポーネントの ​[\[General (一般)\]](#ref_batch_job_general_fields)​ タブと ​[\[History (履歴)\]](#ref_batch_job_history_fields)​ タブで設定できます。

### [](#ref_batch_job_general_fields)Batch Job のプロパティ

Batch Job コンポーネントには、バッチ処理の実行方法を決定する設定可能な多数のプロパティが用意されています。また、入力ペイロードをフローの後続のコンポーネントで使用できるように対象変数に格納することもできます。Batch Job コンポーネントはメッセージペイロードをコンシュームするため、これは便利な可能性があります。

Anypoint Studio の ​**\[General (一般)\]**​ タブには次の項目があります。

![Studio の Batch Job の項目](/mulesoft/current/ja-jp/mule-runtime/4.4/_images/batch-job-fields-studio.png)

次の表に、各項目と項目の XML 属性を示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 60%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field Name (項目名)</th>
<th class="tableblock halign-left valign-top">XML</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Name (名前)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>name</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Batch Job コンポーネントの設定可能な名前。デフォルトの名前はアプリケーションの名前に ​<code>Batch_Job</code>​ を追加したものです。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Max Failed Records (最大失敗レコード数)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>maxFailedRecords</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Batch Job インスタンスの実行が停止する前にその Batch Job インスタンス内で失敗できるレコードの最大数。デフォルトは ​<code>0</code>​ です。無制限にする場合は、​<code>-1</code>​ を使用します。この設定は、Batch Job コンポーネント内の ​<a href="#ref_batch_step_component">Batch Step コンポーネント</a>​のどの受け入れポリシー (​<code>acceptPolicy</code>​) または式 (​<code>acceptExpression</code>​) 検索条件よりも優先されます。Batch Job インスタンスが ​<code>maxFailedRecords</code>​ 値を超えると、Batch Job コンポーネントでエラーが発生した Batch Job インスタンスの処理が停止され、インスタンスに状況 ​<code>FAILED_PROCESS_RECORDS</code>​ が割り当てられ、インスタンスで失敗したレコードの数が報告されます。Batch Job インスタンスがこのしきい値に達すると、コンソールでは次のようなメッセージが出力されます (読みやすいように編集済み)。</p>
</div>
<div class="listingblock">
<div class="content">
<pre>INFO  ... DefaultBatchEngine:
 instance '6d85c380-f332-11ec-bb5f-147ddaaf4f97' of job 'Batch_Job_in_Mule_Flow'
 has reached the max allowed number of failed records. Record will be added to
 failed list and the instance will be removed from execution pool.
...
INFO  ... DefaultBatchEngine:
 instance 6d85c380-f332-11ec-bb5f-147ddaaf4f97 of job Batch_Job_in_Mule_Flow
 has been stopped. Instance status is FAILED_PROCESS_RECORDS</pre>
</div>
</div>
<div class="paragraph">
<p>Batch Job インスタンス内の並列処理により、複数のレコードで同時に失敗できるようになるため、エラー数が設定した最大値を超えることができます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Scheduling Strategy (スケジュール戦略)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>schedulingStrategy</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Batch Job コンポーネントが繰り返しトリガーする場合、複数の Batch Job インスタンスを同時に実行するように準備できます。インスタンスは作成タイムスタンプに基づいて (デフォルト)、または使用可能なリソースの使用を最大化しようとするラウンドロビンアルゴリズムに従って順次実行できます。この設定は、処理順序が保証されないため、他のレコードに対する副作用や連動関係がないジョブのみに適しています。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>ORDERED_SQUENTIAL</code>​ (デフォルト): この設定では、Batch Job インスタンスは作成タイムスタンプで確立された順序で一度に 1 つずつ実行されます。先に作成されたインスタンスが後の日時に作成されたインスタンスの前に実行されます。</p>
</li>
<li>
<p><code>ROUND_ROBIN</code>​: この設定では、すべての Batch Job インスタンスが使用可能なリソースを割り当てるラウンドロビンアルゴリズムに基づいて実行されます。実行の順序は事前に決定されません。バッチインスタンスはどの順序でも実行できます。このオプションが適しているのは、インスタンスの実行で別のインスタンスの実行に対する副作用が発生しないことが確かな場合のみです。ベストプラクティスは次のとおりです。</p>
<div class="ulist">
<ul>
<li>
<p>同時に実行される Batch Job インスタンスで同じレコードが更新されるのを避けるために、この戦略をデータ同期ジョブに使用しないでください。データを同期するときにこの戦略を使用すると、事前に誤ったバージョンのデータで結果を返すことが可能になります。</p>
</li>
<li>
<p>Batch Job でデータベースから新しいレコードのみを取得する場合など、Batch Job コンポーネント内の別のレコードの処理に依存するレコードがないことが確かな場合に、この戦略を使用して Batch Job インスタンスを並列実行するようにしてください。</p>
</li>
</ul>
</div>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Job Instance ID (ジョブインスタンス ID)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>jobInstanceId</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バッチインスタンスの認識可能な一意の名前を提供する省略可能な式。名前を一意にするには、この項目内でたとえば ​<code>#[jobInstanceId="#['Job From ' ++ now() as String {format: 'dd/MM/yy hh:mm:ss'}]</code>​ などの DataWeave 式を使用する必要があります。式で同じ値が 2 回以上返される場合、Mule では ​<code>Batch Job 'my-batch-job-example' already has an instance with id 'my-repeated-id'</code>​ のようなメッセージでエラーがスローされます。Batch Job コンポーネントではこの値を使用して Mule フローが Batch Job コンポーネントに達するたびに新しい識別子を作成します。ID を指定しないと、Mule によって各 Batch Job インスタンスの識別子となる UUID が自動的に作成されます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Batch Block Size (バッチブロックサイズ)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>blockSize</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>レコードブロックあたりの処理するレコードの件数。デフォルトはブロックあたり ​<code>100</code>​ 件のレコードです。処理できるレコードが設定したサイズより少ない場合、Mule によってレコードプロセッサーに送信されるブロックのサイズが小さくなります。このような状況は、たとえば、1010 件のレコードがあり、ブロックサイズが 100 の場合に発生する可能性があります。これは、剰余が 0 ではなく 10 であるためです。ブロックサイズの設定により、各ブロックのレコードのサイズと ​<code>maxConcurrency</code>​ 設定の影響を受けるパフォーマンスを調整できます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Max Concurrency (最大同時実行)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>maxConcurrency</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コンポーネント内でレコードブロックを処理するときに許可する並列性の最大レベルを設定するプロパティ。デフォルトは CPU で使用可能なコア数の 2 倍です。Mule インスタンスを実行しているシステムの容量によっても、同時実行が制限されます。​<code>blockSize</code>​ 設定と同様、この設定により、パフォーマンスを調整できます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>変換先</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>target</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Batch Job コンポーネントの​<em>後</em>​に配置されたコンポーネントの Batch Job インスタンスで受け取られたペイロードを使用するには、​<code>target</code>​ の一意の値を指定して、ダウンストリームコンポーネントの ​<code>payload</code>​ を使用してそのペイロードにアクセスします。対象値がない場合、Batch Job コンポーネントへの入力ペイロードをダウンストリームコンポーネントで使用できません。対象変数についての詳細は、<a href="https://docs.mulesoft.com/jp/mule-runtime/4.4/target-variables" class="xref page">対象変数を使用したデータの強化</a> を参照してください。デフォルト値はありません。</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#ref_batch_job_history_fields)Batch Job 履歴 (<batch:history />)

Batch Job 履歴設定により、Batch Job インスタンスの履歴データが一時的な Mule ディレクトリで保持される期間を調整することにより、​`No space left on device`​ エラーを解決できます。このエラーは、空きディスクスペース、または指定したサイズの CloudHub ワーカーに対して処理するレコードの頻度が高すぎるか数が多すぎて処理できない場合に発生する可能性があります。

デフォルトでは、Batch Job インスタンスの履歴は 7 日間保持されます。この期間が経過すると、監視プロセスによりその履歴が自動的に削除されます。

![Studio の Batch Job 履歴の項目](/mulesoft/current/ja-jp/mule-runtime/4.4/_images/batch-job-fields-history-studio.png)

次の表に、各項目と項目の XML 属性を示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 60%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Name (名前)</th>
<th class="tableblock halign-left valign-top">XML</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Max Age (最長有効期間)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>maxAge</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ジョブインスタンスが期限切れになる前の最長有効期間。例: <code>expiration maxAge="10"</code>​。デフォルト: <code>maxAge=7</code>​。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Time Unit (時間単位)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>ageUnit</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>maxAge</code>​ に適用する時間の単位。有効な値: <code>DAYS</code>​、​<code>HOURS</code>​、​<code>MILLISECONDS</code>​、​<code>MINUTES</code>​、​<code>SECONDS</code>​。デフォルト: <code>ageUnit=DAYS</code>​。</p>
</div></div></td>
</tr>
</tbody>
</table>

これらの項目は、​`<batch:history/>`​ 内に埋め込まれる ​`<batch:expiration/>`​ 要素に対する属性です。

```xml
<batch:job ...>
  <batch:history >
    <batch:expiration maxAge="10" ageUnit="MINUTES" />
  </batch:history>
  <batch:process-records>
    <batch:step />
  </batch:process-records>
<batch:job />
```

XML の例は、バッチ履歴項目の設定に焦点を絞るために編集されています。

## [](#ref_batch_step_component)Batch Step コンポーネント (<batch:step/>)

Batch Step コンポーネントは、Load and Dispatch フェーズや On Complete フェーズ中ではなく、Batch Job インスタンスの ​[Process フェーズ](https://docs.mulesoft.com/jp/mule-runtime/4.4/batch-phases#phase_process)​中に実行されます。

Batch Job コンポーネント内には 1 つ以上の Batch Step コンポーネントが必要です。Batch Step コンポーネントの名前を変更するだけでなく、コンポーネントがコンポーネント内の処理に受け入れるレコードを決定する​_検索条件_​を設定できます。コンポーネントに追加したプロセッサーは、Batch Job コンポーネントが受け入れるレコードに対するアクションを実行します。

![Studio の Batch Step の項目](/mulesoft/current/ja-jp/mule-runtime/4.4/_images/batch-step-fields-studio.png)

次の表に、各項目と項目の XML 属性を示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 60%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field Name (項目名)</th>
<th class="tableblock halign-left valign-top">XML</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Name (名前)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>name</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Batch Step コンポーネントの設定可能な名前。Batch Job コンポーネント内の最初の Batch Step コンポーネントでは、デフォルトは ​<code>Batch_Step</code>​ です。後続のステップでは、​<code>Batch_Step1</code>​、​<code>Batch_Step2</code>​、といった順序に従い、一意の番号が名前に付加されます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Accept Expression (受け入れ式)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>acceptExpression</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コンポーネントでレコードを処理するかどうかを決定する検索条件の省略可能な DataWeave 式。レコードの ​<code>acceptExpression</code> ​<em>と</em>​ ​<code>acceptPolicy</code>​ の​<em>両方</em>​の値が ​<code>true</code>​ に評価される場合、コンポーネントでは処理するためにレコードを受け入れます。それ以外の場合、コンポーネントではレコードをスキップし、レコードはダウンストリームの Batch Step コンポーネントで使用可能になります。例:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>age</code>​ 項目があるペイロードでは ​<code>acceptExpression="#[payload.age &gt; 21]"</code>​</p>
</li>
<li>
<p><code>name</code>​ 項目があるペイロードでは ​<code>acceptExpression="#[not isBlank(payload.name)]"</code>​。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Accept Policy (受け入れポリシー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>acceptPolicy</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ポリシーがそのレコードで ​<code>true</code>​ に評価される場合のみ処理するためにレコードを受け入れます。受け入れの基準を、Batch Job コンポーネント内の​<em>先行する</em>​ (アップストリームの) Batch Step コンポーネントでレコードの処理に成功したか失敗したかにできます。コンポーネントは、正常に処理されたレコードのみを処理する、正常に処理できなかったレコードのみを処理する、または正常に処理されたかどうかに関係なくすべてのレコードを処理するように設定できます。デフォルトは ​<code>NO_FAILURES</code>​ です。​<code>acceptPolicy</code>​ はコンポーネントのどの ​<code>acceptExpression</code>​ よりも前に評価され、​<a href="#ref_batch_job_general_fields">Batch Job コンポーネント</a>​の ​<code>maxFailedRecords</code>​ 設定は ​<code>acceptPolicy</code>​ 設定よりも優先される点に注意してください。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>NO_FAILURES</code>​: デフォルト設定。レコードが先行する Batch Step コンポーネント内で処理に失敗したことがない場合、またはアップストリームの Batch Step コンポーネントがない場合にレコードを処理するために受け入れます。</p>
</li>
<li>
<p><code>ONLY_FAILURES</code>​: レコードが先行する Batch Step コンポーネント内で処理に失敗した場合にレコードを処理するために受け入れます。</p>
</li>
<li>
<p><code>ALL</code>​: 先行する Batch Step コンポーネント内での処理に成功したか失敗したかに関係なくレコードを処理するために受け入れます。</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

## [](#ref_batch_aggregator_component)Batch Aggregator コンポーネント (<batch:aggregator />)

Batch Aggregator コンポーネントはレコードの配列に対してアクションを実行する省略可能なコンポーネントです。集計は Batch Job インスタンスの ​[Process フェーズ](https://docs.mulesoft.com/jp/mule-runtime/4.4/batch-phases#phase_process)​中に行われます。

Batch Aggregator コンポーネントにはデフォルトの設定はありません。このコンポーネントを使用する場合は、レコードをストリーミングするか (​`streaming`​)、キューから固定サイズ (​`size`​) の別の配列にレコードを取り込むか、どちらも行わないかを指定する必要があります。これらの設定は相互に排他的です。ストリーミングされたレコードへのランダムアクセスはできません。

Batch Aggregator コンポーネントではメッセージ ​`payload`​ として 1 つ以上のプロセッサーを受け入れます。ただし、​[For Each](https://docs.mulesoft.com/jp/mule-runtime/4.4/for-each-scope-concept)​ スコープなど、アグリゲーター内のスコープを使用して各レコードに対して反復し、スコープ内の子プロセッサーが個別に各レコードに対するアクションを実行できるようにするのが一般的です。

Batch Aggregator コンポーネントにより、固定サイズ (​`size`​) として集計しているレコードの一部にアクセスする場合に必要な MIME タイプのレコード (​`preserveMimeTypes`​) を保持することもできます。​[「集約されたレコードの MIME タイプの保持」](https://docs.mulesoft.com/jp/mule-runtime/4.4/batch-filters-and-batch-aggregator#preserving-the-mime-types-of-the-aggregated-records)​を参照してください。このコンポーネント内のレコード処理についての詳細は、​[「Process フェーズ」](https://docs.mulesoft.com/jp/mule-runtime/4.4/batch-phases#batch_aggregator_processing)​のバッチ集計に関する情報を参照してください。

[Salesforce 用 Anypoint Connector (Salesforce Connector)](https://docs.mulesoft.com/salesforce-connector/latest/salesforce-connector-reference#upsert)​ や ​[NetSuite 用 Anypoint Connector (NetSuite Connector)](https://docs.mulesoft.com/netsuite-connector/latest/netsuite-reference#upsert)​ などの一部のコネクタには、バッチ集計プロセスを失敗させることなくレコードレベルのエラーを処理できる操作が用意されています。

Batch Aggregator を使用するときは、次の制限事項を考慮してください。

- Batch Aggregator コンポーネントを使用するときには、​`ImmutableMap`​ などの Guava データ型を処理しようとしないでください。代わりに、Java ​`Map`​ を使用してシリアル化の問題を回避します。
- Batch Aggregator コンポーネントでは、ジョブインスタンス全体の​[トランザクション](https://docs.mulesoft.com/jp/mule-runtime/4.4/transaction-management)​がサポートされません。Batch Step コンポーネント内で、各レコードを個別のトランザクションで処理するトランザクションを定義できます。ただし、Batch Step コンポーネントによって開始されたトランザクションは、Batch Aggregator コンポーネントが処理を開始する前に終了します。トランザクションはコンポーネント間の境界を越えることができないため、コンポーネントはトランザクションを共有できます。

![Studio の Batch Aggregator の項目](/mulesoft/current/ja-jp/mule-runtime/4.4/_images/batch-aggregator-fields-studio.png)

次の表に、各項目と項目の XML 要素を示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 60%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Field Name (項目名)</th>
<th class="tableblock halign-left valign-top">XML</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Display Name (表示名)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>doc:name</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コンポーネントの設定可能な名前。例: <code>doc:name="My Aggregator"</code>​。デフォルトの名前は ​<code>Batch Aggregator</code>​ です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Aggregator Size (Aggregator サイズ)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>size</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>処理するレコードの各配列のサイズ。デフォルトのサイズはありません。コンポーネント内のプロセッサーは入力として配列を受け入れる必要があります。コンポーネントはレコードを残りがなくなるまでバッチステッピングキューから設定したサイズの配列に取り込み続けます。キューに含まれるレコードが設定したサイズより少ない場合、コンポーネントがこれらのレコードを処理するための取り込み先の配列が小さくなります。Size (サイズ) (​<code>size</code>​) または Streaming (ストリーミング) (​<code>streaming</code>​) プロパティを設定する必要がありますが、両方を設定することはできません。</p>
</div>
<div class="paragraph">
<p>この設定を使用するときは、コンポーネントは Batch Step コンポーネントがインスタンスまたはバッチのすべてのレコードの処理を完了するのを待機しません。ステッピングキューで設定した数のレコードが使用可能になると、Batch Aggregator コンポーネントはこれらのレコードを配列に取り込んで処理します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ストリーミング</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>streaming</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>streaming=true</code>​ の場合、コンポーネントは Batch Job インスタンスのすべてのレコードに対するアクションを実行し、インスタンスのレコード数と同じサイズの配列で結果を返します。Batch Job コンポーネントを使用してバッチサイズを設定しても、処理するレコード数または配列で返すレコード数は制限されません。たとえば、Aggregator が ​<code>{"id": 1}</code>​、​<code>{"id": 2}</code>​、といった形式の ​<em>10</em>​ 個のレコードのみを処理する小さな Batch Job インスタンスの数値の ID を返すとします。この場合、Batch Job コンポーネントの ​<code>blockSize</code>​ が ​<code>5</code>​ のようにインスタンスのレコード数より小さい数に設定されていたとしても、インスタンスの出力配列には ​<code>[1, 6, 2, 7, 3, 8, 4, 9, 5, 10]</code>​ などの 10 個の ID が含まれます。</p>
</div>
<div class="paragraph">
<p>プロセッサーはストリーミングされたレコードの配列に順次アクセスできます。Aggregator では処理されたレコードが保持されないため、ストリーミングされたレコードへのランダムアクセスはできません。</p>
</div>
<div class="paragraph">
<p>デフォルトはありません。Size (サイズ) (​<code>size</code>​) または Streaming (ストリーミング) (​<code>streaming</code>​) プロパティを設定する必要がありますが、両方を設定することはできません。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Preserve Mime Types (MIME タイプを保持)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>preserveMimeTypes</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デフォルトは ​<code>false</code>​ です。このコンポーネント内で処理されるレコードの MIME タイプを保持するには、この属性を ​<code>true</code>​ に設定します。  データの MIME タイプを判断できないプロセッサーは、​<code>null</code>​ や、​<code>[[B@e596d5c, [B@1c4c3b32], …​]</code>​ などの判読できないペイロードへの参照を出力として返します。​<code>preserveMimeTypes=true</code>​ の設定は、コンポーネントが固定数 (​<code>size</code>​) のレコードを処理するように設定されている場合に便利です。</p>
</div></div></td>
</tr>
</tbody>
</table>

集計されたレコードをストリーミングするかどうかを決定するときは、次の点を考慮してください。

- SaaS プロバイダーでは、ストリーミング入力の受入に制約がある場合が多くあります。
- バッチストリーミングは、CSV、JSON、XML などのファイルに書き込む場合のバッチ処理に便利な場合が多くあります。
- レコードの配列は RAM に格納され、トランザクションの処理速度が低下する可能性があるため、バッチストリーミングはアプリケーションのパフォーマンスに影響します。パフォーマンスは低下しますが、その分、ストリーミングデータが確実に使用できるようになる可能性があります。
- ストリーミングのコミットは 1 つずつの読み取りで前方移動のみのイテレーターであるため、ストリーミングではレコードへのランダムアクセスはできません。ただし、​[For Each](https://docs.mulesoft.com/jp/mule-runtime/4.4/for-each-scope-concept)​ などのコンポーネントを使用した場合はストリーミング時にランダムアクセス操作を実行できます。For Each により、レコードの個別の配列が提供され、その ​`records`​ 変数を使用してアクセスできます。