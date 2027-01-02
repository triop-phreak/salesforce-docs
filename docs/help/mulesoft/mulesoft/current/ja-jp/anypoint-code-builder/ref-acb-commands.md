---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 00aea438a5b14e2414a5f246aa06a720fe98f3276a968c9d0d5ad2abc088fdac
title: コマンドリファレンス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-code-builder/ref-acb-commands.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-code-builder/ref-acb-commands
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e7007120de285be807367ce90b23bfb41c58d0bc56d659e8be08007e606b0016
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
# コマンドリファレンス

Anypoint Code Builder では、コマンドパレットを介して一連のコマンドを利用できます。

## [](#mulesoft-コマンド)MuleSoft コマンド

- API 仕様フラグメントを Exchange からプロジェクトディレクトリに追加して、そのフラグメントを仕様に含めることができるようにします。このコマンドを使用する手順については、​[「フラグメントを Exchange からプロジェクトに追加する」](https://docs.mulesoft.com/jp/anypoint-code-builder/des-create-api-fragments#add-fragment-to-project)​を参照してください。
    
    ```command
    MuleSoft: Add Fragment dependency from Exchange
    ```

- API 設計プロジェクトから API Console を開きます。[API 仕様の作成およびインポート](https://docs.mulesoft.com/jp/anypoint-code-builder/des-create-api-specs)を参照してください。
    
    ```command
    MuleSoft: API Console
    ```
- API 設計プロジェクトの API Governance ルールセットのバージョンを変更します。プロジェクトのルールセットの中から選択し、バージョンを変更します。 ルールセットについては、see [ガバナンスルールセットに対する API 仕様の検証](https://docs.mulesoft.com/jp/anypoint-code-builder/des-govern-api)を参照してください。
    
    ```command
    MuleSoft: Change Ruleset Version
    ```
- インテグレーションまたは実装を CloudHub にデプロイします。​[「CloudHub にアプリケーションをデプロイする」](https://docs.mulesoft.com/jp/anypoint-code-builder/int-deploy-mule-apps#deploy-an-app-to-cloudhub)​を参照してください。
    
    ```command
    MuleSoft: Deploy to CloudHub
    ```

- API 設計プロジェクトを開始します。UI からプロジェクトを開始することもできます。[API 仕様の作成およびインポート](https://docs.mulesoft.com/jp/anypoint-code-builder/des-create-api-specs)を参照してください。
    
    ```command
    MuleSoft: Design an API
    ```
- インテグレーションプロジェクトを開始します。UI からインテグレーションプロジェクトを開始することもできます。[インテグレーションの作成](https://docs.mulesoft.com/jp/anypoint-code-builder/int-create-integrations)を参照してください。
    
    ```command
    MuleSoft: Develop an Integration
    ```

- Anypoint Code Builder から、Mule Runtime Engine と Java のサポート対象バージョンをダウンロードします。[Mule、Java、コネクタのバージョン設定](https://docs.mulesoft.com/jp/anypoint-code-builder/int-versions)も参照してください。
    
    ```command
    MuleSoft: Download Mule Runtime and Java Versions
    ```
- インテグレーションプロジェクトまたは実装プロジェクトが含まれる共有可能な JAR ファイルをエクスポートします。どちらの種別のプロジェクトも Mule アプリケーションです。​[「共有可能な JAR ファイルにエクスポートする」](https://docs.mulesoft.com/jp/anypoint-code-builder/int-export-mule-project#shareable)​を参照してください。
    
    ```command
    MuleSoft: Export Mule Application Sources
    ```

- Mule プロジェクト、そのコンパイル済みコードおよびすべての連動関係をデプロイ可能な JAR ファイルにエクスポートします。​[「デプロイ可能な JAR ファイルにエクスポートする」](https://docs.mulesoft.com/jp/anypoint-code-builder/int-export-mule-project#deployable)​を参照してください。
    
    ```command
    MuleSoft: Export Project to Mule Deployable Jar
    ```
- プロジェクトのワークスペースフォルダーおよびログと、環境変数、CPU、オペレーティングシステム、およびシステムプロパティに関する情報が含まれる圧縮ファイルをエクスポートします。​[「トラブルシューティング情報をエクスポートする」](https://docs.mulesoft.com/jp/anypoint-code-builder/troubleshooting#export-troubleshooting-info)​を参照してください。
    
    ```command
    MuleSoft: Export Troubleshooting Information
    ```

- Anypoint Exchange からサポートされる API 仕様をインポートし、IDE の実装プロジェクトにスキャフォールディングします。​[「API をスキャフォールディングしてインテグレーションプロジェクトを作成する」](https://docs.mulesoft.com/jp/anypoint-code-builder/imp-implement-api-specs#scaffold-new-integration)​を参照してください。
    
    ```command
    MuleSoft: Implement an API Specification
    ```

- IDE 内にある API 仕様プロジェクトを実装プロジェクトにスキャフォールディングします。​[「API 仕様を新しい実装プロジェクトにスキャフォールディングする」](https://docs.mulesoft.com/jp/anypoint-code-builder/imp-implement-local-apis)​を参照してください。
    
    ```command
    MuleSoft: Implement this local API
    ```
- Mule プロジェクトの JAR ファイルをインポートし、展開したプロジェクトを IDE のワークスペースに読み込みます。Mule プロジェクトは、インテグレーションプロジェクトまたは実装プロジェクトになります。​[「共有可能なプロジェクト JAR ファイルをデスクトップ IDE にインポートする」](https://docs.mulesoft.com/jp/anypoint-code-builder/int-import-mule-project#desktop-project-package)​または​[「共有可能なプロジェクト JAR ファイルをクラウド IDE にインポートする」](https://docs.mulesoft.com/jp/anypoint-code-builder/int-import-mule-project#web-project-package)​を参照してください。
    
    ```command
    MuleSoft: Import a Mule Project
    ```

- 設計プロジェクト、インテグレーションプロジェクト、または実装プロジェクトをインポートします。Anypoint Exchange の API 仕様またはフラグメント、あるいは IDE ディレクトリの実行可能な Mule アプリケーション (インテグレーションまたは実装) の JAR ファイルをインポートします。[IDE へのプロジェクトのインポート](https://docs.mulesoft.com/jp/anypoint-code-builder/int-import-mule-project)を参照してください。
    
    ```command
    MuleSoft: Import a Project
    ```
- MuleSoft VCS からいずれかのビジネスグループに関連付けられた API 仕様をインポートします。​[「MuleSoft VCS から API 仕様をインポートする」](https://docs.mulesoft.com/jp/anypoint-code-builder/des-create-api-specs#import-spec)​を参照してください。
    
    ```command
    MuleSoft: Import API Specification from MuleSoft VCS
    ```
- Anypoint Exchange からコネクタ、REST または GraphQL、あるいは DataWeave ライブラリをインポートします。​[「Exchange からコネクタをインポートする」](https://docs.mulesoft.com/jp/anypoint-code-builder/int-create-integrations#import-connectors-from-exchange)​、​[「API 仕様を既存の実装プロジェクトにインポートする」](https://docs.mulesoft.com/jp/anypoint-code-builder/imp-implement-api-specs#import-spec-into-project)​、および​[「DataWeave ライブラリをインポートする」](https://docs.mulesoft.com/jp/anypoint-code-builder/int-configure-dw-expressions#import-a-dataweave-library)​を参照してください。
    
    ```command
    MuleSoft: Import Asset from Exchange
    ```

- IDE から Anypoint Platform にログインします。​[「コマンドパレットを使用した IDE からのログイン」](https://docs.mulesoft.com/jp/anypoint-code-builder/start-acb#login-ide)​を参照してください。
    
    ```command
    MuleSoft: Login to Anypoint Platform
    ```

- Anypoint Platform ホスト (EU または US) の設定が含まれる Anypoint Code Builder 設定の ​**\[Settings (設定)\]**​ ページを開きます。このコマンドを使用する例については、​[「デスクトップ IDE を EU クラウドまたは US クラウドに設定する」](https://docs.mulesoft.com/jp/anypoint-code-builder/start-acb#change-clouds)​を参照してください。
    
    ```command
    MuleSoft: Open ACB Settings
    ```

- IDE から Anypoint Exchange に API 仕様またはフラグメントをパブリッシュします。​[「Exchange に API 仕様をパブリッシュする」](https://docs.mulesoft.com/jp/anypoint-code-builder/des-publish-api-spec-to-exchange##publish-spec)​を参照してください。
    
    ```command
    MuleSoft: Publish API Specification to Exchange
    ```

- API 設計プロジェクトから削除するルールセットを選択します。 ルールセットについては、see [ガバナンスルールセットに対する API 仕様の検証](https://docs.mulesoft.com/jp/anypoint-code-builder/des-govern-api)を参照してください。
    
    ```command
    MuleSoft: Remove Governance Ruleset...
    ```

- IDE から実装プロジェクト内のインターフェースに API 設計プロジェクトをスキャフォールディングし、​_設計_​プロジェクトに対して後続の変更を行ったら、設計プロジェクトから次のコマンドを使用して、変更をインターフェースに再スキャフォールディングします。​[「API を再スキャフォールディングする」](https://docs.mulesoft.com/jp/anypoint-code-builder/imp-implement-local-apis#rescaffold-api-spec)​を参照してください。
    
    ```command
    MuleSoft: Re-scaffold this local API
    ```
- 設計プロジェクトに追加されるすべてのルールセットのルールに対して API 仕様を検証します。 ルールセットについては、see [ガバナンスルールセットに対する API 仕様の検証](https://docs.mulesoft.com/jp/anypoint-code-builder/des-govern-api)を参照してください。
    
    ```command
    MuleSoft: Run Governance Validation with all Rulesets and Rules
    ```

- Anypoint Exchange でアセットをその名前で検索します。
    
    ```command
    MuleSoft: Search in exchange
    ```

- 開いている API 設計プロジェクトから \[Governance Rulesets (ガバナンスルールセット)\] パネルを展開します。 ルールセットについては、see [ガバナンスルールセットに対する API 仕様の検証](https://docs.mulesoft.com/jp/anypoint-code-builder/des-govern-api)を参照してください。
    
    ```command
    MuleSoft: Show API Governance
    ```

- Anypoint Code Builder の ​**\[Welcome (ようこそ)\]**​ タブを開きます。タブの例については、[UI の確認](https://docs.mulesoft.com/jp/anypoint-code-builder/start-discover-ui)を参照してください。
    
    ```command
    MuleSoft: Show Welcome
    ```

## [](#その他のコマンド)その他のコマンド

他にも次のような役立つコマンドがあります。

- コマンドパレットからプロジェクトフォルダーを開きます。このコマンドを使用する例については、[ホームディレクトリへのフォルダーの追加](https://docs.mulesoft.com/jp/anypoint-code-builder/start-add-folders)を参照してください。
    
    ```command
    File: Open Folder
    ```
- IDE から \[Anypoint Code Builder\] パネルを開きます。このパネルには、​**\[Quick Actions (クイックアクション)\]**​、​**\[Documentation (ドキュメント)\]**​、およびその他の項目へのリンクがあります。パネルの例については、[UI の確認](https://docs.mulesoft.com/jp/anypoint-code-builder/start-discover-ui)を参照してください。
    
    ```command
    View: Show Anypoint Code Builder
    ```