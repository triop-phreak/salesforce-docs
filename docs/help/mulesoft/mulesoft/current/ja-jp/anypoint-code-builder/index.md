---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b20c3ec3e48d5809cd52b2045abd688ba0bf40a8ee1347c6a2a40b27722ffa4b
title: Anypoint Code Builder 概要
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-code-builder/index.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-code-builder/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2db10cc3eeb41f2ecbd14709c8bd6254180a276a3a94d1486126064da5b31504
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
# Anypoint Code Builder 概要

**進行中のベータリリース**​: **クラウド IDE は進行中のベータリリースです**​。ベータ状態での Anypoint Code Builder の使用には、IDE で入手できる、該当するベータサービス契約条件が適用されます。

Anypoint Code Builder 統合開発環境 (IDE) を使用して、API 設計、実装、インテグレーション開発を行います。Microsoft Visual Studio Code (VS Code) で Anypoint Code Builder for Desktop をローカルで操作したり、Anypoint Platform を介してブラウザーから Anypoint Code Builder を操作したりします。IDE では次の開発ライフサイクルがサポートされます。

- API 仕様設計 (OAS または RAML)、テストのモッキングサービス、ソース制御、Anypoint Exchange へのパブリッシュ
- サポートされる API 仕様 (OAS、RAML、AsyncAPI、GraphQL など) をインポートして、Mule アプリケーション内でフローとエラーハンドラーのインターフェースを自動生成 (スキャフォールディング) する API 実装機能
- システムを接続し、必要な形式にデータを変換し、Mule アプリケーション内でメッセージとイベントをプログラムで管理するビジネスロジックを提供するインテグレーション開発

デスクトップ IDE とクラウド IDE では同じ Anypoint Code Builder 機能が提供されます。ニーズに適した IDE を使用します。プロジェクトのスナップショットを IDE 間またはチームのメンバーと共有するには、インポートとエクスポート機能を使用するか、任意の​[ソース制御管理 (SCM) システム](#scm)​を使用することができます。

Anypoint Code Builder の概要は、Trailhead バッジ ( [「Anypoint Code Builder: Quick Look (クイックルック)」](https://trailhead.salesforce.com/content/learn/modules/mulesoft-anypoint-code-builder-quick-look)​) (ログインが必要) を参照してください。Trailhead アカウントがない場合はサインアップしてください。

## [](#extension-pack)Anypoint Extension Pack

Visual Studio Code 用の Anypoint Extension Pack を使用して Anypoint Code Builder 環境を取得します。クラウドベースの拡張機能は、ブラウザーからの VS Code のアクセスを可能にするコードサーバー実装に事前インストールされています。デスクトップ拡張機能は VS Code IDE にインストールする必要があります。[Anypoint Code Builder 入門](https://docs.mulesoft.com/jp/anypoint-code-builder/start-acb)を参照してください。

## [](#us-eu-clouds)クラウドホスト

Anypoint Code Builder は、US、EU、カナダ (デスクトップ IDE のみ)、日本 (デスクトップ IDE のみ) のクラウドホストから Anypoint Platform を介して使用できます。リージョンごとに異なる新たに発生する規制要件を組織が順守できるように、Anypoint Platform ではホスト間で組織情報、権限、アカウントデータ、プロジェクトは共有されません。

- US クラウド (非 EU リージョンのホスト): [anypoint.mulesoft.com](https://anypoint.mulesoft.com/login/)​
    
    MuleSoft では、このコントロールプレーンを米国のデータセンター内でホストします。
- EU クラウド (EU 準拠のホスト): [eu1.anypoint.mulesoft.com](https://eu1.anypoint.mulesoft.com/login)
    
    MuleSoft では、このコントロールプレーンを EU (フランクフルト) のデータセンター内でホストします。
- カナダクラウド (デスクトップ IDE のみ): [ca1.platform.mulesoft.com](https://ca1.platform.mulesoft.com/login/)
    
    MuleSoft では、このコントロールプレーンをカナダ (北米) のデータセンター内でホストします。
- 日本クラウド (デスクトップ IDE のみ): [jp1.platform.mulesoft.com](https://jp1.platform.mulesoft.com/login/)
    
    MuleSoft では、このコントロールプレーンを日本 (APAC) のデータセンター内でホストします。

Anypoint Platform では、Mule 実装に関するデータとメタデータを含め、管理されるランタイムおよび関連データのデプロイメント対象をホストします。

ホストをデフォルト (US) から変更するには、​[「デスクトップ IDE を異なるコントロールプレーンに設定する」](https://docs.mulesoft.com/jp/anypoint-code-builder/start-acb#change-clouds)​を参照してください。

デスクトップ IDE とクラウド IDE で Anypoint Code Builder を使用するには、Anypoint Platform ユーザーアカウントが必要です。クラウド IDE にアクセスしたり、両方の IDE で一部の機能を使用するには、組織のシステム管理者が設定する権限が必要です ([configure-permissions.adoc](#configure-permissions.adoc)を参照)。

Anypoint Platform から Anypoint Code Builder を開くには、​[「クラウド IDE の起動」](https://docs.mulesoft.com/jp/anypoint-code-builder/start-acb#set-up-web)​を参照してください。組織を介した Anypoint Platform アカウントがない場合は、Anypoint Platform の US または EU クラウドホストでサインアップすることができます。

詳細は、[Anypoint Platform Hosting Overview](https://docs.mulesoft.com/hosting-home/)を参照してください。

## [](#基本の理解)基本の理解

API 仕様言語 (OAS、AsyncAPI、RAML など) を使用した API の設計に関する一部の役立つナレッジについて説明します。API の実装とインテグレーションの開発を行うには、Mule アプリケーションの開発、コネクタ、DataWeave 変換言語に精通している必要があります。Anypoint Code Builder [チュートリアル](https://docs.mulesoft.com/jp/anypoint-code-builder/tutorials)は、これらのタスクを開始するのに役立ちます。

次の製品と機能に精通することもお勧めします。

- Anypoint Connector では、システムからのデータの取得、データの変更、システムへのデータの送信を行うための操作が提供されます。Anypoint Code Builder では、​[組み込みコネクタ](https://docs.mulesoft.com/jp/anypoint-code-builder/acb-reference#builtin-connectors)​が提供されます。また、Anypoint Exchange の他の多くのコネクタにアクセスできます。
- コアプロセッサー (コアコンポーネントまたは Mule コンポーネントとも呼ばれる) は、インテグレーションおよび実装アプリケーション用のビジネスロジックを提供するプログラム型ビルディングブロックです。たとえば、For Each (​`<foreach/>`​)、Transform Message (​`<ee:transform/>`​)、Flow (​`<flow/>`​) があります。[参照](https://docs.mulesoft.com/jp/anypoint-code-builder/acb-reference)を参照してください。
- DataWeave は、インテグレーションと実装でのすべての式とデータ変換のためのプログラミング言語です。この言語は、独自の関数、ライブラリ、データ型などのカスタマイズを作成するための関数ライブラリとメカニズムを提供します。DataWeave の基本を学習し、DataWeave スクリプトを試すには、 [DataWeave チュートリアルとプレイグラウンド](https://dataweave.mulesoft.com/)​を参照してください。
- スキャフォールディングとは、APIkit を使用して API 仕様を入力として取得し、Mule アプリケーション内に実装する XML ベースのルーターとエンドポイントを自動生成する自動プロセスです。
- フローは、イベントおよびイベントに含まれるメッセージで Mule Runtime Engine (Mule) によって順次実行される、コネクタ操作を含むコンポーネントのブロックです。フローには、イベントの作成をトリガーし、フローの実行を開始する操作も含めることができます。
    
    サブフローはフローに似ていますが、トリガー (メッセージソースとも呼ばれることもある) の設定はサポートされていません。トリガーはフローでのみサポートされます。
    
    フロー参照を使用すると、フローまたはサブフローの実行を別のフローからトリガーできます。
- Mule アプリケーションには、コネクタ、コンポーネント、セキュア設定プロパティ、スキャフォールディング済み API 仕様、およびインテグレーションと実装のその他の部分に関する 1 つ以上の XML ベースの設定ファイルが含まれます。アプリケーションは Mule で実行されます。アプリケーションは、アプリケーションの設定、構築、実行、テスト、デプロイに必要なリソースが含まれるプロジェクトの一部です。

- ビジネスグループでは Anypoint Platform 組織内の API、Mule アプリケーション、その他のリソースを整理します。組織のシステム管理者がビジネスグループへのアクセス権を作成して制御します。ビジネスグループ、組織、関連する管理機能についての詳細は、[ビジネスグループ](https://docs.mulesoft.com/jp/access-management/business-groups)を参照してください。

## [](#snippets)コードスニペット

スニペットは、IDE から Mule アプリケーションの設定 XML ファイルに挿入できるコードパターンです。再利用可能なコードパターンのコードスニペットを使用すると、より効率的に作業でき、設定エラーの可能性を減らすことができます。

IDE では組み込みスニペットが提供されています。ユーザーは独自のユーザースニペットを作成することもできます。コードスニペットを使用および作成するには、[コードスニペットの操作](https://docs.mulesoft.com/jp/anypoint-code-builder/int-work-with-code-snippets)を参照してください。

## [](#anypoint-platform-製品のインテグレーション)Anypoint Platform 製品のインテグレーション

Web とデスクトップの両方の Anypoint Code Builder IDE は主要な Anypoint Platform 製品および機能と統合します。

- Anypoint Exchange。作成した API 仕様をパブリッシュし、API 仕様と開発リソース (コネクタ、インテグレーションプロジェクトテンプレート、例など) をプロジェクトにインポートします。
- CloudHub および CloudHub 2.0。構築した実装とインテグレーションをデプロイします。
- MuleSoft VCS。API 仕様プロジェクトを Anypoint Code Builder にインポートし、必要に応じて Anypoint ソース制御管理 (SCM) システムを使用して、インポートしたプロジェクトを同期します。

Anypoint Platform 製品により提供される機能をクラウド IDE およびデスクトップ IDE を介して使用するには、IDE から Anypoint Platform への接続が必要です。この接続を確立するには、IDE から Anypoint Platform アカウントにログインします。詳細は、​[「IDE から Anypoint Platform へのログイン」](https://docs.mulesoft.com/jp/anypoint-code-builder/start-acb#log-in-to-anypoint-platform-from-the-ide)​を参照してください。

## [](#scm)ソースとバージョンの制御

サポートされるソース制御管理 (SCM) システムを使用します。VS Code では、Git が標準でサポートされるほか、一般的なバージョン管理システムと SCM システムのいくつかの拡張機能がサポートされます。

Anypoint Code Builder での Git セットアップについての詳細は、[ソースファイルの制御](https://docs.mulesoft.com/jp/anypoint-code-builder/start-scm)を参照してください。

[Git サポート](https://code.visualstudio.com/docs/sourcecontrol/overview)​および [その他の SCM プロバイダーの拡張機能](https://code.visualstudio.com/docs/sourcecontrol/overview#_scm-providers)​で VS Code ドキュメントを参照してください。拡張機能の作成者の場合のみ、VS Code では [VS Code ソース制御 API](https://code.visualstudio.com/api/extension-guides/scm-provider)​も提供されます。

## [](#フィードバック)フィードバック

[フィードバックアンケート](https://www.surveymonkey.com/r/acb_feedback)​に答えて Anypoint Code Builder に関するフィードバックをお寄せください。

Anypoint Code Builder についての質問や一般的なディスカッションについては、 [Trailblazer ディスカッショントピック](https://trailhead.salesforce.com/trailblazer-community/topics/mulesoftanypointcodebuilder?sort=LAST_MODIFIED_DATE_DESC)​をご覧ください。

## [](#関連情報)関連情報

- [アクセス管理について](https://docs.mulesoft.com/jp/access-management/)
- [Anypoint Exchange の概要](https://docs.mulesoft.com/jp/exchange/)
- [Connectors](https://docs.mulesoft.com/connectors/)
- [DataWeave Overview](https://docs.mulesoft.com/dataweave/latest/)
- [Mule Runtime Engine Overview](https://docs.mulesoft.com/mule-runtime/latest/)