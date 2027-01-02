---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d01a83b9940e0187987667438eb9a115223f684ff42e5df8ffe61283a977ec4d
title: API カタログ CLI を使用した API の自動カタログ化
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/exchange/apicat-about-api-catalog-cli.md
canonical_url: https://docs.mulesoft.com/jp/exchange/apicat-about-api-catalog-cli
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 81577c4f69495818785c157b83225a378a8a669659a025a8b63fa6fb2f4132be
description: MuleSoft Documentation Site
products:
  - Exchange
latest: true
---
# API カタログ CLI を使用した API の自動カタログ化

API カタログ CLI を使用すると、自動化プロセスの一部として、API 定義、ドキュメントファイル、および関連するメタデータを検出してカタログ化できます。CI/CD パイプラインやカスタムスクリプトなどの自動化ツールにアセットのパブリッシュコマンドを組み込んで、Exchange への API アセットのパブリッシュを自動的にトリガーできます。API カタログ CLI は、CI/CD ツールとランタイム環境に依存しません。

API カタログ CLI では、次の作業を行うことができます。

- プロジェクトディレクトリ構造内のすべての API を特定し、API を Exchange にパブリッシュするために使用する​[記述子ファイル](#apicat-descriptor-file)​を作成する。
- すべての新規および変更された API を特定し、記述子ファイルを継続的に更新する。
- 分岐やタグなどの条件に基づいて、パブリッシュを​[条件に応じてトリガー](#apicat-trigger-cond)​する。
- 分岐やタグなどの条件に基づいて、​[アセットバージョン戦略を条件に応じて設定](#apicat-version-strategy-cond)​する。
- コマンドプロンプトでコマンドを実行するか、CI/CD パイプラインまたはカスタムスクリプトの一部としてコマンドを実行することで、記述子ファイルに記述されている API をパブリッシュする。

## [](#サポート対象-api)サポート対象 API

API カタログ CLI では、以下がサポートされます。

1. イベント駆動型 API (AsyncAPI 2.0 JSON および AsyncAPI 2.0 YAML 形式)
2. REST API (OAS 2.0 JSON、OAS 2.0 YAML、OAS 3.0 JSON、OAS 3.0 YAML、RAML 0.8、および RAML 1.0 形式)

## [](#api-カタログ-cli-の概念)API カタログ CLI の概念

API カタログ CLI を使用する前に、次の概念を確認してください。

### [](#apicat-descriptor-file)記述子ファイル

記述子ファイルには、Exchange がディレクトリとそのサブディレクトリ構造内の一連の API をカタログ化するために必要なメタデータが含まれています。このファイルのスキーマは、API カタログ CLI に固有のメタデータをサポートし、​`exchange.json`​ ファイルのインラインまたは参照メタデータを含めることができます。

### [](#apicat-trigger-cond)トリガー条件

トリガー条件は記述子ファイルで設定され、​`--trigger-criteria`​ フラグを使用した API カタログ CLI の ​`publish-assets`​ コマンドの実行中に、自動パブリッシュプロセスがパブリッシュする API を判断できるようにします。

### [](#apicat-version-strategy-cond)バージョン戦略条件

バージョン戦略条件は記述子ファイルで設定され、​`--version-strategy-criteria`​ フラグを使用した API カタログ CLI の ​`publish-assets`​ コマンドの実行中に、自動パブリッシュプロセスが API のバージョン戦略を判断できるようにします。

## [](#関連情報)関連情報

- [API カタログ CLI の入門](https://docs.mulesoft.com/jp/exchange/apicat-get-started)
- [CLI を使用した記述子ファイルの作成または更新](https://docs.mulesoft.com/jp/exchange/apicat-create-descriptor-file-cli)
- [アセットのパブリッシュ](https://docs.mulesoft.com/jp/exchange/about-sharing-assets)