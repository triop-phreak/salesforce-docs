---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1c445ab676eaa91915361a8b56e6649bd1264a525448dfcdfafc56779d750497
title: API 仕様とフラグメントの設計
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-code-builder/des-designing-api-specs.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-code-builder/des-designing-api-specs
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2b1db4af7f19a1a24d5162b036e35d9516b883604b84d61d509544f8baafd8f6
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
# API 仕様とフラグメントの設計

**進行中のベータリリース**​: **クラウド IDE は進行中のベータリリースです**​。ベータ状態での Anypoint Code Builder の使用には、IDE で入手できる、該当するベータサービス契約条件が適用されます。

Anypoint Code Builder を使用して、新しい API 仕様の作成、設計、テスト、および Exchange へのパブリッシュを行います。

API 仕様を設計するプロセスは、次のとおりです。

1. [API 仕様を作成またはインポートしてテストします](https://docs.mulesoft.com/jp/anypoint-code-builder/des-create-api-specs)​。
2. [必要に応じて、フラグメントを作成して仕様に追加します](https://docs.mulesoft.com/jp/anypoint-code-builder/des-create-api-fragments)​。
3. [API 仕様を Exchange にパブリッシュします](https://docs.mulesoft.com/jp/anypoint-code-builder/des-publish-api-spec-to-exchange)​。

ソース管理オプションについては、​[SCM for API Design Projects (API 設計プロジェクトの SCM)](https://docs.mulesoft.com/jp/anypoint-code-builder/start-scm#anypoint-scm)​ を参照してください。

## [](#supported-spec-languages)API 仕様でサポートされる OAS および RAML バージョン

サポートされる OAS および RAML バージョンは、次のとおりです。

- OAS 2.0 (JSON)
- OAS 2.0 (YAML)
- OAS 3.0 (JSON)
- OAS 3.0 (YAML)
- RAML 1.0
- RAML 0.8

サポートされる AsyncAPI バージョンは、次のとおりです。

- AsyncAPI 2.6 (JSON)
- AsyncAPI 2.6 (YAML)

## [](#supported-fragment-languages)API フラグメントでサポートされる仕様言語

API フラグメントを API 仕様内に作成するか、含めるか、参照します。

API フラグメントでサポートされる API 仕様言語と構文は、次のとおりです。

- OAS 3.0
    
    - YAML
    - JSON
- RAML 1.0
    
    これらの種別の詳細は、RAML 1.0 仕様を参照してください。
    
    - 特性
    - リソース
    - ライブラリ
    - データ型
    - ユーザードキュメント
    - 例
- JSON スキーマ
- Avro 1.9.0 スキーマ

## [](#resource-reqs)デスクトップ IDE の最小リソース要件

API 仕様を解析するときに、デスクトップ IDE はコンピューターのリソースに依存します。問題を回避するには、コンピューターに次の最小リソースがあることを確認します。

Unresolved include directive in modules/ROOT/pages/des-designing-api-specs.adoc - include::anypoint-code-builder::partial$acb-api-design.adoc\[\]

## [](#best-practices)ベストプラクティス

一般的な問題を回避するには、次のガイドラインに従います。

Unresolved include directive in modules/ROOT/pages/des-designing-api-specs.adoc - include::anypoint-code-builder::partial$acb-api-design.adoc\[\]

\+ このベストプラクティスは、クラウド IDE にのみ適用されます。

- OAS または RAML API 仕様を設計する前に、​[OAS 仕様のベストプラクティス](#apid-best-practices-oas)​または​[RAML 仕様のベストプラクティス](#apid-best-practices-raml)​を確認します。

### [](#apid-best-practices-oas)OAS 仕様のベストプラクティス

Unresolved include directive in modules/ROOT/pages/des-designing-api-specs.adoc - include::anypoint-code-builder::partial$acb-api-design.adoc\[\]

### [](#apid-best-practices-raml)RAML 仕様のベストプラクティス

Unresolved include directive in modules/ROOT/pages/des-designing-api-specs.adoc - include::anypoint-code-builder::partial$acb-api-design.adoc\[\]

## [](#anypoint-scm)API 設計プロジェクトのソース制御

Unresolved include directive in modules/ROOT/pages/des-designing-api-specs.adoc - include::anypoint-code-builder::partial$acb-reusable-steps.adoc\[\] API 設計プロジェクトのソース制御オプションは、プロジェクトの作成方法とタイミングによって異なります。

- 2024 年 2 月リリース以降、Anypoint Code Builder で ​**\[Design an API (API を設計)\]**​ (​[「新しい API 仕様プロジェクトを作成する」](https://docs.mulesoft.com/anypoint-code-builder/des-create-api-specs#design-new-api-spec)​を参照) またはコマンド ​`MuleSoft: Design an API`​ を使用して最初から作成した設計プロジェクトでは、MuleSoft VCS を使用して変更を保存および同期しなくなります。
- [Design Center から Anypoint Code Builder にインポート](https://docs.mulesoft.com/anypoint-code-builder/des-create-api-specs#import-spec)​されたか、2024 年 2 月リリースより前に Anypoint Code Builder で作成された API 設計プロジェクトは、MuleSoft VCS に自動的に接続され、対応する設計プロジェクトと同期できるようになります。
    
    独自のリモートリポジトリを使用する場合は、GitHub を使用することもできます。MuleSoft VCS のプロジェクトと同期せずに API プロジェクトを GitHub のリポジトリに保存するには、​[「プロジェクトファイルを別のリポジトリにパブリッシュする」](https://docs.mulesoft.com/anypoint-code-builder/start-scm#add-extra-repo)​を参照してください。

Unresolved include directive in modules/ROOT/pages/des-designing-api-specs.adoc - include::anypoint-code-builder::partial$acb-reusable-steps.adoc\[\]