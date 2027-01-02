---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 069d3ff419769ccf503ea01fb74ce66ae3df4d2a831005c5facc40886b62b3c7
title: Okta での SMART on FHIR
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/healthcare/2.21/smart-fhir-okta.md
canonical_url: https://docs.mulesoft.com/jp/healthcare/2.21/smart-fhir-okta
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b99c988e23b7d0967dbc77021436f9591a1ccdf58a1ce469e5b636d9820e2ad2
description: MuleSoft Documentation Site
products:
  - Healthcare
release: "2.21"
latest: false
---
# Okta での SMART on FHIR

Anypoint Platform で Okta を ID プロバイダーとして使用して SMART on FHIR の参照実装を設定する方法を一通り説明する [Okta の SMART on FHIR - 実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-okta-smartfhir/)​アセットを参照してください。

**S**​ubstitutable ​**M**​edical ​**A**​pplications and ​**R**​eusable ​**T**​echnology (SMART) は、通常は EHR に組み込まれているが、スタンドアロンのスマートフォンアプリケーションとして機能することもできる Web/モバイルアプリケーションです。SMART on FHIR では、ヘルスアプリケーションのセキュリティおよびデータ要件に対する一貫したアプローチが提供されます。また、安全にデータへのアクセスを要求したり、データを受信したり、データを使用したりするためのワークフローも提供されます。

SMART on FHIR では、次の 3 つの主要な側面に対応します。

- さまざまなカテゴリの範囲で OpenID Connect ID 管理プロトコルを使用する ID およびアクセス管理
    
    - 臨床データ (例: `patient/Observation.read`​)
    - コンテキストデータ (例: `launch/patient`​)
    - ID データ (例: `openid fhirUser`​)
- FHIR ベース API を使用したデータへのアクセス
- さまざまなユースケースのワークフローの起動
    
    - スタンドアロンで起動する患者アプリケーション
    - EHR ポータルから起動する患者アプリケーション
    - スタンドアロンで起動する提供者アプリケーション
    - EHR ポータルから起動する提供者アプリケーション

Anypoint Platform では、次の方法で SMART on FHIR がサポートされています。

- ID およびアクセス管理
    
    - ID 管理のためのサードパーティ [OIDC クライアントプロバイダー](https://docs.mulesoft.com/access-management/configure-client-management-openid-task)​ (Okta など) のプロビジョニング
    - 標準 [OpenID Connect トークン適用ポリシー](https://docs.mulesoft.com/api-manager/2.x/policy-openid-connect)
    - カスタムポリシーの​`認証`​オブジェクトでの OAuth プロバイダー情報の利用
- FHIR ベース API を使用したデータへのアクセス
    
    - MuleSoft Accelerator for Healthcare で FHIR R4 仕様をすべての FHIR リソースに提供する
    - 標準 [クロスオリジンリソース共有 (CORS) ポリシー](https://docs.mulesoft.com/api-manager/2.x/cors-policy)​でクロスオリジンデータ交換を有効にする。

## [](#関連情報)関連情報

- [前提条件](https://docs.mulesoft.com/jp/healthcare/2.21/prerequisites)
- [MuleSoft Accelerator for Healthcare](https://docs.mulesoft.com/jp/healthcare/2.21/)