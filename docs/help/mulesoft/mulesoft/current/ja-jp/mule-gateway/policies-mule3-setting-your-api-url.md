---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a24a23381f20557f4630db0e93551e94d1a6d357b943eb1f1ed3404f12b16124
title: API URL の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-gateway/policies-mule3-setting-your-api-url.md
canonical_url: https://docs.mulesoft.com/jp/mule-gateway/policies-mule3-setting-your-api-url
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0179c1ec8ab65c0f87b652ee40815099596d042971b526dfdcee4decbad8bfe6
description: MuleSoft Documentation Site
products:
  - Mule ゲートウェイ
latest: true
---
# API URL の設定

API バージョンの詳細ページで、デプロイする API のインバウンドエンドポイントを設定できます。Anypoint Platform で直接またはプロキシを介して API を管理するには、このアクションが必要です。RAML で baseURI の値を定義すると、API エンドポイント設定 \[Configure Endpoint (エンドポイントを設定)\] の \[Implementation URL (実装 URL)\] が設定されます。

1. API Manager の \[API Administration (API 管理)\] で、API バージョンのリンクをクリックします。
2. API バージョンの詳細ページで、\[Configure Endpoint (エンドポイントを設定)\] をクリックします。
3. プレースホルダー URL ではなく、API の実際のインバウンド URL を指定します。API がオンプレミスにデプロイされていてロードバランサーを使用している場合は、ここにロードバランサーエンドポイントを入力します。
4. 他の設定を定義するか受け入れて、API プロキシをセットアップしてデプロイします。
5. \[Configure (設定)\] をクリックします。