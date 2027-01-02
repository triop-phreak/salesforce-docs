---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3d0a072a1c315f5d4e03b7d48eca7a21963655d8e3d586369ad06cf10eddb3e9
title: API 自動検出
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-gateway/mule-gateway-autodiscovery-overview.md
canonical_url: https://docs.mulesoft.com/jp/mule-gateway/mule-gateway-autodiscovery-overview
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cee2c62170b03b6579c9814fc8af6aa167b6335043422c1d3c94061c4e0ba970
description: MuleSoft Documentation Site
products:
  - Mule ゲートウェイ
latest: true
---
# API 自動検出

自動検出を設定すると、デプロイされた Mule Runtime Engine (Mule) アプリケーションで API Manager に接続し、ポリシーのダウンロードと管理や分析データの生成ができます。また、自動検出を使用すると、独自の API プロキシとして機能するように Mule アプリケーションを設定できます。

Mule アプリケーション内で自動検出が正しく設定されている場合、アプリケーションの API が API Manager ​_により追跡されている_​ (緑のドット) または API Manager ​_にペアリングされている_​とみなすことができます。Mule 設定の API は、一度に 1 つの自動検出インスタンスにのみ関連付けることができます。

## [](#前提条件)前提条件

[Mule アプリケーションの自動検出を設定する](https://docs.mulesoft.com/jp/mule-gateway/mule-gateway-config-autodiscovery-mule4)​には、以下を確認します。

- API が API Manager に存在し、基本エンドポイントまたはプロキシエンドポイントのいずれかとして設定されている。
- Anypoint Platform ログイン情報を使用するように Mule アプリケーションが設定されている。
    
    Platform ログイン情報により、API Manager 内の API 設定へのアクセス権がアプリケーションに付与されます。Mule を開始する前に Platform ログイン情報を設定する必要があります。
- 自動検出要素が Mule アプリケーション内で設定されている。
    
    この XML 要素は、ペアリング先の API Manager 内の特定の API を参照している必要があります。

## [](#プロキシエンドポイントと基本エンドポイント)プロキシエンドポイントと基本エンドポイント

プロキシエンドポイントを設定した場合、自動生成プロキシは自動検出要素を使用してすでに適切に設定されています。また、1 クリックデプロイメントなどのプラットフォームデプロイメント機能を使用する場合、API Manager のログイン情報は自動的に設定されます。

## [](#関連情報)関連情報

- [API プロキシ](https://docs.mulesoft.com/jp/api-manager/latest/api-proxy-landing-page)
- [Mule 4 アプリケーションでの API 自動検出の設定](https://docs.mulesoft.com/jp/mule-gateway/mule-gateway-config-autodiscovery-mule4)
- [Mule 3 アプリケーションでの API 自動検出の設定](https://docs.mulesoft.com/jp/mule-gateway/mule-gateway-config-autodiscovery-mule3)
- [Mule Runtime 4 の組織のログイン情報の設定](https://docs.mulesoft.com/jp/mule-gateway/mule-gateway-org-credentials-mule4)
- [Mule Runtime 3 の組織のログイン情報の設定](https://docs.mulesoft.com/jp/mule-gateway/mule-gateway-org-credentials-mule3)