---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1c2c0226a990f820a81d1aa13a91feb3a72378cb37344b57087ea8f12681c64e
title: Anypoint Studio を使用した Zuora Connector 6.0 の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/zuora-connector/latest/zuora-connector-studio.md
canonical_url: https://docs.mulesoft.com/jp/zuora-connector/latest/zuora-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1077d865ee400baaa0bd82abe3787dbecd300146dfb14db45f70c0ab5d377ea1
description: MuleSoft Documentation Site
products:
  - Zuora Connector
release: "6.0"
latest: true
---
# Anypoint Studio を使用した Zuora Connector 6.0 の設定

Anypoint Studio (Studio) エディターは、Mule アプリケーション、プロパティ、および設定ファイルの設計と更新に役立ちます。

Studio でコネクタを追加および設定する手順は、次のとおりです。

1. [Mule プロジェクトを作成します](#create-mule-project)​。
2. [コネクタを Mule プロジェクトに追加します](#add-connector-to-project)​。
3. [コネクタのフローの入力元を設定します。](#configure-input-source)
4. [フローにコネクタの操作を追加します](#add-connector-operation)​。
5. [コネクタのグローバル要素を設定します](#configure-global-element)​。

[「アプリケーションログの表示」](#view-app-log)​で説明されているように、コネクタを実行するときに、アプリケーションログを表示して問題を確認できます。

Studio で初めてコネクタを設定する場合は、​[「Anypoint Studio を使用したコネクタの設定」](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)​を参照してください。このトピックを参照した後、コネクタ項目についての詳細情報が必要な場合は、​[「Zuora Connector リファレンス」](https://docs.mulesoft.com/jp/zuora-connector/latest/zuora-connector-reference)​を参照してください。

## [](#create-mule-project)Mule プロジェクトを作成する

Studio で、コネクタを追加および設定する新しい Mule プロジェクトを作成します。

1. Studio で、​**\[File (ファイル)\] > \[New (新規)\] > \[Mule Project (Mule プロジェクト)\]**​ を選択します。
2. Mule プロジェクトの名前を入力して、​**\[Finish (完了)\]**​ をクリックします。

## [](#add-connector-to-project)コネクタを Mule プロジェクトに追加する

Zuora Connector を Mule プロジェクトに追加して、XML コードにコネクタの名前空間およびスキーマの場所を自動的に入力し、プロジェクトの ​`pom.xml`​ ファイルに必須の連動関係を追加します。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[(X) Search in Exchange ((X) Exchange 内を検索)\]**​ をクリックします。
2. **\[Add Modules to Project (モジュールをプロジェクトに追加)\]**​ で、検索項目に「​`zuora`​」と入力します。
3. **\[Available modules (使用可能なモジュール)\]**​ で、​**\[Zuora\]**​ をクリックします。
4. **\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。

Studio でコネクタを Mule プロジェクトに追加しても、Studio ワークスペースの他のプロジェクトはそのコネクタを使用できません。

## [](#configure-input-source)ソースの設定

入力元操作は、指定された条件が満たされたときにフローを開始します。 次の入力元のいずれかを設定して、Zuora Connector で使用できます。

- 設定されているホストとポートで要求を受信するたびにフローを開始する ​**HTTP > リスナー**
- `Scheduler`​: 時間ベースの条件が満たされたときにフローを開始

たとえば、HTTP リスナーを設定する手順は、次のとおりです。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[HTTP\] > \[Listener (リスナー)\]**​ を選択します。
2. **\[Listener\]**​ を Studio キャンバスにドラッグします。
3. **\[Listener (リスナー)\]**​ 設定画面で、必要に応じて ​**\[Display Name (表示名)\]**​ 項目の値を変更します。
4. **\[Path (パス)\]**​ 項目の値を指定します。
5. **\[Connector configuration (コネクタ設定)\]**​ 項目の横にあるプラス記号 (+) をクリックして、アプリケーション内の HTTP リスナーのすべてのインスタンスで使用できるグローバル要素を設定します。
6. **\[General (一般)\]**​ タブで、コネクタの接続情報を指定します。
7. **\[TLS\]**​ タブで、必要に応じてコネクタの TLS 情報を指定します。
8. **\[Advanced (詳細)\]**​ タブで、必要に応じて再接続戦略を含む再接続情報を指定します。
9. **\[Test Connection (接続をテスト)\]**​ をクリックして、Mule が指定されたサーバーに接続できることを確認します。
10. **\[OK\]**​ をクリックします。

## [](#add-connector-operation)フローにコネクタの操作を追加する

フローにコネクタの操作を追加すると、そのコネクタで実行する特定の操作をすぐに定義できます。

Zuora Connector の操作を追加するには、次の手順に従います。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで ​**\[Zuora\]**​ を選択し、目的の操作を選択します。
2. その操作を Studio キャンバスの入力元の右にドラッグします。

## [](#configure-global-element)コネクタのグローバル要素を設定する

コネクタを設定する場合、アプリケーション内のそのコネクタのすべてのインスタンスで使用できるグローバル要素を設定することをお勧めします。グローバル要素を設定するには、コネクタが対象の Zuora システムにアクセスするために使用する認証ログイン情報を指定する必要があります。

Zuora Connector のグローバル要素を設定する手順は、次のとおりです。

1. Studio キャンバスでコネクタの名前を選択します。
2. 操作の設定画面で、​**\[Connector configuration (コネクタ設定)\]**​ 項目の横にあるプラス記号 (+) をクリックし、グローバル要素設定項目にアクセスします。
3. **\[General (一般)\]**​ タブで、次の必須値を入力して次の認証を設定します。
    
    - [**Basic Auth Connection Type (基本認証接続種別)**](#basic-auth)
    - [**OAuth2 Connection Provider (OAuth2 接続プロバイダー)**](#oauth-authentication)
        
        ANT スタイルのプロパティプレースホルダーを含む設定ファイルを参照するか (推奨)、グローバル設定プロパティに認証ログイン情報を入力できます。プロパティプレースホルダーを使用する利点とその設定方法については、​[「Anypoint Connector 設定」](https://docs.mulesoft.com/connectors/introduction/intro-connector-configuration-overview)​を参照してください。
4. **\[Advanced (詳細)\]**​ タブで、必要に応じて再接続戦略を含む再接続情報を指定します。
5. **\[Test Connection (接続をテスト)\]**​ をクリックして、Mule が指定されたサーバーに接続できることを確認します。
6. **\[OK\]**​ をクリックします。

### [](#basic-auth)基本認証

**\[Global Element Properties (グローバル要素のプロパティ)\]**​ 画面の ​**\[General (一般)\]**​ タブで次の情報を入力し、基本認証を設定します。

- **Username (ユーザー名)**​  
    Zuora ユーザー名
- **Password (パスワード)**​  
    Zuora パスワード
- **Base Uri (ベース URI)**​  
    インスタンスの Zuora REST API のベースパス。例: `[https://apisandbox-api.zuora.com:443/](https://apisandbox-api.zuora.com:443/)`​。

次のスクリーンショットは、基本認証の設定例を示しています。

![基本認証の \[Global Element Properties (グローバル要素プロパティ)\] ウィンドウ](_images/zuora-5-basic-auth-studio.png)

### [](#oauth-authentication)OAuth 2.0

Unresolved include directive in modules/ROOT/pages/zuora-connector-studio.adoc - include::connectors::partial$oauth2-description.adoc\[\]

**\[Global Element Properties (グローバル要素のプロパティ)\]**​ 画面の ​**\[General (一般)\]**​ タブで次の情報を入力し、OAuth 2.0 認証を設定します。

- **Client id (クライアント ID)**​  
    クライアントの ID。
- **Client Secret (クライアントシークレット)**​  
    クライアントを認証するために使用されるクライアントシークレット。
- **Token URL (トークン URL)**​  
    サービスプロバイダーの accessToken エンドポイント URL。例: `https://rest.apisandbox.zuora.com/oauth/token`
- **Scopes (スコープ)**​  
    OAuth ダンス時に要求する Oauth スコープのカンマ区切りのリスト。指定しない場合、デフォルトのアノテーションの OAuth スコープになります。

## [](#view-app-log)アプリケーションログの表示

問題を確認するため、アプリケーションログを次の方法で表示できます。

- アプリケーションを Anypoint Platform から実行している場合、出力は Anypoint Studio のコンソールウィンドウに表示される。
- コマンドラインから Mule を使用してアプリケーションを実行している場合、アプリケーションログは OS コンソールに表示される。

アプリケーションのログファイル (​`log4j2.xml`​) でログファイルパスがカスタマイズされていない場合、デフォルトの場所 ​`MULE_HOME/logs/<app-name>.log`​ でアプリケーションログを表示することもできます。

## [](#次のステップ)次のステップ

Studio でアプリケーションを設定したら、​[「Zuora の例」](https://docs.mulesoft.com/jp/zuora-connector/latest/zuora-connector-examples)​セクションを参照して Zuora Connector をお試しください。

## [](#関連情報)関連情報

[MuleSoft ヘルプセンター](https://help.mulesoft.com)