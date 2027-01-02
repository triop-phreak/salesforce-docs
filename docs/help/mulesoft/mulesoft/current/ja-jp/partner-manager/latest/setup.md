---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d6ccf0f20e28bdbb7fd0b07a896a2e82bd09be76b6bfb5b918d0a9acff09c9ee
title: Partner Manager 環境のセットアップ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/setup.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/setup
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 24c8fdfd203c70c3cb0a14a877edcfc9bbeea78424c1f936879fb4eb7d8ffc34
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# Partner Manager 環境のセットアップ

Anypoint Partner Manager 環境のセットアップでは、次の作業を行います。

- Partner Manager デプロイメントの設定。
    
    Partner Manager は CloudHub または Anypoint Runtime Fabric にデプロイでき、ビジネスグループ環境ごとにデプロイメントを設定できます。[deploy-Partner-manager.adoc](#deploy-Partner-manager.adoc) の説明に従って、\[Access Management (アクセス管理)\] で Partner Manager のデプロイメントを設定してください。
- ペイロードストレージ API の設定。
    
    ペイロードストレージ API を設定して、トランスミッションコンテンツを保存するためのソリューションに接続する標準化された方法を Partner Manager に提供する必要があります。詳細は、[ペイロードストレージ API の設定](https://docs.mulesoft.com/jp/partner-manager/latest/setup-payload-storage-API)を参照してください。
- 独自の自己署名証明書のアップロード (エンドポイントとの安全な接続を確立するために使用する場合)。
    
    独自の自己署名証明書の代わりに CA 署名証明書を使用することができます。
    
    詳細は、[certificates.adoc](#certificates.adoc)を参照してください。