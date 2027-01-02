---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ab59dba6b65f1a59c0b6a072f1feccbaf2ade9a285758e6d2bb6fa1be60c0226
title: Veeva Vault Connector 1.5
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/veevavault-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/jp/veevavault-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3b3d99fb2970cc33e5b130b9506f22b4fada33a8372a630d821cf192e133d9e7
description: MuleSoft Documentation Site
products:
  - Veeva Vault Connector
release: "1.5"
latest: true
---
# Veeva Vault Connector 1.5

Veeva Vault 用 Anypoint Connector (Veeva Vault Connector) を使用すると、Veeva Vault REST API を使用して Mule フローを Veeva Vault プラットフォームに接続できます。

設定する操作に応じて、このコネクタは [Vault REST、Bulk API、ストリーミング API](https://developer.veevavault.com/api/19.1/#authentication)​ と連動します。各 API コールは JSON 要求または CSV 要求を使用して、HTTPS 接続経由で JSON 入力ストリーム応答を返します。必要なすべてのリクエストヘッダー、エラー処理、および HTTPS 接続設定は、コネクタに組み込まれています。

互換性と解決された問題に関する情報は、「Veeva Vault Connector リリースノート」を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Veeva Vault
- [Vault クエリ言語 (VQL)](https://developer.veevavault.com/vql/#introduction-to-vault-queries)
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio を使用した Mule アプリケーションの作成方法

アプリケーションを作成する前に、以下が必要です。

- Veeva Vault の対象リソースにアクセスするためのログイン情報
- Anypoint Platform
- Anypoint Studio バージョン 7.3.5 以降

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

Mule アプリケーションで Veeva Vault Connector をアウトバウンドコネクタとして使用して、次の Veeva Vault オブジェクトに対する CRUD (create、retrieve、update、delete) 操作、クエリ操作、エクスポート操作、および Spark Validator 操作を実行できます。

- ドキュメント  
    作成、取得、更新、削除、エクスポート
- ドキュメントレンディション  
    作成、取得、削除
- Vault Object (Vault オブジェクト)  
    作成、取得、更新、削除
- 選択リスト  
    Retrieve
- 監査履歴  
    Retrieve
- Query  
    VQL クエリを使用して、ドキュメント、Vault オブジェクト、ワークフローを照会します。
- Spark validator  
    Veeva Vault からトリガーされた署名付き Spark メッセージの検証と確認を行います。
- Invoke Rest API  
    特定のコネクタ操作が存在しない場合に、 [Veeva Vault Rest API](https://developer.veevavault.com/api/20.1/#documents)​ を呼び出します。 [API レート制限](https://developer.veevavault.com/docs/#api-rate-limits)​を超過しないように、API を個別に使用するのではなく、一括で使用してください。

## [](#接続種別)接続種別

Veeva Vault 接続では、ログイン情報を使用して Veeva Vault インスタンスに接続し、操作を実行する基本認証種別を使用します。

認証種別の設定についての詳細は、​[「コネクタのグローバル要素の設定」](https://docs.mulesoft.com/jp/veevavault-connector/latest/veevavault-connector-studio#configure-global-element)​を参照してください。

## [](#exchange-テンプレートおよび例)Exchange テンプレートおよび例

[Anypoint Exchange](https://www.mulesoft.com/exchange/)​ は、アプリケーションのスタートポイントとして使用できるテンプレートと、完全なソリューションを具体的に示した例を提供しています。

Veeva Vault Connector で使用可能なテンプレートは次のとおりです。

- [File System to Veeva Vault](https://anypoint.mulesoft.com/exchange/org.mule.examples/filesystem-to-veeva-vault-template/)
- [Veeva Vault からファイルシステム](https://anypoint.mulesoft.com/exchange/org.mule.examples/veevavault-connector-project-templates/)
- [Spark メッセージのエンドツーエンドソリューション](https://anypoint.mulesoft.com/exchange/org.mule.examples/spark-message-solution-template/)

## [](#次のステップ)次のステップ

前提条件を満たしたら、​[Anypoint Studio](https://docs.mulesoft.com/jp/veevavault-connector/latest/veevavault-connector-studio)​ でアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Veeva Vault Connector リファレンス](https://docs.mulesoft.com/jp/veevavault-connector/latest/veevavault-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)