---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: dcdfdc3711fef71b29d35e380f593e590ebf8df96fa207fe62b9a75ad011b6cf
title: サードパーティサービスの Flex Gateway ログ出力の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.10/flex-conn-third-party-logs-config.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.10/flex-conn-third-party-logs-config
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 14f286a2a881e87243e4a9c931b71cf6a78edc14d9eda918c96b7ee4881de67f
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.10"
latest: false
---
# サードパーティサービスの Flex Gateway ログ出力の設定

Anypoint Flex Gatewa を使用すると、サポートされている Fluent Bit v3.2.10 出力種別にランタイムとアクセスログを配信できます。カスタム YAML ファイルを介してログ出力を設定します。さらに、アクセスログを表示するには、メッセージログポリシーも適用する必要があります。

次の設定ファイルの例は、Flex Gateway ログを出力種別 (​`File`​、​`HTTP`​、および ​`Splunk`​) に送信する方法を示しています。ただし、​`Azure Log Analytics`​、​`Amazon S3`​、​`Kafka`​ など、任意の Fluent Bit v3.2.10 出力種別を使用できます。Fluent Bit 出力種別の完全なリストについては、対象の Fluent Bit バージョンの [Fluent Bit のドキュメント](https://docs.fluentbit.io/manual)​を参照してください。

追加の Fluent Bit ログ出力種別を設定できるだけでなく、Flex Gateway はランタイムログを Runtime Manager に送信し、アクセスログを API Manager に送信します。詳細は、次を参照してください。

- [接続モードの Runtime Manager でのランタイムログの表示](https://docs.mulesoft.com/jp/gateway/1.10/flex-view-logs-in-runtime-manager)
- [接続モードでの Flex Gateway のメッセージログの設定](https://docs.mulesoft.com/jp/gateway/1.10/flex-conn-message-log)。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><a class="image" href="#linux"><img src="https://docs.mulesoft.com/jp/gateway/1.10/_images/install-linux-logo.png" alt="20%" width="20%"></a></span></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><a class="image" href="#docker"><img src="https://docs.mulesoft.com/jp/gateway/1.10/_images/install-docker-logo.png" alt="25%" width="25%"></a></span></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><a class="image" href="#kubernetes"><img src="https://docs.mulesoft.com/jp/gateway/1.10/_images/install-kubernetes-logo.png" alt="20%" width="20%"></a></span></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#linux">Linux サービスとして Flex Gateway のログ出力を設定する</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#docker">Docker コンテナで Flex Gateway のログ出力を設定する</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#kubernetes">Kubernetes クラスターで Flex Gateway のログ出力を設定する</a></p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#始める前に)始める前に

Flex Gateway ログ出力を設定する前に、次のタスクを完了します。

- [Flex Gateway のダウンロード](https://docs.mulesoft.com/jp/gateway/1.10/flex-install)
- [Flex Gateway の登録と実行](https://docs.mulesoft.com/jp/gateway/1.10/flex-conn-reg-run)

さらに、出力に応じて、ログの送信先のサービスが動作していて、必要な情報が揃っていることを確認します。

- Splunk:
    
    - 実行中の [Splunk](https://www.splunk.com/)​ サービス。無料の Splunk Cloud トライアルを使用して Splunk をテストできます。
    - Cloud または Enterprise Splunk サービスに HTTP イベントコレクター (HEC) データ入力を追加済み。データ入力を追加する方法と HEC トークンを作成する方法については、 [Splunk ドキュメント](https://docs.splunk.com/Documentation/Splunk/7.0.3/Data/UsetheHTTPEventCollector)​ を参照してください。
- Dynatrace:
    
    - 実行中の [Dynatrace](https://www.dynatrace.com/)​ サービス。無料の Dynatrace トライアルを使用して Dynatrace をテストできます。
    - 環境 ID。Dynatrace 環境 ID の見つけ方については、 [「環境 ID」](https://www.dynatrace.com/support/help/get-started/monitoring-environment/environment-id)​を参照してください。
    - アクセストークン。Dynatrace アクセストークンを生成するには、 [「アクセストークン」](https://www.dynatrace.com/support/help/manage/access-control/access-tokens)​を参照してください。トークンに ​`Ingest logs`​ トークンスコープがあることを確認します。

## [](#ランタイムログとアクセスログ)ランタイムログとアクセスログ

ランタイムログとアクセスログの両方は、同じログ出力に表示されます。ただし、両方のログをログ出力に含めるかどうかを選択できます。アクセスログを使用するには、メッセージログポリシーも適用する必要があります。

### [](#ランタイムログ)ランタイムログ

ランタイムログには、次の情報が含まれます。

- Flex Gateway、Fluent Bit、および Envoy の起動とシャットダウン
- デプロイされた API とポリシー
- Flex Gateway の設定ミスの可能性またはその他のエラー

### [](#アクセスログ)アクセスログ

アクセスログには、一定期間の Envoy との受信インタラクション、および特定の API に対する受信要求と応答が示されます。

アクセスログを有効にするには、監視する API インスタンスにメッセージログポリシーを適用する必要があります。メッセージログポリシーを適用するには、​[「アクセスログの設定」](#configure-access-logs)​を参照してください。

## [](#ログ設定ファイル)ログ設定ファイル

`logging`​ オブジェクトは、メッセージログポリシーを介してランタイムおよびアクセスログの配信を設定します。ログは、サポートされている Fluent Bit v3.2.10 出力に配信されます。

```yaml
apiVersion: gateway.mulesoft.com/v1alpha1
kind: Configuration
metadata:
  name: <value>
  namespace: <namespace name>
spec:
  logging:
    outputs:
    - name: <output-name>
      type: <output-type>
      parameters:
        <param-name>: <param-value>
    runtimeLogs:
      logLevel: <value>
      outputs: <value>
    accessLogs:
      outputs: <value>
```

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 28.5714%;">
<col style="width: 14.2857%;">
<col style="width: 14.2857%;">
<col style="width: 42.8572%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">パラメーター</th>
<th class="tableblock halign-left valign-top">必須または省略可能</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>logging.outputs[#].name</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必須</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">後でランタイムとアクセスログの設定で参照する、この出力の名前。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>logging.outputs[#].type</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必須</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fluent Bit でサポートされる出力種別。Fluent Bit 出力種別については、対象の Fluent Bit バージョンの  <a href="https://docs.fluentbit.io/manual">Fluent Bit のドキュメント</a>​を参照してください。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>logging.outputs[#].parameters</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必須</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">特定の Fluent Bit 出力種別のパラメーターのマップ。Fluent Bit 出力種別のパラメーターについては、対象の Fluent Bit バージョンの  <a href="https://docs.fluentbit.io/manual">Fluent Bit のドキュメント</a>​を参照してください。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>logging.accessLogs.outputs</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">省略可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">空</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アクセスログをリダイレクトする出力名のリスト。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>logging.runtimeLogs.logLevel</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">省略可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>info</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ログの詳細を指定するパラメーター。サポートされる ​<code>logLevel</code>​ の種別は冗長レベルの高い順にリストされており、​<code>debug</code>​、​<code>info</code>​、​<code>warn</code>​、​<code>error</code>​、​<code>fatal</code>​ です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>logging.runtimeLogs.outputs</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">省略可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">空</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ランタイムログをリダイレクトする出力名のリスト。</p></td>
</tr>
</tbody>
</table>

値を空白のままにすると、デフォルト値が設定に適用されます。

上記のパラメーターに加えて、Flex Gateway にはログ出力用の変数が用意されています。設定されている場合、変数はログ内のそれぞれの出力の 1 つとして表示されます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 16.6666%;">
<col style="width: 33.3333%;">
<col style="width: 50.0001%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">変数</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">出力</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>date</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ログに記録されたイベントの日時</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">特定の時刻 (例: <code>17/11/2022-09:48:27AM</code>​)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>logger</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ログに記録されたイベントが発生した Flex Gateway サービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>flex-gateway-agent</code>​、​<code>flex-gateway-envoy</code>​、または ​<code>flex-gateway-fluent</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>level</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ログに記録されたイベントの ​<code>Loglevel</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>debug</code>​、​<code>info</code>​、​<code>warn</code>​、​<code>error</code>​、または ​<code>fatal</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>kind</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ログ種別</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>runtimeLog</code>​ または ​<code>accessLog</code></p></td>
</tr>
</tbody>
</table>

適用された値を含む設定ファイルを確認するには、次の設定ファイルの例を参照してください。

- [ファイルの設定例](#file-configuration-example)
- [HTTP の設定例](#http-configuration-example)
- [Splunk の設定例](#splunk-configuration-example)
- [Dynatrace の設定例](#dynatrace-configuration-example)

## [](#linux)Linux サービスとして Flex Gateway のログ出力を設定する

1. Flex Gateway 設定ディレクトリに YAML 設定ファイルを作成します。
    
    ```ssh
    sudo touch /usr/local/share/mulesoft/flex-gateway/conf.d/logs-config.yaml
    ```
2. 次の例に示すように、目的の出力設定の詳細でファイルを更新します。
    
    - [ファイルの設定例](#file-configuration-example)
    - [HTTP の設定例](#http-configuration-example)
    - [Splunk の設定例](#splunk-configuration-example)
    - [Dynatrace の設定例](#dynatrace-configuration-example)
        
        ログ出力にイベントが表示されない場合は、Flex Gateway ランタイムログに設定エラーがないか確認します。
        
        ランタイムログを表示するには、[接続モードの Runtime Manager でのランタイムログの表示](https://docs.mulesoft.com/jp/gateway/1.10/flex-view-logs-in-runtime-manager)を参照してください。
        
        追加のトラブルシューティングヘルプは、[自己管理ゲートウェイのログの問題のトラブルシューティング](https://docs.mulesoft.com/jp/gateway/1.10/flex-troubleshoot-logging)を参照してください。
3. アクセスログを設定する場合、​[「アクセスログの設定」](#access-logs)​を参照してメッセージログポリシーを適用します。

## [](#docker)Docker コンテナで Flex Gateway のログ出力を設定する

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Flex Gateway 設定ファイルを含むフォルダーのボリュームをすでに追加している場合、YAML ファイルの作成と保存のステップに進みます。</td></tr></tbody></table>

1. Ctrl+C を押して、Flex Gateway とレプリカを停止します。
2. Flex Gateway 設定ファイルを含むディレクトリに ​`app`​ という名前のフォルダーを作成します。
3. 新しい ​`app`​ ディレクトリの追加ボリュームで Flex Gateway を再起動します。
    
    ```ssh
    docker run --rm \
    -v "$(pwd)":/usr/local/share/mulesoft/flex-gateway/conf.d \
    -p 8080:8080 \
    mulesoft/flex-gateway
    ```
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content"><code>-e ​FLEX_NAME​=&lt;name-for-flex-replica&gt; \</code> を含めて、Flex レプリカに割り当てる名前 (省略可能) を指定します。</td></tr></tbody></table>
4. 次の例に示すように、目的の出力設定の詳細を含む YAML ファイルを作成して保存します。
    
    - [ファイルの設定例](#file-configuration-example)
    - [HTTP の設定例](#http-configuration-example)
    - [Splunk の設定例](#splunk-configuration-example)
    - [Dynatrace の設定例](#dynatrace-configuration-example)
        
        ログ出力にイベントが表示されない場合は、Flex Gateway ランタイムログに設定エラーがないか確認します。
        
        ランタイムログを表示するには、[接続モードの Runtime Manager でのランタイムログの表示](https://docs.mulesoft.com/jp/gateway/1.10/flex-view-logs-in-runtime-manager)を参照してください。
        
        追加のトラブルシューティングヘルプは、[自己管理ゲートウェイのログの問題のトラブルシューティング](https://docs.mulesoft.com/jp/gateway/1.10/flex-troubleshoot-logging)を参照してください。
5. アクセスログを設定する場合、​[「アクセスログの設定」](#access-logs)​を参照してメッセージログポリシーを適用します。

## [](#kubernetes)Kubernetes クラスターで Flex Gateway のログ出力を設定する

Flex Gateway のログを設定する手順は、次のとおりです。

1. 次の例に示すように、目的の出力設定の詳細を含む YAML 設定ファイルを使用して、新しいリソースを作成します。
    
    - [ファイルの設定例](#file-configuration-example)
    - [HTTP の設定例](#http-configuration-example)
    - [Splunk の設定例](#splunk-configuration-example)
    - [Dynatrace の設定例](#dynatrace-configuration-example)
        
        ログ出力にイベントが表示されない場合は、Flex Gateway ランタイムログに設定エラーがないか確認します。
        
        ランタイムログを表示するには、[接続モードの Runtime Manager でのランタイムログの表示](https://docs.mulesoft.com/jp/gateway/1.10/flex-view-logs-in-runtime-manager)を参照してください。
        
        追加のトラブルシューティングヘルプは、[自己管理ゲートウェイのログの問題のトラブルシューティング](https://docs.mulesoft.com/jp/gateway/1.10/flex-troubleshoot-logging)を参照してください。
2. アクセスログを設定する場合、​[「アクセスログの設定」](#access-logs)​を参照してメッセージログポリシーを適用します。

## [](#file-configuration-example)ファイルの設定例

書式設定されたランタイムログとアクセスログを ​`/var/log`​ ディレクトリの ​`log.txt`​ という名前のファイル (Fluent Bit の ​`File`​ 出力) に送信するように Flex Gateway を設定します。この例の定義では、​`file`​ の値として ​`spec.logging.outputs.type`​ が指定されています。

```yaml
apiVersion: gateway.mulesoft.com/v1alpha1
kind: Configuration
metadata:
  name: logging-config
spec:
  logging:
    outputs:
    - name: default
      type: file
      parameters:
        file: /var/log/log.txt # Docker: replace `/var/log` with the absolute path to the mounted configuration directory
        format: template
        template: |
          [{date}][{logger}][{level}][{kind}] {message}
    runtimeLogs:
      logLevel: info
      outputs:
      - default
    accessLogs:
      outputs:
      - default
```

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Docker の場合は、​<code>spec.logging.output.parameters.file</code>​ の ​<code>/var/log</code>​ を、マウントされた設定ディレクトリへの絶対パスに置き換えてください。</td></tr></tbody></table>

## [](#http-configuration-example)HTTP の設定例

書式設定されたランタイムログとアクセスログを ​`HTTP`​ 出力に送信するように Flex Gateway を設定できます。この例の定義では、​`HTTP`​ の値として ​`spec.logging.outputs.type`​ が指定されています。

```yaml
apiVersion: gateway.mulesoft.com/v1alpha1
kind: Configuration
metadata:
  name: logging-config
spec:
  logging:
    outputs:
    - name: default
      type: HTTP
      parameters:
        host: collectors.au.sumologic.com
        port: "443"
        URI: /receiver/v1/http/[PrivateKey]
        format: json_lines
        json_date_key: timestamp
        json_date_format: iso8601
    runtimeLogs:
      logLevel: info
      outputs:
      - default
    accessLogs:
      outputs:
      - default
```

## [](#splunk-configuration-example)Splunk の設定例

Splunk は、このリソースを適用するとすぐにログの取り込みを開始します。

```yaml
apiVersion: gateway.mulesoft.com/v1alpha1
kind: Configuration
metadata:
  name: splunk-config
spec:
  logging:
    outputs:
    - name: splunk
      type: splunk
      parameters:
        host: <instance-name>.splunkcloud.com
        port: "8088"
        splunk_token: <Splunk's HEC token>
        tls: "on"
        tls.verify: "off"
    runtimeLogs:
      logLevel: info
      outputs: [splunk]
    accessLogs:
      outputs: [splunk]
```

## [](#dynatrace-configuration-example)Dynatrace の設定例

書式設定されたランタイムログとアクセスログを Dynatrace 環境の ​`HTTP`​ 出力に送信するように Flex Gateway を設定できます。たとえば、次のファイルには必要な設定が含まれています。

```yaml
apiVersion: gateway.mulesoft.com/v1alpha1
kind: Configuration
metadata:
  name: dynatrace-config
spec:
  logging:
    outputs:
    - name: dynatrace
      type: http
      parameters:
        host: <environmentID>.live.dynatrace.com
        Port: "443"
        allow_duplicated_headers: "false"
        header:
          - Content-Type application/json; charset=utf-8
          - Authorization Api-Token <accessToken>
        URI: /api/v2/logs/ingest
        Format: json
        json_date_key: timestamp
        json_date_format: iso8601
        tls: "on"
        tls.verify: "off"
    runtimeLogs:
      logLevel: info
      outputs:
        - dynatrace
    accessLogs:
      outputs:
        - dynatrace
```

設定オプションについての詳細は、対象の Fluent Bit バージョンの [Fluent Bit のドキュメント](https://docs.fluentbit.io/manual)​を参照してください。

## [](#configure-access-logs)アクセスログの設定

ログ出力内のアクセスログを設定するには、要求および応答データの監視の対象である API にメッセージログポリシーを適用する必要があります。すでにメッセージログポリシーを API インスタンスに割り当てている場合、別のメッセージログポリシーを設定する必要はありません。

メッセージログポリシーを設定するには、[接続モードでの Flex Gateway のメッセージログの設定](https://docs.mulesoft.com/jp/gateway/1.10/flex-conn-message-log)を参照してください。

メッセージログポリシーを設定すると、API Manager の ​**\[Logs (ログ)\]**​ とサードパーティログサービスの両方にアクセスログが表示されます。

アクセスログが表示されない場合、メッセージログポリシーが実行される前に、より高い実行順序を持つポリシーによってエラーが発生している可能性があります。ポリシーの実行を並び替えるには、[ポリシーの順序付け](https://docs.mulesoft.com/jp/gateway/1.10/policies-reorder)を参照してください。

## [](#ログイベントの例)ログイベントの例

次のログ出力の例は、次のイベントで発生する可能性がある出力を示しています。

- [グレースフルシャットダウン](#graceful-shutdowns)
- [サービス停止](#service-disconnections)
- [Envoy のクラッシュ](#envoy-crash)

### [](#graceful-shutdowns)グレースフルシャットダウン

\[flex-gateway-agent\]\[info\] SignalHandler: Signal terminated received
\[flex-gateway-agent\]\[info\] FilesystemWatcher(/usr/local/share/mulesoft/flex-gateway/conf.d): Stopping with context done
\[flex-gateway-agent\]\[info\] XdsService: Stopping with context done
\[flex-gateway-agent\]\[error\] flex-gateway-envoy: Stopped with error context canceled
\[flex-gateway-agent\]\[info\] FilesystemWatcher(/etc/mulesoft/flex-gateway/conf.d): Stopping with context done
\[flex-gateway-agent\]\[error\] flex-gateway-fluent: Stopped with error context canceled
\[flex-gateway-agent\]\[error\] flex-gateway-fluent: Stopped with error context canceled
\[flex-gateway-agent\]\[info\] Server dropped connection
\[flex-gateway-agent\]\[info\] Agent communication closed

### [](#service-disconnections)サービス停止

\[flex-gateway-agent\]\[error\] WebSocket receiver got error: read tcp 172.17.0.2:60780->100.64.1.37:443: i/o timeout
\[flex-gateway-agent\]\[info\] Server dropped connection
\[flex-gateway-agent\]\[warn\] Dropped connection due to error read tcp 172.17.0.2:60780->100.64.1.37:443: i/o timeout
\[flex-gateway-agent\]\[info\] Reconnecting after connection was dropped
\[flex-gateway-agent\]\[error\] Error connecting to Websocket Server: dial tcp: lookup arm-mcm2-service.kstg.msap.io on 192.168.65.7:53: dial udp 192.168.65.7:53: connect: network is unreachable

### [](#envoy-crash)Envoy のクラッシュ

\[flex-gateway-envoy\]\[critical\] Caught Segmentation fault, suspect faulting address 0xffff87e8fb89485b
\[flex-gateway-envoy\]\[critical\] Backtrace (use tools/stack\_decode.py to get line numbers):
\[flex-gateway-envoy\]\[critical\] Envoy version: 36cbae1aeedd8c3b4eb88cd28268d21fe0905ce5/1.23.0/Clean/RELEASE/BoringSSL
\[flex-gateway-envoy\]\[critical\] #0: \_\_restore\_rt \[0x7ff79db2f140\]
\[flex-gateway-envoy\]\[critical\] #1: \[0x557dcfad249b\]
\[flex-gateway-envoy\]\[critical\] #2: \[0x557dcdf35237\]
\[flex-gateway-envoy\]\[critical\] #3: \[0x557dce16d49f\]
\[flex-gateway-envoy\]\[critical\] #4: \[0x557dce1a8ff5\]
\[flex-gateway-envoy\]\[critical\] #5: \[0x557dce1a8e47\]
\[flex-gateway-envoy\]\[critical\] #6: ...
\[flex-gateway-agent\]\[error\] flex-gateway-envoy: Stopped with error flex-gateway-envoy: command error: signal: segmentation fault
\[flex-gateway-agent\]\[error\] flex-gateway-fluent: Stopped with error context canceled
\[flex-gateway-agent\]\[error\] flex-gateway-fluent: Stopped with error context canceled
\[flex-gateway-agent\]\[info\] FilesystemWatcher(/etc/mulesoft/flex-gateway/conf.d): Stopping with context done
\[flex-gateway-agent\]\[info\] FilesystemWatcher(/usr/local/share/mulesoft/flex-gateway/conf.d): Stopping with context done
\[flex-gateway-agent\]\[info\] XdsService: Stopping with context done
\[flex-gateway-agent\]\[info\] Server dropped connection
\[flex-gateway-agent\]\[info\] Agent communication closed

## [](#関連情報)関連情報

- [宣言型設定リファレンスガイド](https://docs.mulesoft.com/jp/gateway/1.10/flex-local-configuration-reference-guide#logging)
- [接続モードでの Flex Gateway のメッセージログの設定](https://docs.mulesoft.com/jp/gateway/1.10/flex-conn-message-log)
- [Anypoint Platform への Flex Gateway ログ出力の無効化](https://docs.mulesoft.com/jp/gateway/1.10/flex-conn-disable-logs)