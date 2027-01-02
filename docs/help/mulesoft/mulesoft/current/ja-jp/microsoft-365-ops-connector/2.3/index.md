---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1275f22f7d9aceed6f05f7ada3e44cc533853ac3df036f26beb24452a24ca61b
title: Microsoft Dynamics 365 for Finance and Operations Connector 2.3
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/microsoft-365-ops-connector/2.3/index.md
canonical_url: https://docs.mulesoft.com/jp/microsoft-365-ops-connector/2.3/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e8c6267604aab7c9c5046bc9583145c0887bb0911bfcb2f3dbee5fdc7bd2e2eb
description: MuleSoft Documentation Site
products:
  - Microsoft Dynamics 365 For Finance and Operations Connector
release: "2.3"
latest: false
---
# Microsoft Dynamics 365 for Finance and Operations Connector 2.3

Microsoft Dynamics 365 for Finance and Operations 用 Anypoint Connector (Microsoft Dynamics 365 for Operations Connector) を使用すると、Microsoft Dynamics 365 for Operations Web API とのインテグレーションが可能になります。このコネクタは、Anypoint Studio を使用して設定することできます。このコネクタでは、OAuth 2、またはユーザー名とパスワードを使用した OAuth 2 の接続種別が可能です。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Microsoft Dynamics 365 for Finance and Operations API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素
- グローバル要素
- Anypoint Studio を使用した Mule アプリケーションの作成方法

アプリケーションを作成する前に、Azure Active Directory で管理される Microsoft Dynamics 365 インスタンス (オンラインまたはオンプレミス) へのアクセス権が必要です。

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

このコネクタにより、次の操作を実行できるようになります。

- Microsoft Dynamics 365 for Operations サーバーへのアクセスの認証または認証の取り消しを行う
- Microsoft Dynamics 365 for Operations サーバーに定期的なジョブを作成する
- 複数のエントリを取得する (DataSense クエリ言語を使用した取得を含む)
- 操作を実行する

ユースケースについては、​[「例」](https://docs.mulesoft.com/jp/microsoft-365-ops-connector/2.3/microsoft-365-finance-operations-connector-examples)​を参照してください。

## [](#対象者)対象者

- 新規ユーザー: 以下を参照
    
    - Mule アプリケーションを作成するための​[「Anypoint Studio を使用したコネクタの設定」](https://docs.mulesoft.com/jp/microsoft-365-ops-connector/2.3/microsoft-365-finance-operations-connector-studio)
- [「例」](https://docs.mulesoft.com/jp/microsoft-365-ops-connector/2.3/microsoft-365-finance-operations-connector-examples)​には、コネクタのユースケースの例が用意されています。
- 高度なユーザー: 以下を参照
    
    - [XML と Maven のサポート](https://docs.mulesoft.com/jp/microsoft-365-ops-connector/2.3/microsoft-365-finance-operations-connector-xml-maven)
- [「例」](https://docs.mulesoft.com/jp/microsoft-365-ops-connector/2.3/microsoft-365-finance-operations-connector-examples)​には、コネクタのユースケースが 1 つ以上用意されています。

## [](#接続種別)接続種別

Microsoft Dynamics 365 for Finance and Operations Connector では、ユーザーアカウントをホストするサービスにユーザー認証を委任する OAuth 2.0 接続種別を使用します。

## [](#次のステップ)次のステップ

前提条件を満たし、テンプレートおよびサンプルを試したら、​[Anypoint Studio](https://docs.mulesoft.com/jp/microsoft-365-ops-connector/2.3/microsoft-365-finance-operations-connector-studio)​ でアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Microsoft Dynamics 365 for Finance and Operations Connector リファレンス](https://docs.mulesoft.com/jp/microsoft-365-ops-connector/2.3/microsoft-365-ops-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)