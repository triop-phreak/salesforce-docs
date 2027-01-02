---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 39ffce9be9c5e81decc6e80e5e22f2521a2faa89fb42830b9da0a4fb18aba89a
title: Veeva Vault Connector 1.2
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/veevavault-connector/1.2/index.md
canonical_url: https://docs.mulesoft.com/jp/veevavault-connector/1.2/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 37d1833bd3b9fd0e5f4b81f4be8afd53e50604aa4ef30e03a11d9e12ab332138
description: MuleSoft Documentation Site
products:
  - Veeva Vault Connector
release: "1.2"
latest: false
---
# Veeva Vault Connector 1.2

Veeva Vault 用 Anypoint Connector (Veeva Vault Connector) を使用すると、Veeva Vault REST API を使用して Mule フローを Veeva Vault プラットフォームに接続できます。

互換性と解決された問題に関する情報は、​[「Veeva Vault Connector リリースノート」](https://docs.mulesoft.com/jp/release-notes/connector/veeva-vault-release-notes-mule-4)​を参照してください。

設定する操作に応じて、このコネクタは [Veeva Vault REST API、Bulk API、ストリーミング API](https://developer.veevavault.com/api/19.1/#authentication)​ と連動します。各 API コールは JSON または CSV 要求を使用して、HTTPS 接続経由で JSON 入力ストリーム応答を返します。必要なすべてのリクエストヘッダー、エラー処理、および HTTPS 接続設定は、コネクタに組み込まれています。

Mule アプリケーションで Veeva Vault Connector をアウトバウンドコネクタとして使用して、次の Veeva Vault オブジェクトに対する CRUD (create、retrieve、update、delete) 操作、クエリ操作、エクスポート操作、および Spark Validator 操作を実行できます。

- ドキュメント  
    作成、取得、更新、削除、エクスポート
- ドキュメントレンディション  
    作成、取得、削除
- Vault Object (Vault オブジェクト)  
    作成、取得、更新、削除
- 選択リスト: 取得
- 監査履歴: 取得
- Query  
    ドキュメント、Vault オブジェクト、ワークフローに対してクエリを実行するための VQL クエリ
- Spark validator (Spark Validator)  
    Veeva Vault からトリガーされた署名付き Spark メッセージの検証と確認を行います
- Invoke Rest API  
    特定のコネクタ操作が存在しない場合に、 [Veeva Vault Rest APIs (Veeva Vault Rest API)](https://developer.veevavault.com/api/20.1/#documents)​ を呼び出す操作。 [API レート制限](https://developer.veevavault.com/docs/#api-rate-limits)​を超過しないように、REST API を個別に使用するのではなく、可能な限り一括で使用してください。

基本認証とログイン情報を使用して Veeva Vault インスタンスに接続し、操作を実行するように Veeva Vault Connector を設定できます。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Veeva Vault
- [Vault クエリ言語 (VQL)](https://developer.veevavault.com/vql/#introduction-to-vault-queries)
- 概念、Mule フローの要素、グローバル要素を含め、Mule Runtime Engine (Mule)。
- Anypoint Connector
- Anypoint Studio

アプリケーションを作成する前に、次の作業を行う必要があります。

- Anypoint Platform アカウントを用意する。
- Veeva Vaul 対象リソースにアクセスするための Veeva Vaul アカウントを用意する。
- Anypoint Studio を使用した Mule アプリケーションの作成方法を理解する

## [](#対象者)対象者

- 初心者ユーザー  
    Mule アプリケーションを作成するには、​[「Studio 設定」](https://docs.mulesoft.com/jp/veevavault-connector/1.2/veevavault-connector-studio)​を参照してください。  
    [「追加設定情報」](https://docs.mulesoft.com/jp/veevavault-connector/1.2/veevavault-connector-config-topics)​トピックは Veeva Vault Connector の理解を深めるために役立ちます。  
    [「例」](https://docs.mulesoft.com/jp/veevavault-connector/1.2/veevavault-connector-examples)​トピックには、コネクタを使用するための 1 つ以上のユースケースがあります。
- パワーユーザー  
    [「XML と Maven のサポート」](https://docs.mulesoft.com/jp/veevavault-connector/1.2/veevavault-connector-xml-maven)​、​[「追加設定情報」](https://docs.mulesoft.com/jp/veevavault-connector/1.2/veevavault-connector-config-topics)​、および​[「例」](https://docs.mulesoft.com/jp/veevavault-connector/1.2/veevavault-connector-examples)​トピックを参照してください。

## [](#exchange-のテンプレートと例の使用)Exchange のテンプレートと例の使用

[Anypoint Exchange](https://www.mulesoft.com/exchange/)​ は、アプリケーションのスタートポイントとして使用できるテンプレートと、完全なソリューションを具体的に示した例を提供しています。

Veeva Vault Connector で使用可能なテンプレートは次のとおりです。

- [ファイルシステムから Veeva Vault](https://anypoint.mulesoft.com/exchange/org.mule.examples/filesystem-to-veeva-vault-template/)
- [Veeva Vault からファイルシステム](https://anypoint.mulesoft.com/exchange/org.mule.examples/veevavault-connector-project-templates/)
- [Spark メッセージのエンドツーエンドソリューション](https://anypoint.mulesoft.com/exchange/org.mule.examples/spark-message-solution-template/)

## [](#次のステップ)次のステップ

前提条件を満たし、テンプレートおよびサンプルを試したら、​[Anypoint Studio](https://docs.mulesoft.com/jp/veevavault-connector/1.2/veevavault-connector-studio)​ でアプリケーションを作成できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Veeva Vault Connector](https://www.mulesoft.com/exchange/?search=veevavault&type=connector)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)