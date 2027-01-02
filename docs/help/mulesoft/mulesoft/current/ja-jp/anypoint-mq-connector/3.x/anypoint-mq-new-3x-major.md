---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 36466ba831d2cd510fe2ab3153a23138256f95b48b804d80d7da409d9b761f0d
title: Anypoint MQ Connector 3.x 移行ガイド
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-mq-connector/3.x/anypoint-mq-new-3x-major.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-mq-connector/3.x/anypoint-mq-new-3x-major
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 17dd259727bb264b270179eabdc45818d7546d2495326d07d993207603e3681d
description: MuleSoft Documentation Site
products:
  - Anypoint MQ Connector
release: 3.x
latest: false
---
# Anypoint MQ Connector 3.x 移行ガイド

Anypoint MQ Connector バージョン 3.0 には、簡素化された設定、標準化されたエンドポイント、非ブロック機能などの新機能があります。

## [](#グローバル設定)グローバル設定

このコネクタのバージョン 2.x では、​`default-subscriber-config`​ に次のパラメーターが含まれています。

```xml
<anypoint-mq:default-subscriber-config
    name="Anypoint_MQ_Default_subscriber"
    acknowledgementMode="IMMEDIATE"
    acknowledgementTimeout="10000" <!-- (1) -->
    maxRedelivery="2"              <!-- (2) -->
    pollingTime="2000"
    fetchSize="5"                  <!-- (3) -->
    fetchTimeout="5000"            <!-- (3) -->
    frequency="2000">              <!-- (3) -->
  <anypoint-mq:connection          <!-- (4) -->
    clientId="${client.id}"
    clientSecret="${client.secret}"/>
  <anypoint-mq:circuit-breaker     <!-- (5) -->
    circuitName="InvoiceSettings"
    onErrorTypes="JMS:TIMEOUT"
    errorsThreshold="10" tripTimeout="1"
    tripTimeoutUnit="MINUTES" />
</anypoint-mq:default-subscriber-config>
```

このコネクタのバージョン 3.x では、​`config`​ 要素に接続設定のみが含まれています。

```xml
<anypoint-mq:config name="Anypoint_MQ_Config">
    <anypoint-mq:connection
        clientId="${client.id}"
        clientSecret="${client.secret}" />
</anypoint-mq:config>
```

次の表に、2.x の ​`config`​ 要素とそれに対応する 3.x の動作を示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 40%;">
<col style="width: 40%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">要素</th>
<th class="tableblock halign-left valign-top">バージョン 2.x の動作</th>
<th class="tableblock halign-left valign-top">対応するバージョン 3.x の動作</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>(1)</strong>​ - 肯定応答</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint MQ Subscriber ソースのグローバル肯定応答設定。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サブスクライバーインスタンスごとに設定します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>(2)</strong>​ - 最大再配信数</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>redeliveryCount</code>​ ヘッダーにある Anypoint MQ メッセージの再配信の検索条件。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>非推奨になり、スタンドアロン検索条件として使用できなくなりました。代わりに ​<code>"DLQ + Idempotent Filter"</code>​ パターンを使用します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>(3)</strong>​ - メッセージフェッチ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint MQ サービスからメッセージを取得する方法に関連するすべてのパラメーター (​<code>prefetch</code>​ 設定など)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Subscriber Type</code>​ パラメーターで各サブスクライバーのすべてのフェッチ戦略パラメーターを設定します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>(4)</strong>​ - 接続</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続パラメーター。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>すべての接続設定で同じ設定です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>(5)</strong>​ - サーキットブレーカー</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint MQ Subscriber ソースのサーキットブレーカー設定。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>各サーキットブレーカーインスタンスを、各 Anypoint MQ サブスクライバーで参照されるスタンドアロン要素、またはこれを宣言する Subscriber ソースの非公開サーキットブレーカーとして処理します。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#subscriber-サブスクライバー-リスナー)Subscriber (サブスクライバー) リスナー

このコネクタのバージョン 3.x では、メッセージリスニングの ​`Subscriber`​ メッセージソース設定が変更されました。

新しいサブスクライバーについては、​[「Anypoint MQ Subscriber ソース」](https://docs.mulesoft.com/jp/anypoint-mq-connector/3.x/anypoint-mq-listener)​を参照してください。

### [](#メッセージ肯定応答)メッセージ肯定応答

このコネクタのバージョン 2.x では、Subscriber ソースの肯定応答モードが設定レベルで定義されます。

```xml
<anypoint-mq:default-subscriber-config name="Anypoint_MQ_Default_subscriber"
       acknowledgementMode="MANUAL" acknowledgementTimeout="120000">
    <anypoint-mq:connection clientId="${client.id}" clientSecret="${client.secret}"/>
</anypoint-mq:default-subscriber-config>
```

バージョン 3.x では、これらのパラメーターは Subscriber ソース自体に含まれ、その 1 つのサブスクライバーインスタンスにのみ影響します。肯定応答パラメーターのセマンティクスは、変更されていません。 Subscriber ソースの対応する設定を次に示します。

```xml
<anypoint-mq:subscriber config-ref="Anypoint_MQ_Config"
    destination="queue"
    acknowledgementMode="MANUAL"
    acknowledgementTimeout="2"
    acknowledgementTimeoutUnit="MINUTES"/>
```

### [](#プリフェッチモード)プリフェッチモード

このコネクタのバージョン 2.x では、​`prefetch`​ モードがデフォルトで有効になり、関連するすべてのパラメーターを設定レベルで指定していました。

```xml
<anypoint-mq:default-subscriber-config
      name="Anypoint_MQ_Default_subscriber"
      pollingTime="2000" fetchSize="5"
      fetchTimeout="5000" frequency="2000">
    <anypoint-mq:connection clientId="${client.id}"
      clientSecret="${client.secret}"/>
</anypoint-mq:default-subscriber-config>
```

バージョン 3.x には、​`prefetch`​ 設定を制御する ​`Subscriber Type`​ という新しい概念があります。

```xml
<anypoint-mq:subscriber config-ref="Anypoint_MQ_Config"
    destination="queue">
   <anypoint-mq:subscriber-type>
     <anypoint-mq:prefetch maxLocalMessages="20"/>
   </anypoint-mq:subscriber-type>
</anypoint-mq:subscriber>
```

次の表に、2.x の ​`prefetch`​ パラメーターとそれに対応する 3.x のパラメーターを示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 30%;">
<col style="width: 20%;">
<col style="width: 30%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">バージョン 2.x のパラメーター</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">対応するバージョン 3.x の動作</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>fetchSize</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>config</code>​ レベルで宣言されます。​<code>fetchSize</code>​ 値を 3 倍して計算されるローカルメッセージバッファのサイズを制御します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>maxLocalMessages</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Subscriber</code>​ レベルで宣言されます。ローカルメッセージバッファに含めることができる最大サイズを明示的に制御します。このパラメーターは、バッファをフルにするために必要な数のメッセージをフェッチするときの目標値として機能します。</p>
</div>
<div class="paragraph">
<p>Unresolved include directive in modules/ROOT/pages/anypoint-mq-new-3x-major.adoc - include::connectors::partial$mq-disclaimer.adoc[]</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>fetchTimeout</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サービスからの応答を待機する時間を制御します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>非推奨</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このパラメーターは使用できなくなりました。コネクタは、常にロングポーリングの最大値を使用します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>frequency</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>キューが空になった後のメッセージの再確認のタイミングを制御します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>非推奨</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このパラメーターは使用できなくなりました。コネクタは、内部で頻度を処理します (1 秒で固定)。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>pollingTime</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>fetchSize</code>​ が ​<code>0</code>​ の場合にのみ使用されます。実質的には ​<code>prefetch</code>​ モードを無効にして ​<code>polling</code>​ モードを有効にします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>非推奨</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このパラメーターは、より強力な ​<code>polling</code>​ subscriber type に置き換わっています。</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#ポーリングモード)ポーリングモード

Anypoint MQ Connector のバージョン 2.x では、​`fetchSize`​ パラメーターを ​`0`​ に設定し、​`pollingTime`​ を固定頻度のポーリングスケジューラーとして使用することで ​`prefetch`​ モードを無効化できました。

このコネクタのバージョン 3.x では、Subscriber ソースのポーリングモードが簡素化および正規化されています。Mule Runtime Engine で標準で提供されるスケジューラーを ​`fixed-frequency`​ または ​`cron`​ として使用できます。

- `fixed-frequency`
    
    ```xml
    <anypoint-mq:subscriber config-ref="Anypoint_MQ_Config"
      destination="queue">
       <anypoint-mq:subscriber-type >
          <anypoint-mq:polling fetchSize="9">
             <scheduling-strategy >
                <fixed-frequency frequency="1" timeUnit="SECONDS" />
             </scheduling-strategy>
          </anypoint-mq:polling>
       </anypoint-mq:subscriber-type>
    </anypoint-mq:subscriber>
    ```
- `cron`
    
    ```xml
    <anypoint-mq:subscriber destination="queue"
        config-ref="Anypoint_MQ_Config">
        <anypoint-mq:subscriber-type>
            <anypoint-mq:polling fetchSize="9">
                <scheduling-strategy>
                    <cron expression="0 * 14 * * ?"
                    timeZone="America/Los_Angeles"/>
                </scheduling-strategy>
            </anypoint-mq:polling>
        </anypoint-mq:subscriber-type>
    </anypoint-mq:subscriber>
    ```

次の表に、2.x の ​`polling`​ パラメーターとそれに対応する 3.x のパラメーターを示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 30%;">
<col style="width: 20%;">
<col style="width: 30%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">バージョン 2.x のパラメーター</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">対応するバージョン 3.x の動作</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>fetchSize</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>config</code>​ レベルで宣言されます。​<code>fetchSize</code>​ 値を 3 倍して計算されるローカルメッセージバッファのサイズを制御します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>fetchSize</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Subscriber</code>​ レベルで宣言され、ポーリングの実行ごとにフェッチするメッセージの最大数 (1 ～ 10) を設定します。
デフォルトは 10 です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>fetchTimeout</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サービスからの応答の待機時間を制限します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>非推奨</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このパラメーターは使用できなくなりました。コネクタは、常にロングポーリングの最大値を使用します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>frequency</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>キューが空になった後のメッセージの再確認のタイミングを制御します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>非推奨</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このパラメーターは使用できなくなりました。コネクタは、1 秒の一定間隔を使用します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>pollingTime</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>fetchSize</code>​ が ​<code>0</code>​ の場合にのみ使用されます。実質的には ​<code>prefetch</code>​ モードを無効にして ​<code>polling</code>​ モードを有効にします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>非推奨</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このパラメーターは、より強力な ​<code>polling</code>​ subscriber type に置き換わっています。</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#サーキットブレーカー)サーキットブレーカー

サーキットブレーカーの宣言は ​`default-subscriber-config`​ で行われなくなり、グローバル要素宣言またはインライン宣言のいずれかになります。

このコネクタのバージョン 2.x では、サブスクライバー設定の一部としてサーキットブレーカーを宣言し、複数の Subscriber ソースで参照していました。

```xml
<anypoint-mq:default-subscriber-config name="ConfigWithCircuit" >
     <anypoint-mq:connection url="${providerUrl}"
       clientId="${clientId}"
      clientSecret="${clientSecret}"/>
   <anypoint-mq:circuit-breaker
       circuitName="InvoiceProcess"
       onErrorTypes="FTP:RETRY_EXHAUSTED, HTTP:SERVICE_UNAVAILABLE"
       errorsThreshold="10"
       tripTimeout="5"
       tripTimeoutUnit="MINUTES"/>
</anypoint-mq:default-subscriber-config>

<flow name="subscribe">
    <anypoint-mq:subscriber
        config-ref="ConfigWithCircuit"
        destination="${reservationsQueue}"/>
    <flow-ref name="invoiceProcess">
</flow>

<flow name="otherSubscribe">
    <anypoint-mq:subscriber
        config-ref="ConfigWithCircuit"
        destination="${paymentsQueue}"/>
    <flow-ref name="invoiceProcess">
</flow>

<sub-flow name="invoiceProcess">
  <ftp:write path="${auditFolder}" config-ref="ftp-config"/>
  <http:request config-ref="requestConfig" path="/external"/>
</sub-flow>
```

このコネクタのバージョン 3.x では、1 つのスタンドアロングローバル要素を宣言し、各サブスクライバーからそのグローバル要素を参照します。接続をアプリケーションロジックサーキットにバインドすることはなくなりました。

```xml
<anypoint-mq:config name="Anypoint_MQ_Config">
    <anypoint-mq:connection url="${providerUrl}"
       clientId="${clientId}"
       clientSecret="${clientSecret}"/>
</anypoint-mq:config>

<anypoint-mq:circuit-breaker
    name="InvoiceProcess"
    onErrorTypes="FTP:RETRY_EXHAUSTED, HTTP:SERVICE_UNAVAILABLE"
    errorsThreshold="10"
    tripTimeout="5"
    tripTimeoutUnit="MINUTES"/>

<flow name="subscribe">
    <anypoint-mq:subscriber
        destination="${reservationsQueue}"
        config-ref="Anypoint_MQ_Config"
        circuitBreaker="GlobalCircuit"/>
    <flow-ref name="invoiceProcess">
</flow>

<flow name="otherSubscribe">
    <anypoint-mq:subscriber
        destination="${paymentsQueue}"
        config-ref="Anypoint_MQ_Config"
        circuitBreaker="GlobalCircuit"/>
    <flow-ref name="invoiceProcess">
</flow>

<sub-flow name="invoiceProcess">
  <ftp:write path="${auditFolder}" config-ref="ftp-config"/>
  <http:request config-ref="requestConfig" path="/external"/>
</sub-flow>
```

## [](#publish-操作)Publish 操作

このコネクタのバージョン 2.x では、Publish 操作のプロパティは次のように宣言されます。

```xml
<anypoint-mq:publish config-ref="Anypoint_MQ_Default_subscriber"
       destination="queue"
       messageId="#[vars.messageId]" sendContentType="false">
   <anypoint-mq:body >#[vars.messageBody]</anypoint-mq:body>
   <anypoint-mq:properties >
      <anypoint-mq:property key="MSG_TYPE" value="My Value"/>
   </anypoint-mq:properties>
</anypoint-mq:publish>
```

バージョン 3.x では、同じプロパティを動的なマップとして宣言するため、変換されたり、メッセージごとにキーが固定されずにキー数が動的になったりする可能性があります。

```xml
<anypoint-mq:publish config-ref="Anypoint_MQ_Config"
     destination="queue"
     messageId="#[vars.currentId]" sendContentType="false">
   <anypoint-mq:body >#[vars.messageBody]</anypoint-mq:body>
   <anypoint-mq:properties ><![CDATA[#[output application/java -----
{
   "MSG_TYPE" : vars.msgType
}]]]></anypoint-mq:properties>
</anypoint-mq:publish>
```

次の表に、2.x の Publish 操作とそれに対応する 3.x の操作を示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 36.8421%;">
<col style="width: 31.5789%;">
<col style="width: 31.579%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">変更</th>
<th class="tableblock halign-left valign-top">バージョン 2.x</th>
<th class="tableblock halign-left valign-top">バージョン 3.x</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">実行種別</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Blocking</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Non-Blocking</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">プロパティパラメーター</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">固定されたキー - 値のマップ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">動的な「コンテンツ」パラメーターのマップ</p></td>
</tr>
</tbody>
</table>

詳細は、​[「Anypoint MQ Publish 操作」](https://docs.mulesoft.com/jp/anypoint-mq-connector/3.x/anypoint-mq-publish)​を参照してください。

## [](#consume-操作)Consume 操作

次の表に、2.x の Consume 操作とそれに対応する 3.x の操作を示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 36.8421%;">
<col style="width: 31.5789%;">
<col style="width: 31.579%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">変更</th>
<th class="tableblock halign-left valign-top">バージョン 2.x</th>
<th class="tableblock halign-left valign-top">バージョン 3.x</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">実行種別</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Blocking</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Non-Blocking</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">デフォルトの肯定応答モード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">MANUAL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">IMMEDIATE</p></td>
</tr>
</tbody>
</table>

詳細は、​[「Anypoint MQ Consume 操作」](https://docs.mulesoft.com/jp/anypoint-mq-connector/3.x/anypoint-mq-consume)​を参照してください。

## [](#ack-および-nack-操作)ACK および NACK 操作

ACK および NACK 操作は、​`ackToken`​ 文字列を使用します。

`ackToken`​ は、​`attributes`​ 要素から取得できます。​`ackToken`​ 値は、​`MANUAL`​ 肯定応答モードのメッセージでのみ使用できます。

次の表に、2.x の ACK および NACK 操作とそれに対応する 3.x の操作を示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">バージョン 2.x</th>
<th class="tableblock halign-left valign-top">バージョン 3.x</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>messageContext</code>​ パラメーターから受け取る操作の値は、特定のメッセージの ​<code>attributes</code>​ 要素である必要があります。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージの ACK または NACK を実行するためのメッセージの ​<code>ackToken</code>​ 文字列。</p></td>
</tr>
</tbody>
</table>

詳細は、​[「Anypoint MQ ACK および NACK 操作」](https://docs.mulesoft.com/jp/anypoint-mq-connector/3.x/anypoint-mq-ack)​を参照してください。

## [](#プラットフォームの互換性)プラットフォームの互換性

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">ソフトウェア</th>
<th class="tableblock halign-left valign-top">バージョン</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule Runtime Engine</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Studio</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v7 以降</p></td>
</tr>
</tbody>
</table>