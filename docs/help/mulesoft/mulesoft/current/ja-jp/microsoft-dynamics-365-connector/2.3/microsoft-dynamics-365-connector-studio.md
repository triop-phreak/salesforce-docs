---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f13c1882be70f103aa85cb49a05d8e875d08603e5d6351bed94042d0766a1a51
title: Microsoft Dynamics 365 - Studio 設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/microsoft-dynamics-365-connector/2.3/microsoft-dynamics-365-connector-studio.md
canonical_url: https://docs.mulesoft.com/jp/microsoft-dynamics-365-connector/2.3/microsoft-dynamics-365-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 346832f65ebfdf6e08010eaf97a8aca236ddb1aa3d78d2e104987e6c8ac6dd91
description: MuleSoft Documentation Site
products:
  - Microsoft Dynamics 365 Connector
release: "2.3"
latest: false
---
# Microsoft Dynamics 365 - Studio 設定

Anypoint Studio でコネクタを設定する手順は、次のとおりです。

1. コネクタをインストールします。
2. コネクタを設定します。
3. コネクタの入力元を設定します。

## [](#プロジェクトへのコネクタの追加)プロジェクトへのコネクタの追加

Anypoint Studio には、Studio プロジェクトにコネクタを追加する 2 つの方法があります。タスクバーの Exchange ボタンから追加するか、\[Mule Palette (Mule パレット)\] から追加します。

### [](#exchange-を使用してコネクタを追加する)Exchange を使用してコネクタを追加する

1. Studio で Mule プロジェクトを作成します。
2. Studio タスクバーの左上にある Exchange ​**(X)**​ アイコンをクリックします。
3. Exchange で、​**\[Login (ログイン)\]**​ をクリックし、Anypoint Platform のユーザー名とパスワードを指定します。
4. Exchange で、「Microsoft Dynamics 365」を検索します。
5. コネクタを選択して ​**\[Add to project (プロジェクトに追加)\]**​ をクリックします。
6. 画面の指示に従って Microsoft Dynamics 365 Connector をインストールします。

### [](#studio-でコネクタに追加する)Studio でコネクタに追加する

1. Studio で Mule プロジェクトを作成します。
2. \[Mule Palette (Mule パレット)\] で、​**\[(X) Search in Exchange ((X) Exchange 内を検索)\]**​ をクリックします。
3. **\[Add Modules to Project (モジュールをプロジェクトに追加)\]**​ で、検索項目に「Microsoft Dynamics 365」と入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ で、Microsoft Dynamics 365 Connector 名をクリックします。
5. **\[Add (追加)\]**​ をクリックします。
6. **\[Finish (完了)\]**​ をクリックします。

## [](#入力元の設定)入力元の設定

**On Modified Object**​ または ​**On New Object**​ を使用して、コネクタの入力元のトリガーを設定します。Microsoft Dynamics 365 の操作でオブジェクトが新規作成されるか変更されると、入力元がコネクタアプリケーションに送信されます。

[「トリガーの必須項目」](https://docs.mulesoft.com/jp/microsoft-dynamics-365-connector/2.3/#trigger-required-fields)​を参照して入力元の操作を設定します。

または、HTTP 要求をリスンするか、スケジューラーを使用して一定間隔で、コネクタアプリケーションをトリガーすることもできます。

## [](#コネクタの設定)コネクタの設定

Anypoint Studio ビジュアルエディターを使用して、Mule プロジェクトを新規作成します。

1. Anypoint Studio で、​**\[File (ファイル)\]**​ > ​**\[New (新規)\]**​ > ​**\[Mule Project (Mule プロジェクト)\]**​ をクリックします。
2. プロジェクト名を指定して、​**\[Finish (完了)\]**​ をクリックします。
3. 「http」を検索し、HTTP Connector をキャンバスにドラッグします。
4. **\[Connector Configuration (コネクタ設定)\]**​ の横にある緑のプラス記号 (+) をクリックし、メニューで ​**\[OK\]**​ をクリックしてデフォルト値を受け入れます。
5. 「365」を検索し、Microsoft Dynamics 365 Connector をキャンバスにドラッグします。 **\[Connector Configuration (コネクタ設定)\]**​ の横にある緑のプラス記号 (+) をクリックし、アクセスログイン情報を指定します。
6. 認証の接続戦略をクリックします。
    
    - Microsoft Dynamics 365 OAuth 2.0 接続
    - Microsoft Dynamics 365 OAuth 2.0 ユーザー名/パスワード

### [](#oauth-2-0-認証を設定する)OAuth 2.0 認証を設定する

OAuth 2.0 認証は、コネクタ自体ではなく Mule Runtime Engine によって実装および管理されます。

OAuth 2.0 認証をセットアップする手順は、次のとおりです。

1. **\[Global Element Properties (グローバル要素のプロパティ)\]**​ 画面の ​**\[General (一般)\]**​ タブで次の必須情報を入力し、​**接続**​認証を設定します。
    
    - **Resource (リソース)**​  
        Microsoft Dynamics 365 インスタンスにアクセスするリソース URL。
    - **Consumer Key (コンシューマーキー)**​  
        サービスプロバイダーに登録されている OAuth コンシューマーキー。
    - **Consumer Secret (コンシューマーシークレット)**​  
        サービスプロバイダーに登録されている OAuth コンシューマーシークレット。
    - **Listener Config (リスナー設定)**​  
        アクセストークンコールバックエンドポイントを受信するリスナーへの参照
    - **Callback Path (コールバックパス)**​  
        アクセストークンコールバックエンドポイントのパス。
    - **Authorize Path (認証パス)**​  
        OAuth ダンスをトリガーするローカル HTTP エンドポイントのパス。
        
        次の画像は、プロパティプレースホルダー値を使用した OAuth 接続設定の例を示しています。
        
        ![OAuth 接続のグローバル要素の設定](/mulesoft/current/ja-jp/microsoft-dynamics-365-connector/2.3/_images/dynamics-oauth-connection.png)
        
        **\[Authorization url (認証 URL)\]**​ と ​**\[Access token url (アクセストークン URL)\]**​ の変数 ​`<authorization-url>`​ と ​`<access-token>`​ を独自の認証 URL とアクセストークン URL に置き換えます。
2. `/authorize`​ パスを Web ページに貼り付けてコールします。
3. 返された Web ページで、ログイン情報を入力するなど、認証手順を実行します。

適切な認証手順を完了したら、Web ページは、​**\[Callback Path (コールバックパス)\]**​ 項目内で設定されたパス (​`/oauth2callback`​ など) に自動的にリダイレクトされます。このリダイレクトには、使用するコネクタのアクセスコードなど、追加のプロパティが含まれます。

アプリケーションが認証されると、コネクタでトークンが自動的に更新されます。ただし、再起動する場合は、​`/authorize`​ パスを再度コールして認証手順を実行する必要があります。

### [](#oauth-2-0-ユーザー名パスワード認証を設定する)OAuth 2.0 ユーザー名/パスワード認証を設定する

OAuth 2.0 ユーザー名/パスワード認証を設定する手順は、次のとおりです。

1. **\[Connector Configuration (コネクタ設定)\]**​ の右にある緑のプラス記号 (+) をクリックします。
2. 次のログイン情報を入力すると、Microsoft Dynamics 365 サーバーにアクセスできます。
    
    - **\[General (一般)\]**​ タブ:
        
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client ID (クライアント ID)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションを Azure Active Directory に登録したときに割り当てられたアプリケーション ID。この ID は Azure Portal で確認できます。​<strong>[Active Directory]</strong>​ をクリックして、ディレクトリをクリックし、アプリケーションを選択してから ​<strong>[Configure (設定)]</strong>​ をクリックします。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client Secret (クライアントシークレット)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーション登録ポータルでアプリケーション用に作成したアプリケーションシークレット。クライアントシークレットは信頼のおける方法でデバイスに保存できないため、このシークレットをネイティブアプリケーションで使用しないでください。この情報は Web アプリケーションと Web API で必要です (クライアントシークレットをサーバー側で安全に保存できます)。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Username (ユーザー名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>セッションの初期化に使用するユーザー名。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Password (パスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ユーザーの認証に使用するパスワード</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>リソース</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Web API のアプリケーション ID の URI (セキュアなリソース)。CRM バージョンを指定しない、ルート URI である必要があります (例: <code>https://YOUR_ORG.crm.dynamics.com/</code>​)。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Token Request Endpoint (トークン要求エンドポイント)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アクセストークンを取得するためにコールされるトークンエンドポイント。例: <code>https://login.windows.net/TENANT_ID/oauth2/token</code>​。この場合の TENANT_ID は Azure Active Directory ID です。</p>
</div></div></td>
</tr>
</tbody>
</table>
    - **\[Advanced (詳細)\]**​ タブ:
        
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Read Timeout (読み取りタイムアウト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コンシューマーが応答を待機する時間 (ミリ秒単位)。この時間を経過するとタイムアウトします。0 にした場合は永続的に待機します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Connection Timeout (接続タイムアウト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コンシューマーが接続確立を試行する時間 (ミリ秒単位)。この時間を経過するとタイムアウトします。0 にした場合は永続的に待機します。</p>
</div></div></td>
</tr>
</tbody>
</table>
3. **\[Test Connection (接続をテスト)\]**​ をクリックして、サーバーエンドポイントでログイン情報が受け入れられることを確認します。
4. **\[Enable DataSense (DataSense の有効化)\]**​ がある場合はクリックして、アプリケーションがサーバーからメタデータを取得できるようにします。

## [](#フローの実行方法)フローの実行方法

1. Package Explorer で、プロジェクトの名前を右クリックし、​**\[Run As (別のユーザーとして実行)\]**​ > ​**\[Mule Application (Mule アプリケーション)\]**​ をクリックします。
2. アプリケーションの起動時にコンソールを確認します。 エラーが発生していない場合、次のようなメッセージが表示されます。

```text
************************************************************
INFO  2019-10-14 22:12:42,003 [main] org.mule.module.launcher.DeploymentDirectoryWatcher:
++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
+ Mule is up and kicking (every 5000ms)                    +
++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
INFO  2019-10-14 22:12:42,006 [main] org.mule.module.launcher.StartupSummaryDeploymentListener:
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

## [](#次のステップ)次のステップ

Studio で使用する Microsoft Dynamics 365 Connector を設定したら、​[「例」](https://docs.mulesoft.com/jp/microsoft-dynamics-365-connector/2.3/microsoft-dynamics-365-connector-examples)​トピックで詳細な設定情報を参照してください。

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com)