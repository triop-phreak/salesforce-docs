---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 76794c8b8241075a5fb9de45c0f5d3b7e5082cd6756170805cc58539192a6d36
title: Mule アプリケーションのデプロイメントプロパティ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-code-builder/ref-deployment.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-code-builder/ref-deployment
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ce2f8da6b37796ad0f77dd52291f913650ab9dcb3d6294b31612ba685a17fafd
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
# Mule アプリケーションのデプロイメントプロパティ

CloudHub に Mule アプリケーションをデプロイする場合、Anypoint Code Builder は ​`deploy.json`​ の設定に依存します。Mule アプリケーションはインテグレーションまたは実装プロジェクトです。

例:

{
  "runtime": "4.7-e-java17",
  "workerSize": 0.1,
  "applicationName": "my-integration-app",
  "workers": 1,
  "autoStart": true
}

Unresolved include directive in modules/ROOT/pages/ref-deployment.adoc - include::anypoint-code-builder::partial$acb-deployment.adoc\[\]

## [](#関連情報)関連情報

- [Mule アプリケーションの CloudHub および CloudHub 2.0 へのデプロイ](https://docs.mulesoft.com/jp/anypoint-code-builder/int-deploy-mule-apps)