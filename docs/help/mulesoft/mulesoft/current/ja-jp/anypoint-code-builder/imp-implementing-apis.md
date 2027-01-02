---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ace02354d691dfffe5aac39fdf6527a1171ee213f830b9a43eb0ffdd5443280a
title: API の実装
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-code-builder/imp-implementing-apis.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-code-builder/imp-implementing-apis
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 742f91d07d555ce0b53b075c69cb72b4b30f3a5be328731962d101ae5332f162
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
# API の実装

**進行中のベータリリース**​: **クラウド IDE は進行中のベータリリースです**​。ベータ状態での Anypoint Code Builder の使用には、IDE で入手できる、該当するベータサービス契約条件が適用されます。

Anypoint Code Builder を使用して API 実装を開始するには、Mule アプリケーション内で実装および統合するインターフェースに API 仕様をインポートしてスキャフォールディングします。

Anypoint Code Builder では、Exchange の OAS または JSON スキーマフラグメント連動関係を参照する API を​_除き_​、OAS API、RAML API、AsyncAPI、および GraphQL API の自動スキャフォールディングがサポートされます。

Anypoint Code Builder を使用して API を実装する方法は、次のとおりです。

- [Exchange の仕様から API をスキャフォールディング](https://docs.mulesoft.com/jp/anypoint-code-builder/imp-implement-api-specs#scaffold-new-integration)​して、新しい実装プロジェクトを作成します。
- Exchange から ​[API 仕様をインポート](https://docs.mulesoft.com/jp/anypoint-code-builder/imp-implement-api-specs#import-spec-into-project)​して、既存のインテグレーションプロジェクトに API をスキャフォールディングします。
- 最初に API を Anypoint Exchange にパブリッシュすることなく、実装プロジェクトに ​[API をスキャフォールディング](https://docs.mulesoft.com/jp/anypoint-code-builder/imp-implement-local-apis)​します。これにより、反復的な設計と実装を行うことができます。

API 仕様をインターフェースにスキャフォールディングしたら、​[インテグレーションの開発](https://docs.mulesoft.com/jp/anypoint-code-builder/int-developing-integrations). To understand how an integration project can implement an API specification, see the tutorial [American Flights API 仕様の実装](https://docs.mulesoft.com/jp/anypoint-code-builder/tut-af-implement-am-flights-api)​ の説明に従って Mule アプリケーションを開発、テスト、デプロイすることができます。

## [](#実装プロジェクトのソース制御)実装プロジェクトのソース制御

Unresolved include directive in modules/ROOT/pages/imp-implementing-apis.adoc - include::anypoint-code-builder::partial$acb-reusable-steps.adoc\[\] Unresolved include directive in modules/ROOT/pages/imp-implementing-apis.adoc - include::anypoint-code-builder::partial$acb-reusable-steps.adoc\[\]