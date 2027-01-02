---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b2e146814d102eaddde93fd127680c56dd563f93b05f2128d19c2931d298183f
title: SAP SuccessFactors Connector 5.0
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/sap-successfactors-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/jp/sap-successfactors-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fc188899b036f914e59f5e67af613dee1f82c6301981c89dbc09f6029b52f1b6
description: MuleSoft Documentation Site
products:
  - SAP SuccessFactors Connector
release: "5.0"
latest: true
---
# SAP SuccessFactors Connector 5.0

SAP SuccessFactors 用 Anypoint Connector (SuccessFactors Connector) では、SuccessFactors によって公開されている OData API を使用してエンティティをクエリ、作成、更新、削除できます。

このコネクタでは、次の操作を実行できます。

- エンティティを作成、更新、削除する
- ID で 1 つのエンティティを取得したり、複数のエンティティを照会したりする

互換性と解決された問題に関する情報は、「SAP SuccessFactors Connector リリースノート」を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- SAP SuccessFactors OData API
- Mule Runtime Engine (Mule)
- Anypoint Connector
- Anypoint Studio の基礎

アプリケーションを作成する前に、以下が必要です。

- SuccessFactors 開発者アカウントにアクセスするためのログイン情報
- 有効な SAP SuccessFactors インスタンス
- MuleSoft Enterprise ライセンス
- Anypoint Studio 7.17 以降へのアクセス権

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

SuccessFactors Connector の一般的なユースケースのいくつかを次に挙げます。

- SuccessFactors でエンティティを作成および削除する
- ID でエンティティを取得する
- 指定された種別のエンティティに対してクエリを実行する

例については、​[「例」](https://docs.mulesoft.com/jp/sap-successfactors-connector/latest/sap-successfactors-connector-examples)​を参照してください。

## [](#対象者)対象者

- 新規ユーザー: 以下を参照
    
    - Mule アプリケーションを作成するための​[「Anypoint Studio を使用したコネクタの設定」](https://docs.mulesoft.com/jp/sap-successfactors-connector/latest/sap-successfactors-connector-studio)
    - [追加の設定情報](https://docs.mulesoft.com/jp/sap-successfactors-connector/latest/sap-successfactors-connector-config-topics) (コネクタの理解を深めるため)
    - [「例」](https://docs.mulesoft.com/jp/sap-successfactors-connector/latest/sap-successfactors-connector-examples)​には、コネクタのユースケースが 1 つ以上用意されています。
- 高度なユーザー: 以下を参照
    
    - [XML と Maven のサポート](https://docs.mulesoft.com/jp/sap-successfactors-connector/latest/sap-successfactors-connector-xml-maven)
    - [「追加設定情報」](https://docs.mulesoft.com/jp/sap-successfactors-connector/latest/sap-successfactors-connector-config-topics)​は、コネクタの理解を深めるのに役立ちます。
    - [「例」](https://docs.mulesoft.com/jp/sap-successfactors-connector/latest/sap-successfactors-connector-examples)​には、コネクタのユースケースが 1 つ以上用意されています。

アップグレードについての詳細は、​[「SAP SuccessFactors Connector のアップグレードおよび移行」](https://docs.mulesoft.com/jp/sap-successfactors-connector/latest/sap-successfactors-connector-upgrade-migrate)​を参照してください。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [SAP SuccessFactors Connector リファレンス](https://docs.mulesoft.com/jp/sap-successfactors-connector/latest/sap-successfactors-connector-reference)
- [SuccessFactors HCM スイートのヘルプ](https://help.sap.com/viewer/p/SAP_SUCCESSFACTORS_HCM_SUITE)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)