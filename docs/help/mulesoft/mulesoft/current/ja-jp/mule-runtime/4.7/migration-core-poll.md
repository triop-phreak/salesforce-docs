---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8e58b4f239e5219568cf3bd9659bdfa5b0253825a101017c140209f178a3660b
title: Poll コンポーネントの移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.7/migration-core-poll.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.7/migration-core-poll
source_site: docs.mulesoft.com
content_type: documentation
content_hash: adcdef774eb9ebe8b0b61cf7f3994ae0b2f500728ecf64300017d46308b96020
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.7"
latest: false
---
# Poll コンポーネントの移行

Mule 3 では、​`<poll>`​ 要素を使用して特定のフローを固定頻度でトリガーしました。この要素はスコープでもあり、その内部にメッセージプロセッサーが 1 つだけ含まれている必要がありました。そのプロセッサーから出力されるのは、フローが受信するメッセージです。

Mule 3 の例: Poll

```xml
<flow name="poll>
    <poll frequency="1000">
        <db:select config-ref="MySQL_Configuration">
            <db:parameterized-query>SELECT * FROM PERSON></db:parameterized-query>
        <db:select>
    </poll>

    <flow-ref name="doProcess" />
</flow>
```

Mule 4 では ​`<poll>`​ 要素が ​`<scheduler>`​ 要素に置き換わりました。主な違いは次のとおりです。

- ただフローをトリガーします。スコープではなくなりました。
- 固定頻度と cron 式の両方がサポートされます。

Mule 4 の例: Scheduler

```xml
<flow name="poll>
    <scheduler>
        <scheduling-strategy>
            <fixed-frequency frequency="1000"/>
        </scheduling-strategy>
    </scheduler>

    <db:select config-ref="MySQL_Configuration">
        <db:sql>SELECT * FROM PERSON></db:sql>
    <db:select>

    <flow-ref name="doProcess" />
</flow>
```

`<scheduler>`​ 要素の詳細については、​[スケジューラーに関するドキュメント](https://docs.mulesoft.com/jp/mule-runtime/4.7/scheduler-concept)​を参照してください。

## [](#ウォーターマークの移行)ウォーターマークの移行

`<poll>`​ 要素では、同期を補助、スケジュールするために使用される ​`<watermark>`​ 要素もサポートされていました。その要素はなくなりました。代わりに、​[「ウォーターマークの移行」](https://docs.mulesoft.com/jp/mule-runtime/4.7/migration-patterns-watermark)​ページを参照してください。

## [](#qz)Quartz トランスポート

Mule 3 では、​`quartz`​ トランスポートが非推奨となり、代わりに ​`poll`​ が使用されました。したがって、Mule 4 でもそのほとんどが ​`scheduler`​ に置き換わる可能性があります。

`quartz`​ トランスポートの一部の機能は Mule 4 には存在しないので、それらのユースケースを移行するには違うアプローチが必要です。

### [](#qz_repeat_count)repeatCount

Mule 4 では、​`repeatCount`​ は ​`scheduler`​ でサポートされていません。

フェッチする必要がある場合は、​[オブジェクトストア](https://docs.mulesoft.com/object-store-connector/latest/)​でカウンターを比較し保存します。

### [](#qz_outbound_endpoint)quartz:outbound-endpoint

このエンドポイントは、Mule 4 ではサポートされていません。

代替のアプローチとして、キュー (JMS や VM など) にイベントを書き込み、キューのすべてのメッセージをコンシュームして処理するスケジューラーを含む、別のフローを使用します。

### [](#qz_job_endpoint)サポートされていない job-endpoint

`job-endpoint`​ で使用されるトランスポートは、Mule 4 に移行するとき、ポーリング取得元のあるコネクタ (File Connector など) に移行できます。その場合、スケジューラー設定を直接ポーリング取得元に含めることができます。

Mule 3 の例: ポーリング取得元

```xml
<flow name="poll>
    <quartz:inbound-endpoint name="quartzInboundEndpoint"
        cronExpression="0/3 * * * * ?" jobName="cronJob">
        <quartz:endpoint-polling-job>
            <quartz:job-endpoint address="sftp://.../~/data" />
        </quartz:endpoint-polling-job>
    </quartz:inbound-endpoint>
    <flow-ref name="doProcess" />
</flow>
```

Mule 4 の例: ポーリング取得元

```xml
<flow name="poll>
    <sftp:listener config-ref="inboundEndpointConfig" directory="data">
        <scheduling-strategy>
            <cron expression="0/3 * * * * ?"/>
        </scheduling-strategy>
    </sftp:listener>
    <flow-ref name="doProcess" />
</flow>
```

## [](#関連情報)関連情報

- [スケジューラーエンドポイント (トリガー)](https://docs.mulesoft.com/jp/mule-runtime/4.7/scheduler-concept)