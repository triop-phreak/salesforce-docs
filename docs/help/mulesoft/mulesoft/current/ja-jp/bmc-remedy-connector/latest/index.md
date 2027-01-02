---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fca9c174c05443456f02803578a1cf73a74d0ae44008c7aecd6b7f0d2619c13d
title: BMC Remedy Connector
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/bmc-remedy-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/jp/bmc-remedy-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3fbb654056615eb47b9a3aa246da37dfd25e6d44c061051f9086d8abcf11b8cc
description: MuleSoft Documentation Site
products:
  - BMC Remedy Connector
release: "3.0"
latest: true
---
# BMC Remedy Connector

BMC Remedy Connector v3.0

BMC Remedy 用 Anypoint Connector (BMC Connector) は、BMC Remedy AR システム Java API v8.1 で構築されており、BMC Remedy AR システム 7.x 以降と互換性があります。このコネクタは、BMC Remedy AR システムの CRUD 操作を実行する方法を公開します。

BMC Remedy Connector は、BMC Remedy AR システムの組織の情報にアクセスしたり、その情報を更新したりするためのセキュアな入口として Mule アプリケーション内で機能します。

BMC Remedy AR システムに接続するアプリケーションを構築すると、BMC Remedy AR システムが公開するいくつかの操作をアプリケーションから RPC 経由で実行できます。

リリースノート: [BMC Remedy Connector リリースノート](#release-notes::connector/bmc-remedy-connector-release-notes-mule-4.adoc)​  
Exchange: [BMC Remedy AR システムコネクタ](https://www.mulesoft.com/exchange/com.mulesoft.connectors/mule-bmc-remedy-connector/)

## [](#始める前に)始める前に

この情報を使用するには、BMC Remedy API、Mule、Anypoint Connector、Anypoint Studio、Mule の概念、Mule フローの要素、グローバル要素に精通している必要があります。

BMC Remedy Connector を使用するには、以下が必要になります。

- BMC Remedy AR システム - BMC Remedy AR サーバーインスタンス v7.x 以降。コネクタは、BMC Remedy AR サーバー v9.1 インスタンスに対してテストされています。このドキュメントの「関連情報」セクションの「BMC インストール手順」リンクを参照してください。
- BMC Remedy AR システム Java API v8.1 - このドキュメントの「関連情報」セクションのリンクを使用してダウンロードできます。

## [](#pom-ファイル情報)POM ファイル情報

```xml
<dependency>
  <groupId>org.mule.connectors</groupId>
  <artifactId>mule-remedy-connector</artifactId>
  <version>x.x.x</version>
  <classifier>mule-plugin</classifier>
</dependency>
```

`x.x.x`​ を使用しているコネクタに対応するバージョンに置き換えます。

最新の ​`pom.xml`​ ファイル情報を取得するには、​ [Anypoint Exchange](https://www.mulesoft.com/exchange/)​ でコネクタにアクセスし、​**\[Dependency Snippets (連動関係スニペット)\]**​ をクリックします。

## [](#studio-プロジェクトへのコネクタの追加)Studio プロジェクトへのコネクタの追加

Anypoint Studio には、Studio プロジェクトにコネクタを追加する 2 つの方法があります。Studio タスクバーの Exchange ボタンから追加するか、\[Mule Palette (Mule パレット)\] ビューから追加します。

### [](#exchange-を使用してコネクタを追加する)Exchange を使用してコネクタを追加する

1. Studio で Mule プロジェクトを作成します。
2. Studio タスクバーの左上にある Exchange アイコン ​**(X)**​ をクリックします。
3. Exchange で、​**\[Login (ログイン)\]**​ をクリックし、Anypoint Platform のユーザー名とパスワードを指定します。
4. Exchange で、「BMC」を検索します。
5. コネクタを選択して ​**\[Add to project (プロジェクトに追加)\]**​ をクリックします。
6. 画面の指示に従ってコネクタをインストールします。

### [](#studio-でコネクタに追加する)Studio でコネクタに追加する

1. Studio で Mule プロジェクトを作成します。
2. \[Mule Palette (Mule パレット)\] ビューで、​**\[(X) Search in Exchange ((X) Exchange 内を検索)\]**​ をクリックします。
3. **\[Add Modules to Project (モジュールをプロジェクトに追加)\]**​ で、検索項目に「BMC」と入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ で、このコネクタの名前をクリックします。
5. **\[Add (追加)\]**​ をクリックします。
6. **\[Finish (完了)\]**​ をクリックします。

### [](#studio-で設定する)Studio で設定する

1. キャンバスの下部にある \[Global Elements (グローバル要素)\] タブをクリックします。
2. \[Global Mule Configuration Elements (グローバル Mule 設定要素)\] 画面で、\[Create (作成)\] をクリックします。
3. \[Choose Global Type (グローバル種別の選択)\] ウィザードで、\[Connector Configuration (コネクタ設定)\] を展開し、\[Remedy Configuration (Remedy 設定)\] を選択し、\[OK\] をクリックします。
    
    ![グローバル要素設定ウィザード](/mulesoft/current/ja-jp/bmc-remedy-connector/latest/_images/bmc-remedy-global-configuration.png)
4. 以下の説明に従ってパラメーターを設定します。
    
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Name (名前)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">参照する設定の名前を入力します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Username (ユーザー名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユーザー名を入力します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Password (パスワード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パスワードを入力します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">サーバー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ログイン要求を処理する AR サーバーの IP アドレスを入力します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Server Port (サーバーポート)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">要求を処理するように AR サーバーが設定されているポート番号を入力します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">認証</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">認証文字列の別名を入力します。認証文字列の別名を使用して、ユーザーの正しい認証ドメインを識別できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Locale (ロケール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ロケールを入力します。</p></td>
</tr>
</tbody>
</table>
    
    プレースホルダー値は、プロジェクトの ​`src/main/resources`​ フォルダーにある設定ファイル ​`mule-artifact.properties`​ を参照します。 ログイン情報をグローバル設定プロパティに入力するか、それらの値を含む設定ファイルを参照することができます。メンテナンスをシンプルにして、プロジェクトを再利用できるようにするために、設定ファイルを使用することをお勧めします。これらの値を別個のファイルに保存しておくと、アクセスログイン情報が異なるさまざまな環境 (本番、開発、QA など) にデプロイする必要がある場合に便利です。
5. \[Reconnection Strategy (再接続戦略)\] が含まれる \[Advanced (詳細)\] タブはデフォルトエントリのままにします。
6. \[Test Connection (接続をテスト)\] をクリックして、グローバル設定のパラメーターが正しいことと、Mule から BMC Remedy AR システムのインスタンスに正常に接続できることを確認します。
7. \[OK\] をクリックして、グローバルコネクタ設定を保存します。
8. 設定は次のようになります。
    
    ![Remedy ユースケース設定](/mulesoft/current/ja-jp/bmc-remedy-connector/latest/_images/bmc-remedy-connection-config-properties.png)

## [](#xml-と-maven-のサポート)XML と Maven のサポート

Studio でプロジェクトにコネクタを追加すると、名前空間、スキーマの場所、および POM ファイル情報が自動的に作成されます。Studio を使用せずに Mule アプリケーションを作成する場合は、次の情報を使用します。

名前空間: `http://www.mulesoft.org/schema/mule/remedy`  
スキーマの場所: `http://www.mulesoft.org/schema/mule/remedy/current/mule-remedy.xsd`

POM ファイル情報:

```xml
<dependency>
  <groupId>com.mulesoft.connectors</groupId>
  <artifactId>mule-bmc-remedy-connector</artifactId>
  <version>x.x.x</version>
  <classifier>mule-plugin</classifier>
</dependency>
```

`x.x.x`​ を使用しているコネクタに対応するバージョンに置き換えます。

最新の ​`pom.xml`​ ファイル情報を取得するには、​ [Anypoint Exchange](https://www.mulesoft.com/exchange/)​ でコネクタにアクセスし、​**\[Dependency Snippets (連動関係スニペット)\]**​ をクリックします。

## [](#ユースケース-ユーザーの作成)ユースケース: ユーザーの作成

この Mule フローでは、Create 操作を使用して、BMC Remedy AR システムのユーザーを作成します。

![ユーザーフローの作成](/mulesoft/current/ja-jp/bmc-remedy-connector/latest/_images/bmc-remedy-create-user-flow.png)

1. Anypoint Studio で新しい Mule プロジェクトを作成します。
2. 次のプロパティを ​`mule-artifact.properties`​ ファイルに追加して Remedy ログイン情報を保持し、このファイルをプロジェクトの ​`src/main/resources`​ ディレクトリに置きます。
    
    ```text
    config.username=<Username>
    config.password=<Password>
    config.server=<Server>
    config.serverPort=<Server Port>
    ```
3. HTTP Listener コンポーネントをキャンバスにドラッグし、次のパラメーターを設定します。
    
    ![Remedy HTTP 設定プロパティ](/mulesoft/current/ja-jp/bmc-remedy-connector/latest/_images/bmc-remedy-http-props.png)
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">パラメーター</th>
<th class="tableblock halign-left valign-top">値</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Display Name (表示名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTP</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Extension Configuration (拡張機能設定)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">まだ HTTP リスナー設定が作成されていない場合は、プラス記号をクリックして新しい HTTP リスナー設定を追加します。[Host (ホスト)] に localhost、[Port (ポート)] に 8081 の値を指定します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Path (パス)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">/createUser</p></td>
</tr>
</tbody>
</table>
4. \[Transform Message\] コンポーネントを HTTP リスナーの横にドラッグし、必要なデータを指定します。
    
    データマッピングは次のようになります。
    
    ![Remedy HTTP 設定プロパティ](/mulesoft/current/ja-jp/bmc-remedy-connector/latest/_images/bmc-remedy-transform-message.png)
5. \[Mule Palette (Mule パレット)\] から Remedy Connector の \[Create\] 操作を \[Transform Message\] コンポーネントの横にドラッグします。
6. 新しい Remedy グローバル要素を追加することで Remedy Connector を設定します。\[Connector Configuration (コネクタ設定)\] 項目の横にあるプラス記号をクリックします。
7. 以下の表に従ってグローバル要素を設定します。
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">パラメーター</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">値</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Name (名前)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">参照する設定の名前を入力します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>&lt;Configuration_Name&gt;</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Username (ユーザー名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユーザー名を入力します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${config.username}</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Password (パスワード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パスワードを入力します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${config.password}</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">サーバー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ログイン要求を処理する AR サーバーの IP を入力します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${config.server}</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Server Port (サーバーポート)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">要求を処理するように AR サーバーが設定されているポート番号を入力します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${config.serverPort}</code></p></td>
</tr>
</tbody>
</table>
    
    設定は次のようになります。
    
    ![Remedy ユースケース設定](/mulesoft/current/ja-jp/bmc-remedy-connector/latest/_images/bmc-remedy-connection-config-properties.png)
    
    対応する XML 設定は次のようになります。
    
    ```xml
    <remedy:config name="Remedy_Configuration" doc:name="Remedy Configuration">
    	<remedy:basic-connection
    	username="${config.username}"
    	password="${config.password}"
    	server="${config.server}"
    	serverPort="${config.serverPort}" />
    </remedy:config>
    ```
8. \[Test Connection (接続をテスト)\] をクリックして、Mule が BMC Remedy AR システムインスタンスに接続できることを確認します。正常に接続できた場合は、\[OK\] をクリックして設定を保存します。そうでない場合は、見直して、誤ったパラメーターを修正してからもう一度テストします。
9. Remedy の Create 操作のプロパティエディターで、残りのパラメーターを設定します。
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">パラメーター</th>
<th class="tableblock halign-left valign-top">値</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Display Name (表示名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create (作成) (または他の任意の名前)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Extension Configuration (拡張機能設定)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Remedy_Configuration - 作成したグローバル要素への参照名。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Remedy Form Type (Remedy フォーム種別)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">User (ユーザー) - 作成するフォーム種別。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">エントリ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload]</code></p></td>
</tr>
</tbody>
</table>
    
    ![Remedy ユースケース設定](/mulesoft/current/ja-jp/bmc-remedy-connector/latest/_images/bmc-remedy-create-props.png)
10. Create 操作の後に Logger コンポーネントを追加して、Mule コンソールの Create 操作から生成される ID を出力します。以下の表に従って Logger を設定します。
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">パラメーター</th>
<th class="tableblock halign-left valign-top">値</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Display Name (表示名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Logger (ロガー) (または他の任意の名前)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message (メッセージ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload]</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">レベル</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">INFO</p></td>
</tr>
</tbody>
</table>
    
    ![Remedy: ロガーの作成](/mulesoft/current/ja-jp/bmc-remedy-connector/latest/_images/bmc-remedy-logger-props.png)
11. プロジェクトを保存し、Mule アプリケーションとして実行します。Package Explorer でプロジェクトを右クリックし、\[Run As (別のユーザーとして実行)\] > \[Mule Application (Mule アプリケーション)\] をクリックします。
12. ブラウザーを開き、URL ​`http://localhost:8081/createUser`​ を入力して応答を確認します。生成された ID がブラウザーや Mule コンソールに表示されます。

## [](#ユースケース-xml-ユーザーの作成)ユースケース (XML) - ユーザーの作成

```xml
<?xml version="1.0" encoding="UTF-8"?>

<mule xmlns:remedy="http://www.mulesoft.org/schema/mule/remedy"
	xmlns:ee="http://www.mulesoft.org/schema/mule/ee/core"
	xmlns:dw="http://www.mulesoft.org/schema/mule/ee/dw"
	xmlns:http="http://www.mulesoft.org/schema/mule/http"
	xmlns="http://www.mulesoft.org/schema/mule/core"
	xmlns:doc="http://www.mulesoft.org/schema/mule/documentation"
	xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
	xsi:schemaLocation="
http://www.mulesoft.org/schema/mule/ee/dw
http://www.mulesoft.org/schema/mule/ee/dw/current/dw.xsd
http://www.mulesoft.org/schema/mule/http
http://www.mulesoft.org/schema/mule/http/current/mule-http.xsd
http://www.mulesoft.org/schema/mule/core
http://www.mulesoft.org/schema/mule/core/current/mule.xsd
http://www.mulesoft.org/schema/mule/ee/core
http://www.mulesoft.org/schema/mule/ee/core/current/mule-ee.xsd
http://www.mulesoft.org/schema/mule/remedy
http://www.mulesoft.org/schema/mule/remedy/current/mule-remedy.xsd">

<configuration-properties file="mule-artifact.properties"/>
	<http:listener-config name="HTTP_Listener_config"
	doc:name="HTTP Listener config">
		<http:listener-connection host="localhost" port="8081" />
	</http:listener-config>

<remedy:config name="Remedy_Configuration" doc:name="Remedy Configuration">
    <remedy:basic-connection
    username="${config.username}"
    password="${config.password}"
    server="${config.server}"
    serverPort="${config.serverPort}" />
</remedy:config>
	<flow name="create-user-flow">
        <http:listener config-ref="HTTP_Listener_config"
        path="/createUser" doc:name="HTTP"/>
		<ee:transform doc:name="Transform Message">
			<ee:message >
				<ee:set-payload ><![CDATA[%dw 2.0
output application/java
---
[{
	"2": "Submitter1",
	"7": "Current",
	"8": "Short description1",
	"Login Name": "Mule_soft"
}]]]></ee:set-payload>
			</ee:message>
		</ee:transform>
		<remedy:create config-ref="Remedy_Configuration" type="User" doc:name="Create">
        </remedy:create>
        <logger message="#[payload]" level="INFO" doc:name="Logger"/>
    </flow>
</mule>
```

## [](#関連情報)関連情報

- [BMC インストール手順](https://docs.bmc.com/docs/display/public/ars81/Installing)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
- [BMC Remedy AR システムドキュメント](https://docs.bmc.com/docs/display/public/ars81/Home)​へのアクセス