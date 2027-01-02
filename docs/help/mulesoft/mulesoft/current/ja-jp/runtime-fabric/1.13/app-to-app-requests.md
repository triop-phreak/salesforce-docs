---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ba91170ae8700a4ec127250d673098ce386b331650f4255a0f861d82a7906f5a
title: 同じクラスター内でのアプリケーション間の要求の送信
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/1.13/app-to-app-requests.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/1.13/app-to-app-requests
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 925021936df9b6856d6dfeeddb1ace3a69b22760a86fc76d1ed6e30be6ed57f3
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "1.13"
latest: false
---
# 同じクラスター内でのアプリケーション間の要求の送信

Anypoint Runtime Fabric クラスターでは、すべてのアプリケーションレプリカがクラスター内のエンドポイントを公開しています。インバウンドトラフィックを有効にすると、このエンドポイントは外部に公開されます。外部要求を処理し、ロードバランサーを設定する方法についての詳細は、​[「Anypoint Runtime Fabric でのインバウンドトラフィックの有効化」](https://docs.mulesoft.com/jp/runtime-fabric/1.13/enable-inbound-traffic)​を参照してください。

クラスター内でアプリケーションから別のアプリケーションに要求を送信するには、アプリケーション名と環境 ID を使用します。

クラスターの内部ドメイン内のすべてのアプリケーションに DNS レコードがあります。たとえば、​`2abc2ce6-cce6-463b-afaa-a1979e3xxxxx`​ 環境のアプリケーション ​`hello-world`​ の DNS レコードは次のとおりです。

```none
hello-world.2abc2ce6-cce6-463b-afaa-a1979e3xxxxx.svc.cluster.local
```

アプリケーションレプリカは親ドメインを検索する前にまず同じドメイン内の DNS レコードを検索するため、同じクラスター内の別のアプリケーションに要求を送信するには、アプリケーション名と環境 ID のみが必要です。両方のアプリケーションが同じ名前空間にある場合は、アプリケーション名のみが必要です。

```none
http://hello-world:8081/api
```

必要に応じて ​`http`​ を ​`https`​ に置き換えます。

次の例では、1 つのアプリケーションから別の名前空間のアプリケーションに要求を送信しています。この例では、​`1abc2ce6-cce6-463b-afaa-a1979e3xxxxx`​ は同じ Runtime Fabric クラスター内の別の環境のため、その環境 ID がアプリケーション名に追加されています。

```none
http://hello-world.1abc2ce6-cce6-463b-afaa-a1979e3xxxxx:8081/api
```