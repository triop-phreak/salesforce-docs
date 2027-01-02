---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3eed7f4a1d947d58a3e848c2ae89b83d648dc371a306132ac784f61338ed0788
title: トランスポートの移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.9/migration-transports.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.9/migration-transports
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3f8d0ae3791c90877966e8a4e914f9e51c728c5df63cf14f1d2f37c9ac135b47
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.9"
latest: false
---
# トランスポートの移行

Mule 3 トランスポートはコネクタに置き換えられており、コネクタは Mule 4 の操作モデルに従います。ほとんどの Mule トランスポートは、Mule 4 の対応するコネクタに 置き換え可能です。

すべてのトランスポートに共通の移行に関する問題がいくつかあります。トランスポート固有の 移行ドキュメントについては、 ​[「コネクタおよびモジュールの Mule 4 への移行」](https://docs.mulesoft.com/jp/mule-runtime/4.9/migration-connectors)​および その子ページを代わりに参照してください。

## [](#address)エンドポイントアドレス

Mule 3 では、エンドポイントはトランスポート固有の属性 (たとえば、HTTP エンドポイントは ​`host`​、​`port`​、​`path`​ を使用できました) または汎用の ​`address`​ 属性を使用して設定できました。

汎用の ​`address`​ 属性を使用した場合、たとえば以下のようにプロパティを 参照できました。

```xml
<http:inbound-endpoint address="${External.URL}"/>
```

`External.URL`​ について設定されたプロパティは次のようになります。

```text
External.URL=http://0.0.0.0:8080/rootPath
```

Mule 4 では、コネクタが接続属性を個別に定義するため、完全なアドレスプロパティはコンポーネントに分割する必要があります。

```xml
<http:listener-config name="listenerConfig">
    <http:listener-connection host="${External.URL.host}" port="${External.URL.port}"/>
</http:listener-config>

<flow>
    <http:listener config-ref="listenerConfig" path="${External.URL.path}"/>

    ...
</flow>
```

プロパティの設定は次のようになります。

```text
External.URL.host=0.0.0.0
External.URL.port=8080
External.URL.path=/rootPath
```

コネクタ固有のドキュメント (HTTP Connector や Email Connector 用のドキュメントなど) には、コネクタに必要な正確なプロパティに関する詳細が記載されています。

## [](#service_overrides)サービスの上書き

Mule 4 では、カスタム Java コードを使用したサービスの上書きのカスタマイズは サポートされていません。

Mule 3 では、コネクタの ​`service-overrides`​ 要素を使用してトランスポートの動作を カスタマイズできます。この要素により、 新しい機能を提供するカスタムコードを使用して Java クラスを参照できます。

Mule 3 の例: `service-overrides`​ を含むコネクタ

```xml
<imap:connector name="imapConnector" moveToFolder="processed" deleteReadMessages="false" checkFrequency="200">
    <service-overrides messageReceiver="org.mule.transport.email.functional.RetrieveMessageReceiverPollCounter"/>
</imap:connector>
```

こうしたカスタマイズを Mule 4 に移行する方法は、 カスタムコードの動作に応じて異なるため、以下の方法が考えられます。

- [DataWeave](https://docs.mulesoft.com/jp/mule-runtime/4.9/dataweave)​ 変換、​[Java Module](https://docs.mulesoft.com/jp/java-module/latest/)​、​[Scripting Module](https://docs.mulesoft.com/jp/scripting-module/latest/)​ などの他の Mule 機能やコンポーネントを使用してこの機能を提供する。
- [Mule SDK](https://docs.mulesoft.com/mule-sdk/latest/)​ を使用して、カスタマイズした トランスポート機能を提供するコネクタを作成する。開始点として、オープンソースのコネクタを連動関係として使用できます (たとえば、​[https://github.com/mulesoft/mule-http-connector)。](https://github.com/mulesoft/mule-http-connector\)。)
- 前の手法と同じように、オープンソースのコネクタリポジトリをフォークして、 カスタムコードをフォークに追加できます。MuleSoft では変更のプル要求を歓迎します。
- MuleSoft に機能要求を行う。​`service-overrides`​ を通じてカスタムコードで提供した機能を追加するよう MuleSoft に要求できます。こうした要求を 送信するには、 [MuleSoft サポートの「Ideas (アイデア)」](https://help.mulesoft.com/s/ideas)​にアクセスして ください。

## [](#関連情報)関連情報

[コネクタとモジュールの Mule 4 への移行](https://docs.mulesoft.com/jp/mule-runtime/4.9/migration-connectors)

[Java インテグレーション](https://docs.mulesoft.com/jp/mule-runtime/4.9/intro-java-integration)

[Mule SDK](https://docs.mulesoft.com/mule-sdk/latest/)