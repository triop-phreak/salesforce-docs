---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e98a2bd26a22b199fc17e3e91d0748f2e70199b04841693283796fe3df3bd53f
title: Google Drive Connector 1.1
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/google-drive-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/jp/google-drive-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 41117c738f266fcacd1af29bf3a58620d067d2ab934b3abdf176194e52f28d03
description: MuleSoft Documentation Site
products:
  - Google Drive Connector
release: "1.1"
latest: true
---
# Google Drive Connector 1.1

Google ドライブ用 Anypoint Connector (Google Drive Connector) を使用すれば、Google ドライブ (ドライブ) とオンプレミスまたはクラウドの他のエンタープライズアプリケーション間でビジネスプロセスを自動化できます。Google Drive Connector を使用すれば、ドライブとの間でプログラムを使用してコンテンツおよび関連情報にアクセスしてアップロードできます。

ドライブを使用すれば、ドキュメント、スライド、画像、オーディオ、動画を含めてすべてのファイルをクラウドに保存し、バックアップできます。クラウドネイティブのアプリケーションとシームレスに統合され、チームは Google ドキュメント、スプレッドシート、スライドなどのアプリケーションを使用して効率的なコラボレーションをリアルタイムで実現できます。

互換性と解決された問題に関する情報は、「Google Drive Connector リリースノート」を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Google ドライブ API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio (Studio) を使用した Mule アプリケーションの作成

アプリケーションを作成する前に、以下が必要です。

- Google ドライブにアクセスするためのログイン情報
- Anypoint Studio バージョン 4.2.1 以降

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

Google ドライブをメッセージング、CRM、ITSM などのエンタープライズ IT ツールと統合して、強力なビジネスプロセスを自動化する。次のことを実現できる可能性があります。

- 販売活動の改善
    
    販売契約を Salesforce CRM システムで受信したときにドライブに自動的にアップロードして取引デスクなどの他のチームと共有してレビューを受けられるように、契約承認プロセスを自動化します。
- チーム間コラボレーションの強化
    
    製品仕様、契約、法的補遺などの新しいコンテンツがドライブ内の特定のフォルダーにアップロードされたときに Slack や Microsoft Teams、およびメールを使用して関連するチームやチームメンバーに自動的に通知します。
- エンタープライズコンテンツの保護
    
    CRM、メール、マーケティングツールなどの他のエンタープライズシステムから適切に保護されたコンテンツをドライブフォルダーに自動的にアップロードします。これにより、ドライブがすべてのコンテンツの 1 つの情報源となるため、IP 漏れが最小限に抑えられます。

## [](#認証種別)認証種別

Google Drive Connector では OAuth 2.0 認証接続種別を使用し、この認証種別では保護されたデータにアクセスするために認証サーバーによって提供されたアクセストークンが使用されます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)