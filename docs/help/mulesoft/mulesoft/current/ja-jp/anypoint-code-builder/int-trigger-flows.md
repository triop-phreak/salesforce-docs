---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 282723a95b8588f4f56e08e0f204a8bc8a13c624f72c670e9e27992f007be0cd
title: 開発環境でのフローのトリガー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-code-builder/int-trigger-flows.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-code-builder/int-trigger-flows
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 71e433a117badf1d71e37b4684bc434d632cb399217830ecdf189a493379eafa
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
# 開発環境でのフローのトリガー

**進行中のベータリリース**​: **クラウド IDE は進行中のベータリリースです**​。ベータ状態での Anypoint Code Builder の使用には、IDE で入手できる、該当するベータサービス契約条件が適用されます。

Anypoint Code Builder IDE 内でインテグレーションまたは実装が正常に構築されたら、デスクトップ IDE またはクラウド IDE を使用しているかどうかにかかわらず、アプリケーションがローカル開発環境にデプロイされます。

デプロイ済みのアプリケーションでフローの実行をトリガーするように ​[HTTP 用 Anypoint Connector](https://docs.mulesoft.com/http-connector/latest/)​ (HTTP Connector) の ​**HTTP リスナー**​を設定します。または、Anypoint Code Builder の組み込みターミナルまたは Thunder Client などの VS Code 拡張機能からローカルにフローをトリガーします。

**Scheduler**​、​**Flow Ref**​、またはどのコネクタトリガーやメッセージソースでも、フロー実行を開始できます。これらのコンポーネントは、フローロジックを開始するために特定のイベントまたは時間間隔をリスンするエントリポイントとして機能します。

## [](#before-you-begin)始める前に

- IDE の [Anypoint Code Builder 入門](https://docs.mulesoft.com/jp/anypoint-code-builder/start-acb)を完了します。
- HTTP リスナー (​`<http:listener/>`​) を使用するインテグレーションまたは実装プロジェクトをクラウド IDE またはデスクトップ IDE で使用できることを確認します。
    
    プロジェクトを作成するには、​[インテグレーションの作成](https://docs.mulesoft.com/jp/anypoint-code-builder/int-create-integrations) or [API の実装](https://docs.mulesoft.com/jp/anypoint-code-builder/imp-implementing-apis)​を参照するか、チュートリアル[American Flights アプリケーションの開発](https://docs.mulesoft.com/jp/anypoint-code-builder/tut-af-amflights-overview)の手順を実行してください。

## [](#trigger-urls)HTTP リスナーからフローをトリガーするための URL

インテグレーションや実装を構築してデプロイメントプロセス中に IDE 内にデプロイする場合、HTTP リスナーをトリガーするために使用する URL は、リスナーが、API 仕様から生成されたスキャフォールディング済みインターフェースの設定 XML 内にあるか、スキャフォールディング済みインターフェースを実装しない設定 XML ファイル内にあるかによって異なります。

通常、HTTP リスナーを使用するアプリケーションの場合、ホストを ​`0.0.0.0`​ に設定し、ポートを ​`8081`​ に設定します。ポート ​`8081`​ が別のアプリケーションで使用されている場合、​`8082`​ などの同様のポートを使用できます。

- スキャフォールディング済みインターフェースが​_含まれない_​設定 XML 内でフローをトリガーするには、IDE のターミナルで次のような URL を使用します。
    
    http://localhost:8081/mypath
    
    ポートとホストは ​`<http:listener-connection/>`​ 要素で定義され、エンドポイントは ​`<http:listener/>`​ 要素の ​`path`​ 属性で定義されます。
    
    ```xml
    <http:listener-config name="inbound-request"
          doc:name="Listener Config" doc:id="b5c62f">
      <http:listener-connection host="0.0.0.0" port="8081"/>
    </http:listener-config>
    <flow name="myFlow">
        <http:listener path="mypath" config-ref="inbound-request" doc:name="HTTP /flights" />
        ...
    </flow>
    ```

- スキャフォールディング済みインターフェース内のリスナーからフローをトリガーするには、IDE のターミナルで次のような URL を使用します。
    
    http://localhost:8081/api/my-endpoint
    
    例の ​`/api/my-endpoint`​ に注意してください。この場合、エンドポイントはインターフェースの ​`<flow/>`​ 要素の ​`name`​ 属性内で定義され、​`api`​ はインターフェースの HTTP リスナーで定義されます。
    
    たとえば、スキャフォールディング済みインターフェースのフローでフロー (​`getFlights`​) を参照しているとします。
    
    ```xml
    <flow name="get:\flights:american-flights-api-config">
        <flow-ref name="getFlights"/>
        <logger level="INFO" message="get:\flights:american-flights-api-config" />
    </flow>
    ```
    
    また、​`getFlights`​ フローは実装の XML 設定ファイル内に存在するとします。
    
    ```xml
    <flow name="getFlights" >
        <set-payload value="Hello Flights!" doc:name="Set payload" doc:id="gwdsmi" />
        <logger doc:name="Logger" doc:id="dnitvb" message="#[payload]"/>
    </flow>
    ```
    
    このフローをトリガーする URL では、エンドポイントとして ​`flights`​ が使用されます。
    
    http://localhost:8081/api/flights
    
    URL の ​`/flights`​ エンドポイントの前に ​`/api`​ が追加され、インターフェースの ​`<http:listener/>`​ を介して要求が実行されます。一般に、リスナーは次の例のようにルーターの前に配置されます。
    
    ```xml
    <apikit:config name="american-flight-api-config"
                   api="resource::bc64acc7-41ad-43b7-9e0a-092182b03271:American-Flight-API:1.0.0:raml:zip:american-flight-api.raml"
                   outboundHeadersMapName="outboundHeaders"
                   httpStatusVarName="httpStatus" />
    <flow name="american-flight-api-main">
        <http:listener config-ref="inbound-request" path="/api/*"> (1)
            <http:response statusCode="#[vars.httpStatus default 200]">
                <http:headers>#[vars.outboundHeaders default {}]</http:headers>
            </http:response>
            <http:error-response statusCode="#[vars.httpStatus default 500]">
                <http:body>#[payload]</http:body>
                <http:headers>#[vars.outboundHeaders default {}]</http:headers>
            </http:error-response>
        </http:listener>
        <apikit:router config-ref="american-flight-api-config" /> (2)
        ...
    </flow>
    ```
    
    <table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>リスナー (​<code>&lt;http:listener/&gt;</code>​) 内で属性 ​<code>path="/api/*"</code>​ はスキャフォールディングプロセス中に自動的に設定されます。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td>ルーター (​<code>&lt;apikit:router/&gt;</code>​) は設定 XML 内のスキャフォールディング済みインターフェースのリスナーの後に配置されます。</td></tr></tbody></table>

## [](#trigger-flow)フローをトリガーする

Anypoint Code Builder のターミナルを使用して、IDE 内でローカルにデプロイされたインテグレーションまたは実装プロジェクトの HTTP リスナーを介してフローをトリガーします。この手順は、デスクトップ IDE またはクラウド IDE 内の Mule アプリケーションを対象とします。

<table><tbody><tr><td class="icon"><i class="fa icon-tip" title="Tip"></i></td><td class="content">この手順の例は、IDE のターミナルから ​<code>curl</code>​ コマンドを使用してフローをトリガーする方法を示しています。また、VS Code のサードパーティ拡張機能である Thunder Client を使用して、同じ URL でフローをトリガーすることもできます。セキュリティ上の理由で、Advanced REST クライアントや Postman などの外部 REST クライアントでは、クラウド IDE にデプロイされたプロジェクトに要求を送信することはできません。</td></tr></tbody></table>

フローのトリガーを試行する前に​[HTTP リスナーからフローをトリガーするための URL](#trigger-urls)​を確認し、​[始める前に](#before-you-begin)​の前提条件を満たしていることを確認します。

Unresolved include directive in modules/ROOT/pages/int-trigger-flows.adoc - include::anypoint-code-builder::partial$acb-reusable-steps.adoc\[\] Unresolved include directive in modules/ROOT/pages/int-trigger-flows.adoc - include::anypoint-code-builder::partial$acb-reusable-steps.adoc\[\] Unresolved include directive in modules/ROOT/pages/int-trigger-flows.adoc - include::anypoint-code-builder::partial$acb-reusable-steps.adoc\[\] Unresolved include directive in modules/ROOT/pages/int-trigger-flows.adoc - include::anypoint-code-builder::partial$acb-reusable-steps.adoc\[\] . IDE のターミナルで、使用するシェルの名前 (PowerShell (Windows 用)、Bash (​`bash`​)、Z shell (Mac 用の ​`zsh`​) など) をクリックします。

\+ または、ターミナルで ​**\[+\]**​ アイコンをクリックして新しいコマンドプロンプトを開きます。 . コマンドプロンプトで ​`curl`​ コマンドを入力してフローをトリガーします。

- インターフェース内に存在しない HTTP リスナーからフローをトリガーするには、次のような URL で ​`curl`​ を使用します。
    
    $ curl localhost:8081/mypath
    
    `0.0.0.0`​ の代わりに ​`localhost`​ を使用します。エンドポイントのトリガーについての​[詳細](#trigger-url-no-interface)​を参照してください。
    
    成功したら、コマンドによって応答が返されます。
- スキャフォールディング済みインターフェースに存在する HTTP リスナーからフローをトリガーするには、次のような URL で ​`curl`​ を使用します。
    
    $ curl http://localhost:8081/api/mypath2
    
    `0.0.0.0`​ の代わりに ​`localhost`​ を使用して、ルーターの前のリスナー​`パス`​ (ほとんどのスキャフォールディング済みインターフェースで ​`api`​) とエンドポイント (​`mypath2`​ など) を URL に追加します。エンドポイントのトリガーについての​[詳細](#trigger-url-interface)​を参照してください。