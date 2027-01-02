---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 24895adf0aa4d2b59f18194dca6fcd43b3bf98be7b5ba375908159cce5dd13df
title: Batch Job 中のエラー処理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.7/batch-error-handling-faq.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.7/batch-error-handling-faq
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 67b47ced3d76694e7e0fdf4e813ed6dcdbd831ae1c98459f056e20bb2bf3816d
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.7"
latest: false
---
# Batch Job 中のエラー処理

Mule バッチ処理は、非常に大規模なデータセットを処理して、ほぼリアルタイムのデータインテグレーションを実行できるように設計されており、クラッシュから復旧して、ジョブの処理を障害が発生した時点から続行できます。ただし、大規模なデータセットでは、発生する問題の​_冗長_​ログが膨大なサイズとなり、パフォーマンスが大きく低下する原因になることがあります。

この影響を抑えるため、Mule では​[Batch Step 内の失敗したレコードのログ](#default_logging)​で説明するように INFO レベルのログをデフォルトで使用します。より冗長なログメッセージが必要な場合は、モードを DEBUG に変更してください。このモードはデバッグに便利であり、小規模のデータセットを使用するケースで使用できます。

ログモードは次のプロパティで設定します。

```xml
<AsyncLogger name="com.mulesoft.mule.runtime.module.batch" level="DEBUG" />
```

CloudHub または Runtime Manager を使用している場合は、次のパッケージを \[Logs (ログ)\] タブの DEBUG レベルに追加できます。

```logs
com.mulesoft.mule.runtime.module.batch
```

本番環境で大規模なデータセットを処理する場合は、DEBUG モードは使用しないでください。

## [](#default_logging)Batch Step 内の失敗したレコードのログ

Batch Step インスタンスを処理するときに、たとえばレコードデータが破損していたり不完全であったりすることなどが原因で、Batch Step 内のプロセッサーが失敗したりエラーを発生させたりすることがあります。問題が発生した場合、デフォルトでは、Mule は INFO ログレベルを使用して、次のロジックに従ってスタックトレースをログに記録します。

1. Mule が例外の完全なスタック追跡を取得します。
2. Mule がログ内のエラーメッセージからスタックトレースを削除します。
    
    すべてのレコードで同じエラーが発生したとしても、処理中のメッセージにはおそらくそれらのレコードに関連する特定の情報が含まれています。たとえば、リードを Salesforce アカウントに転送していて、特定のリードはすでにアップロード済みであるため 1 つのレコードがエラーになった場合、別の繰り返されるリードのレコード情報は異なりますが、同じエラーになります。
3. Mule はスタック追跡がすでに現在のステップに記録されているかどうかを検証します。
    
    ランタイムでこのエラーに初めて遭遇すると、Mule はエラーをログに記録して、次のようなメッセージを生成します。
    
    ```logs
    com.mulesoft.mule.runtime.module.batch.internal.DefaultBatchStep:
    Found exception processing record on step 'batchStep1'
    for job instance 'Batch Job Example' of job 'CreateLeadsBatch'.
    
    This is the first record to show this exception on this step
    for this job instance. Subsequent records with the same failures
    will not be logged for performance and log readability reasons:
    ```
    
    Mule は「ステップごと」にログを記録します。別のステップでも同じエラーが発生した場合、ランタイムはそのステップに対してもログを記録します。
4. Batch Job が On Complete (完了時) フェーズに達すると、Mule にはエラー概要とすべてのエラーの種別、および各 Batch Step での発生回数が表示されます。  
    `batch.exception`​ 種別が発生した 2 つの Batch Step が含まれる Batch Job のエラー概要を次に示します。
    
    ```logs
    *******************************************************************************
    * - - + Exception Type + - - * - - + Step + - - * - - + Count + - - *
    *******************************************************************************
    * com.mulesoft.mule.runtime.module.batch.exception.B * batchStep1 * 10 *
    * com.mulesoft.mule.runtime.module.batch.exception.B * batchStep2 * 9 *
    *******************************************************************************
    ```
    
    ここでは、最初のステップが 10 回失敗し、2 番目のステップが 9 回失敗しています。

Mule のデフォルト設定ではこの動作を使用してバッチエラーをログに記録します。これは INFO レベルのメッセージのみをログに記録し、大量なデータをログに記録する場合の効率性のトレードオフとのバランスを取ります。  
ただし、バッチ処理を使用する動機は、大規模なデータセットを処理できることではなく、クラッシュから回復し、「ほぼリアルタイム」のデータインテグレーションを実行したときに、中断された場所から Batch Job を処理し続けることかもしれません。または、デバッグ用にさらに詳細なログレベルが必要かもしれません。  

## [](#エラー処理用の-dataweave-関数)エラー処理用の DataWeave 関数

Mule 4.x には、Batch Step のコンテキストで使用できる DataWeave 関数のセットが含まれています。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 47.3684%;">
<col style="width: 52.6316%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">DataWeave 関数</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[Batch::isSuccessfulRecord()]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>現在のレコードが前のステップで例外をスローしなかった場合に true を返すブール関数。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[Batch::isFailedRecord()]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>現在のレコードが前のステップで例外をスローした場合に true を返すブール関数。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[Batch::failureExceptionForStep(String)]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ステップの名前を文字列引数として受け取ります。現在のレコードがそのステップで例外をスローした場合、実際の例外オブジェクトを返します。それ以外の場合は null を返します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[Batch::getStepExceptions()]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java ​<code>Map&lt;String, Exception&gt;</code>​ を返します。キーは現在のレコードが失敗した Batch Step の名前で、値は例外自体です。<br>
レコードがどのステップでも失敗しなかった場合、この Map は空になりますが null になることはありません。また、Map にはレコードが失敗しなかったステップのエントリは含まれません。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[Batch::getFirstException()]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>現在のレコードが失敗した最初のステップの例外を返します。レコードがどのステップでも失敗しなかった場合、null を返します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[Batch::getLastException()]</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>現在のレコードが失敗した最後のステップの例外を返します。レコードがどのステップでも失敗しなかった場合、null を返します。</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#例)例

連絡先情報を含むファイルをポーリングする Batch Job があるとします。  
最初のステップでは、Batch Job は連絡先情報を集約し、Transform Message コンポーネントを使用してそれらを変換してから Salesforce に転送します。  
2 番目のステップでは、ジョブはその同じ連絡先を別のサードパーティ連絡先アプリケーション (Google コンタクトなど) のデータ構造と一致するように再度変換し、HTTP 要求を使用してこのサービスに転送します。  
次に、3 番目のステップとして、失敗したレコードごとに JMS デッドレターキューに書き込むことができる必要があるとします。簡略化するため、例外自体をメッセージにするとします。この要件には注意が必要です。各レコードが両方のステップで失敗し、同じレコードが 2 つの JMS メッセージに変換される可能性があります。

このアプリケーションは次のようになります。

![Anypoint Studio の詳細なステップとエラー処理が含まれるリード管理のバッチプロセスが表示されているフロー](/mulesoft/current/ja-jp/mule-runtime/4.7/_images/batch-error-handling-faq-f34d5.png)

目標は失敗を収集することであるため、ONLY\_FAILURES 検索条件を使用して ​`Failures`​ ステップを設定することが理にかなっています (バッチ検索条件についての詳細は[Batch コンポーネントの設定](https://docs.mulesoft.com/jp/mule-runtime/4.7/batch-filters-and-batch-aggregator)を参照)。 このステップの set-payload プロセッサーは、​`Batch::getStepExceptions()`​ 関数を使用するように設定できます。

![Anypoint Studio のバッチ例外に関連する値の式が含まれる Set Payload コンポーネント](/mulesoft/current/ja-jp/mule-runtime/4.7/_images/batch-error-handling-faq-6269e.png)

上述のように、この関数はすべてのステップで見つかったすべてのエラーを含むマップを返します。ここでの目標は JMS を介して例外を送信することであり、ステップを気にする必要はないため、foreach スコープを使用してマップの値 (エラー) を反復処理し、JMS アウトバウンドエンドポイントを介して送信できます。

![Anypoint Studio のエラーを処理する For Each コンポーネント](/mulesoft/current/ja-jp/mule-runtime/4.7/_images/batch-error-handling-faq-b822e.png)

## [](#エラー処理用のバッチ処理戦略)エラー処理用のバッチ処理戦略

Mule には、レコードレベルのエラーを処理するための 3 つのオプションがあります。

1. **処理を終了**​。現在のジョブインスタンスの実行を停止します。現在インフライト状態のレコードの実行を終了しますが、キューからそれ以上レコードを取得せずにジョブインスタンスを ​`FAILURE`​ 状態に設定します。On Complete (完了時) フェーズが呼び出されます。
2. 失敗したレコード数に関係なく​**処理を続行**​。​`acceptExpression`​ および ​`acceptPolicy`​ 属性を使用して、失敗したレコードの処理方法を後続の Batch Step に指示します。
3. Batch Job が​**失敗したレコードの最大数**​に達するまで、失敗したレコード数に関係なく​**処理を続行**​ (​`acceptExpression`​ および ​`acceptPolicy`​ 属性を使用して、失敗したレコードの処理方法を後続の Batch Job に指示します)。最大数に達した時点で、オプション 1 と同様に実行を停止します。

デフォルトでは、Mule の Batch Job はバッチインスタンスの実行を停止する最初のエラー処理戦略に従います。上記の動作は、​`maxFailedRecords`​ 属性を使用して制御されます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 30%;">
<col style="width: 30%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">失敗したレコードの処理オプション</th>
<th class="tableblock halign-left valign-top">Batch Job 属性</th>
<th class="tableblock halign-left valign-top">値</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>失敗したレコードが見つかったときに処理を停止</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>maxFailedRecords</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>0</code>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>失敗したレコード数に関係なく、無期限に処理を続行</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>maxFailedRecords</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>-1</code>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>失敗したレコードの最大数に達するまで処理を続行</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>maxFailedRecords</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>integer</code></p>
</div></div></td>
</tr>
</tbody>
</table>

```xml
<batch:job jobName="Batch1" maxFailedRecords="0">
```

### [](#最大失敗しきい値の超過)最大失敗しきい値の超過

Batch Job で ​`maxFailedRecords`​ しきい値を超えるのに十分な失敗したレコード数が蓄積されると、Mule は残りの Batch Job の処理を中止し、On Complete (完了時) フェーズに直接移動します。

たとえば、​`maxFailedRecords`​ の値を「10」に設定し、Batch Job が 3 つの Batch Step 最初のステップで失敗したレコードを 10 件蓄積した場合、Mule は残り 2 つの Batch Step ではバッチを処理しません。代わりに、それ以降の処理を中止し、On Complete (完了時) に直接移動して Batch Job の失敗を報告します。

Batch Job が ​`maxFailedRecords`​ しきい値を超えるのに十分な失敗したレコード数を蓄積​_しない_​場合、​_すべての_​レコード (成功と失敗) が引き続き Batch Step 間を移動します。各 Batch Step で処理するレコードを制御するには、検索条件を使用します。

## [](#関連情報)関連情報

- [Batch コンポーネントの設定](https://docs.mulesoft.com/jp/mule-runtime/4.7/batch-filters-and-batch-aggregator)