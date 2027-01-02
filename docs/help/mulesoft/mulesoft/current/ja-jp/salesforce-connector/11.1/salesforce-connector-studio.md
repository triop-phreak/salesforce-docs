---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 66ce74859179751b8493ef313cf852aa2354ffb4faaac7b5e31c4f3d50f24804
title: Anypoint Studio を使用した Salesforce Connector 11.1 の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/salesforce-connector/11.1/salesforce-connector-studio.md
canonical_url: https://docs.mulesoft.com/jp/salesforce-connector/11.1/salesforce-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f7a835135b5ee09eaa7ac741c9f7219abbef3bd582a1a292a680936424f13167
description: MuleSoft Documentation Site
products:
  - Salesforce Connector
release: "11.1"
latest: false
---
# Anypoint Studio を使用した Salesforce Connector 11.1 の設定

Anypoint Studio (Studio) エディターは、Mule アプリケーション、プロパティ、および設定ファイルの設計と更新に役立ちます。

Studio でコネクタを追加および設定する手順は、次のとおりです。

1. [Mule プロジェクトを作成します](#create-mule-project)​。
2. [コネクタを Mule プロジェクトに追加します](#add-connector-to-project)​。
3. [コネクタのフローのソースを設定します](#configure-input-source)​。
4. [フローにコネクタの操作を追加します](#add-connector-operation)​。
5. [コネクタのグローバル要素を設定します](#configure-global-element)​。
6. [その他のコネクタ項目を設定します](#configure-other-fields)​。

[「アプリケーションログの表示」](#view-app-log)​で説明されているように、コネクタを実行するときに、アプリケーションログを表示して問題を確認できます。

Studio で初めてコネクタを設定する場合は、​[「Anypoint Studio を使用したコネクタの設定」](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)​を参照してください。このトピックを読んだ後でコネクタ項目に関する追加情報が必要な場合は、​[「Salesforce リファレンス」](https://docs.mulesoft.com/jp/salesforce-connector/11.1/salesforce-connector-reference)​を参照してください。

## [](#create-mule-project)Mule プロジェクトを作成する

Studio で、コネクタを追加および設定する新しい Mule プロジェクトを作成します。

1. Studio で、​**\[File (ファイル)\] > \[New (新規)\] > \[Mule Project (Mule プロジェクト)\]**​ を選択します。
2. Mule プロジェクトの名前を入力して、​**\[Finish (完了)\]**​ をクリックします。

## [](#add-connector-to-project)コネクタを Mule プロジェクトに追加する

Salesforce Connector を Mule プロジェクトに追加して、XML コードにコネクタの名前空間およびスキーマの場所を自動的に入力し、プロジェクトの ​`pom.xml`​ ファイルに必須の連動関係を追加します。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[(X) Search in Exchange ((X) Exchange 内を検索)\]**​ をクリックします。
2. **\[Add Modules to Project (モジュールをプロジェクトに追加)\]**​ で、検索項目に「​`salesforce`​」と入力します。
3. **\[Available modules (使用可能なモジュール)\]**​ で、そのコネクタ名をクリックします。
4. **\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。

Studio でコネクタを Mule プロジェクトに追加しても、Studio ワークスペースの他のプロジェクトはそのコネクタを使用できません。

## [](#configure-input-source)ソースの設定

ソースは、指定された条件が満たされたときにフローを開始します。チャネルのサブスクリプションを作成する前に、チャネルまたはトピックを Salesforce にパブリッシュする必要があります。

次のソースのいずれかを Salesforce Connector で使用するように設定できます。

- **On Deleted Object**
    
    Salesforce ユーザーがオブジェクトを削除した時点でアプリケーションを開始します。​`Contact`​、​`Lead`​、​`Account`​、​`Contracts`​、​`Opportunity`​ のオブジェクト種別、またはカスタムオブジェクト名を指定できます。
- **On Modified Object**
    
    Salesforce ユーザーがオブジェクトを変更した時点でアプリケーションを開始します。​`Contact`​、​`Lead`​、​`Account`​、​`Contracts`​、​`Opportunity`​ のオブジェクト種別、またはカスタムオブジェクト名を指定できます。
- **On New Object**
    
    Salesforce ユーザーがオブジェクトを作成した時点でアプリケーションを開始します。​`Contact`​、​`Lead`​、​`Account`​、​`Contracts`​、​`Opportunity`​ のオブジェクト種別、またはカスタムオブジェクト名を指定できます。
- **Replay channel listener**
    
    ストリーミングチャネルをサブスクライブします。このソースでは、24 時間の保持期間内の新規イベントおよび Salesforce で保存されたイベントについてチャネル関連の通知設定が提供されます。指定されたチャネルソースでイベントが発生するとフローがトリガーされます。
- **Replay topic listener**
    
    トピックをサブスクライブします。このソースでは、24 時間の保持期間内の新規イベントおよび Salesforce で保存されたイベントについてトピック関連の通知設定が提供されます。レコードの指定されたトピックでイベントが発生するとフローがトリガーされます。
- **\[HTTP\] > \[Listener\]**​。
    
    設定されたホストとポートで要求を受信するたびにフローを開始する
- **Scheduler**
    
    時間ベースの条件が満たされたときにフローを開始します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">チャネルのサブスクリプションを作成する前に、チャネルまたはトピックを Salesforce にパブリッシュする必要があります。</td></tr></tbody></table>

### [](#ソースの設定の例)ソースの設定の例

たとえば、​**On New Object**​ をソースとして設定する手順は、次のとおりです。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[On New Object\]**​ を選択します。
2. **\[On New Object\]**​ を Studio キャンバスにドラッグします。
3. On New Object のプロパティウィンドウで、​**\[Path (パス)\]**​ 項目の値を指定します。
4. 必要に応じて ​**\[Display Name (表示名)\]**​ 項目の値を変更します。
5. オブジェクト種別を選択し、必要に応じて ​**\[Since (開始日)\]**​ 項目に UTC 値を指定します。
    
    サーバーのタイムゾーンが異なる場合は、​**\[Since (開始日)\]**​ 項目に値を指定する必要があります。この項目を空白にすると、コネクタはローカルタイムスタンプを使用します。
6. **\[Connector configuration (コネクタ設定)\]**​ 項目の横にあるプラス記号 (​**+**​) をクリックして、アプリケーション内の ​**On New Object**​ ソースのすべてのインスタンスで使用できるグローバル要素を設定します。
7. **\[TLS\]**​ タブで、必要に応じてコネクタの TLS 情報を指定します。
8. **\[Advanced (詳細)\]**​ タブで、必要に応じて再接続戦略を含む再接続情報を指定します。
9. **\[Test Connection (接続をテスト)\]**​ をクリックして、Mule が指定されたサーバーに接続できることを確認します。
10. **\[OK\]**​ をクリックします。

### [](#redelivery-policy)Redelivery Policy (再配信ポリシー)

ソースの再配信ポリシーを設定するには、ソースのプロパティウィンドウの ​**\[Redelivery (再配信)\]**​ 項目を最初の失敗後の再配信の最大試行回数に設定します。

このポリシー用のオブジェクトストアを指定できます。オブジェクトストアを指定しない場合、Mule が非永続的なオブジェクトストアを作成します。オブジェクトストアとやり取りするために使用されるトランザクションの数は、再配信ポリシーで設定した再試行回数に基づいて変動します。

再配信ポリシーの設定についての詳細は、​[「再配信ポリシー」](https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy)​を参照してください。

## [](#add-connector-operation)フローにコネクタの操作を追加する

フローにコネクタの操作を追加すると、そのコネクタで実行する特定の操作をすぐに定義できます。

Salesforce Connector の操作を追加する手順は、次のとおりです。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで ​**\[Salesforce\]**​ を選択し、目的の操作を選択します。
2. その操作を Studio キャンバスの入力元の右にドラッグします。

## [](#configure-global-element)コネクタのグローバル要素を設定する

コネクタを設定する場合、アプリケーション内のそのコネクタのすべてのインスタンスで使用できるグローバル要素を設定します。グローバル要素を設定するには、コネクタが対象の Salesforce システムにアクセスするために使用する認証ログイン情報を指定する必要があります。

ANT スタイルのプロパティプレースホルダーを含む設定ファイルを参照するか (推奨)、グローバル設定プロパティに認証ログイン情報を入力できます。プロパティプレースホルダーを使用する利点とその設定方法については、​[「Anypoint Connector 設定」](https://docs.mulesoft.com/connectors/introduction/intro-connector-configuration-overview)​を参照してください。

Salesforce Connector のグローバル要素を設定する手順は、次のとおりです。

1. Studio キャンバスでコネクタの名前を選択します。
2. 操作の設定画面で、​**\[Connector configuration (コネクタ設定)\]**​ 項目の横にあるプラス記号 (+) をクリックし、グローバル要素設定項目にアクセスします。
3. **\[General (一般)\]**​ タブで、次のいずれかの接続の認証方法を選択します。
    
    - [Basic authentication (基本認証)](#basic)
    - [OAuth 2.0 authentication (OAuth 2.0 認証)](#oauth)
    - [OAuth JWT authentication (OAuth JWT 認証)](#oauth-jwt)
    - [OAuth Client Credentials authentication (OAuth クライアントログイン情報認証)](#oauth-client-credentials)
    - [OAuth SAML authentication (OAuth SAML 認証)](#oauth-saml)
    - [OAuth Username Password authentication (OAuth ユーザー名/パスワード認証)](#oauth-username-password)
4. **\[Apex\]**​ タブで、必要に応じて ​[Apex 設定](#apexsets)​を定義します。
5. **\[Advanced (詳細)\]**​ タブで、必要に応じて再接続戦略を含む再接続情報を指定します。
6. **\[Test Connection (接続をテスト)\]**​ をクリックして、Mule が指定されたサーバーに接続できることを確認します。
7. **\[OK\]**​ をクリックします。

### [](#authentication-認証)Authentication (認証)

すべての OAuth 接続で、各リソースのオーナーの ID データを保存するオブジェクトストアを指定できます。オブジェクトストアを指定しない場合、Mule が自動的にデフォルトのオブジェクトストアをプロビジョニングします。アプリケーションは新しいリソースオーナーが認証されると自動的にオブジェクトストアとやり取りし、アクセストークンが更新されるか、アクセストークンが無効化されます。

すべての認証種別で相互 TLS をサポートしています。相互 TLS を使用するには、キーストアファイルとファイルのパスワードが必要です。詳細は「​[キーストアファイルの生成](https://docs.mulesoft.com/jp/salesforce-connector/11.1/salesforce-connector-config-topics#generate-keystore)​」を参照してください。

Studio でコネクタの認証方法を設定するときに、​**\[Security (セキュリティ)\]**​ タブでキーストアファイルへのパスと TLS パスワードを指定します。

Salesforce 環境で相互 TLS 証明書をセットアップする方法については、 [「相互認証証明書の設定」](https://help.salesforce.com/articleView?id=security_keys_uploading_mutual_auth_cert.htm&type=5)​を参照してください。

#### [](#basic)基本認証

基本認証では、認証にユーザー名とパスワードを使用します。

**\[General (一般)\]**​ タブの重要な項目には、次のような項目があります。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Salesforce ユーザー名。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Password (パスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>対応するパスワード。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Security token (セキュリティトークン)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>対応するセキュリティトークン。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Callback path (コールバックパス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コールバックのパス (​<code>/callback</code>​ など)。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>認証 URL</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ユーザー認証を担当する Web サービス URL。これは SOAP 認証要求を処理するように設定されているエンドポイントの URL です。デフォルトは、コネクタによってサポートされる最新の API バージョンが含まれる URL です (例: <code>https://login.salesforce.com/services/Soap/u/60.0</code>​)。</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#oauth)OAuth 2.0 Authentication (認証)

Unresolved include directive in modules/ROOT/pages/salesforce-connector-studio.adoc - include::connectors::partial$oauth2-description.adoc\[\]

OAuth 2.0 では、ユーザーアカウントをホストするサービスにユーザー認証を委任します。

**\[General (一般)\]**​ タブの重要な項目には、次のような項目があります。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Consumer key (コンシューマーキー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Salesforce 接続アプリケーションのコンシューマーキー。コンシューマーキーの生成については、 <a href="https://help.salesforce.com/s/articleView?id=xcloud.connected_app_rotate_consumer_details.htm&amp;type=5">Salesforce ドキュメント</a>​を参照してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Consumer secret (コンシューマーシークレット)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>キーストアのパスワード。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Listener config (リスナー設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>リスナーの設定 (HTTP_Listener_config など)。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Callback path (コールバックパス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コールバックのパス (​<code>/callback</code>​ など)。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Authorize path (認証パス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>認証のパス (​<code>/authorize</code>​ など)。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>External call back url (外部コールバック URL)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コールバック URL (​<code>http://localhost:8085/callback</code>​ など)。</p>
</div></div></td>
</tr>
</tbody>
</table>

**\[Advanced (詳細)\]**​ タブの重要な項目には、次のような項目があります。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Api version (API バージョン)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する API バージョン。デフォルトは、コネクタによってサポートされる最新の API バージョンです。</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#oauth-jwt)OAuth JWT 認証

OAuth JWT では、JSON Web トークン (JWT) 要求を使用する OAuth 2.0 を使用してユーザー認証を行います。

**\[General (一般)\]**​ タブの重要な項目には、次のような項目があります。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Consumer key (コンシューマーキー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Salesforce 接続アプリケーションのコンシューマーキー。コンシューマーキーの生成については、 <a href="https://help.salesforce.com/s/articleView?id=xcloud.connected_app_rotate_consumer_details.htm&amp;type=5">Salesforce ドキュメント</a>​を参照してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Key store (キーストア)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>認証時にデータに署名するキーストアへのパス。「​<a href="https://docs.mulesoft.com/jp/salesforce-connector/11.1/salesforce-connector-config-topics#generate-keystore" class="xref page">キーストアファイルの生成</a>​」を参照してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Store password (ストアのパスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>キーストアのパスワード。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Password (パスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>対応するパスワード。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Certificate Alias (証明書の別名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>指定されたキーストアに複数の証明書が含まれている場合に使用する証明書の別名。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Principal (プリンシパル)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Salesforce ユーザーのユーザー名。</p>
</div></div></td>
</tr>
</tbody>
</table>

**\[Advanced (詳細)\]**​ タブの重要な項目には、次のような項目があります。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Api version (API バージョン)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する API バージョン。デフォルトは、コネクタによってサポートされる最新の API バージョンです。</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#oauth-client-credentials)OAuth クライアントログイン情報認証

OAuth クライアントログイン情報では、クライアント ID とクライアントシークレットを使用して認証を行います。

**\[General (一般)\]**​ タブの重要な項目には、次のような項目があります。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client id (クライアント ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サービスプロバイダーに登録されている OAuth クライアント ID。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client secret (クライアントシークレット)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クライアント ID に対応する OAuth クライアントシークレット。</p>
</div></div></td>
</tr>
</tbody>
</table>

**\[Advanced (詳細)\]**​ タブの重要な項目には、次のような項目があります。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Api version (API バージョン)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する API バージョン。デフォルトは、コネクタによってサポートされる最新の API バージョンです。</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#oauth-saml)OAuth SAML 認証

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">現在、OAuth SAML では ID プロバイダーとして Salesforce のみを使用します。Salesforce を ID プロバイダーとして有効にするには <a href="https://help.salesforce.com/s/articleView?id=xcloud.sso_sfdc_idp_saml_parent.htm&amp;type=5" target="_blank" rel="noopener">「SAML ID プロバイダーとしての Salesforce」</a>​を参照してください。</td></tr></tbody></table>

OAuth SAML では、署名付き SAML 2.0 アサーションを使用する OAuth 2.0 を使用してアクセストークンを要求します。

**\[General (一般)\]**​ タブの重要な項目には、次のような項目があります。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Consumer key (コンシューマーキー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Salesforce 接続アプリケーションのコンシューマーキー。コンシューマーキーの生成については、 <a href="https://help.salesforce.com/s/articleView?id=xcloud.connected_app_rotate_consumer_details.htm&amp;type=5">Salesforce ドキュメント</a>​を参照してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Key store (キーストア)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>認証時にデータに署名するキーストアへのパス。「​<a href="https://docs.mulesoft.com/jp/salesforce-connector/11.1/salesforce-connector-config-topics#generate-keystore" class="xref page">キーストアファイルの生成</a>​」を参照してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Store password (ストアのパスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>キーストアのパスワード。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Password (パスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>対応するパスワード。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Certificate Alias (証明書の別名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>指定されたキーストアに複数の証明書が含まれている場合に使用する証明書の別名。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Principal (プリンシパル)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Salesforce ユーザーのユーザー名。</p>
</div></div></td>
</tr>
</tbody>
</table>

**\[Advanced (詳細)\]**​ タブの重要な項目には、次のような項目があります。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Api version (API バージョン)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する API バージョン。デフォルトは、コネクタによってサポートされる最新の API バージョンです。</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#oauth-username-password)OAuth ユーザー名/パスワード認証

OAuth ユーザー名/パスワード認証では、ユーザーとパスワードを使用する OAuth 2.0 を使用して認証を行います。

**\[General (一般)\]**​ タブの重要な項目には、次のような項目があります。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Consumer key (コンシューマーキー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Salesforce 接続アプリケーションのコンシューマーキー。コンシューマーキーの生成については、 <a href="https://help.salesforce.com/s/articleView?id=xcloud.connected_app_rotate_consumer_details.htm&amp;type=5">Salesforce ドキュメント</a>​を参照してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Consumer secret (コンシューマーシークレット)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Salesforce にアクセスするコネクタのコンシューマーシークレット。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Username (ユーザー名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Salesforce ユーザー名。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Password (パスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>対応するパスワード。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Security token (セキュリティトークン)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>対応するセキュリティトークン。</p>
</div></div></td>
</tr>
</tbody>
</table>

**\[Advanced (詳細)\]**​ タブの重要な項目には、次のような項目があります。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Api version (API バージョン)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する API バージョン。デフォルトは、コネクタによってサポートされる最新の API バージョンです。</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#apexsets)Apex の設定

Salesforce に接続すると、Salesforce Connector は、Apex クラスと呼び出し可能な関連付けられたメソッドの名前を取得します。

Studio で Apex を設定する手順は、次のとおりです。

1. \[global element properties (グローバル要素のプロパティ)\] 画面にある ​**\[Apex\]**​ タブをクリックします。
2. 次の情報を入力します。
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Fetch All Apex SOAP Metadata (すべての Apex SOAP メタデータを取得)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>すべての Apex SOAP クラスのメタデータを取得します。[Apex Class Name (Apex クラス名)] 設定よりも優先されます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Fetch All Apex REST Metadata (すべての Apex REST メタデータを取得)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>すべての Apex REST クラスのメタデータを取得します。[Apex Class Name (Apex クラス名)] 設定よりも優先されます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Apex Class Names (Apex クラス名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>取得するクラスとクラスで公開されるメソッドのセットを制限するために使用する Apex クラス名のリスト。この設定により、多くのクラスを取得する必要がない場合に取得プロセスを高速化できます。有効値:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>None (なし)</strong>​</p>
<div class="paragraph">
<p>DataSense で取得するクラスは指定されません。</p>
</div>
</li>
<li>
<p><strong>From a message (メッセージから)</strong>​</p>
<div class="paragraph">
<p>式を使用してクラス名を指定できます。</p>
</div>
</li>
<li>
<p><strong>Create object manually (オブジェクトを手動で作成)</strong>​</p>
<div class="paragraph">
<p>DataSense が取得するクラス名のリストを作成できます。DataSense は、それらのクラスと関連付けられたメソッドのみを取得します。</p>
</div>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

## [](#configure-other-fields)その他のコネクタ項目の設定

Salesforce Connector のグローバル要素を設定したら、コネクタの他の必須項目を設定します。

次の例は、Salesforce Connector で設定できる多くの操作のうちの 4 つの操作と、それらの操作の重要な項目を示しています。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">操作</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create (作成)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1 件以上の新規レコードを組織のデータに追加します。重要な項目を次に示します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>型</strong>​</p>
<div class="paragraph">
<p>Salesforce オブジェクトの種別</p>
</div>
</li>
<li>
<p><strong>Records (レコード)</strong>​</p>
<div class="paragraph">
<p>関数エディターの式</p>
</div>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Query (クエリ)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>指定されたオブジェクトに対してクエリを実行し、指定された条件と一致するデータを返します。重要な項目を次に示します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>Salesforce query (Salesforce クエリ)</strong>​</p>
<div class="paragraph">
<p>オブジェクトを取得する Salesforce クエリ</p>
</div>
</li>
<li>
<p><strong>パラメーター</strong>​</p>
<div class="paragraph">
<p>Salesforce クエリのプレースホルダーの値</p>
</div>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update (更新)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>組織のデータ内の 1 件以上の既存のレコードを更新します。重要な項目を次に示します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>型</strong>​</p>
<div class="paragraph">
<p>Salesforce オブジェクトの種別</p>
</div>
</li>
<li>
<p><strong>Records (レコード)</strong>​</p>
<div class="paragraph">
<p>更新する Salesforce オブジェクトのコレクションを生成する関数エディターの式</p>
</div>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Delete (削除)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1 件以上の新規レコードを組織のデータから削除します。重要な項目を次に示します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>Records To Delete IDs (削除するレコードの ID)</strong>​</p>
<div class="paragraph">
<p>削除する Salesforce オブジェクトのコレクションを生成する関数エディターの式</p>
</div>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

## [](#view-app-log)アプリケーションログの表示

問題を確認するため、アプリケーションログを次の方法で表示できます。

- アプリケーションを Anypoint Platform から実行している場合、出力は Anypoint Studio のコンソールウィンドウに表示される。
- コマンドラインから Mule を使用してアプリケーションを実行している場合、アプリケーションログは OS コンソールに表示される。

アプリケーションのログファイル (​`log4j2.xml`​) でログファイルパスがカスタマイズされていない場合、デフォルトの場所 ​`MULE_HOME/logs/<app-name>.log`​ でアプリケーションログを表示することもできます。

## [](#次のステップ)次のステップ

Studio のセットアップを完了したら、​[「追加の設定情報」](https://docs.mulesoft.com/jp/salesforce-connector/11.1/salesforce-connector-config-topics)​を参照してください。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)