---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 43681c080c04d59180e262c1e48ee18a456df23276aa09e20b8d91c136385d38
title: アプリケーションを CloudHub にデプロイする方法 (EU コントロールプレーン)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/eu-control-plane/app-deploy-eu.md
canonical_url: https://docs.mulesoft.com/jp/eu-control-plane/app-deploy-eu
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 204047236fe025abe1353968679ccfc4326a7fd7a2f0791d2f0dbce7f283e83b
description: MuleSoft Documentation Site
products:
  - EU コントロールプレーン
latest: true
---
# アプリケーションを CloudHub にデプロイする方法 (EU コントロールプレーン)

アプリケーションを EU コントロールプレーンの CloudHub にデプロイする手順は、US コントロールプレーンの場合の手順と似ています。​[「CloudHub へのデプロイ」](https://docs.mulesoft.com/cloudhub/deploying-to-cloudhub)​を参照してください。

ただし、EU コントロールプレーンにデプロイする場合、次の違いに留意してください。

- EU コントロールプレーンでサポートされている Mule Runtime の数は、US コントロールプレーンよりも少ない。
- CloudHub ワーカーのドメイン名は ​`<app_name>.de.eu1.cloudhub.io`​。
- EU コントロールプレーンのフランクフルトまたはダブリンリージョンにのみデプロイできる。
- EU コントロールプレーンにデプロイされたアプリケーションでは Object Store v2 が使用される。

## [](#関連情報)関連情報

- [EU コントロールプレーンの Object Store について](https://docs.mulesoft.com/jp/eu-control-plane/object-store-eu)
- [EU コントロールプレーン](https://docs.mulesoft.com/jp/eu-control-plane/)
- [EU コントロールプレーンにアクセスする方法](https://docs.mulesoft.com/jp/eu-control-plane/platform-access-eu)