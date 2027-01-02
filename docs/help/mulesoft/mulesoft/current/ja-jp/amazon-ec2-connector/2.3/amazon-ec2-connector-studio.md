---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b390c26a07ea7fb452e3db0a80333da637ca047f410b1a437812f7b736f93baa
title: Anypoint Studio を使用した Amazon EC2 Connector の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amazon-ec2-connector/2.3/amazon-ec2-connector-studio.md
canonical_url: https://docs.mulesoft.com/jp/amazon-ec2-connector/2.3/amazon-ec2-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6b1c0c12ae7aed863648e6d659fc1645d53e3def4143e24eb74ca76925a9ce3e
description: MuleSoft Documentation Site
products:
  - Amazon EC2 Connector
release: "2.3"
latest: false
---
# Anypoint Studio を使用した Amazon EC2 Connector の設定

Anypoint Studio (Studio) エディターは、Mule アプリケーション、プロパティ、および設定ファイルの設計と更新に役立ちます。

Studio でコネクタを追加および設定する手順は、次のとおりです。

1. [Mule プロジェクトを作成します](#create-mule-project)​。
2. [コネクタを Mule プロジェクトに追加します](#add-connector-to-project)​。
3. [コネクタのフローの入力元を設定します](#configure-input-source)​。
4. [フローにコネクタの操作を追加します](#add-connector-operation)​。
5. [コネクタのグローバル要素を設定します](#configure-global-element)​。

[「アプリケーションログの表示」](#view-app-log)​で説明されているように、コネクタを実行するときに、アプリケーションログを表示して問題を確認できます。

Studio で初めてコネクタを設定する場合は、​[「Anypoint Studio を使用したコネクタの設定」](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)​を参照してください。このトピックを参照した後、コネクタ項目についての詳細情報が必要な場合は、​[「Amazon EC2 リファレンス」](https://docs.mulesoft.com/jp/amazon-ec2-connector/2.3/amazon-ec2-connector-reference)​を参照してください。

## [](#create-mule-project)Mule プロジェクトを作成する

Studio で、コネクタを追加および設定する新しい Mule プロジェクトを作成します。

1. Studio で、​**\[File (ファイル)\] > \[New (新規)\] > \[Mule Project (Mule プロジェクト)\]**​ を選択します。
2. Mule プロジェクトの名前を入力して、​**\[Finish (完了)\]**​ をクリックします。

## [](#add-connector-to-project)コネクタを Mule プロジェクトに追加する

Amazon EC2 Connector を Mule プロジェクトに追加して、XML コードにコネクタの名前空間およびスキーマの場所を自動的に入力し、プロジェクトの ​`pom.xml`​ ファイルに必須の連動関係を追加します。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[(X) Search in Exchange ((X) Exchange 内を検索)\]**​ をクリックします。
2. **\[Add Modules to Project (モジュールをプロジェクトに追加)\]**​ で、検索項目に「​`amazon ec2`​」と入力します。
3. **\[Available modules (使用可能なモジュール)\]**​ で ​**\[Amazon EC2 Connector\]**​ をクリックします。
4. **\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。

Studio でコネクタを Mule プロジェクトに追加しても、Studio ワークスペースの他のプロジェクトはそのコネクタを使用できません。

## [](#configure-input-source)ソースの設定

ソースは、指定された条件が満たされたときにフローを開始します。 次のソースのいずれかを設定して、Amazon EC2 Connector で使用できます。

- **\[HTTP\] > \[Listener\]**​  
    設定されたホストとポートで要求を受信するたびにフローを開始する
- **Scheduler**​  
    時間ベースの条件が満たされたときにフローを開始する

たとえば、HTTP リスナーを設定する手順は、次のとおりです。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[HTTP\] > \[Listener\]**​ を選択します。
2. **\[Listener\]**​ を Studio キャンバスにドラッグします。
3. **\[Listener (リスナー)\]**​ 設定画面で、必要に応じて ​**\[Display Name (表示名)\]**​ 項目の値を変更します。
4. **\[Path (パス)\]**​ 項目の値を指定します。
5. **\[Connector configuration (コネクタ設定)\]**​ 項目の横にあるプラス記号 (+) をクリックして、アプリケーション内の HTTP ​**Listener**​ のすべてのインスタンスで使用できるグローバル要素を設定します。
6. **\[General (一般)\]**​ タブで、コネクタの接続情報を指定します。
7. **\[TLS\]**​ タブで、必要に応じてコネクタの TLS 情報を指定します。
8. **\[Advanced (詳細)\]**​ タブで、必要に応じて再接続戦略を含む再接続情報を指定します。
9. **\[Test Connection (接続をテスト)\]**​ をクリックして、Mule が指定されたサーバーに接続できることを確認します。
10. **\[OK\]**​ をクリックします。

## [](#add-connector-operation)フローにコネクタの操作を追加する

フローにコネクタの操作を追加すると、そのコネクタで実行する特定の操作をすぐに定義できます。

Amazon EC2 Connector の操作を追加するには、次の手順に従います。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[Amazon EC2\]**​ を選択し、目的の操作を選択します。
2. その操作を Studio キャンバスの入力元の右にドラッグします。

## [](#configure-global-element)コネクタのグローバル要素を設定する

コネクタを設定する場合、アプリケーション内のそのコネクタのすべてのインスタンスで使用できるグローバル要素を設定することをお勧めします。グローバル要素を設定するには、コネクタが対象の Amazon EC2 システムにアクセスするために必要な認証ログイン情報を指定する必要があります。Amazon EC2 Connector では、基本認証とロール認証がサポートされています。

Amazon EC2 Connector のグローバル要素を設定するには、次の手順に従います。

1. Studio キャンバスでコネクタの名前を選択します。
2. 操作の設定画面で、​**\[Connector configuration (コネクタ設定)\]**​ 項目の横にあるプラス記号 (​**+**​) をクリックし、グローバル要素設定項目にアクセスします。
3. **\[General (一般)\]**​ タブの ​**\[Connection (接続)\]**​ から、認証種別を選択します。
    
    - [**Basic (基本)**](#basic_authentication)
    - [**Role (ロール)**](#role-authentication)
        
        ANT スタイルのプロパティプレースホルダーを含む設定ファイルを参照するか (推奨)、グローバル設定プロパティに認証ログイン情報を入力できます。プロパティプレースホルダーを使用する利点とその設定方法については、​[「Anypoint Connector 設定」](https://docs.mulesoft.com/connectors/introduction/intro-connector-configuration-overview)​を参照してください。
4. **\[Advanced (詳細)\]**​ タブで、必要に応じて再接続戦略を含む再接続情報を指定します。
5. **\[Test Connection (接続をテスト)\]**​ をクリックして、Mule が指定されたサーバーに接続できることを確認します。
6. **\[OK\]**​ をクリックします。

### [](#basic_authentication)基本認証

**\[Global Element Properties (グローバル要素のプロパティ)\]**​ 画面の ​**\[General (一般)\]**​ タブで次の情報を入力し、基本認証を設定します。

- **Name (名前)**​  
    設定の名前。
- **Connection (接続)**​  
    **\[Basic (基本)\]**​ を選択します。
- **Session Token (セッショントークン)**​  
    Amazon Security Token Service (STS) が提供するセッショントークン。
- **Access Key (アクセスキー)**​  
    Amazon アカウントを所有するユーザーを一意に識別する英数字のテキスト文字列。
- **Secret Key (シークレットキー)**​  
    パスワードとして機能する、Amazon が提供するキー。
- **Try Default AWS Credentials Provider Chain (デフォルトの AWS ログイン情報プロバイダーチェーンを試す)**​  
    AWS 環境からログイン情報を取得するには、​`true`​ に設定します。
- **Region Endpoint (リージョンエンドポイント)**​  
    サービスのリージョンのエンドポイント。

次のイメージは、基本認証の設定例を示しています。

![認証を設定するには、\*\[Connection (接続)\]\* 項目で \*\[Basic (基本)\]\* を選択し、\*\[General (一般)\]\* タブの項目に入力します。](_images/mule-amazon-ec2-global-config.png)

Figure 1. 基本認証の項目

最初の項目は、コネクタが基本認証を使用することを指定する場所を示しています。2 番目の項目は、基本認証に関連する項目を含む ​**\[General (一般)\]**​ タブを示しています。

### [](#role-authentication)ロール認証

グローバル要素設定画面の ​**\[General (一般)\]**​ タブで次の情報を入力し、ロール認証を設定します。

- **Name (名前)**​  
    設定の名前。
- **Connection (接続)**​  
    **\[Role (ロール)\]**​ を選択します。
- **Role ARN (ロール ARN)**​  
    クロスアカウントアクセスを取得することを前提とするロール。
- **Access Key (アクセスキー)**​  
    Amazon アカウントを所有するユーザーを一意に識別する英数字のテキスト文字列。
- **Secret Key (シークレットキー)**​  
    パスワードとして機能する、Amazon が提供するキー。
- **Try Default AWS Credentials Provider Chain (デフォルトの AWS ログイン情報プロバイダーチェーンを試す)**​  
    AWS 環境からログイン情報を取得するには、​`true`​ に設定します。
- **Region Endpoint (リージョンエンドポイント)**​  
    サービスのリージョンのエンドポイント。

## [](#view-app-log)アプリケーションログの表示

問題を確認するため、アプリケーションログを次の方法で表示できます。

- アプリケーションを Anypoint Platform から実行している場合、アプリケーションログ出力は Anypoint Studio のコンソールウィンドウに表示されます。
- コマンドラインから Mule を使用してアプリケーションを実行している場合、アプリケーションログ出力は OS コンソールに表示されます。

アプリケーションのログファイル (​`log4j2.xml`​) でログファイルパスがカスタマイズされていない場合、デフォルトの場所 ​`MULE_HOME/logs/<app-name>.log`​ でアプリケーションログを表示することもできます。ログパスは、アプリケーションログファイル ​`log4j2.xml`​ で設定できます。

## [](#次のステップ)次のステップ

グローバル要素と接続情報を設定したら、​[「例」](https://docs.mulesoft.com/jp/amazon-ec2-connector/2.3/amazon-ec2-connector-examples)​トピックで詳細な設定手順を参照してください。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Amazon EC2 リファレンス](https://docs.mulesoft.com/jp/amazon-ec2-connector/2.3/amazon-ec2-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)