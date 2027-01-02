---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 19cec4df394e1222556275b1868cfa720c282985f2151ce96a0a5d9ea5aeb262
title: Anypoint Studio を使用した SAP S/4HANA SOAP Connector 2.5 の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/sap-s4hana-soap-connector/2.5/sap-s4hana-soap-connector-studio.md
canonical_url: https://docs.mulesoft.com/jp/sap-s4hana-soap-connector/2.5/sap-s4hana-soap-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9cff72da26bcb64385705807d62bf065572e94d283cd923e49a65ddda4a5899d
description: MuleSoft Documentation Site
products:
  - SAP S/4HANA SOAP Connector
release: "2.5"
latest: false
---
# Anypoint Studio を使用した SAP S/4HANA SOAP Connector 2.5 の設定

Anypoint Studio (Studio) エディターは、Mule アプリケーション、プロパティ、および設定ファイルの設計と更新に役立ちます。

Studio でコネクタを追加および設定する手順は、次のとおりです。

1. [Mule プロジェクトを作成します](#create-mule-project)​。
2. [コネクタを Mule プロジェクトに追加します](#add-connector-to-project)​。
3. [コネクタのフローの入力元を設定します。](#configure-input-source)
4. [フローにコネクタの操作を追加します](#add-connector-operation)​。
5. [コネクタのグローバル要素を設定します](#configure-global-element)​。

Studio で初めてコネクタを設定する場合は、​[「Anypoint Studio を使用したコネクタの設定」](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)​を参照してください。

## [](#create-mule-project)Mule プロジェクトを作成する

Studio で、コネクタを追加および設定する新しい Mule プロジェクトを作成します。

1. Studio で、​**\[File (ファイル)\] > \[New (新規)\] > \[Mule Project (Mule プロジェクト)\]**​ を選択します。
2. Mule プロジェクトの名前を入力して、​**\[Finish (完了)\]**​ をクリックします。

## [](#add-connector-to-project)プロジェクトへのコネクタの追加

SAP S/4HANA SOAP Connector を Mule プロジェクトに追加すると、XML コードにコネクタの名前空間とスキーマの場所が自動的に入力され、プロジェクトの ​`pom.xml`​ ファイルに必要な連動関係が追加されます。

1. Studio で Mule プロジェクトを作成します。
2. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[(X) Search in Exchange ((X) Exchange 内を検索)\]**​ をクリックします。
3. **\[Add Modules to Project (モジュールをプロジェクトに追加)\]**​ で、検索項目に「​`SAP S/4HANA SOAP`​」と入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ で SAP S/4HANA SOAP Connector 名をクリックします。
5. **\[Add (追加)\]**​ をクリックします。
6. **\[Finish (完了)\]**​ をクリックします。

Studio でコネクタを Mule プロジェクトに追加しても、Studio ワークスペースの他のプロジェクトはそのコネクタを使用できません。

## [](#configure-input-source)入力元の設定

入力元は、指定された条件が満たされたときにフローを開始します。次の入力元のいずれかを SAP S/4HANA SOAP Connector で使用するように設定できます。

- 受信 SAP S/4HANA SOAP アウトバウンドメッセージをリスンする​**アウトバウンドメッセージリスナー**
- 設定されているホストとポートで要求を受信するたびにフローを開始する ​**HTTP リスナー**
- 時間ベースの条件が成立した時点でフローを開始する ​**Scheduler**

たとえば、​**HTTP リスナー**​を設定する手順は、次のとおりです。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[HTTP\]**​ > ​**\[Listener (リスナー)\]**​ を選択します。
2. **\[Listener\]**​ を Studio キャンバスにドラッグします。
3. **\[Listener\]**​ タブで、必要に応じて ​**\[Display Name (表示名)\]**​ 項目の値を変更します。
4. **\[Path (パス)\]**​ 項目の値を指定します。
5. **\[Connector configuration (コネクタ設定)\]**​ 項目の横にあるプラス記号 (+) をクリックして、アプリケーション内のすべての ​`HTTP Listener`​ インスタンスで使用できるグローバル要素を設定します。
6. **\[General (一般)\]**​ タブで、接続情報を指定します。
7. **\[TLS\]**​ タブで、必要に応じて TLS 情報を指定します。
8. **\[Advanced (詳細)\]**​ タブで、必要に応じて再接続戦略を含む再接続情報を指定します。
9. **\[Test Connection (接続をテスト)\]**​ をクリックして、Mule が特定のサーバーに接続できることを確認します。
10. **\[OK\]**​ をクリックします。

## [](#add-connector-operation)フローにコネクタの操作を追加する

フローにコネクタの操作を追加すると、そのコネクタで実行する特定の操作をすぐに定義できます。

SAP S/4HANA SOAP Connector の操作を追加する手順は、次のとおりです。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで ​**\[SAP S4 HANA SOAP\]**​ を選択してから、希望する操作を選択します。
2. その操作を Studio キャンバスの入力元の右にドラッグします。

## [](#configure-global-element)グローバル設定要素

Mule アプリケーションで SAP S/4HANA SOAP Connector を使用するには、アプリケーションの SAP S/4HANA コネクタ操作で使用するためにグローバル SAP S/4HANA 設定要素を設定できます。

プロジェクトの ​`src/main/resources`​ フォルダーにある設定ファイル ​`mule-artifact.content`​ のプレースホルダー値を配置できます。

ログイン情報をグローバル設定コンテンツに入力するか、ログイン情報の値が含まれる設定ファイルを参照することができます。 メンテナンスをシンプルにして、プロジェクトを再利用しやすくするために、設定ファイルを使用することをお勧めします。これらの値を別個のファイルに保存しておくと、アクセスログイン情報が異なる場合があるさまざまな環境 (本番、開発、QA など) にデプロイする必要がある場合に便利です。

### [](#sap-s4hana-soap-の設定)SAP S/4HANA SOAP の設定

コネクタを設定する場合、最適なのはアプリケーション内のそのコネクタのすべてのインスタンスで使用できるグローバル要素を設定することです。グローバル要素を設定するには、コネクタが対象 SAP S/4HANA システムにアクセスするための認証ログイン情報を提供する必要があります。SAP S/4HANA コネクタは、基本認証と OAuth 2.0 クライアントログイン情報認証の両方をサポートします。

SAP S/4HANA SOAP Connector のグローバル要素を設定する手順は、次のとおりです。

1. プロジェクトで、キャンバスの下部にある ​**\[Global Elements (グローバル要素)\]**​ タブをクリックします。
2. **\[Global Configuration Elements (グローバル設定要素)\]**​ 画面で、​**\[Create (作成)\]**​ をクリックします。
    
    ![sap hana global config wizard](/mulesoft/current/ja-jp/sap-s4hana-soap-connector/2.5/_images/sap-hana-global-config-wizard.png)
3. **\[Choose Global Type (グローバル種別を選択)\]**​ ウィザードで、​**\[Connector Configuration (コネクタ設定)\]**​ を展開し、​**\[SAP S/4HANA SOAP Config (SAP S/4HANA SOAP 設定)\]**​ を選択して ​**\[OK\]**​ をクリックします。
4. **\[General (一般)\]**​ タブの ​**\[Connection (接続)\]**​ ドロップダウンから接続認証を選択します。  
    
    - [**Basic authentication (基本認証)**](#basic_authentication)​
    - [**Certificate Authentication (証明書認証)**](#certificate-authentication)​
    - [**OAuth 2 Client Credentials Authentication (OAuth 2 クライアントログイン情報認証)**](#oauth-client-credentials)
5. 選択した接続種別で必要な情報を入力して ​**\[OK\]**​ をクリックします。
6. **\[Test Connection (接続をテスト)\]**​ をクリックして、アクセスログイン情報が正しいことを確認します。
7. **\[Addressing\]**​ タブをクリックして、次の値を設定します。
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Studio 項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Version (バージョン)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>WS-Addressing バージョン。何も指定されていない場合、コネクタでは設定の値が使用されます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>From (送信元)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>メッセージの送信元となるエンドポイントの参照。何も指定されていない場合、コネクタでは設定の値が使用されます。</p>
</div></div></td>
</tr>
</tbody>
</table>
8. **\[Advanced (詳細)\]**​ タブをクリックして、次の値を設定します。
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Studio 項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Discovery Service Enabled (検出サービス有効化)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サービス検出の機能の切り替え。無効になっている場合、サービス検出相対パスが適用されません。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Discovery Service Path (検出サービスパス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>自動サービス検出に使用するベース URL からサービスへの相対パス</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Service directory (サービスディレクトリ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>すべての SAP サービスの共通 HTTP ディレクトリ。このパラメーターを空白にして、[unlisted services (リストされていないサービス)] リストで各サービスの HTTP ディレクトリを個別に指定することもできます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Unlisted services (リストされていないサービス)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>検出されたサービスのリストに追加するサービスのリスト</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Service discovery resolution timeout (サービス検出解決タイムアウト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サービス検出の接続タイムアウト</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Service discovery timeout unit (サービス検出タイムアウト単位)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サービス検出解決タイムアウト設定で使用する時間単位</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Default headers (デフォルトヘッダー)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>送信される各要求に含めるカスタムヘッダー</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Default query parameter (デフォルトクエリパラメーター)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>送信される各要求に含めるカスタムクエリパラメーター。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>TLS configuration (TLS 設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>TLS configuration (TLS 設定)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Proxy configuration (プロキシ設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロキシを介して要求を実行するための設定。</p>
</div></div></td>
</tr>
</tbody>
</table>
9. **\[OK\]**​ をクリックして、グローバルコネクタ設定を保存します。

### [](#basic_authentication)基本認証

**\[Global Element Properties (グローバル要素のプロパティ)\]**​ 画面の ​**\[General (一般)\]**​ タブで次の情報を入力し、基本認証を設定します。

- **Service Base URL (サービスベース URL)**​  
    管理する SAP S/4HANA インスタンスの URL
- **Username (ユーザー名)**​  
    セッションの初期化に使用するユーザー名。
- **Password (パスワード)**​  
    ユーザーの認証に使用するパスワード

### [](#certificate-authentication)Certificate Authentication (証明書認証)

**\[Global Element Properties (グローバル要素のプロパティ)\]**​ 画面の ​**\[General (一般)\]**​ タブで次の必須情報を入力し、証明書認証を設定します。

- **Service Base URL (サービスベース URL)**​  
    管理する SAP S/4HANA インスタンスの URL

### [](#oauth-client-credentials)OAuth 2.0 クライアントログイン情報認証

Unresolved include directive in modules/ROOT/pages/sap-s4hana-soap-connector-studio.adoc - include::connectors::partial$oauth2-description.adoc\[\]

**\[Global Element Properties (グローバル要素のプロパティ)\]**​ 画面の ​**\[General (一般)\]**​ タブに次の必須情報を入力して、OAuth 2.0 クライアントログイン情報認証を設定します。

- **Service base URL (サービスベース URL)**​  
    コネクタからアクセスする SAP S/4HANA システムのサービスプロバイダーのベース URL  
    他のすべてのエンドポイントは、基本 URL から派生します。
- **Client ID (クライアント ID)**​  
    サービスプロバイダーに登録されている OAuth クライアント ID。
- **Client Secret (クライアントシークレット)**​  
    OAuth クライアント ID に対応し、サービスプロバイダーに登録されている OAuth クライアントシークレット。

### [](#sap-s4hana-soap-リスナー設定)SAP S/4HANA SOAP リスナー設定

\[Global Element Properties (グローバル要素のプロパティ)\] ダイアログを使用して、SAP S/4HANA SOAP Connector のグローバル要素を設定します。

1. プロジェクトで、キャンバスの下部にある ​**\[Global Elements (グローバル要素)\]**​ タブをクリックします。
2. **\[Global Configuration Elements (グローバル設定要素)\]**​ 画面で、​**\[Create (作成)\]**​ をクリックします。
    
    ![sap hana source global config wizard](/mulesoft/current/ja-jp/sap-s4hana-soap-connector/2.5/_images/sap-hana-source-global-config-wizard.png)
3. **\[Choose Global Type (グローバル種別を選択)\]**​ ウィザードで、​**\[Connector Configuration (コネクタ設定)\]**​ を展開し、​**\[SAP S/4HANA SOAP Listener Config (SAP S/4HANA SOAP リスナー設定)\]**​ を選択して ​**\[OK\]**​ をクリックします。
4. **\[General (一般)\]**​ タブで次の値を設定します。
    
    - **HTTP Listener**​  
        グローバル HTTPS リスナー設定への参照。例: `HTTPS_Listener_config`​。 SAP S/4HANA システムからアウトバウンドメッセージを受信するには、この設定を ​**HTTPS プロトコル**​を使用して保護する必要があります。
    - **WSDL Path (WSDL パス)**​  
        メタデータキーの解決に使用する WSDL 定義へのパスを指定します。
    - **Encoding (エンコード)**​  
        メッセージングで使用する文字エンコード。
5. **\[OK\]**​ をクリックして、グローバルコネクタ設定を保存します。

複数のソースで同じパスを共有することもできますが、同じパスを共有している複数のソースが同じメッセージ種別をリスンすることはできません。

メッセージ種別のリストは、ソースがリスンできるメッセージ種別を指定します。メッセージ種別は、指定された WSDL 定義から作成されます。メッセージ種別の ​**\[ANY (すべて)\]**​ は常に存在し、ソースが SAP S/4HANA から送信されるすべてのアウトバウンドメッセージ種別をリスンできるようにします。

## [](#次のステップ)次のステップ

SAP S/4HANA SOAP Connector を Studio で使用するための設定が完了したら、​[「例」](https://docs.mulesoft.com/jp/sap-s4hana-soap-connector/2.5/sap-s4hana-soap-connector-examples)​トピックで、Studio でのコネクタ設定例を参照してください。

## [](#関連情報)関連情報

[MuleSoft ヘルプセンター](https://help.mulesoft.com)