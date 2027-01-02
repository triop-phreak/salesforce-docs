---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b01ce174cebb7edce87dedade44055da5b2b8ade816cb9bc5a92eaa97282efdc
title: Spy イベントプロセッサー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/munit/3.0/spy-event-processor.md
canonical_url: https://docs.mulesoft.com/jp/munit/3.0/spy-event-processor
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0c64ce330b308dce726ed476837fbb713044b32df8a785b2b1c1f99978453bc3
description: MuleSoft Documentation Site
products:
  - MUnit
release: "3.0"
latest: false
---
# Spy イベントプロセッサー

**Spy プロセッサー**​を使用すれば、イベントプロセッサーのコール前後で何が起きているかを監視できます。  
これにより、たとえば、選択した Mule イベントが、特定のペイロードまたは変数を含む特定のイベントプロセッサーに達したことを検証できます。

Spy プロセッサーを設定すると、監視されているイベントプロセッサーの実行前または後に一連の手順 (通常はアサーションまたは検証) を実行するよう MUnit に指示されます。

次の設定があるとします。

```xml
<flow name="testFlow">
  <http:request path="/my/api" />
</flow>
```

任意の HTTP 要求を監視するように Spy プロセッサーを設定し、コンポーネントに達する前のペイロードが null であり、処理後にペイロードが null 以外になっていることを確認できます。

```xml
<munit:test name="suiteTest" >

  <munit:behavior >

    <munit-tools:spy processor="http:request">
      <munit-tools:before-call >
        <munit-tools:assert-that expression="#[payload]" is="#[MunitTools::nullValue()]"/>
      </munit-tools:before-call>
      <munit-tools:after-call >
        <munit-tools:assert-that expression="#[payload]" is="#[MunitTools::notNullValue()]"/>
      </munit-tools:after-call>
    </munit-tools:spy>

  </munit:behavior>

</munit:test>
```

また、パスが「/my/api」である任意の HTTP 要求を監視することもできます。

```xml
<munit:test name="suiteTest" >

  <munit:enable-flow-sources >
    <munit:enable-flow-source value="testFlow" />
  </munit:enable-flow-sources>

  <munit:behavior >

    <munit-tools:spy processor="http:request">
      <munit-tools:with-attributes >
        <munit-tools:with-attribute attributeName="path" whereValue="#['/my/api']" />
      </munit-tools:with-attributes>

      <munit-tools:before-call >
        <munit-tools:assert-that expression="#[payload]" is="#[MunitTools::nullValue()]"/>
      </munit-tools:before-call>

      <munit-tools:after-call >
        <munit-tools:assert-that expression="#[payload]" is="#[MunitTools::notNullValue()]"/>
      </munit-tools:after-call>

    </munit-tools:spy>

  </munit:behavior>

</munit:test>
```

上記のように、このプロセッサーを使用すれば、監視するプロセッサーをコールする前後でアクションを定義できます。 ただし、Spy プロセッサーで元の Mule イベントを変更することはできません。  
Spy の内部で変数や属性を設定したり、ペイロードを変更したりしても、その変更はプロセッサーの外部では存続しません。  
一般に Spy プロセッサーは検証または確認のために使用する必要があります。

## [](#関連情報)関連情報

- [MUnit イベントプロセッサー](https://docs.mulesoft.com/jp/munit/3.0/event-processors)