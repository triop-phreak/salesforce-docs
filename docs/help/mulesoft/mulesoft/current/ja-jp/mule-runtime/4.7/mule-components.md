---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1e579cf6db841273ce87f989a25773c8aaaa6e76f2dda13c57c19bbe25f4dbad
title: Mule のコンポーネント
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.7/mule-components.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.7/mule-components
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b40efae02bd6821f59169bf3c7e5070905bd6505b2fe0cae1ae7856f108fa538
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.7"
latest: false
---
# Mule のコンポーネント

Mule アプリケーションの主な構成要素はコンポーネントです。コンポーネントは Mule アプリケーションを経由するメッセージでビジネスロジックを実行します。コンポーネントには、コアコンポーネントと、コネクタやモジュールに属するコンポーネントがあります。

## [](#コアコンポーネント)コアコンポーネント

これは、Mule Runtime の機能のコアを構成する個別のコンポーネントです。次に、コアコンポーネントでアプリケーションに追加できる機能の例を挙げます。

- フローまたはサブフローの一部の非同期処理
- メッセージの一括処理
- サブフローの初期化
- ログ記録
- ペイロードの設定
- DataWeave 言語を使用したメッセージの変換
- エラーをキャッチして対応するためのフローでの Try スコープの作成

たとえば、Choice ルーターはメッセージコンテンツを評価する DataWeave 式のセットに従ってフローを経由するメッセージを動的にルーティングするコンポーネントです。各式は、異なるルーティングオプションに関連付けられます。これにより、大部分のプログラミング言語の ​`if`​/​`then`​/​`else`​ コードブロックのような条件付き処理がフローに追加されます。

![Anypoint Studio でリストされた Mule アプリケーションのコアコンポーネント](/mulesoft/current/ja-jp/mule-runtime/4.7/_images/about-mule-apps-core-components.png)

Figure 1. Anypoint Studio のコアコンポーネントのリスト

コンポーネントドキュメントについては、​[「コアコンポーネント」](https://docs.mulesoft.com/jp/mule-runtime/4.7/about-components)​を参照してください。

## [](#コネクタ)コネクタ

コネクタは、サードパーティ API や標準インテグレーションプロトコルなどの外部リソースと MuleSoft アプリケーションのインテグレーションを容易にするために作成されたコンポーネントをグループにまとめたものです。コネクタにより、SaaS やオンプレミスアプリケーション、システム、サービスへの接続が可能になります。

たとえば、Salesforce Connector には、Salesforce プラットフォーム API を使用して多数のさまざまな操作を実行できるコンポーネントが用意されています。

![Anypoint Studio でリストされた Salesforce Connector およびその操作](/mulesoft/current/ja-jp/mule-runtime/4.7/_images/about-mule-apps-salesforce-connector.png)

Figure 2. Anypoint Studio でリストされた Salesforce Connector およびその操作

## [](#モジュール)モジュール

モジュールは、値の圧縮データの集約、Java 機能の使用、JSON を処理するための追加機能の使用などを可能にすることで、アプリケーションの柔軟性を高めるために作成されたコンポーネントをグループにまとめたものです。モジュールによって提供される機能は、従来のアプリケーションコーディングのレベルではさらに増えます。

たとえば、XML Module には XML ドキュメントからデータを抽出して処理できるコンポーネントが用意されています。

![Anypoint Studio でリストされた XML Module およびそのコンポーネント](/mulesoft/current/ja-jp/mule-runtime/4.7/_images/about-mule-apps-xml-module.png)

Figure 3. Anypoint Studio でリストされた XML Module およびそのコンポーネント

## [](#関連情報)関連情報

- [コネクタとモジュール (Mule 4 用)](https://docs.mulesoft.com/connectors/)