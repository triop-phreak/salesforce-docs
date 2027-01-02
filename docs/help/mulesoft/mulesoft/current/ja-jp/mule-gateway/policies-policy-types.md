---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fd540e6d5fc3944f7998e5db41087a4ca174f451c7877f1910f5d822b6bf508b
title: ポリシーの種類
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-gateway/policies-policy-types.md
canonical_url: https://docs.mulesoft.com/jp/mule-gateway/policies-policy-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4c0f91b7cf97a1dc0e902fcae0aaca62bc1339b1f31ff5398d84b8f33032c946
description: MuleSoft Documentation Site
products:
  - Mule ゲートウェイ
latest: true
---
# ポリシーの種類

内部ポリシー、カスタムポリシー、または自動ポリシーを、それぞれのスコープ、管理、そして使いやすさで作成できます。ポリシーをすべての API に均一に適用するか、または​_リソースレベルポリシー_​を適用して、指定した条件に基づいて API を選択できます。

## [](#内部-mule-ゲートウェイポリシー)内部 Mule ゲートウェイポリシー

MuleSoft には、認証、セキュリティ管理、脅威保護、トークナイゼーションなどの領域ですぐに使用できるポリシーが用意されています。Anypoint Platform の API Manager を使用して、これらのポリシーを任意の API エンドポイントに適用できます。

適用したポリシーは、そのライフサイクル全体にわたって API Manager によって管理されます。デフォルトポリシーを特定の API に適用できます。環境内のすべての API にポリシーを自動的に適用するには、それを自動ポリシーとして設定する必要があります。

## [](#自動ポリシー)自動ポリシー

環境内のすべての API にデフォルトまたはカスタムポリシーを適用し、そのポリシーを​_自動ポリシー_​にすることができます。ただし、自動ポリシーを作成するには、API Manager 環境システム管理者などの特定のアクセス権が必要です。

## [](#カスタムポリシー)カスタムポリシー

MuleSoft にはすぐに使用できる内部ポリシーがいくつか用意されていますが、特定のビジネスニーズに合わせてカスタムポリシーを作成することもできます。既存のポリシーをカスタマイズするか、まったく新しいカスタムポリシーを作成できます。これらのポリシーは、オンラインまたはオフラインに分類されます。

### [](#オンラインカスタムポリシー)オンラインカスタムポリシー

オンラインカスタムポリシーは、API Manager によって適用および管理されます。これは、ポリシーを適用するためのデフォルトの推奨される方法です。オンラインポリシーでは、Anypoint Platform を活用してポリシーのライフサイクルを管理できます。これにより、適用されたポリシーは常に API Manager と同期され、起動時にゲートキーパーメカニズムによって保護されます。

### [](#オフラインカスタムポリシー)オフラインカスタムポリシー

オフラインカスタムポリシーは、ランタイムに直接適用され、手動で管理されます。API Manager と簡単に非同期になる可能性があるため、この種類のポリシーの使用はお勧めしません。

オフラインカスタムポリシーは、起動時にゲートキーパーメカニズムによって保護されません。さらに、オフラインポリシーではクライアントのログイン情報の検証もサポートされていません。

## [](#関連情報)関連情報

- [内部ポリシー](https://docs.mulesoft.com/jp/mule-gateway/policies-included-overview)
- [カスタムポリシー](https://docs.mulesoft.com/jp/mule-gateway/policies-custom-overview)
- [自動ポリシー](https://docs.mulesoft.com/jp/mule-gateway/policies-automated-overview)
- [リソースレベルのポリシー](https://docs.mulesoft.com/jp/mule-gateway/policies-resource-level-overview)