---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 048acc2b5d062ef72f4a9fca6d3b767ee3add2103a1ffe7c0f242298e66f5679
title: Anypoint Studio を使用した SAP SuccessFactors Connector 4.1 の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/sap-successfactors-connector/4.1/sap-successfactors-connector-studio.md
canonical_url: https://docs.mulesoft.com/jp/sap-successfactors-connector/4.1/sap-successfactors-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a3731c1aef5afbda53a4959390a1efd65c0096d333ac0af615cce7489ffbf39c
description: MuleSoft Documentation Site
products:
  - SAP SuccessFactors Connector
release: "4.1"
latest: false
---
# Anypoint Studio を使用した SAP SuccessFactors Connector 4.1 の設定

Anypoint Studio (Studio) エディターは、Mule アプリケーション、プロパティ、および設定ファイルの設計と更新に役立ちます。

Studio でコネクタを追加および設定する手順は、次のとおりです。

1. [Mule プロジェクトを作成します](#create-mule-project)​。
2. [コネクタを Mule プロジェクトに追加します](#add-connector-to-project)​。
3. [コネクタのフローの入力元を設定します。](#configure-input-source)
4. [フローにコネクタの操作を追加します](#add-connector-operation)​。
5. [コネクタのグローバル要素を設定します](#configure-global-element)​。

[「アプリケーションログの表示」](#view-app-log)​で説明されているように、コネクタを実行するときに、アプリケーションログを表示して問題を確認できます。

Studio で初めてコネクタを設定する場合は、​[「Anypoint Studio を使用したコネクタの設定」](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)​を参照してください。このトピックを参照した後、コネクタ項目についての詳細情報が必要な場合は、​[「SAP SuccessFactors リファレンス」](https://docs.mulesoft.com/jp/sap-successfactors-connector/4.1/sap-successfactors-connector-reference)​を参照してください。

## [](#create-mule-project)Mule プロジェクトを作成する

Studio で、コネクタを追加および設定する新しい Mule プロジェクトを作成します。

1. Studio で、​**\[File (ファイル)\] > \[New (新規)\] > \[Mule Project (Mule プロジェクト)\]**​ を選択します。
2. Mule プロジェクトの名前を入力して、​**\[Finish (完了)\]**​ をクリックします。

## [](#add-connector-to-project)コネクタを Mule プロジェクトに追加する

SAP SuccessFactors Connector を Mule プロジェクトに追加して、XML コードにコネクタの名前空間およびスキーマの場所を自動的に入力し、プロジェクトの ​`pom.xml`​ ファイルに必須の連動関係を追加します。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[(X) Search in Exchange ((X) Exchange 内を検索)\]**​ をクリックします。
2. **\[Add Modules to Project (モジュールをプロジェクトに追加)\]**​ で、検索項目に「​`successfactors`​」と入力します。
3. **\[Available modules (使用可能なモジュール)\]**​ で、​**\[SuccessFactors\]**​ をクリックします。
4. **\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。

Studio でコネクタを Mule プロジェクトに追加しても、Studio ワークスペースの他のプロジェクトはそのコネクタを使用できません。

## [](#configure-input-source)ソースの設定

ソースは、指定された条件が満たされたときにフローを開始します。 次のソースのいずれかを SAP SuccessFactors Connector で使用するように設定できます。

- **\[HTTP\] > \[Listener\]**​  
    設定されたホストとポートで要求を受信するたびにフローを開始する
- **Scheduler**​  
    時間ベースの条件が満たされたときにフローを開始する

たとえば、HTTP ​**リスナー**​を設定する手順は、次のとおりです。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[HTTP\] > \[Listener\]**​ を選択します。
2. **\[Listener\]**​ を Studio キャンバスにドラッグします。
3. **\[Listener (リスナー)\]**​ 設定画面で、必要に応じて ​**\[Display Name (表示名)\]**​ 項目の値を変更します。
4. **\[Path (パス)\]**​ 項目の値を指定します。
5. **\[Connector configuration (コネクタ設定)\]**​ 項目の横にあるプラス記号 (​**+**​) をクリックして、アプリケーション内の HTTP ​**Listener**​ のすべてのインスタンスで使用できるグローバル要素を設定します。
6. **\[General (一般)\]**​ タブで、コネクタの接続情報を指定します。
7. **\[TLS\]**​ タブで、必要に応じてコネクタの TLS 情報を指定します。
8. **\[Advanced (詳細)\]**​ タブで、必要に応じて再接続戦略を含む再接続情報を指定します。
9. **\[Test Connection (接続をテスト)\]**​ をクリックして、Mule が指定されたサーバーに接続できることを確認します。
10. **\[OK\]**​ をクリックします。

## [](#add-connector-operation)フローにコネクタの操作を追加する

フローにコネクタの操作を追加すると、そのコネクタで実行する特定の操作をすぐに定義できます。

SuccessFactors Connector の操作を追加する手順は、次のとおりです。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで ​**\[SuccessFactors\]**​ を選択し、目的の操作を選択します。
2. その操作を Studio キャンバスの入力元の右にドラッグします。

## [](#configure-global-element)コネクタのグローバル要素を設定する

コネクタを設定する場合、アプリケーション内のそのコネクタのすべてのインスタンスで使用できるグローバル要素を設定することをお勧めします。グローバル要素を設定するには、コネクタが対象の SAP SuccessFactors システムにアクセスするために必要な認証ログイン情報を指定する必要があります。SuccessFactors Connector では、基本認証方式と OAuth 2.0 認証方式がサポートされます。

SuccessFactors Connector のグローバル要素を設定する手順は、次のとおりです。

1. Studio キャンバスで操作を選択します。
2. 操作の設定画面で、​**\[Connector configuration (コネクタ設定)\]**​ 項目の横にあるプラス記号 (​**+**​) をクリックし、グローバル要素設定項目にアクセスします。
3. **\[General (一般)\]**​ タブの ​**\[Connection (接続)\]**​ で、設定する認証方式を選択します。
    
    - [**Basic (基本)**](#basic-authentication)
    - [**OAuth Authentication (OAuth 認証)**](#oauth-authentication)
    
    ANT スタイルのプロパティプレースホルダーを含む設定ファイルを参照するか (推奨)、グローバル設定プロパティに認証ログイン情報を入力できます。プロパティプレースホルダーを使用する利点とその設定方法については、​[「Anypoint Connector 設定」](https://docs.mulesoft.com/connectors/introduction/intro-connector-configuration-overview)​を参照してください。
4. **\[Advanced (詳細)\]**​ タブで、必要に応じて再接続戦略を含む再接続情報を指定します。
5. **\[Test Connection (接続をテスト)\]**​ をクリックして、Mule が指定されたサーバーに接続できることを確認します。
6. **\[OK\]**​ をクリックします。

### [](#basic-authentication)基本認証

**\[Global Element Properties (グローバル要素のプロパティ)\]**​ 画面の ​**\[General (一般)\]**​ タブで次の情報を入力し、基本認証を設定します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">パラメーター</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Company ID (会社 ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">会社 ID。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">User Name (ユーザー名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続するためのユーザー名。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Password (パスワード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続するためのパスワード。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Data Center’s Endpoint URL (データセンターのエンドポイント URL)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuccessFactors Web API URL。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enable Session Reuse (セッション再利用を有効化)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セッションが存続します。</p></td>
</tr>
</tbody>
</table>

次の画像は、基本認証設定の例を示しています。

![\[Global Element Properties (グローバル要素プロパティ)\] ウィンドウでの基本認証](_images/sap-successfactors-basic-config.png)

Figure 1. 基本認証の項目

最初の項目は、コネクタが基本認証を使用して SuccessFactors に接続することを指定する場所を示しています。2 番目の項目は、基本認証に関連する項目を含む ​**\[General (一般)\]**​ タブを示しています。

### [](#oauth-authentication)OAuth SAML Bearer Assertion Authentication (OAuth SAML ベアラーアサーション認証)

Unresolved include directive in modules/ROOT/pages/sap-successfactors-connector-studio.adoc - include::connectors::partial$oauth2-description.adoc\[\]

グローバル要素設定画面の ​**\[General (一般)\]**​ タブで次の情報を入力し、SAML ベアラーアサーション認証を設定します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">パラメーター</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Client ID (クライアント ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">OAuth で使用するクライアント ID。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">User ID (ユーザー ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuccessFactors アカウントへのログインに使用するユーザー ID。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The private key from the X.509 certificate (X.509 証明書からの非公開キー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuccessFactors が生成した X.509 証明書から取得した非公開キー。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Company Id (会社 ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">会社 ID。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">トークン URL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">OAuth ベアラートークンを生成するために ID プロバイダーに渡されるトークン URL (例: <code>https://api4.successfactors.com/oauth/token</code>​)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Authorization URL (認証 URL)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SAML アサーションの取得に使用する ID プロバイダー URL (例: <code>https://api4.successfactors.com/oauth/idp</code>​)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Data Center’s Endpoint URL (データセンターのエンドポイント URL)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuccessFactors Web API URL。</p></td>
</tr>
</tbody>
</table>

## [](#フローの実行方法)フローの実行方法

1. **Package Explorer**​ で、プロジェクトの名前を右クリックし、​**\[Run As (別のユーザーとして実行)\] > \[Mule Application (Mule アプリケーション)\]**​ をクリックします。
2. アプリケーションの起動時にコンソールを確認します。エラーが発生していない場合、次のようなメッセージが表示されます。

```text
************************************************************
INFO  2019-07-14 22:12:42,003 [main] org.mule.module.launcher.DeploymentDirectoryWatcher:
++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
+ Mule is up and kicking (every 5000ms)                    +
++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
INFO  2019-07-14 22:12:42,006 [main] org.mule.module.launcher.StartupSummaryDeploymentListener:
**********************************************************
*  - - + DOMAIN + - -               * - - + STATUS + - - *
**********************************************************
* default                           * DEPLOYED           *
**********************************************************

************************************************************************
* - - + APPLICATION + - -   * - - + DOMAIN + - -  * - - + STATUS + - - *
************************************************************************
* myapp                     * default             * DEPLOYED           *
************************************************************************
```

## [](#view-app-log)アプリケーションログの表示

問題を確認するため、アプリケーションログを次の方法で表示できます。

- アプリケーションを Anypoint Platform から実行している場合、アプリケーションログ出力は Anypoint Studio のコンソールウィンドウに表示されます。
- コマンドラインから Mule を使用してアプリケーションを実行している場合、アプリケーションログ出力は OS コンソールに表示されます。

アプリケーションのログファイル (​`log4j2.xml`​) でログファイルパスがカスタマイズされていない場合、デフォルトの場所 ​`MULE_HOME/logs/<app-name>.log`​ でアプリケーションログを表示することもできます。ログパスは、アプリケーションログファイル ​`log4j2.xml`​ で設定できます。

## [](#次のステップ)次のステップ

グローバル要素と接続情報を設定したら、コネクタの他の項目を設定します。​[「追加設定情報」](https://docs.mulesoft.com/jp/sap-successfactors-connector/4.1/sap-successfactors-connector-config-topics)​で、詳細な設定手順を参照してください。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [SAP SuccessFactors Connector リファレンス](https://docs.mulesoft.com/jp/sap-successfactors-connector/4.1/sap-successfactors-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)