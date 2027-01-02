---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e8c6bb10cdaf3e8d4809c2288a2ef77d1f781f7dc9743ed9a3c8dad820702adc
title: Studio を使用した LDAP Connector 3.5 の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/ldap-connector/3.5/ldap-connector-use-studio.md
canonical_url: https://docs.mulesoft.com/jp/ldap-connector/3.5/ldap-connector-use-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a0e370a2841d690ae5110e84d7da9372bbb9dcd59ab20fa7d5942a855f970d11
description: MuleSoft Documentation Site
products:
  - LDAP Connector
release: "3.5"
latest: false
---
# Studio を使用した LDAP Connector 3.5 の設定

Anypoint Studio (Studio) エディターは、Mule アプリケーション、プロパティ、および設定ファイルの設計と更新に役立ちます。

Studio でコネクタを追加および設定する手順は、次のとおりです。

1. [Mule プロジェクトを作成します](#create-mule-project)​。
2. [コネクタを Mule プロジェクトに追加します](#add-connector-to-project)​。
3. [コネクタのフローのソースを設定します](#configure-source)​。
4. [フローにコネクタの操作を追加します](#add-connector-operation)​。
5. [コネクタのグローバル要素を設定します](#configure-global-element)​。
6. [その他のコネクタ項目を設定します](#configure-other-fields)​。

[「アプリケーションログの表示」](#view-app-log)​で説明されているように、コネクタを実行するときに、リアルタイムでアプリケーションログを表示して問題を確認できます。

Studio で初めてコネクタを設定する場合は、​[「Anypoint Studio を使用したコネクタの設定」](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)​を参照してください。このトピックを参照した後、コネクタ項目についての詳細情報が必要な場合は、​[「LDAP Connector リファレンス」](https://docs.mulesoft.com/jp/ldap-connector/3.5/ldap-connector-reference)​を参照してください。

## [](#create-mule-project)Mule プロジェクトを作成する

Studio で、コネクタを追加および設定する新しい Mule プロジェクトを作成します。

1. Studio で、​**\[File (ファイル)\] > \[New (新規)\] > \[Mule Project (Mule プロジェクト)\]**​ を選択します。
2. Mule プロジェクトの名前を入力して、​**\[Finish (完了)\]**​ をクリックします。

## [](#add-connector-to-project)コネクタを Mule プロジェクトに追加する

Lightweight Directory Access Protocol 用 Anypoint Connector (LDAP Connector) を Mule プロジェクトに追加して、XML コードにコネクタの名前空間およびスキーマの場所を自動的に入力し、プロジェクトの ​`pom.xml`​ ファイルに必須の連動関係を追加します。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[(X) Search in Exchange ((X) Exchange 内を検索)\]**​ をクリックします。
2. **\[Add Dependencies to Project (連動関係をプロジェクトに追加)\]**​ で、検索項目に「​`ldap`​」と入力します。
3. **\[Available modules (使用可能なモジュール)\]**​ で ​**\[LDAP Connector\]**​ をクリックします。
4. **\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。

Studio でコネクタを Mule プロジェクトに追加しても、Studio ワークスペースの他のプロジェクトはそのコネクタを使用できません。

## [](#configure-source)ソースの設定

ソースは、指定された条件が満たされたときにフローを開始します。次の入力元のいずれかを設定して、LDAP Connector で使用できます。

- On Modified Objects
    
    LDAP データオブジェクトが変更されたときにフローを開始する
- On New Objects
    
    新しい LDAP データオブジェクトが作成されたときにフローを開始する
- HTTP リスナー
    
    設定されたホストとポートで要求を受信するたびにフローを開始する
- スケジューラー
    
    時間ベースの条件が満たされたときにフローを開始する

たとえば、​**\[On Modified Objects\]**​ ソースを設定する手順は、次のとおりです。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[On Modified objects\]**​ を選択します。
2. **\[On Modified Objects\]**​ を Studio キャンバスにドラッグします。
3. 表示名をカスタマイズする場合は、​**\[Display Name (表示名)\]**​ 項目の値を変更します。
4. **\[Connector configuration (コネクタ設定)\]**​ 項目で、既存のグローバル要素を選択するか、プラス記号 (​**+**​) をクリックして新しいグローバル要素を設定します。
5. **\[General (一般)\]**​ タブで、接続のプリンシパル識別名 (DN)、認証メカニズム、設定 URL を指定します。
6. **\[Advanced (詳細)\]**​ タブで、再接続戦略を含む再接続情報を指定します。
7. **\[Test Connection (接続をテスト)\]**​ をクリックして、Mule が指定されたサーバーに接続できることを確認します。
8. **\[On Modified Objects\]**​ 設定画面で、​**\[Base DN (ベース DN)\]**​ 項目の値を指定します。
9. **\[OK\]**​ をクリックします。

## [](#add-connector-operation)フローにコネクタの操作を追加する

フローにコネクタの操作を追加するときは、そのコネクタで実行するアクションを指定しています。

LDAP Connector の操作を追加するには、次の手順に従います。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで ​**\[LDAP\]**​ を選択し、目的の操作を選択します。
2. その操作を Studio キャンバスの入力元の横にドラッグします。

## [](#configure-global-element)コネクタのグローバル要素を設定する

コネクタを設定する場合、アプリケーション内のそのコネクタのすべてのインスタンスで使用できるグローバル要素を設定します。グローバル要素を設定するには、コネクタが対象の LDAP システムにアクセスするために必要な認証ログイン情報を指定する必要があります。

LDAP Connector のグローバル要素を設定する手順は、次のとおりです。

1. Studio キャンバスで操作を選択します。
2. 操作の ​**\[General (一般)\]**​ 設定画面で、​**\[+\]**​ をクリックして、グローバル要素設定項目にアクセスします。
3. **\[General (一般)\]**​ タブの ​**\[Connection (接続)\]**​ で接続種別を選択し、関連付けられた接続項目に入力します。
    
    SSL および TLS 接続種別の設定についての詳細は、​[「SSL 接続種別の設定」](#ssl-connection-type)​および​[「TLS 接続種別の設定」](#tls-connection-type)​を参照してください。
    
    ANT スタイルのプロパティプレースホルダーを含む設定ファイルを参照するか (推奨)、グローバル設定プロパティに認証ログイン情報を入力できます。プロパティプレースホルダーを使用する利点とその設定方法については、​[「Anypoint Connector 設定」](https://docs.mulesoft.com/connectors/introduction/intro-connector-configuration-overview)​を参照してください。
4. **\[Advanced (詳細)\]**​ タブで、必要に応じて再接続戦略を含む再接続情報を指定します。
5. **\[Test Connection (接続をテスト)\]**​ をクリックして、Mule が指定されたサーバーに接続できることを確認します。
6. **\[OK\]**​ をクリックします。

### [](#ssl-connection-type)SSL 接続種別の設定

SSL 接続種別を設定するには、Anypoint Studio を使用して LDAP グローバル要素で SSL 接続をセットアップします。

1. グローバル要素の ​**\[Connection (接続)\]**​ 項目で ​`SSL Configuration`​ を選択します。
2. 必須項目に入力します。

ポート 636 を使用して SSL に接続します。

SSL 接続種別をセットアップする場合、1 つのカスタムトラストストアをセットアップできます。このシナリオをサポートするために、コネクタで JVM のデフォルトトラストストアパスが上書きされます。これは、このトラストストアを使用する他のプロセスに影響する可能性があります。

### [](#tls-connection-type)TLS 接続種別の設定

TLS 接続種別を設定するには、Studio を使用して LDAP グローバル要素で TLS 接続をセットアップします。

1. グローバル要素の ​**\[Connection (接続)\]**​ 項目で ​`TLS Configuration`​ を選択します。
2. **\[Advanced (詳細)\]**​ タブを選択します。
3. **\[Extended configurations (拡張設定)\]**​ 項目で、​**\[Edit inline (インライン編集)\]**​ を選択し、​`org.mule.module.ldap.trustStorePath`​ および ​`org.mule.module.ldap.trustStorePassword`​ のキー値を追加します。
4. ネイティブ LDAP プーリング機能が無効になっていることを確認します。たとえば、JNDI を使用している場合、​`com.sun.jndi.ldap.connect.pool=true`​ などの属性は使用しないでください。使用すると TLS 使用時に問題が発生します。

関連付けられた URL 内で ​`ldaps`​ の代わりに ​`ldap`​ を使用することで、ポート 389 を使用して TLS に接続します。

TLS 接続の設定例は、​[「一般的なトラストストアをセットアップする」](https://docs.mulesoft.com/jp/ldap-connector/3.5/ldap-connector-examples#set-up-common-truststore)​を参照してください。

## [](#configure-other-fields)その他のコネクタ項目の設定

LDAP Connector のグローバル要素を設定したら、コネクタの他の必須項目を設定します。必須項目は、使用するコネクタ操作によって異なります。

## [](#view-app-log)アプリケーションログの表示

問題を確認するため、アプリケーションログを次の方法で表示できます。

- アプリケーションを Anypoint Platform から実行している場合、アプリケーションログ出力は Anypoint Studio のコンソールウィンドウに表示されます。
- コマンドラインから Mule を使用してアプリケーションを実行している場合、アプリケーションログ出力はオペレーティングシステムのコンソールに表示されます。

アプリケーションのログファイル (​`log4j2.xml`​) でログファイルパスがカスタマイズされていない場合、デフォルトの場所 ​`MULE_HOME/logs/<app-name>.log`​ でアプリケーションログにアクセスすることもできます。ログパスは、アプリケーションログファイル ​`log4j2.xml`​ で設定できます。

## [](#次のステップ)次のステップ

Studio を設定したら、​[LDAP Connector の例](https://docs.mulesoft.com/jp/ldap-connector/3.5/ldap-connector-examples)​を試すことができます。

## [](#関連情報)関連情報

- [Anypoint Studio を使用したコネクタの設定](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)
- [LDAP Connector リファレンス](https://docs.mulesoft.com/jp/ldap-connector/3.5/ldap-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)