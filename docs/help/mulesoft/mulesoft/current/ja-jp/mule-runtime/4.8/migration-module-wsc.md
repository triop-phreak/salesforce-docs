---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d060ed367db79249adff1698189901f6ced9d4fedf88ad4bfe02813bb78db16f
title: WSC の移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.8/migration-module-wsc.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.8/migration-module-wsc
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 22324c2d670f43433e6da18f700367e6938adccf7276909a9e43043e2fd0021f
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.8"
latest: false
---
# WSC の移行

Web サービスコンシューマーを使用するいくつかの一般的なケースを、Mule 3 での行われていた方法と新しい Mule 4 リリースではどのように行うのかについて説明します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Mule 4 の Web Service Consumer Connector では JMS トランスポートの機能はサポートされません。</td></tr></tbody></table>

## [](#web-サービスとの接続)Web サービスとの接続

Mule 4 では、接続パラメーターをその他の設定パラメーターから分離する概念が導入されました。そのため、以下の説明では、設定に新しい <wsc:connection> タグが含まれています。Web サービスコンシューマーのすべての必須パラメーターは接続を作成するために使用されているので、それらはすべて <wsc:connection> グループに移動されました。

### [](#単純な-web-サービス設定)単純な Web サービス設定

パラメーターは同じですが、唯一の違いは、操作内にあった設定に ​`mtomEnabled`​ という新しいパラメーターが追加されたことです。

Mule 3.x では、次のように設定内にすべての要素を定義しました。

```xml
<ws:consumer-config name="config" serviceAddress="http://company.com/Service" wsdlLocation="http://company.com/Service?wsdl" service="Service" port="Port"/>
```

パラメーターはすべて接続内に定義されるようになりました。

```xml
<wsc:config name="config">
    <wsc:connection wsdlLocation="http://company.com/Service?wsdl" service="Service" port="Port" soapVersion="SOAP_11" address="http://company.com/Service/endpoint"/>
</wsc:config>
```

#### [](#メッセージを送信するカスタム-http-設定の定義)メッセージを送信するカスタム http 設定の定義

Mule 3 では、カスタム設定 (TLS、さまざまな HTTP 認証種別など) を使用する HTTP プロトコル経由でメッセージを送信するために、Web サービスコンシューマーが使用できるカスタム <http:requester> 設定を定義することが一般的でした。もちろん、これは Mule 4 でも行えます。

`connector-ref`​ 設定パラメーターは、メッセージを送信するコネクタを設定するために使用されていました (これは HTTP と JMS のみ可能)。

```xml
  <!-- this is the http configuration used to send the messages -->
  <http:connector name="http-config"/>

  <ws:consumer-config name="config" wsdlLocation="local.wsdl" service="Service" port="Port" connector-ref="http-config"/>
```

新しい WSC で同じことを行うには、​`<wsc:custom-transport-configuration>`​ パラメーターを接続に追加し、必要な http 設定を指定する必要があります。 これが可能なのは HTTP リクエスター設定​**のみ**​で、正しく設定されていなければ実行時に失敗します。

```xml
<wsc:config name="config">
   <wsc:connection wsdlLocation="local.wsdl" service="Service" port="Port">
     <wsc:custom-transport-configuration>
       <wsc:http-transport-configuration requesterConfig="http-config"/>
     </wsc:custom-transport-configuration>
   </wsc:connection>
 </wsc:config>

 <!-- this is the http configuration used to send the messages -->
 <http:request-config name="http-config">
```

## [](#web-サービスのコンシューム)Web サービスのコンシューム

Mule 3 の場合、WSC ではペイロードはすでに作成済みの XML 本文であることが期待されるので、ほとんどの場合、WSC コンポーネントは Transform コンポーネントの後に使用されていました。

```xml
<flow name="Mule3">
  ...
  <ee:transform>
    <set-payload>
      #[
        %dw 1.0
        output application/xml
        ns con http://service.soap.service.mule.org/
        ---
        con#echo: {
           text: "Hello!"
        }
      ]
    </set-payload>
  </ee:transform>
  <ws:consumer operation="echo" />
  ...
</flow>
```

そのコンポーネントを追加する必要がなくなり、DataWeave を使用して、consume 操作で operataion パラメーターとして本文 XML を直接ビルドできるようになりました。次に例を示します。

```xml
<flow name="Mule4">
  ...
  <wsc:consume config-ref="config" operation="echo">
    <wsc:message>
        <wsc:body>
        #[
          %dw 2.0
          output application/xml
          ns con http://service.soap.service.mule.org/
          ---
          con#echo: {
             text: "Hello!"
          }
        ]
        </wsc:body>
    </wsc:message>
  </wsc:consume>
...
</flow>
```

### [](#ヘッダーの送信)ヘッダーの送信

Mule 3 では、WSC は ​`soap.`​ で始まるすべての outboundProperties を収集することで添付ファイルを操作します。たとえば、変数 ​`soap.CrazyHeader`​ を追加した場合、実行すると、変数のコンテンツが取得され、その変数コンテンツがエンベロープの SoapHeaders 要素に挿入されます。これは最適な動作ではありません。Mule 4 ではヘッダーが単なるパラメーターであるのはそのためです (当然ですが、ヘッダーにはメタデータもあります)。

Mule 3 のサンプル XML を見てみましょう。

```xml
<flow name="Mule3">
  ...
  <set-property propertyName="soap.aHeader" value="#[vars.headerContent]"/>
  <ws:consumer operation="withHeaders" mtomEnabled="true"/>
</flow>
```

次は Mule 4 の場合です。

```xml
<flow name="Mule4">
  <wsc:consume config-ref="config" operation="echoWithHeaders">
    <wsc:message>
      <!-- here we assume there is not required body parameters -->
      <wsc:headers>
        #[
        %dw 2.0
        output application/xml
        ns con http://service.soap.service.mule.org/
        ---
        "headers": {
            con#aHeader: {
              text: "Hello!"
            },
            con#anotherHeader: "Hello! says another header"
        }]
      </wsc:headers>
    </wsc:message>
  </wsc:consume>
</flow>
```

ヘッダーは DataWeave スクリプトを使用した操作の内側で直接構築できます。このためのメタデータがあるので非常に簡単にできます。

### [](#添付ファイルの追加)添付ファイルの追加

添付ファイルの追加がかなり容易になりました。Mule 3 で ​**MTOM 添付ファイル**​を操作する場合は、​`set-attachment`​ コンポーネントを使用して新しいアウトバウンド添付ファイルを作成し、エンベロープ本文は、その追加される添付ファイルへの XOP 参照を追加して構築する必要がありました。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">mtomEnabled パラメーターは、操作から接続に移動されました。</td></tr></tbody></table>

```xml
<flow name="Mule3">
  ...
  <set-attachment attachmentName="attach" value="Hello!" contentType="text/plain"/>
  <ee:transform>
    <set-payload>
      #[
        %dw 1.0
        output application/xml
        ns con http://service.soap.service.mule.org/
        ns xop http://www.w3.org/2004/08/xop/include
        ---
        con#echo: {
           attachment: {
            xop: "cid:attach"
           }
        }
      ]
    </set-payload>
  </ee:transform>
  <ws:consumer operation="uploadAttachment" mtomEnabled="true"/>
  ...
</flow>
```

MTOM ではなく、​**添付ファイルを含む Soap**​ を操作する場合、Mule 開発者が、Base64 でエンコードされた添付ファイルを内側に含む本文をビルドする必要がありました (DataWeave ではこのための関数が提供されていました)。

```xml
<flow name="Mule3">
  ...
  <set-attachment attachmentName="attach" value="Hello!" contentType="text/plain"/>
  <ee:transform>
    <set-payload>
      #[
        %dw 1.0
        output application/xml
        ns con http://service.soap.service.mule.org/
        ns xop http://www.w3.org/2004/08/xop/include
        ---
        con#echo: {
           attachment: {
            xop: "cid:attach"
           }
        }
      ]
    </set-payload>
  </ee:transform>
  <ws:consumer operation="uploadAttachment" mtomEnabled="true"/>
  ...
</flow>
```

Mule 4 では、MTOM か SWA かに関係なく、開発者は常に同じように添付ファイルを操作します。新しい添付ファイルを作成し、それにコンテンツを割り当てるだけです (mimetype は、コンテンツに関連付けられているものを使用します)。

たとえば、次の場合は、File Connector を使用して JSON ファイルを読み取った後、ペイロードで file:read 操作によって返されたコンテンツを渡して新しい添付ファイルを作成します。

```xml
<flow name="Mule4">
  ...
  <file:read config-ref="file" path="#[vars.pathToAJsonFile]"/>
  <wsc:consume config-ref="config" operation="uploadAttachment">
    <wsc:message>
      <!-- here we assume there is not required body parameters -->
      <wsc:attachments>
        #[{ attach: payload } ]
      </wsc:attachments>
    </wsc:message>
  </wsc:consume>
  ...
</flow>
```

Web サービスコンシューマーを使用するには、Studio のパレットを使用してアプリケーションに追加するか、​`pom.xml`​ ファイルで次の連動関係を追加します。

```xml
<dependency>
  <groupId>org.mule.connectors</groupId>
  <artifactId>mule-wsc-connector</artifactId>
  <version>1.1.0</version> <!-- or newer -->
  <classifier>mule-plugin</classifier>
</dependency>
```