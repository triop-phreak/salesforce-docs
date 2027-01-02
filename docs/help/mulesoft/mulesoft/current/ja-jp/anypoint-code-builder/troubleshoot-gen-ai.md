---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 530954f22d8447113e61c4a02c098cb127b823bacaa44cd239cb1d9c273eb6d2
title: Anypoint Code Builder の生成 AI のトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-code-builder/troubleshoot-gen-ai.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-code-builder/troubleshoot-gen-ai
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 486ace5efd8fa22f1b8cb1eebfb83d229ef426121f63c46595b8b3d29e14beca
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
# Anypoint Code Builder の生成 AI のトラブルシューティング

Anypoint Code Builder の生成 AI を使用するときに、次のエラーが発生する可能性があります。

## [](#生成-ai-機能を使用するときに予期しないクエリ結果になる)生成 AI 機能を使用するときに予期しないクエリ結果になる

エージェントによって返された結果が希望どおりでない場合は、エージェントが ​[API 仕様を設計](https://docs.mulesoft.com/jp/anypoint-code-builder/api-ai-create-spec#design-spec-ai)​するために必要な情報がメッセージに含まれていることを確認します。API 仕様の設計ガイダンスで提供されている詳細 (省略可能) も追加することを検討してください。

## [](#アクセスエラーのトラブルシューティング)アクセスエラーのトラブルシューティング

生成 AI にアクセスできない場合は、Anypoint Platform 組織のシステム管理者にお問い合わせください。組織のシステム管理者の場合、次の考慮事項を確認してください。

- 契約条件に同意し、組織で ​[Einstein for Anypoint Code Builder を有効化](#access-management::enabling-einstein.adoc)​している。
- 要求のために接続している Salesforce 組織で生成 AI が有効化されている。詳細は、 [「Einstein 生成 AI の設定」](https://help.salesforce.com/s/articleView?id=sf.generative_ai_enable.htm)​を参照してください。
- 要求のために接続している Salesforce 組織で Anypoint Platform 組織との​[テナント関係が確立](#access-management::trusted-salesforce-org.adoc)​され、接続が有効化されている。
- 要求のために接続している Salesforce 組織が有効である。たとえば、期限切れになっていないか、無効になっていないことを確認します。

## [](#anypoint-platform-認証エラーのトラブルシューティング)Anypoint Platform 認証エラーのトラブルシューティング

認証エラーが発生した場合は、Anypoint Platform 組織のシステム管理者にお問い合わせください。組織のシステム管理者の場合、次の点を確認してください。

- ユーザーに Anypoint Platform アクセス管理で割り当てられた​**「Mule Developer Generative AI User (Mule 開発者生成 AI ユーザー)」**​権限がある。
- 組織で ​[Einstein を有効化](#access-management::enabling-einstein.adoc)​するための契約条件に同意している。
- Anypoint Platform 組織が最新の状態でアクティブである。

## [](#eu-クラウドユーザーのデスクトップ-ide-に生成-ai-が表示されない)EU クラウドユーザーのデスクトップ IDE に生成 AI が表示されない

EU クラウドの Anypoint Platform アカウントにサインインしており、生成 AI が UI に表示されない場合は、次の点を確認してください。

- [「デスクトップ IDE を EU クラウドまたは US クラウドに設定する」](https://docs.mulesoft.com/jp/anypoint-code-builder/start-acb#change-clouds)​の手順を完了している。
- Anypoint Code Builder アプリケーションを使用して Anypoint Platform にサインインしている。
- [必要な権限を持っている](https://docs.mulesoft.com/jp/anypoint-code-builder/api-ai-create-spec#before-you-begin)​。

## [](#チャットの可用性のトラブルシューティング)チャットの可用性のトラブルシューティング

生成 AI では、パネルを開いたときに、サポートされているファイルがエディターで開かれている必要があります。この条件が満たされていない場合、次のいずれかのメッセージが表示される可能性があります。

1. 「To start a new chat for API, open a compatible API specification. (API の新しいチャットを開始するには、互換性のある API 仕様を開いてください。)」  
    このメッセージは、API プロジェクト内でアクティブなファイルが API 仕様ではないか、サポートされていない形式で記述されている場合に表示されます。 この問題を解決するには、RAML 1.0 または OAS 3.0 形式の API 仕様ファイルを開きます。
2. 「To start a new chat for Flow, open an integration project. (フローの新しいチャットを開始するには、インテグレーションプロジェクトを開いてください。)」  
    このメッセージは、API プロジェクトまたはインテグレーションプロジェクト内で .xml ファイルが選択されていない場合に表示されます。 これを修正するには、インテグレーションプロジェクトの一部である .xml ファイルを開きます。

インテグレーションプロジェクト内で API 仕様を開いている場合、パネルは表示されますが、API を生成することはできません。 この場合、フローを生成するために使用できるのは生成 AI のみです。API を生成するには、API プロジェクトに切り替えて、サポートされている API 仕様ファイルを開きます。

開いているファイルが OpenAPI 2.0 またはその他のサポートされていない形式である場合、生成 AI は使用できません。代わりに、RAML 1.0 または OAS 3.0 を使用するファイルを開きます。

生成 AI は、パネルが開かれたときにフォーカスされていたファイルに基づいて出力形式を決定します。RAML 1.0 ファイルがアクティブな場合、生成されるコンテンツは RAML 1.0 になります。OAS 3.0 ファイルがアクティブな場合、生成されるコンテンツは OAS 3.0 になります。

## [](#関連情報)関連情報

- [access-management::trusted-salesforce-org.adoc](#access-management::trusted-salesforce-org.adoc)
- [access-management::enabling-einstein.adoc](#access-management::enabling-einstein.adoc)
- [IDE から Anypoint Platform へのログイン](https://docs.mulesoft.com/jp/anypoint-code-builder/start-acb#log-in-to-anypoint-platform-from-the-ide)
- [Anypoint Code Builder 権限](https://docs.mulesoft.com/jp/access-management/permissions-by-product#anypoint-code-builder)