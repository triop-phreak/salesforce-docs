---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c5cb487d1c8240573044a49d2f0c7df7af0f3a127bb3e0ed639d90bab96da998
title: アセットタイプ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/exchange/asset-types.md
canonical_url: https://docs.mulesoft.com/jp/exchange/asset-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7c7a7b9301ffe4e2da45db26310bef7502e741d625065c5e09a1af1ab409aeb9
description: MuleSoft Documentation Site
products:
  - Exchange
latest: true
---
# アセットタイプ

Exchange では、次のアセットタイプがサポートされています。

- API グループ
    
    1 つのアセットにバンドルされる API のセット。
- API 仕様フラグメント
    
    完全な API 仕様を作成するために再利用される API 仕様の部分。
- AsyncAPI 仕様
    
    イベント駆動型 API を指定する AsyncAPI 仕様ファイル。Exchange では、AsyncAPI 2.0 および 2.6 がサポートされています。AsyncAPI 2.6 では、Avro スキーマを使用する仕様がサポートされています。Avro スキーマを使用する AsyncAPI のファイル種別は AVSC です。
- コネクタ
    
    サードパーティの API と標準のインテグレーションプロトコルを使用する Anypoint Platform エンドポイントに対するパッケージ化された接続。
    
    アプリケーションのフロー内でコネクタを使用して、プロトコルまたは特定の API を介してデータを送受信します。Anypoint Studio には多数のコネクタが付属していますが、Exchange にはさらに多くのコネクタがあります。
- Custom (カスタム)
    
    システムの側面を説明したり、手順動画を提供したり、商品または組織のドキュメントを説明したりするための説明とファイル (省略可能)。
- DataWeave ライブラリ
    
    アプリケーション間で共有して再利用するためのパッケージ化されたモジュールおよびマッピング。
- 例
    
    Anypoint Studio で実行する準備が整っていてユースケースまたはソリューションを実証するアプリケーション。
- GraphQL API
    
    GraphQL 仕様を通じて API を操作するために使用されるオブジェクト種別および定義が含まれるスキーマ定義。GraphQL を使用すると、REST よりもはるかに柔軟にこの言語をサポートする API を照会できます。
- HTTP API
    
    API Manager でエンドポイントを管理する非公開 Exchange ユーザーが使用するためのエンドポイントのプレースホルダー。
    
    開発者は、ユースケースを満たすために複数の API へのアクセスを要求する代わりに、1 ステップでグループにアクセスできます。
- Mule アプリケーション
    
    システムインテグレーションを実行するアプリケーション。このアプリケーションは API を使用してパブリッシュおよびコンシュームされ、Exchange UI には表示されません。Exchange Maven Facade API または REST API を使用して、Mule アプリケーションアセットをパブリッシュおよび管理します。
    
    詳細は、以下を参照してください。
    
    - [Exchange プラットフォーム API](https://docs.mulesoft.com/jp/exchange/about-platform-apis)
    - [Exchange API を使用したアセットのパブリッシュ](https://docs.mulesoft.com/jp/exchange/exchange-api)
    - [Maven を使用したアセットのパブリッシュ](https://docs.mulesoft.com/jp/exchange/to-publish-assets-maven)
- ポリシー
    
    API の機能を拡張し、セキュリティなど機能を適用する設定モジュール。
- REST API
    
    メタデータを Anypoint Studio に公開するために HTTP Request Connector で参照される API を指定する RAML または OAS ファイル。
- RPA テンプレート
    
    - RPA アクティビティテンプレート
        
        アクティビティテンプレートは RPA 内で再利用可能なコードであり、最もよく使用されるアクティビティステップを標準化して組織内の他の開発者が使用できるようにします。ファイル種別は ​`.calw`​ です。
    - RPA プロセステンプレート
        
        プロジェクトとして RPA Builder にインポートし、RPA ボットにデプロイする前にカスタマイズできる RPA プロセスのテンプレート。プロセステンプレートは自動化を迅速に構築できるように RPA の一般的なパターンに基づいて作成されます。ファイル種別は ​`.crpa`​ です。
- ルールセット
    
    ルールセットを記述する YAML ファイル。
- SOAP API
    
    API を指定する WSDL ファイル。
- テンプレート
    
    一般的なユースケースに対応するベストプラクティスに基づいて構築されパッケージ化されたインテグレーションパターン。
    
    各自の情報を入力し、必要に応じてテンプレートをカスタマイズまたは拡張して、テンプレートのユースケースやソリューションを完成させます。

## [](#関連情報)関連情報

- [アセットの詳細](https://docs.mulesoft.com/jp/exchange/asset-details)