---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 842c401a12026894f06319a1c13b98857d0b710aedd91f9648cc3204c83a713e
title: "Mule 4 の概要: Mule メッセージ"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.9/intro-mule-message.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.9/intro-mule-message
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d38b2e0c9ee8e392d19d417fac93cc2a660d292d09d87cf3a27ca28dd8a9e380
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.9"
latest: false
---
# Mule 4 の概要: Mule メッセージ

Mule 4 には簡素化された Mule メッセージモデルがあり、各 Mule イベントにはメッセージと関連する変数が定義されています。  

- Mule メッセージはペイロードとその属性 (ファイルサイズなどのメタデータ) で構成されます。
- 操作の結果や補助値など、任意のユーザー情報が保持される変数 (​`vars`​)。一般に、操作では変数が他のコンポーネント (リスナーなど) に自動的に伝播されることはありません。ただし、Flow Reference コンポーネントを使用した場合は、フロー内で変数が伝播されます。

メッセージモデルが簡素化されたことで、どのコネクタでも一貫した方法でデータを簡単に操作できるようになり、情報が上書きされることがありません。

![属性、ペイロード、変数が含まれる Mule メッセージ](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mruntime-message-diagram.png)

Figure 1. Mule イベントとメッセージ。

## [](#インバウンドプロパティが属性に)インバウンドプロパティが属性に

Mule 3 ではインバウンドプロパティに、Mule イベントソースから取得されたペイロードに関する追加情報が保存されていました (HTTP リスナー経由で受け取るクエリパラメーターなど)。 Mule 4 では、インバウンドプロパティが​**属性**​になりました。属性には次の利点があります。

- 強く型付けされるため、どのデータを使用できるかがすぐにわかる。
- 変数に簡単に保存して、フローのどの時点でもアクセスできる。以下は、Mule 4 の典型的な Mule メッセージの HTTP リスナーの一例です。

![属性とペイロードの型が表示されている Mule メッセージ](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mule-message.png)

Mule 3 のインバウンドプロパティの場合と同様に、属性も式を使用して簡単にアクセスできます。

```text
#[attributes.requestPath]
#[attributes.queryParams.searchCriteria]
```

ソースや操作から新しいメッセージが生成されると、​**メッセージの両方の部分 (ペイロードと属性) が新しい値に置換され**​、以前の属性は失われます。操作の呼び出し間で属性からの情報を保持する必要がある場合は、以前の属性を変数に保存するか、​[呼び出された操作で ​`target`​ パラメーターを設定](https://docs.mulesoft.com/jp/mule-runtime/4.9/target-variables)​することができます。

以下は、フローの実行時にメッセージがどのように更新されるかを示す一例です。

```xml
<flow name="messageExample">
  <http:listener config-ref="HTTP_Listener_config" path="/invoices"/> (1)
  <logger level="INFO" message="#['New invoice from customer' ++ attributes.queryParams.customer_id]"> (2)
  <set-variable name="requestAttributes" value="#[attributes]"> (3)
  <jms:publish-consume config-ref="JMS_Config" destination="invoiceProcessor">
    <jms:message>
      <jms:body>#[output application/xml --- {
        data: payload,
        customer: attributes.queryParams.customer_id (4)
      }]</jms:body>
    </jms:message>
  </jms:publish-consume> (5)
  <jms:publish config-ref="JMS_Config" destination="eventTracker">
    <jms:message>
      <jms:body>#[output application/json --- {
        customer: requestAttributes.queryParams.customer_id, (6)
        invoiceTrackingNumber: attributes.properties.userProperties.invoiceTrackingNumber
      }]</jms:body>
    </jms:message>
  </jms:publish>(7)
  <logger level="INFO" message="#['Invoice accepted ' ++ attributes.properties.userProperties.invoiceTrackingNumber]"> (8)
</flow>
```

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>要求が受信され、​<code>http:listener</code>​ が要求ペイロードと HTTP 属性からなるメッセージを生成します。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td><code>logger</code>​ は void の操作で、何ら出力を生成しないため、実行後もメッセージは同じままです。</td></tr><tr><td><i class="conum" data-value="3"></i><b>3</b></td><td>この例では、次の操作で現在のメッセージが置換されるため、現在の HTTP 属性を変数に保存して、その後のフローで利用できるようにします。</td></tr><tr><td><i class="conum" data-value="4"></i><b>4</b></td><td>その後も HTTP 属性を使用して ​<code>jms:publish-consume</code>​ 操作の入力を設定できます。</td></tr><tr><td><i class="conum" data-value="5"></i><b>5</b></td><td><code>jms:publish-consume</code>​ が呼び出された場合、この操作の出力は、別のペイロードと JMS 属性からなるメッセージです。</td></tr><tr><td><i class="conum" data-value="6"></i><b>6</b></td><td>HTTP 属性が変数に保存されているため、現在の JMS 属性 (​<code>attributes</code>​ として) と以前に保存した HTTP 情報の両方を使用できます。</td></tr><tr><td><i class="conum" data-value="7"></i><b>7</b></td><td><code>jms:publish</code>​ 操作も void です。何ら出力が生成されないため、メッセージはそのままです。</td></tr><tr><td><i class="conum" data-value="8"></i><b>8</b></td><td>この時点で、​<code>jms:publish-consume</code>​ 呼び出しの JMS 属性がそのまま存在します。</td></tr></tbody></table>

## [](#アウトバウンドプロパティ)アウトバウンドプロパティ

Mule 3 では、ヘッダーなどの追加データを送信する必要のある Mule Connector やトランスポートに、アウトバウンドプロパティを明示的に指定する必要があります。たとえば、HTTP リスナーの場合、送信状況コード応答やヘッダーの指定が必要になることがあります。Mule 4 では、各々に DataWeave 式を使用してこれらの情報を個別に設定でき、メインのフローに副次的影響が及ぶことがありません。

```xml
<http:request path="issues" config-ref="http" method="GET">
    <http:headers>#[{'path':'input/issues-list.json'}]</http:headers>
    <http:query-params>#[{'provider':'memory-provider'}]</http:query-params>
</http:request>
```

上記の例では、HTTP 要求を実行すると個々の DataWeave スクリプトによってヘッダーやクエリパラメーターが生成されますが、メッセージのプロパティを設定する必要はなく、メッセージへの副次的な影響もありません。

応答を生成する Mule イベントソース (HTTP リスナーなど) にも同じ概念を適用できます。

```xml
<http:listener config-ref="api-httpListenerConfig" path="/api/*" doc:name="Listener">
    <http:response statusCode="#[vars.httpStatus default 200]">
        <http:headers>#[vars.outboundHeaders default {}]</http:headers>
    </http:response>
    <http:error-response statusCode="#[vars.httpStatus default 500]">
        <http:body>#[payload]</http:body>
        <http:headers>#[vars.outboundHeaders default {}]</http:headers>
    </http:error-response>
</http:listener>
```

上の例では、​`vars.httpStatus default 200`​ のような ​`http:headers`​ 設定は、実際の値が ​`null`​ になる場合に変数のデフォルト値を設定します。

## [](#セッションプロパティ)セッションプロパティ

セッションプロパティが不要になり、Mule 4 で排除されています。 代わりに、Target (対象) (​`target`​) パラメーターを使用して対象変数にデータを保存します。

セッションプロパティが不要になった理由は、Mule 4 には Mule 3 のトランスポートや関連するトランスポートバリアーが存在しないためです。Mule 3 のトランスポートバリアーは、Mule 3 のフローを進行する Mule メッセージデータの処理方法を決定します。Mule 4 では、トランスポートが対応する Mule Connector (FTP Connector など) に切り替えられ、これらのコネクタがネットワーキングトランスポートプロトコルを異なる方法で処理します。

例については、​[「対象変数への Enricher の移行」](https://docs.mulesoft.com/jp/mule-runtime/4.9/migration-core-enricher)​および​[「対象変数を使用したデータの強化」](https://docs.mulesoft.com/jp/mule-runtime/4.9/target-variables)​を参照してください。

## [](#attachments-添付ファイル)Attachments (添付ファイル)

受信および送信の添付ファイルが排除されました。現在は関与するコネクタが添付の概念を独自の方法で処理します。

- HTTP Connector は DataWeave のマルチパート形式のサポートを利用します。
- Email Connector と Web Service Consumer Connector は、DataWeave を使用して添付ファイルを明示的に追加できます。

## [](#メッセージのコレクション)メッセージのコレクション

Mule メッセージの新しい構造の利点の 1 つが、コレクションの処理です。Mule 3 で複数のペイロードを返すコンポーネントは、​`MuleMessageCollection`​ という特殊な構造を使用していました。Mule 4 では、コンポーネントで複数のメッセージを処理する必要がある場合、単にメッセージのペイロードを Mule メッセージのリストに設定できます。そして、DataWeave、For Each などのコンポーネントを使用して、これらのメッセージを反復処理できます。

たとえば、​`<file:list>`​ 操作はメッセージのリストを取得します。メッセージごとに各ファイルの属性があるため、ファイルサイズやディレクトリかどうかなどに基づいて簡単に判断することができます。

## [](#関連情報)関連情報

- [HTTP Connector の使用の移行](https://docs.mulesoft.com/jp/mule-runtime/4.9/migration-connectors-http)
- [サポートされるデータ形式](https://docs.mulesoft.com/dataweave/latest/dataweave-formats)
- [DataWeave 変数](https://docs.mulesoft.com/dataweave/latest/dataweave-variables)
- [対象変数への Enricher の移行](https://docs.mulesoft.com/jp/mule-runtime/4.9/migration-core-enricher)