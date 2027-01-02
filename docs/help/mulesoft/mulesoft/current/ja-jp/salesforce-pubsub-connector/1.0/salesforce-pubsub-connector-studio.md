---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e44ffdcbc7e2c4a154f6e1767e4dc58f556b5fe20e7a6b6d8ea8e6c62bc26e3b
title: Anypoint Studio を使用した Salesforce Pub/Sub Connector 1.0 の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/salesforce-pubsub-connector/1.0/salesforce-pubsub-connector-studio.md
canonical_url: https://docs.mulesoft.com/jp/salesforce-pubsub-connector/1.0/salesforce-pubsub-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5fb661a8164a3175b79b102b7713f47eb1c389a15e8af1f11874e5c354ce42ad
description: MuleSoft Documentation Site
products:
  - Salesforce Pub/Sub Connector
release: "1.0"
latest: true
---
# Anypoint Studio を使用した Salesforce Pub/Sub Connector 1.0 の設定

Anypoint Studio (Studio) エディターは、Mule アプリケーション、プロパティ、および設定ファイルの設計と更新に役立ちます。

Studio でコネクタを追加および設定する手順は、次のとおりです。

1. [Mule プロジェクトを作成します](#create-mule-project)​。
2. [コネクタを Mule プロジェクトに追加します](#add-connector-to-project)​。
3. [コネクタのフローのソースを設定します](#configure-source)​。
4. [フローにコネクタの操作を追加します](#add-connector-operation)​。
5. [コネクタのグローバル要素を設定します](#configure-global-element)​。
6. [その他のコネクタ項目を設定します](#configure-other-fields)​。

[「アプリケーションログの表示」](#view-app-log)​で説明されているように、コネクタを実行するときに、リアルタイムでアプリケーションログを表示して問題を確認できます。

Studio で初めてコネクタを設定する場合は、​[「Anypoint Studio を使用したコネクタの設定」](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)​を参照してください。このトピックを読んだ後でコネクタ項目に関する追加情報が必要な場合は、​[「Salesforce Pub/Sub Connector リファレンス」](https://docs.mulesoft.com/jp/salesforce-pubsub-connector/1.0/salesforce-pubsub-connector-reference)​を参照してください。

## [](#create-mule-project)Mule プロジェクトを作成する

Studio で、コネクタを追加および設定する新しい Mule プロジェクトを作成します。

1. Studio で、​**\[File (ファイル)\] > \[New (新規)\] > \[Mule Project (Mule プロジェクト)\]**​ を選択します。
2. Mule プロジェクトの名前を入力して、​**\[Finish (完了)\]**​ をクリックします。

## [](#add-connector-to-project)コネクタを Mule プロジェクトに追加する

Salesforce Pub/Sub Connector を Mule プロジェクトに追加して、XML コードにコネクタの名前空間およびスキーマの場所を自動的に入力し、プロジェクトの ​`pom.xml`​ ファイルに必須の連動関係を追加します。

1. **\[Mule Palette (Mule パレット)\]**​ で、​**\[(X) Search in Exchange ((X) Exchange 内を検索)\]**​ をクリックします。
2. **\[Add Dependencies to Project (連動関係をプロジェクトに追加)\]**​ で、検索項目に​`「Salesforce Pub/Sub」`​と入力します。
3. **\[Available modules (使用可能なモジュール)\]**​ で \[<Salesforce Pub/Sub>\] をクリックします。
4. **\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。

Studio でコネクタを Mule プロジェクトに追加しても、Studio ワークスペースの他のプロジェクトはそのコネクタを使用できません。

## [](#configure-source)ソースの設定

ソースは、指定された条件が満たされたときにフローを開始します。 次のソースのいずれかを with Salesforce Pub/Sub Connector で使用するために設定できます。

- Subscribe Channel Listener  
    ストリーミングチャネルをサブスクライブします。このソースでは、サブスクライブ後に発生した新規イベントについてチャネル関連の通知設定が提供されます。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">チャネルのサブスクリプションを作成する前に、チャネルを Salesforce にパブリッシュする必要があります。</td></tr></tbody></table>
- HTTP Listener (HTTP リスナー)  
    設定されたホストとポートで要求を受信するたびにフローを開始する
- スケジューラー  
    時間ベースの条件が満たされたときにフローを開始する

たとえば、​**Subscribe channel listener**​ ソースを設定するには、次の手順を実行します。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[Subscribe channel listener\]**​ を選択します。
2. **\[Subscribe channel listener\]**​ を Studio キャンバスにドラッグします。
3. 必要に応じて ​**\[Display Name (表示名)\]**​ 項目の値を変更します。
4. ドロップダウン項目から ​**\[Channel Name (チャネル名)\]**​ を選択します。
5. 使用可能な 4 つの種別から ​**\[Replay Option (再生オプション)\]**​ を選択します。
    
    - `Latest (最新)`
        
        サブスクライバーが、クライアントのサブスクライブ後にブロードキャストされた新規イベントを受信します。
    - `Earliest (最古)`
        
        サブスクライバーが、サーバーの保持期間中の過去のイベントと、サブスクリプション後に送信された新規イベントを含め、すべてのイベントを受信します。
    - `Custom replay id (カスタム再生 ID)`
        
        サブスクライバーが、再生 ID の値が指定した値より大きいイベントのみを受信します。
    - `Replay id from object store (オブジェクトストアの再生 ID)`
        
        サブスクライバーが、再生 ID の値がオブジェクトストアの指定した値より大きいイベントのみを受信します。値が指定されていない場合、デフォルトの ​`[Earliest (最古)]`​ になります。​**\[Object Store Name (オブジェクトストア名)\]**​ および ​**\[Object Store Key (オブジェクトストアキー)\]**​ 項目の値を指定して、目的のオブジェクトストアに接続し、再生 ID 値を取得します。​`[Replay id from object store (オブジェクトストアの再生 ID)]`​ を使用する方法についての詳細は、​[オブジェクトストアの再生 ID を保存する](#store-objectstore)​を参照してください。
6. 必要に応じて、​**\[Batch events size (バッチイベントサイズ)\]**​ 項目の値を指定します。
7. **\[Connector configuration (コネクタ設定)\]**​ 項目の横にあるプラス記号 (​**+**​) をクリックして、アプリケーション内の ​**Subscribe channel listener**​ ソースのすべてのインスタンスで使用できるグローバル要素を設定します。
8. **\[Security (セキュリティ)\]**​ タブで、必要に応じてコネクタの TLS 情報を指定します。
9. **\[Advanced (詳細)\]**​ タブで、必要に応じて再接続戦略を含む再接続情報を指定します。
10. **\[Test Connection (接続をテスト)\]**​ をクリックして、Mule が指定されたサーバーに接続できることを確認します。
11. **\[OK\]**​ をクリックします。

### [](#store-objectstore)オブジェクトストアの再生 ID を保存する

**Subscribe channel listener**​ ソースの ​`[Replay id from object store (オブジェクトストアの再生 ID)]`​ オプションを使用するには、まずオブジェクトストアの再生 ID 値を保存する必要があります。

1. [ソースの設定](#configure-source)​で説明されているように、​**Subscribe channel listener**​ ソースを Studio フローに追加します。
2. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[Object Store Connector\]**​ から ​**\[Store (保存)\]**​ を選択します。
3. **\[Store (保存)\]**​ を Studio キャンバスにドラッグします。
4. 必要に応じて ​**\[Display Name (表示名)\]**​ 項目の値を変更します。
5. **\[Key (キー)\]**​ 項目の値 (再生 ID) を追加します。これは、オブジェクトストアから再生 ID を取得するときに後で使用するキーです。
6. **\[Value (値)\]**​ 項目の値を設定します。これは、保存する再生 ID 値です。この例では、​`payload.replayId`​ です。
7. 必要に応じて、​**\[Fail if present (存在する場合は失敗)\]**​ および ​**\[Fail on null value (null 値の場合は失敗)\]**​ 項目のデフォルト値を変更します。同じキーを使用して再生 ID の新しい値を保存する必要があるため、​**\[Fail if present (存在する場合は失敗)\]**​ の値は常に ​`false`​ にする必要があります。
8. **\[Object store (オブジェクトストア)\]**​ 項目の横にあるプラス記号 (​**+**​) をクリックし、オブジェクトストアを設定します。これは、再生 ID 値が保存されるオブジェクトストアで、ソースはここから再生 ID 値を取得します。
9. ここで宣言される ​**\[Object store (オブジェクトストア)\]**​ および ​**\[Key (キー)\]**​ 項目の値は、ソースの ​`[Replay id from object store (オブジェクトストアの再生 ID)]`​ オプションで使用される値と同じになります。

## [](#add-connector-operation)フローにコネクタの操作を追加する

フローにコネクタの操作を追加するときは、そのコネクタで実行するアクションを指定しています。

Salesforce Pub/Sub Connector の操作を追加する手順は、次のとおりです。

1. **\[Mule Palette (Mule パレット)\]**​ で、​**\[Salesforce Pub/Sub\]**​ を選択し、目的の操作を選択します。
2. その操作を Studio キャンバスの入力元の横にドラッグします。

## [](#configure-global-element)コネクタのグローバル要素を設定する

コネクタを設定する場合、アプリケーション内のそのコネクタのすべてのインスタンスで使用できるグローバル要素を設定します。グローバル要素を設定するには、コネクタが対象の Salesforce Pub/Sub システムにアクセスするために必要な認証ログイン情報を指定する必要があります。Salesforce Pub/Sub Connector では、\[Basic Authentication (基本認証)\]、\[OAuth v2.0\]、\[OAuth JWT\]、\[OAuth Username Password (OAuth ユーザー名/パスワード)\]、\[OAuth SAML\] がサポートされます。

Salesforce Pub/Sub Connector のグローバル要素を設定する手順は、次のとおりです。

1. Studio キャンバスで操作を選択します。
2. 操作の ​**\[General (一般)\]**​ 設定画面で、​**\[Add (追加)\]**​ アイコンをクリックして、グローバル要素設定項目にアクセスします。
3. **\[General (一般)\]**​ タブの ​**\[Connection (接続)\]**​ で、設定する認証方式を選択します。
    
    - [基本認証](#basic-authentication)
    - [OAuth v2.0](#oauth2)
    - [OAuth JWT](#oauth-jwt)
    - [OAuth Username Password](#oauth-username-password)
    - [OAuth SAML](#oauth-saml)
    
    ANT スタイルのプロパティプレースホルダーを含む設定ファイルを参照するか (推奨)、グローバル設定プロパティに認証ログイン情報を入力できます。プロパティプレースホルダーを使用する利点とその設定方法については、​[「Anypoint Connector 設定」](https://docs.mulesoft.com/connectors/introduction/intro-connector-configuration-overview)​を参照してください。
4. **\[Advanced (詳細)\]**​ タブで、必要に応じて再接続戦略を含む再接続情報を指定します。
5. **\[Test Connection (接続をテスト)\]**​ をクリックして、Mule が指定されたサーバーに接続できることを確認します。
6. **\[OK\]**​ をクリックします。

### [](#basic-authentication)基本認証

**\[Global Element Properties (グローバル要素のプロパティ)\]**​ 画面の ​**\[General (一般)\]**​ タブで次の情報を入力し、基本認証を設定します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">ユーザーアクション</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Name (名前)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>設定名を入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection (接続)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[Basic Authentication (基本認証)]</strong>​ を選択します。</p>
</div></div></td>
</tr>
</tbody>
</table>

次のイメージは、基本認証の設定例を示しています。

![\[Connection (接続)\] セクションでは \[Basic Authentication (基本認証)\] が選択され、\[General (一般)\] タブでは認証項目が入力されている](_images/basic-authentication.png)

### [](#oauth2)OAuth v2.0

Unresolved include directive in modules/ROOT/pages/salesforce-pubsub-connector-studio.adoc - include::connectors::partial$oauth2-description.adoc\[\]

グローバル要素設定画面の ​**\[General (一般)\]**​ タブで次の情報を入力し、OAuth v2.0 認証を設定します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">ユーザーアクション</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Name (名前)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>設定名を入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection (接続)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[OAuth v2.0]</strong>​ を選択します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Consumer Key (コンシューマーキー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サービスプロバイダーに登録されている OAuth コンシューマーキーを入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Consumer Secret (コンシューマーシークレット)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サービスプロバイダーに登録されている OAuth コンシューマーシークレットを入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Listener Config (リスナー設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アクセストークンコールバックエンドポイントで要求をリスンする HTTP リスナー設定を入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Callback Path (コールバックパス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アクセストークンコールバックエンドポイントのパスを入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorize Path (認証パス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OAuth ダンスをトリガーするローカル HTTP エンドポイントのパスを入力します。</p>
</div></div></td>
</tr>
</tbody>
</table>

次の画像は、OAuth v2.0 認証の設定例を示しています。

![\[Connection (接続)\] セクションでは \[OAuth v2.0\] が選択され、\[General (一般)\] タブでは認証項目が入力されている](_images/oauth2.png)

### [](#oauth-jwt)OAuth JWT

グローバル要素設定画面の ​**\[General (一般)\]**​ タブで次の情報を入力し、OAuth JWT 認証を設定します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">ユーザーアクション</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Name (名前)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>設定名を入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection (接続)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[OAuth JWT]</strong>​ を選択します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Consumer Key (コンシューマーキー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Salesforce 接続アプリケーションのコンシューマーキーを入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Key Store (キーストア)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>認証時にデータへの署名に使用するキーストアへのパスを入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Store Password (ストアのパスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>キーストアのパスワードを入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Principal (プリンシパル)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>目的の Salesforce ユーザーの代理でアクションを実行するユーザーのユーザー名を入力します。</p>
</div></div></td>
</tr>
</tbody>
</table>

次の画像は、OAuth JWT 認証の設定例を示しています。

![\[Connection (接続)\] セクションでは \[OAuth JWT\] が選択され、\[General (一般)\] タブでは認証項目が入力されている](_images/oauth-jwt.png)

### [](#oauth-username-password)OAuth Username Password

グローバル要素設定画面の ​**\[General (一般)\]**​ タブで次の情報を入力し、OAuth ユーザー名/パスワード認証を設定します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">ユーザーアクション</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Name (名前)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>設定名を入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection (接続)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[OAuth Username Password (OAuth ユーザー名/パスワード)]</strong>​ を選択します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Consumer Key (コンシューマーキー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Salesforce 接続アプリケーションのコンシューマーキーを入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Consumer Secret (コンシューマーシークレット)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションのコンシューマーシークレット (リモートアクセスの詳細のコンシューマーシークレット) を入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Username (ユーザー名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>セッションの初期化に使用するユーザー名を入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Password (パスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ユーザーの認証に使用するパスワードを入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Principal (プリンシパル)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>目的の Salesforce ユーザーの代理でアクションを実行するユーザーのユーザー名を入力します。</p>
</div></div></td>
</tr>
</tbody>
</table>

次の画像は、OAuth ユーザー名/パスワード認証の設定例を示しています。

![\[Connection (接続)\] セクションでは \[OAuth Username Password (OAuth ユーザー名/パスワード)\] が選択され、\[General (一般)\] タブでは認証項目が入力されている](_images/oauth-username-password.png)

### [](#oauth-saml)OAuth SAML

グローバル要素設定画面の ​**\[General (一般)\]**​ タブで次の情報を入力し、OAuth SAML 認証を設定します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">ユーザーアクション</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Name (名前)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>設定名を入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection (接続)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[OAuth SAML]</strong>​ を選択します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Consumer Key (コンシューマーキー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Salesforce 接続アプリケーションのコンシューマーキーを入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Key Store (キーストア)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>認証時にデータへの署名に使用するキーストアへのパスを入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Store Password (ストアのパスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>キーストアのパスワードを入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Principal (プリンシパル)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>目的の Salesforce ユーザーの代理でアクションを実行するユーザーのユーザー名を入力します。</p>
</div></div></td>
</tr>
</tbody>
</table>

次の画像は、OAuth SAML 認証の設定例を示しています。

![\[Connection (接続)\] セクションでは \[OAuth SAML\] が選択され、\[General (一般)\] タブでは認証項目が入力されている](_images/oauth-saml.png)

## [](#configure-other-fields)その他のコネクタ項目の設定

Salesforce Pub/Sub Connector のグローバル要素を設定したら、コネクタの他の必須項目を設定します。必須項目は、使用するコネクタ操作によって異なります。

## [](#view-app-log)アプリケーションログの表示

問題を確認するため、アプリケーションログを次の方法で表示できます。

- アプリケーションを Anypoint Platform から実行している場合、アプリケーションログ出力は Anypoint Studio のコンソールウィンドウに表示されます。
- コマンドラインから Mule を使用してアプリケーションを実行している場合、アプリケーションログ出力はオペレーティングシステムのコンソールに表示されます。

アプリケーションのログファイル (​`log4j2.xml`​) でログファイルパスがカスタマイズされていない場合、デフォルトの場所 ​`MULE_HOME/logs/<app-name>.log`​ でアプリケーションログにアクセスすることもできます。ログパスは、アプリケーションログファイル ​`log4j2.xml`​ で設定できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Anypoint Studio を使用したコネクタの設定](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)
- [Salesforce Pub/Sub Connector リファレンス](https://docs.mulesoft.com/jp/salesforce-pubsub-connector/1.0/salesforce-pubsub-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)