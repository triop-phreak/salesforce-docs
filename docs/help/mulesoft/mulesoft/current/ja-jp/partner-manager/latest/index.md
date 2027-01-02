---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b61858ab5e706e512407199b18ba15aaf7a35f898aa34ba244525d90c3fa4d60
title: Anypoint Partner Manager の概要
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/index.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 423f0cd07e25791df0686d2f3a8d3c84172035f7e26c50e5e001750ffd868225
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# Anypoint Partner Manager の概要

Anypoint Partner Manager を使用して、外部ビジネスペートナーのエコシステムとの双方向 Business-to-Business (B2B) メッセージエクスチェンジを実行します。Partner Manager では、AS2、HTTP、HTTPS、SFTP、FTP トランスポートプロトコルがサポートされます。サポートされるメッセージ形式には、CSV、EDIFACT、EDI X12、JSON、XML、X12 UCS、X12 VICS があります。

Partner Manager を使用すると、受注から回収まで、調達から支払まで、物流計画、倉庫管理と履行ワークフロー、輸送の実行などのユースケースが可能になります。

Partner Manager を使用すると、以下を行うことができます。

- パートナーの技術的なオンボーディングを実行する。
- 自分のシステムとパートナーのシステムとの間でビジネスメッセージフローをセットアップ、管理、監視する。
- ビジネストランザクションを追跡してレポートすることで B2B トランザクションの運用効率を高める。
- 各トランスミッションペイロードと共に含まれるメタ情報、検証エラー、すべてのメッセージを表示する。
    
    これらのトランスミッションペイロードには、1 つ以上のビジネスメッセージを含めることができます。

Partner Manager の「Product Spotlight (製品スポットライト)」動画で Partner Manager の概要を確認してください。

![](https://play.vidyard.com/Byix7eAHCZyWCnt7tkFNGo.jpg)

## [](#partner-manager-の使用を始める前に)Partner Manager の使用を始める前に

Partner Manager の使用を始める前に、以下が必要です。

- Partner Manager エンタイトルメントを含む Anypoint Platform アカウント。
- AS2、EDIFACT、および X12 Connector エンタイトルメント (組織がこれらの標準およびプロトコルを使用している場合)。
- Partner Manager の 1 つ以上のユーザー権限。
- Sandbox または本番環境で B2B メッセージフローにアクセスする必要があるすべてのユーザーに権限レベルを割り当てることができる「Partner Manager Administrator (Partner Manager システム管理者)」ロール。
- B2B トランザクションワークロードのニーズを管理するために必要な Mule Runtime 容量 (vCore またはメッセージとフロー)。
- データベース、Amazon S3、Azure Blob Storage など、送受信する B2B トランスミッションペイロード用のストレージ。
- EDI メッセージの形式についての理解。
- Anypoint Studio 7.4 以降。
- データ変換を実行するために使用する DataWeave マップを作成する機能。

## [](#partner-manager-の概念)Partner Manager の概念

Partner Manager を使用するには、以下の概念を理解している必要があります。

### [](#ホスト)ホスト

使用する Anypoint Platform 組織またはビジネスグループ。Partner Manager 実装には、ホストプロファイルの定義の対象である 1 つのホストが含まれます。

### [](#パートナー)パートナー

B2B トランスミッションの送受信の相手であるパートナー。B2B エコシステム内の各パートナーのパートナープロファイルを定義します。

### [](#ペイロードストレージ-api)ペイロードストレージ API

トランスミッションコンテンツを保存するためのソリューションに接続する標準化された方法を Partner Manager に提供する API。

### [](#メッセージフロー)メッセージフロー

B2B メッセージがその送信元から DataWeave 変換マップを通じてその送信先に至るパス。2 つの種別のメッセージフローがあります。

- インバウンドメッセージフロー
    
    インバウンドメッセージフローでは、パートナーからメッセージ (サードパーティ接続経由のメッセージを含む) を受信します。インバウンドメッセージフローを作成する場合、インバウンドメッセージを検証して変換してから、バックエンドアプリケーションに送信できます。
- アウトバウンドメッセージフロー
    
    アウトバウンドメッセージフローでは、バックエンドアプリケーションからメッセージを受信し、それらのメッセージを検証してパートナーが想定する形式に変換して、パートナーに直接またはサードパーティ接続経由で送信します。
    
    メッセージフローは、​[エンドポイント](#endpoints)​、​[メッセージ種別](#message-types)​、​[送信者および受信者識別子](#identifiers)​、​[変換マップ](#translation-maps)​で構成されます。

### [](#endpoints)エンドポイント

次の操作に必要なトランスポートプロトコル設定を定義します。

- 外部パートナーまたは内部バックエンドアプリケーションからのメッセージの受信
- 外部パートナーまたはバックエンドアプリケーションへのメッセージの送信

次の種別のエンドポイントを定義できます。

- Receive from Partners (パートナーから受信)
    
    パートナーから直接、またはサードパーティ接続経由でインバウンド B2B メッセージを受信するインバウンドメッセージフローの送信元エンドポイント
- Target at Host (ホストの送信先)
    
    変換されたメッセージがバックエンドアプリケーションに送信されるインバウンドメッセージフローの送信先エンドポイント
- Source at Host (ホストの送信元)
    
    バックエンドアプリケーションからアプリケーションメッセージを受信するアウトバウンドメッセージフローの送信元エンドポイント。
- Send to Partners (パートナーに送信)
    
    パートナーに直接、またはサードパーティ接続経由で変換された B2B メッセージを送信するアウトバウンドメッセージフローの送信先エンドポイント

### [](#message-types)メッセージ種別

Partner Manager で送受信されるトランザクションの構造を定義します。Partner Manager では、次のメッセージ種別がサポートされます。

- Receive from Partners (パートナーから受信)
    
    パートナーまたはサードパーティ接続がインバウンドメッセージフロー経由でホストに送信するトランザクションの構造を定義します。このメッセージ種別の​[カスタムメッセージ属性](#custom-attributes)​を定義できます。
- Target at Host (ホストの送信先)
    
    ホストがインバウンドメッセージフロー経由でバックエンドに送信するトランザクションの構造を定義します。
- Source at Host (ホストの送信元)
    
    バックエンドがアウトバウンドメッセージフロー経由でホストに送信するトランザクションの構造を定義します。このメッセージ種別のカスタムメッセージ属性を定義できます。このメッセージ種別の​[カスタムメッセージ属性](#custom-attributes)​を定義できます。
- Send to Partners (パートナーに送信)
    
    ホストがアウトバウンドメッセージフロー経由でパートナーまたはサードパーティ接続に送信するトランザクションの構造を定義します。

### [](#identifiers)送信者および受信者識別子

メッセージの送信者と受信者を特定する、AS2、EDIFACT、X12 トランザクションの識別子。

X12 メッセージの場合、ISA および GS ヘッダーの識別子によって、トランザクションを処理するための適切なフローを識別する情報が提供されます。

EDIFACT メッセージの場合、UNB セグメントの識別子によって、トランザクションを処理するための適切なフローを識別する情報が提供されます。

その他の種別 (CSV や JSON など) の場合、Partner Manager は、メッセージ種別定義で指定されたリファレンスマッピングを動的に実行して、データペイロードまたはメッセージ連絡先から識別子を抽出します。

### [](#custom-attributes)カスタムメッセージ属性

リファレンスマッピングを介して \[Receive from Partners (パートナーから受信)\] または \[Source at Host (ホストの送信元)\] メッセージ種別に関連付けられたユーザー定義属性。ビジネストランザクションが処理されると、メッセージで \[Order Number (注文番号)\]、\[Invoice Number (請求書番号)\]、\[Shipment ID (出荷 ID)\] などの主要なデータ項目が抽出されます。トランザクションの処理が完了したら、ユーザーは Partner Manager の \[Activity (アクティビティ)\] ページまたは API コールを介してトランザクションを検索し、メッセージ属性の表示ラベルと値を見つけることができます。

### [](#translation-maps)変換マップ

DataWeave マップでは、パートナーのメッセージ形式と組織で使用しているエンタープライズアプリケーションのメッセージ形式との間でビジネストランザクションを変換します。マップを Studio で作成し、メッセージフローを設定するときにマップを Partner Manager にインポートします。

### [](#テンプレート)テンプレート

B2B メッセージフロー設定をランタイムアプリケーションに変換する事前構築済みテンプレート。MuleSoft でテンプレートがアップグレードされたら、メッセージフローをアップグレードしてアップグレード後のテンプレートを使用することで、パートナーのエコシステムとの統合を強化する新しい機能を利用できます。

## [](#次のステップ)次のステップ

[Partner Manage の使用開始](https://docs.mulesoft.com/jp/partner-manager/latest/get-started) に進む。

## [](#関連情報)関連情報

- [Partner Manager のアーキテクチャ](https://docs.mulesoft.com/jp/partner-manager/latest/partner-manager-architecture)
- [Anypoint Partner Manager のセットアップ](https://docs.mulesoft.com/jp/partner-manager/latest/setup)