---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 63e8a5946283922130b40ad8f3c691cd3a11c61d56ec1a0080e95dec98a6870b
title: Runtime Fabric の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/2.6/configuring-runtime-fabric.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/2.6/configuring-runtime-fabric
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 54062255461d4b00f6eec5b90ed7814e76f6772fc43d06b916b2debdeebde16e
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.6"
latest: false
---
# Runtime Fabric の設定

Anypoint Runtime Fabric を設定するには、次のトピックを確認します。

- [ビジネスグループと環境の関連付け](https://docs.mulesoft.com/jp/runtime-fabric/2.6/associate-environments)
    
    Mule アプリケーションまたは API プロキシをデプロイする前に、Runtime Fabric を 1 つ以上の Anypoint Platform 環境に関連付けます。
- [RTFCTL を使用した Runtime Fabric の設定](https://docs.mulesoft.com/jp/runtime-fabric/2.6/install-rtfctl#configure-rtfctl)
    
    `rtfctl apply`​、​`update`​、​`wait`​ コマンドを使用して Runtime Fabric を設定します。
- [イングレスの設定](https://docs.mulesoft.com/jp/runtime-fabric/2.6/custom-ingress-configuration)
    
    イングレスリソーステンプレートを使用してイングレス設定をカスタマイズします。
- [Red Hat OpenShift ルートの設定](https://docs.mulesoft.com/jp/runtime-fabric/2.6/configure-openshift-routes)
    
    Mule アプリケーションのイングレスエンドポイントを作成するための Red Hat OpenShift ルートを設定します。
- [永続性ゲートウェイの設定](https://docs.mulesoft.com/jp/runtime-fabric/2.6/persistence-gateway)
    
    永続性ゲートウェイを使用すると、Mule Runtime インスタンスにデプロイされた Mule アプリケーションではアプリケーションレプリカと再起動でデータを保存して共有できます。
- [プロキシの設定](https://docs.mulesoft.com/jp/runtime-fabric/2.6/manage-proxy-self)
    
    Runtime Fabric にデプロイされた Mule アプリケーションを実行およびホストする場合にプロキシを設定します。
- [水平ポッド自動スケーリング (HPA) の設定](https://docs.mulesoft.com/jp/runtime-fabric/2.6/configure-horizontal-autoscaling)
    
    CPU 使用量をシグナルとして、それに応じて追加レプリカの作成や不要なレプリカの削除を行うことで、Mule アプリケーションデプロイメントの水平スケーリングを設定します。