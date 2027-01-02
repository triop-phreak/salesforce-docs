---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4f8ea7a9f1ea9c5e78977beb1c41323294287409eb875a8c14b2e1370451f9b8
title: SAP Connector 5.6 の用語
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/sap-connector/5.6/sap-connector-terminology.md
canonical_url: https://docs.mulesoft.com/jp/sap-connector/5.6/sap-connector-terminology
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 930a311596d5a305907e40e7d41d771196be1b8a37dda27b3bfc2ab058ae805c
description: MuleSoft Documentation Site
products:
  - SAP Connector
release: "5.6"
latest: false
---
# SAP Connector 5.6 の用語

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>可能な場合は、Equality の会社の値に一致するように、含めない用語を変更しました。顧客の実装に対する影響を回避するために、一部の用語は変更されていません。</p>
</div>
</td>
</tr>
</tbody></table>

次に、一般的に要される SAP システムの頭字語を示します。

ABAP (アドバンスドビジネスアプリケーションプログラミング)

SAP の独自プログラミング言語であり、ビジネスアプリケーションをビルドするための NetWeaver プラットフォームの一部。

ALE (アプリケーションリンクイネーブリング)

SAP システムの分散アプリケーションおよび統合インストールをセットアップします。これには、緩やかにリンクしている SAP アプリケーション間で整合性が確保されたデータを使用するビジネス駆動型メッセージエクスチェンジが含まれます。アプリケーションは、中央データベースを使用せずに、同期通信および非同期通信で統合されます。

BAPI (ビジネスアプリケーションプログラミングインターフェース)

設計条件を満たし、次のような機能を提供する関数モジュール。

- SAP ビジネスオブジェクトのメソッドを実装する。
- さまざまなバージョンの SAP システムで静的インターフェースを維持する。
- リモートで有効にする。
- ユーザー操作の有無に関係なく実行が完了する。
- エラーを処理する。

FM (関数モジュール)

SAP の ABAP 言語で定義された手順。これにより、SAP でグローバル関数をカプセル化および再利用できます。

IDoc (中間ドキュメント)

SAP システム間で電子データを交換するための標準 SAP 形式。通常、メッセージ種別 (納品書や発注書など) ごとに異なる特殊な形式 (IDoc 種別と呼ばれる) に対応しています。ただし、関連するコンテンツが含まれる複数のメッセージ種別を 1 つの IDoc 種別に割り当てることもできます。

Java API

動的なメタデータルックアップおよびキャッシュを処理します。Java API は、SAP BAPI 関数モジュールのパラメーターおよびテーブルで使用する ​`JCO.Function`​ コンテナを Java で実装します。Java アプリケーションは、Java API 上に構築されます。

JNI (Java ネイティブインターフェース)

JNI は、SAP Connector ライブラリのレイヤーです。JCo は、Java で C ライブラリをラップして、SAP システムへのプラットフォームネイティブなアクセスを提供します。RFC ミドルウェアは、JNI レイヤーを介して RFC ライブラリを使用します。

RFC (リモート関数コール)

SAP システムとの通信は、RFC プロトコルを介して行われます。リモート関数コールは、BAPI をコールするか、コール元プログラムとして別のシステムで実行される IDoc 処理をトリガーします。RFC インターフェースにより、2 つの SAP システム間または SAP と外部システム間の関数コールが可能になります。

RFC レイヤー

リモート関数コールを処理する SAP コンポーネント。

RFC ライブラリ

SAP システムにアクセスするための C 言語ベースの関数のライブラリ。RFC ライブラリの対応は、JNI によって行われます。

SAP Java IDoc クラスライブラリ

SAP IDoc の構造化された高レベルの解析とナビゲーションを Java で提供し、次のアドオンパッケージで構成されます。

- SAP Java ベース IDoc クラスライブラリ: ミドルウェアに依存する Java IDoc クラスライブラリの実装の一般的な基本クラスとインターフェースのセットを提供する、ミドルウェアに依存しないライブラリ。
- SAP Java Connector IDoc クラスライブラリ: IDoc を作成、送信、受信するためのミドルウェアに依存しないライブラリ。

SAP NetWeaver

SAP ソリューションで使用される主要なテクノロジーおよびアプリケーションプラットフォームの 1 つ。NetWeaver の主要なコンポーネントは、ERP、CRM、SCM、PLM、SRM、BI などの SAP アプリケーションのランタイム環境を提供する SAP Web アプリケーションサーバー (WebAS) です。その他に、エンタープライズポータル、エクスチェンジインフラストラクチャ、マスターデータ管理、モバイルインフラストラクチャなどのコンポーネントもあります。SAP NetWeaver は、これらの技術的なコンポーネントの総称です。SAP NetWeaver は、Java スタックと ABAP スタックの両方で実行されます。

SNC (セキュアネットワークコミュニケーション)

SAP NetWeaver のシングルサインオンや、SAP システムと連携する外部セキュリティ製品と統合します。SNC は、SAP システムでは直接使用できないセキュリティ関数を提供します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">SAP Connector を Runtime Manager (CloudHub)、Anypoint Runtime Fabric、または Anypoint Platform Private Cloud Edition にデプロイするアプリケーションで、SNC を使用することはできません。</td></tr></tbody></table>

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)