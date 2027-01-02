---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 86ab6caea1887ab6f06a37f32e5824d77983d5cce1b808336a35288b2eabfa17
title: Flow および Subflow スコープ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.8/flow-component.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.8/flow-component
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d9f21fb1301550bf24c228b099565bd177d6617b97c77cc2236ec41fe04621ac
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.8"
latest: false
---
# Flow および Subflow スコープ

Flow スコープと Subflow スコープは、他の一連のコアコンポーネントと操作 (コネクタとモジュールによって提供される) をグループ化するコンポーネントで、インテグレーションプロセスの自動化に役立ちます。Flow コンポーネントは、Mule アプリケーションの基盤です。すべての Mule アプリケーションには少なくとも 1 つのフローを含める必要があるため、Anypoint Studio ではアプリケーション内に最初の Flow コンポーネントが自動的に提供されます。

Mule アプリケーションには、追加のフローとサブフローを含めることができます。次に例を示します。

![Anypoint Studio の Scheduler、Error handling、および複数のサブフロー参照が含まれるフロー](/mulesoft/current/ja-jp/mule-runtime/4.8/_images/component-flow-subflow.png)

Figure 1. 例: フローとサブフロー

フローとサブフローの仕様、機能、制限についての詳細は、​[「フローおよびサブフロー」](https://docs.mulesoft.com/jp/mule-runtime/4.8/about-flows)​を参照してください。

フローは常に同期的に機能します。ファイヤアンドフォゲットなどの非同期パターンを実現する必要がある場合は、​[Async スコープ](https://docs.mulesoft.com/jp/mule-runtime/4.8/async-scope-reference)​ (​`<async/>`​) を使用できます。

## [](#フローの設定)フローの設定

フローは設定可能です。たとえば、Mule アプリケーションの起動時に開始するか停止したままにするかを設定したり、同時に実行できる数を制限したり、ビジネスイベントをセットアップしたりできます。また、コンポーネントのエラー処理をセットアップすることもできます (​[エラー処理](#error_handling)​参照)。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Name (名前) (​<code>name</code>​)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">フローの名前。フローには、プロジェクト名と同じ (または部分的に同じ) 編集可能な名前が自動的につけられます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Initial State (初期状態) (​<code>initialState</code>​)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>値: Started (開始済み)、Stopped (停止済み)。これらは、フローの Mule Runtime 設定です。デフォルトの Started (開始済み) (​<code>initialState="started"</code>​、Studio では [Empty (空)] とも呼ばれる) は、アプリケーションの起動時にフローがアクティブであることを示します。そのため、フロー内の内部または外部 Mule イベントソース (HTTP リスナーや Scheduler など)、別のフローやサブフローからのフロー参照、または ​<a href="https://docs.mulesoft.com/dataweave/latest/dataweave-runtime-functions#functions_runtime" class="xref page">lookup</a>​ 関数のコールによってトリガーできます。</p>
</div>
<div class="paragraph">
<p>初期状態を Stopped (停止済み) (​<code>initialState="stopped"</code>​) に設定した場合は、フローをアクティブ化するには ​<a href="https://docs.mulesoft.com/jp/runtime-manager/flow-management" class="xref page">Runtime Manager</a>​ を使用する必要があります。または、単にフロー設定を ​<code>Started</code>​ にリセットすることもできます。この状態のコンソール出力は次のようになります: <code>Flow flow_component_ex has not been started (initial state = 'stopped')</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Max Concurrency (最大同時実行) (​<code>maxConcurrency</code>​)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>省略可能。フローが処理できる同時メッセージの最大数を設定します。設定しない場合、フローがメッセージの処理時にパフォーマンスを最適化するために使用できる最大スレッド数は、コンテナスレッドプールによって異なります。フローが最大数の同時メッセージを処理している間は追加要求を受信できません。</p>
</div>
<div class="paragraph">
<p>フローが要求を 1 つずつ処理するようにするには、​<code>maxConcurrency</code>​ を ​<code>1</code>​ に設定します。</p>
</div>
<div class="paragraph">
<p>最大同時実行値に達した後の Mule の動作についての詳細は、​<a href="https://docs.mulesoft.com/jp/mule-runtime/4.8/execution-engine#backpressure" class="xref page">「バックプレッシャー」</a>​を参照してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ビジネスイベント</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>省略可能。デフォルトは ​<code>false</code>​ です。Mule アプリケーションを CloudHub にデプロイする場合は、ビジネスイベントを有効にし (XML の例: <code>tracking:enable-default-event="true"</code>​)、トランザクション ID を追加できます (XML の例: <code>&lt;tracking:transaction id=12345</code>​/&gt;)。​<a href="https://docs.mulesoft.com/jp/mule-runtime/4.8/business-events" class="xref page">「ビジネスイベント」</a>​を参照してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">メタデータ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">他の多くのコンポーネントと同様に、このコンポーネントのメタデータを設定できます。このトピックについての詳細は、​<a href="https://docs.mulesoft.com/studio/metadata-editor-concept" class="xref page">「Metadata Editor (メタデータエディター)」</a>​を参照してください。</p></td>
</tr>
</tbody>
</table>

## [](#サブフローの設定)サブフローの設定

Subflow スコープでは、サブフローの名前を編集し、メタデータを追加できます。フローとは異なり、サブフローにはエラー処理をセットアップするメカニズムは組み込まれていません。ただし、エラー処理を実行する必要がある場合は、サブフロー内の ​[Try スコープ](https://docs.mulesoft.com/jp/mule-runtime/4.8/try-scope-concept)​によって提供されるエラー処理を使用できます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Name (名前) (​<code>name</code>​)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サブフローの名前。サブフローには、プロジェクト名と同じ (または部分的に同じ) 編集可能な名前が自動的につけられます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">メタデータ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">他の多くのコンポーネントと同様に、このコンポーネントのメタデータをセットアップできます。このトピックについての詳細は、​<a href="https://docs.mulesoft.com/studio/metadata-editor-concept" class="xref page">「Metadata Editor (メタデータエディター)」</a>​を参照してください。</p></td>
</tr>
</tbody>
</table>

## [](#フローとサブフローの-xml)フローとサブフローの XML

次の例は、シンプルなフロー (​`<flow/>`​) の XML です。このフローは、10 秒ごとにフローの実行をトリガーするスケジューラーを取得元として使用し、Flow Ref (​`<flow-ref/>`​) コンポーネントを介してサブフロー (​`<sub-flow/>`​) に接続します。そのサブフローも、Flow Ref コンポーネントを使用して別のサブフローに接続します。Studio の UI を使用してコンポーネントを設定すると、Mule アプリケーションの設定 XML に自動的に XML が追加されます。

例: フローとサブフローの XML

```xml
<flow name="flow_component_ex">
  <scheduler doc:name="Scheduler" >
    <scheduling-strategy >
      <fixed-frequency frequency="10" timeUnit="SECONDS"/>
    </scheduling-strategy>
  </scheduler>
  <ee:transform doc:name="Transform Message">
    <ee:message >
      <ee:set-payload ><![CDATA[
 %dw 2.0
 var myXml =  read('<prices>
    <basic>9.99</basic>
    <premium>53</premium>
    <vip>398.99</vip>
  </prices>', 'application/xml')
 output application/xml
 ---
 myXml
]]></ee:set-payload>
    </ee:message>
  </ee:transform>
  <flow-ref name="subflow_ex1"/>
</flow>
<sub-flow name="subflow_ex1">
  <ee:transform doc:name="Transform Message">
    <ee:message>
      <ee:set-payload><![CDATA[%dw 2.0
import * from dw::util::Timer
output application/json
var conversionRate=13
---
priceList: payload.prices mapObject(value, key, index) -> {
  (key) : {
       dollars: value,
       localCurrency: value * conversionRate,
       index_plus_1: index + 1,
       timer : currentMilliseconds()
   }
}]]>
      </ee:set-payload>
   </ee:message>
 </ee:transform>
 <flow-ref name="subflow_ex2"/>
</sub-flow>
<sub-flow name="subflow_ex2">
  <logger level="INFO" doc:name="Logger" message="#[payload]" />
</sub-flow>
```

この例の出力は次のようになります。

出力

```json
{
  "priceList": {
    "basic": {
      "dollars": "9.99",
      "localCurrency": 129.87,
      "index_plus_1": 1,
      "timer": 1533024312658
    },
    "premium": {
      "dollars": "53",
      "localCurrency": 689,
      "index_plus_1": 2,
      "timer": 1533024312659
    },
    "vip": {
      "dollars": "398.99",
      "localCurrency": 5186.87,
      "index_plus_1": 3,
      "timer": 1533024312659
    }
  }
}
```

## [](#error_handling)エラー処理

Flow コンポーネントに​[エラーハンドラー](https://docs.mulesoft.com/jp/mule-runtime/4.8/error-handling)​を追加できます (サブフローには追加できません)。

Studio では、Flow コンポーネントの下部にある \[Error handling (エラー処理)\] 領域を展開し、エラーコンポーネントをフローにドラッグするだけです。このプロセスにより、Error Handler コンポーネントにコンポーネントが自動的に配置されるため、最初に Error Handler コンポーネントを追加する必要はありません。

この XML 例の末尾付近で、フローの On Error Continue (エラー時継続) 設定 (​`<on-error-continue/>`​) があります

例: On Error Continue (エラー時継続) 設定が含まれるフローの XML

```xml
<flow name="flow_subflowFlow" >
  <scheduler doc:name="Scheduler" >
    <scheduling-strategy >
      <fixed-frequency frequency="10" timeUnit="SECONDS"/>
    </scheduling-strategy>
  </scheduler>
  <ee:transform doc:name="Transform Message" >
    <ee:message >
      <ee:set-payload ><![CDATA[
 %dw 2.0
 var myXml =  read('<prices></prices>', 'application/xml')
 output application/xml
 ---
 myXml
]]></ee:set-payload>
    </ee:message>
  </ee:transform>
  <logger level="INFO" doc:name="Logger" message='#[payload.prices]'/>
  <error-handler >
    <on-error-continue enableNotifications="true" logException="true" doc:name="On Error Continue" type="EXPRESSION" when="#[isEmpty(payload.prices)]">
      <logger level="ERROR" doc:name="Logger" message='"An Error Occurred"'/>
    </on-error-continue>
  </error-handler>
</flow>
```

前の例では、エラーが発生します。次の点を確認してください。

1. `<set-payload/>`​ の変数 ​`var myXml`​ は、ペイロードとして空の ​`<prices></prices>`​ タグを設定します。
2. `<set-payload/>`​ コンポーネントの横にある Logger は、空のタグの値を記録するように設定されているため、​`null`​ を返します。
3. DataWeave 条件 ​`isEmpty(payload.prices)`​ が ​`true`​ を返すため、​`<on-error-continue/>`​ コンポーネントはエラーを返します。
4. `<on-error-continue/>`​ 内の Logger (​`<logger/>`​) では、エラーが発生したときにコンソールに出力するエラーメッセージを設定します。結果のエラーメッセージは次のようになります。

```text
ERROR 2018-07-30 23:58:45,293 [[MuleRuntime].cpuLight.06:
 [flow_subflow].flow_subflowFlow.CPU_LITE @1b1529b2]
 [event: 0-2aba3280-948f-11e8-82d0-f45c898f2549]
 org.mule.runtime.core.internal.processor.LoggerMessageProcessor:
 "An Error Occurred"
```

これらのコンポーネントについての詳細は、​[「On-Error エラーハンドラー」](https://docs.mulesoft.com/jp/mule-runtime/4.8/on-error-scope-concept)​を参照してください。

## [](#関連情報)関連情報

- [back-pressure と maxConcurrency](https://docs.mulesoft.com/jp/mule-runtime/4.8/tuning-backpressure-maxconcurrency)