---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 33712c556abe1c0c894490613b7554ef5f490f665540a6ca69c0f0a68b13698b
title: Microsoft OneDrive Connector 1.0
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/microsoft-onedrive-connector/1.0/index.md
canonical_url: https://docs.mulesoft.com/jp/microsoft-onedrive-connector/1.0/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5be9ead347e4da32db212157dfe1b65dc400f8680069c497e093c54501437a8c
description: MuleSoft Documentation Site
products:
  - Microsoft OneDrive Connector
release: "1.0"
latest: false
---
# Microsoft OneDrive Connector 1.0

Anypoint Connector for Microsoft OneDrive (OneDrive Connector) により、Microsoft Graph API にアクセスして Microsoft 365、Windows 10、Enterprise Mobility + Security の膨大な量のデータにアクセスするために使用できる統合されたプログラム可能性モデルを提供できます。

互換性と解決された問題に関する情報は、「Microsoft OneDrive Connector リリースノート」を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Microsoft Graph API 1.0
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio (Studio) を使用した Mule アプリケーションの作成

アプリケーションを作成する前に、以下が必要です。

- 対象リソースにアクセスするためのログイン情報
- Anypoint Studio バージョン 7.3.5 以降

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

OneDrive Connector の一般的なユースケースのいくつかを次に挙げます。

- 販売活動
    
    - Salesforce CRM システムを通じて販売契約を獲得したときに、契約を OneDrive にアップロードして、取引デスクと協力して契約を確認します。契約が承認または却下されたときに契約担当者に通知するため、承認タスクを割り当てることができます。
    - 新しい予算案や顧客請求書が生成されたときに、ドキュメントを OneDrive にアップロードして、経理チームと協力して確認します。請求書が承認または却下されたときに請求書担当者に通知するため、タスクを割り当てることができます。
    - 商談が成立したときに、事前定義されたテンプレートに基づいて OneDrive にフォルダー構造を作成します。
- 従業員のオンボーディングとオフボーディング
    
    - 新しい従業員が業務を開始するときに、OneDrive 経由で既存のリソースを共有できます。
    - OneDrive に新しいフォルダーを作成して、新しい従業員がドキュメントをそのフォルダーにアップロードできるように共有します。
    - 従業員が会社を去った後で、使用済みまたはアップロード済みのすべてのドキュメントを移動または削除できます (GDPR)。
- ヘルスケア  
    OneDrive を使用してファイルを共有することで、情報へのアクセスが許可されている部署と機密性の高い患者データを共有し、関係者にアクセスを許可します。

## [](#認証種別)認証種別

OneDrive Connector では、次の認証方法を使用します。

- OAuth 2.0 認証コード許可接続種別。保護されたリソースにアクセスするためにデバイスにインストールされたアプリケーションで使用されます。
- OAuth 2.0 クライアントログイン情報許可。アプリケーションの ID を使用して Web でホストされるリソースにアクセスします。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Microsoft OneDrive Connector リファレンス](https://docs.mulesoft.com/jp/microsoft-onedrive-connector/1.0/microsoft-onedrive-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)