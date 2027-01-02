---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7c5b4dbbc358cbd165a458a1deb5e0099910e10a92b2aff883ed70ed26632e67
title: API インスタンスの管理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-manager/latest/govern-api-instances.md
canonical_url: https://docs.mulesoft.com/jp/api-manager/latest/govern-api-instances
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d2ecf1be9a442e50d4680a378ef28e3d40cf999e37c128ac66ec81056b795bf9
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
# API インスタンスの管理

API Manager は ​[Anypoint API Governance](https://docs.mulesoft.com/api-governance/)​ と緊密に統合されており、ガバナンスルールセットを使用して API インスタンスのアスペクトを管理します。ガバナンスルールセットを API に適用すると、その API のすべてのインスタンスは、適用されるポリシーや TLS コンテキストが必要かどうかなどの標準に準拠するようになります。

API インスタンスを管理する手順は、次のとおりです。

1. [ガバナンスルールセットを適用する](#apply-a-ruleset)
2. [API Manager でインスタンスの準拠の問題を表示して修正する](#view-api-manager)

## [](#apply-a-ruleset)ガバナンスルールセットを適用する

API インスタンスを管理するには、目的の API にガバナンスルールセットを適用する必要があります。ガバナンスルールセットを適用するには、[Applying Rulesets to Identified APIs](https://docs.mulesoft.com/api-governance/create-profiles)を参照してください。

独自の API 管理標準を適用するカスタムルールセットを作成するには、[Creating Custom Governance Rulesets](https://docs.mulesoft.com/api-governance/create-custom-rulesets)を参照してください。

## [](#view-api-manager)API Manager でインスタンスの準拠の問題を表示して修正する

API インスタンスの準拠状況を表示する手順は、次のとおりです。

1. **\[Anypoint Platform\]**​ > ​**\[API Manager\]**​ に移動します。
2. 準拠状況を表示する API インスタンスの名前をクリックします。
    
    **\[Instance Conformance (インスタンス準拠)\]**​ が ​**\[API Summary (API の概要)\]**​ ペインに表示されます。
3. インスタンスが準拠していない場合は、​**\[Governance Report (ガバナンスレポート)\]**​ ページを選択して、各ルールセットの準拠の詳細を表示します。
4. 各ルールセットで ​**\[View details (詳細を表示)\]**​ をクリックすると、準拠の問題についての詳細が表示されます。

## [](#関連情報)関連情報

- [Instance Conformance](https://docs.mulesoft.com/api-governance/fix-instance-conformance-issues)