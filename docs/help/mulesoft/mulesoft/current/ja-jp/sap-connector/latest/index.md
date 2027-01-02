---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b4fd334b2ff2b09728243a89c42a09513b923899882302d627e75aa4803bea8f
title: SAP Connector 5.9
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/sap-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/jp/sap-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a97782d1ab7078bbb2d27737b4d75781b4309a689b246ea30bc441dd66f09b61
description: MuleSoft Documentation Site
products:
  - SAP Connector
release: "5.9"
latest: true
---
# SAP Connector 5.9

SAP 用 Anypoint Connector (SAP Connector) を使用すると、SAP NetWeaver に基づいてデータを外部システムと統合できます。

このコネクタを使用するには、個別のライセンスが必要です。このコネクタを評価したり、本番環境で使用したりするには、MuleSoft にお問い合わせください。

Mule Runtime Engine (Mule) では、SAP Java Connector (JCo) ライブラリを利用する SAP 用 Anypoint Connector を介した SAP インテグレーションがサポートされます。SAP JCo により、SAP バックエンドシステムと Java アプリケーション間の通信が促進されます。Java プログラムは、SAP システムに接続して、Remote Function Module を起動できるようになります。また、オブジェクト型が異なっていても IDoc (SAP 中間ドキュメント) を解析できるようになります。SAP 設定では、インバウンド通信とアウトバウンド通信の両方がサポートされます。

SAP JCo ライブラリを使用すると、Mule アプリケーションで次のことができます。

- 次の種別の RFC プロトコルを介して BAPI 関数を実行する。
    
    - Synchronous Remote Function Call RFC (sRFC)
    - Asynchronous Remote Function Call RFC (aRFC)
- sRFC および aRFC を介して BAPI としてコールされる JCo サーバーとして動作する。
- tRFC および qRFC を介して IDoc を送信する。
- tRFC および qRFC を介して IDoc を受信する。
- SAP オブジェクト (BAPI および IDoc では JCo 関数) と XML 間の変換を行う。

SAP の頭字語については、​[「SAP 用語」](https://docs.mulesoft.com/jp/sap-connector/latest/sap-connector-terminology)​を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- SAP Connector の API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio (Studio) を使用した Mule アプリケーションの作成

アプリケーションを作成する前に、以下が必要です。

- SAP の対象リソースにアクセスするためのログイン情報
- IDoc、JCO、JCO Native 用の SAP ライブラリ
    
    これらのライブラリをダウンロードするには、SAP の Web サイトに移動します。Studio 7 では、変換することなくライブラリ形式を直接使用できます。コネクタとの互換性があるライブラリを確認するには、​[「SAP Connector Release Notes (SAP Connector リリースノート)」](https://docs.mulesoft.com/jp/release-notes/connector/sap-connector-release-notes-mule-4)​を参照してください。
- 必要な RFC、BAPI、および IDoc を使用できるロールまたはプロファイルを持つサービスユーザー。
- SAP ビジネスコンテキスト (特に SAP R/3 ビジネススイート) の実践的な知識
- 管理的な観点からの SAP NetWeaver プラットフォームの基本的な理解
- ABAP 言語の知識
- 必要な SAP ライブラリをダウンロードするための SAP ID
- NetWeaver アプリケーションサーバー (NWAS) に接続するための RFC プロトコルの使用  
    [ECC](http://www.cipherbsc.com/solutions/sap-erp-central-component-erp-ecc/)​ および [CRM](https://help.sap.com/viewer/p/SAP_CUSTOMER_RELATIONSHIP_MANAGEMENT)​ は、他の SAP ソリューションと同様に NWAS 上で実行されるため、コネクタを使用するユーザーはこれらのシステムにアクセスできます。
- Anypoint Studio を使用した Mule アプリケーションの作成方法に関する知識

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

SAP Connector の一般的なユースケースを次に挙げます。

- **エンタープライズリソースの統一されたビュー**
    
    財務会計、資材管理、販売と流通、顧客サービスのビジネスでデジタル情報のリアルタイムインテグレーションを有効にして、コアビジネスプロセスを最適化するデータ主導の意思決定を行います。
- **データ同期**
    
    SAP データを Salesforce、Workday、Marketo などのビジネスアプリケーションと同期します。たとえば、SAP の多数のアカウントを Salesforce に移行したり、SAP の組織の変更をリアルタイムに Workday にブロードキャストしたりできます。
- **販売注文の自動化**
    
    SAP ERP と CRM (Salesforce など) 間の販売注文プロセスを自動化します。
- **BAPI のサポート**
    
    BAPI の検出、BAPI/RFM 対応の関数モジュールの照会、BAPI 関数の実行などを行います。
- **IDoc インテグレーション**
    
    SAP の IDoc の送受信、IDoc のインポート、SAP オブジェクトと XML の変換を行います。

これらのユースケースの例については、​[「SAP Connector の例」](https://docs.mulesoft.com/jp/sap-connector/latest/sap-connector-examples)​を参照してください。

## [](#認証種別)認証種別

SAP Connector 接続では、次の認証種別を使用します。

- Certificate (証明書)
    
    X509 証明書を使用してユーザーを認証する接続プロバイダー。
- Kerberos
    
    Kerberos プロトコルを実装してユーザーを認証および承認する接続プロバイダー。
- Simple Connection Provider
    
    ユーザー名とパスワードを使用して接続する接続プロバイダー。

## [](#exchange-テンプレートおよび例)Exchange テンプレートおよび例

[Anypoint Exchange](https://www.mulesoft.com/exchange/)​ は、アプリケーションのスタートポイントとして使用できるテンプレートと、完全なソリューションを具体的に示した例を提供しています。

- **一般:**​ [「Account System API - SAP Implementation Template (アカウントシステム API - SAP 実装テンプレート)」](https://www.mulesoft.com/exchange/org.mule.templates/template-apiled-system-account-sap/)​、 [「Salesforce to Salesforce, Workday, SAP, and Database Account Broadcast (Salesforce to Salesforce、Workday、SAP、データベースアカウントのブロードキャスト)」](https://www.mulesoft.com/exchange/org.mule.templates/template-sfdc2sfdc.wday.sap.db-account-broadcast/)
- **Salesforce と SAP:**​ [「Account Aggregation (取引先の集計)」](https://www.mulesoft.com/exchange/org.mule.templates/template-sap2sfdc-account-aggregation/)​、 [「Account Customer Bidirectional Sync (取引先の顧客の双方向同期)」](https://www.mulesoft.com/exchange/org.mule.templates/template-sap2sfdc-customer-bidirectional-sync/)​、 [「Opportunity Aggregation (商談の集計)」](https://www.mulesoft.com/exchange/org.mule.templates/template-sfdc2sap-opportunity-aggregation/)​、 [「Product Aggregation (商品の集計)」](https://www.mulesoft.com/exchange/org.mule.templates/template-sfdc2sap-product-aggregation/)​、 [「Product Bidirectional Sync (商品の双方向同期)」](https://www.mulesoft.com/exchange/org.mule.templates/template-sfdc2sap-product-bidirectional-sync/)
- **Salesforce から SAP:**​ [「Account Broadcast (取引先のブロードキャスト)」](https://www.mulesoft.com/exchange/org.mule.templates/template-sfdc2sap-account-broadcast/)​、 [「Account Migration (取引先の移行)」](https://www.mulesoft.com/exchange/org.mule.templates/template-sfdc2sap-account-migration/)​、 [「Opportunity Broadcast (商談のブロードキャスト)」](https://www.mulesoft.com/exchange/org.mule.templates/template-sfdc2sap-opportunity-broadcast/)​、 [「Opportunity Migration (商談の移行)」](https://www.mulesoft.com/exchange/org.mule.templates/template-sfdc2sap-opportunity-migration/)​、 [「Product Broadcast (商品のブロードキャスト)」](https://www.mulesoft.com/exchange/org.mule.templates/template-sfdc2sap-product-broadcast/)
- **SAP から Salesforce:**​ [「Contact Broadcast (取引先責任者のブロードキャスト)」](https://www.mulesoft.com/exchange/org.mule.templates/template-sap2sfdc-contact-broadcast/)​、 [「Contact Migration (取引先責任者の移行)」](https://www.mulesoft.com/exchange/org.mule.templates/template-sap2sfdc-contact-migration/)​、 [「Customer Broadcast (顧客のブロードキャスト)」](https://www.mulesoft.com/exchange/org.mule.templates/template-sap2sfdc-customer-broadcast/)​、 [「Customer Migration (顧客の移行)」](https://www.mulesoft.com/exchange/org.mule.templates/template-sap2sfdc-customer-migration/)​、 [「Product Material Broadcast (商品材料のブロードキャスト)」](https://www.mulesoft.com/exchange/org.mule.templates/template-sap2sfdc-product-broadcast/)​、 [「Product Material Migration (商品材料の移行)」](https://www.mulesoft.com/exchange/org.mule.templates/template-sap2sfdc-material-migration/)
- **SAP から Workday:**​ [「Employee Migration (従業員の移行)」](https://www.mulesoft.com/exchange/org.mule.templates/template-sap2wday-employee-migration/)​、 [「Organization Broadcast (組織のブロードキャスト)」](https://www.mulesoft.com/exchange/org.mule.templates/template-sap2wday-organization-broadcast/)​、 [「Organization Migration (組織の移行)」](https://www.mulesoft.com/exchange/org.mule.templates/template-sap2wday-organization-migration/)
- **Workday と SAP:**​ [「Organization Aggregation (組織の集計)」](https://www.mulesoft.com/exchange/org.mule.templates/template-wday2sap-organization-aggregation/)​、 [「Worker (Employee) Aggregation (作業員 (従業員) の集計)」](https://www.mulesoft.com/exchange/org.mule.templates/template-wday2sap-worker-aggregation/)
- **Workday から SAP:**​ [「Worker (Employee) Migration (作業員 (従業員) の移行)」](https://www.mulesoft.com/exchange/org.mule.templates/template-wday2sap-worker2employee-migration/)​、 [「Worker Broadcast (作業員のブロードキャスト)」](https://www.mulesoft.com/exchange/org.mule.templates/template-wday2sap-worker-broadcast/)

## [](#次のステップ)次のステップ

前提条件を満たし、テンプレートおよびサンプルを試したら、​[Anypoint Studio](https://docs.mulesoft.com/jp/sap-connector/latest/sap-connector-studio)​ でアプリケーションを作成できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Anypoint Exchange の SAP Connector](https://www.mulesoft.com/exchange/com.mulesoft.connectors/mule-sap-connector/)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)