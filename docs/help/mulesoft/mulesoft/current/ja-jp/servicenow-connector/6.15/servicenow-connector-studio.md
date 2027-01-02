---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 20e947f5def98148ae37f9a0e4a0388920cc6d0ee275ad9ff2722e16f9d8cddf
title: Anypoint Studio を使用した ServiceNow Connector 6.15 の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/servicenow-connector/6.15/servicenow-connector-studio.md
canonical_url: https://docs.mulesoft.com/jp/servicenow-connector/6.15/servicenow-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0b5c02d61d8669d7eaace7f68313b341e73e3fd69da01dcd3e9d1223ee537813
description: MuleSoft Documentation Site
products:
  - ServiceNow Connector
release: "6.15"
latest: false
---
# Anypoint Studio を使用した ServiceNow Connector 6.15 の設定

Anypoint Studio (Studio) エディターは、Mule アプリケーション、プロパティ、および設定ファイルの設計と更新に役立ちます。

Studio でコネクタを追加および設定する手順は、次のとおりです。

1. [Mule プロジェクトを作成します](#create-mule-project)​。
2. [コネクタを Mule プロジェクトに追加します](#add-connector-to-project)​。
3. [コネクタのフローのソースを設定します](#configure-input-source)​。
4. [フローにコネクタの操作を追加します](#add-connector-operation)​。
5. [コネクタのグローバル要素を設定します](#configure-global-element)​。

[「アプリケーションログの表示」](#view-app-log)​で説明されているように、コネクタを実行するときに、アプリケーションログを表示して問題を確認できます。

Studio で初めてコネクタを設定する場合は、​[「Anypoint Studio を使用したコネクタの設定」](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)​を参照してください。このトピックを参照した後、コネクタ項目についての詳細情報が必要な場合は、​[「ServiceNow Connector リファレンス」](https://docs.mulesoft.com/jp/servicenow-connector/6.15/servicenow-reference)​を参照してください。

## [](#create-mule-project)Mule プロジェクトを作成する

Studio で、コネクタを追加および設定する新しい Mule プロジェクトを作成します。

1. Studio で、​**\[File (ファイル)\] > \[New (新規)\] > \[Mule Project (Mule プロジェクト)\]**​ を選択します。
2. Mule プロジェクトの名前を入力して、​**\[Finish (完了)\]**​ をクリックします。

## [](#add-connector-to-project)コネクタを Mule プロジェクトに追加する

ServiceNow Connector を Mule プロジェクトに追加して、XML コードにコネクタの名前空間およびスキーマの場所を自動的に入力し、プロジェクトの ​`pom.xml`​ ファイルに必須の連動関係を追加します。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[(X) Search in Exchange ((X) Exchange 内を検索)\]**​ をクリックします。
2. **\[Add Dependencies to Project (連動関係をプロジェクトに追加)\]**​ ウィンドウで、検索項目に「​`servicenow`​」と入力します。
3. **\[Available modules (使用可能なモジュール)\]**​ で ​**\[ServiceNow Connector\]**​ をクリックします。
4. **\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。

Studio でコネクタを Mule プロジェクトに追加しても、Studio ワークスペースの他のプロジェクトはそのコネクタを使用できません。

## [](#configure-input-source)ソースの設定

ソースは、指定された条件が満たされたときにフローを開始します。 次の入力元のいずれかを設定して、ServiceNow Connector で使用できます。

- **\[HTTP\] > \[Listener\]**​  
    設定されたホストとポートで要求を受信するたびにフローを開始する
- **Scheduler (スケジューラー)**​  
    時間ベースの条件が満たされたときにフローを開始する

たとえば、HTTP ​**リスナー**​を設定する手順は、次のとおりです。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[HTTP\] > \[Listener (リスナー)\]**​ を選択します。
2. **\[Listener\]**​ を Studio キャンバスにドラッグします。
3. **\[Listener (リスナー)\]**​ 設定画面で、必要に応じて ​**\[Display Name (表示名)\]**​ 項目の値を変更します。
4. **\[Path (パス)\]**​ 項目の値を指定します。
5. **\[Connector configuration (コネクタ設定)\]**​ 項目の横にあるプラス記号 (​**+**​) をクリックして、アプリケーション内の HTTP の ​**Listener**​ のすべてのインスタンスで使用できるグローバル要素を設定します。
6. **\[General (一般)\]**​ タブで、コネクタの接続情報を指定します。
7. **\[TLS\]**​ タブで、必要に応じてコネクタの TLS 情報を指定します。
8. **\[Advanced (詳細)\]**​ タブで、必要に応じて再接続戦略を含む再接続情報を指定します。
9. **\[Test Connection (接続をテスト)\]**​ をクリックして、Mule が指定されたサーバーに接続できることを確認します。
10. **\[OK\]**​ をクリックします。

## [](#add-connector-operation)フローにコネクタの操作を追加する

フローにコネクタの操作を追加すると、そのコネクタで実行する特定の操作をすぐに定義できます。

ServiceNow Connector の操作を追加するには、次の手順に従います。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで ​**\[ServiceNow\]**​ を選択し、目的の操作を選択します。
2. その操作を Studio キャンバスのソースの右にドラッグします。

## [](#configure-global-element)コネクタのグローバル要素を設定する

コネクタを設定する場合、アプリケーション内のそのコネクタのすべてのインスタンスで使用できるグローバル要素を設定することをお勧めします。グローバル要素を設定するには、コネクタが対象の ServiceNow システムにアクセスするために必要な認証ログイン情報を指定する必要があります。ServiceNow Connector は、基本認証種別と OAuth2 認証種別をサポートします。

ServiceNow Connector のグローバル要素を設定する手順は、次のとおりです。

1. Studio キャンバスで操作を選択します。
2. 操作の設定画面で、​**\[Connector configuration (コネクタ設定)\]**​ 項目の横にあるプラス記号 (​**+**​) をクリックし、グローバル要素設定項目にアクセスします。
3. **\[General (一般)\]**​ タブの ​**\[Connection (接続)\]**​ で、設定する認証方式を選択します。
    
    - [基本認証](#basic-authentication)
    - [OAuth 2.0 Authorization Code (OAuth 2.0 認証コード)](#oauth-2-auth-code)
    
    ANT スタイルのプロパティプレースホルダーを含む設定ファイルを参照するか (推奨)、グローバル設定プロパティに認証ログイン情報を入力できます。プロパティプレースホルダーを使用する利点とその設定方法については、​[「Anypoint Connector 設定」](https://docs.mulesoft.com/connectors/introduction/intro-connector-configuration-overview)​を参照してください。
4. **\[Advanced (詳細)\]**​ タブで、必要に応じて再接続戦略を含む再接続情報を指定します。
5. **\[Test Connection (接続をテスト)\]**​ をクリックして、Mule が指定されたサーバーに接続できることを確認します。
6. **\[OK\]**​ をクリックします。

### [](#basic-authentication)基本認証

1. ServiceNow 設定の ​**\[General (一般)\]**​ タブで、​**\[Connection (接続)\]**​ ドロップダウンリストから ​**\[Basic Authentication (基本認証)\]**​ を選択します。
2. 次の基本認証の値を入力します。
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Username (ユーザー名)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow にログインするための名前</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Password (パスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユーザー名に対応するパスワード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Service Address (サービスアドレス)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">WSDL エンドポイント</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>ServiceNow Version (ServiceNow バージョン)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用する ServiceNow バージョン</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>User table list (ユーザーテーブルリスト)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ログインするユーザーのカスタムテーブル</p></td>
</tr>
</tbody>
</table>
    
    ![基本認証が選択されているグローバル要素の接続設定](/mulesoft/current/ja-jp/servicenow-connector/6.15/_images/servicenow-studio-connection-6.7.0.png)
3. **\[OK\]**​ をクリックします。

#### [](#basic-authentication-http-message-dispatcher-provider-基本認証-http-メッセージディスパッチャープロバイダー)Basic Authentication HTTP Message Dispatcher Provider (基本認証 HTTP メッセージディスパッチャープロバイダー)

1. **\[Transport (トランスポート)\]**​ タブをクリックします。
2. **\[Transport Configuration (トランスポート設定)\]**​ で ​**\[Basic auth http message dispatcher provider (基本認証 HTTP メッセージディスパッチャープロバイダー)\]**​ を選択します。
3. 次の必須値を入力します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>User Name (ユーザー名)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow にログインするための名前</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Password (パスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユーザー名に対応するパスワード</p></td>
</tr>
</tbody>
</table>

#### [](#basic-authentication-http-requester-based-transport-provider-基本認証の-http-リクエスターベースのトランスポートプロバイダー)Basic Authentication HTTP Requester Based Transport Provider (基本認証の HTTP リクエスターベースのトランスポートプロバイダー)

1. **\[Transport (トランスポート)\]**​ タブをクリックします。
2. **\[Transport Configuration (トランスポート設定)\]**​ で ​**\[Http requester based transport provider (基本認証の HTTP リクエスターベースのトランスポートプロバイダー)\]**​ を選択します。
3. **\[Requester config (リクエスター設定)\]**​ を選択するか、または、緑色のプラス記号をクリックして新しく作成します。
    
    ![基本認証の \[Transport Configuration (トランスポート設定)\] タブ](_images/servicenow-studio-requester-config.png)
4. 必須値を入力します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Host (ホスト)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">WSDL エンドポイント</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Username (ユーザー名)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow にログインするためのユーザー名</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Password (パスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユーザー名に対応するパスワード</p></td>
</tr>
</tbody>
</table>

### [](#oauth-2-auth-code)OAuth2.0 認証

Unresolved include directive in modules/ROOT/pages/servicenow-connector-studio.adoc - include::connectors::partial$oauth2-description.adoc\[\]

OAuth 2.0 認証をセットアップする手順は、次のとおりです。

1. ServiceNow 設定の ​**\[General (一般)\]**​ タブで、​**\[Connection (接続)\]**​ ドロップダウンリストから ​**\[OAuth 2.0 Authorization Code (OAuth 2.0 認証コード)\]**​ を選択します。
2. OAuth 接続の値を指定します。

![OAuth 2.0 認証コードによる認証を設定するための \[General (一般)\] タブ](_images/servicenow-oauth.png)

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Service Address (サービスアドレス)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow のインスタンスエンドポイント</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Consumer key (コンシューマーキー)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">登録されているアプリケーションのクライアント ID</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Consumer secret (コンシューマーシークレット)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">登録されているアプリケーションのクライアントシークレット</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorization url (認証 URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">OAuth ダンスを開始するためのエンドポイント</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Access token url (アクセストークン URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アクセストークンを取得するためのエンドポイント</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Resource owner id (リソースオーナー ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インスタンスのアプリケーションレジストリで設定されている OAuth クライアント ID。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Listener config (リスナー設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTP リスナーの設定</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Callback path (コールバックパス)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アクセストークンコールバックエンドポイントのパス。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorize path (認証パス)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">OAuth ダンスをトリガーするローカル HTTP エンドポイントのパス。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>External callback url (外部コールバック URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コールバックエンドポイントがプロキシの背後にあるか、直接 URL 以外でアクセスする必要がある場合、このパラメーターを使用して、OAuth プロバイダーがコールバックへのアクセスに使用する必要のある URL を指定します。</p></td>
</tr>
</tbody>
</table>

OAuth 2.0 接続を使用して ServiceNow エンドポイントにアクセスするには、Mule アプリケーションを起動した後に手動で OAuth ダンスを実行する必要があります。

1. 次のいずれかを実行して OAuth ダンスを開始します。
    
    - OAuth 設定で \[Resource owner id (リソースオーナー ID)\] パラメーターが設定されている場合、ブラウザーで次の URL を使用します。​`<resourceOwnerId>`​ は正しい値に置き換えてください。
        
        `http://localhost:8081 authorize?resourceOwnerId=<resourceOwnerId>`
    - OAuth 設定で \[Resource owner id (リソースオーナー ID)\] パラメーターが設定されていない場合、次の URL を使用します。
        
        `http://localhost:8081/authorize`
2. \[Login (ログイン)\] 画面で、ServiceNow インスタンスのログイン詳細を入力して、​**\[Login (ログイン)\]**​ をクリックします。
3. **\[Authorize (認証)\]**​ 画面で ​**\[Allow (許可)\]**​ をクリックします。
    
    OAuth ダンスに成功し、アクセストークンが取得されたことを示す確認メッセージが表示されます。

## [](#view-app-log)アプリケーションログの表示

問題を確認するため、アプリケーションログを次の方法で表示できます。

- アプリケーションを Anypoint Platform から実行している場合、出力は Anypoint Studio のコンソールウィンドウに表示される。
- コマンドラインから Mule を使用してアプリケーションを実行している場合、アプリケーションログは OS コンソールに表示される。

アプリケーションのログファイル (​`log4j2.xml`​) でログファイルパスがカスタマイズされていない場合、デフォルトの場所 ​`MULE_HOME/logs/<app-name>.log`​ でアプリケーションログを表示することもできます。

## [](#次のステップ)次のステップ

ServiceNow Connector を Studio で設定したら、​[「例」](https://docs.mulesoft.com/jp/servicenow-connector/6.15/servicenow-connector-examples)​を参照してコネクタを試してください。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)