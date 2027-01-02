---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2a75672f17304cfe552a05c38b3b1168071f0bc1bbf37554f87aae498fef3f92
title: Mule Runtime 3 の組織のログイン情報の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-gateway/mule-gateway-org-credentials-mule3.md
canonical_url: https://docs.mulesoft.com/jp/mule-gateway/mule-gateway-org-credentials-mule3
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a4c106af13f6c1f6b9130f44bd8340c2ff4fb0983082477026c36e95453207d9
description: MuleSoft Documentation Site
products:
  - Mule ゲートウェイ
latest: true
---
# Mule Runtime 3 の組織のログイン情報の設定

組織のログイン情報を使用すると、Mule Runtime を Anypoint 組織にリンクするときに、組織、ビジネスグループ、または特定の環境を一意に識別できます。

ログイン情報は、2 つのキー (クライアント ID とクライアントシークレット) で構成されます。

Mule Runtime はこれらのログイン情報を使用して、Anypoint 組織に接続してアクセスします。

Mule Runtime を API Manager にリンクする方法として推奨されるのは、環境のクライアント ID とクライアントシークレットを使用することです。組織のクライアント ID とクライアントシークレットを使用することもできます。または、Mule Runtime が親ビジネスグループにリンクされていて、ビジネスグループに定義した API を追跡する場合はビジネスグループのログイン情報を使用することさえできます。

クライアントアプリケーションを識別するときには、2 つのキー (クライアント ID とクライアントシークレット) を持つ一意のリソースの ID も使用されます。

クライアントアプリケーションのログイン情報は組織のログイン情報としては使用されません。使用しても実害はありませんが、Mule Runtime が組織にリンクされません。

Mule Runtime と Anypoint 組織をペアリングするには、Mule Runtime の開始時に Anypoint Platform のログイン情報がすでに設定されている必要があります。

## [](#ログイン情報の取得)ログイン情報の取得

### [](#環境のログイン情報の取得-推奨)環境のログイン情報の取得 (推奨)

1. Anypoint Platform にシステム管理者としてログインし、​**\[Access Management (アクセス管理)\]**​ をクリックします。
2. **\[Environments (環境)\]**​ タブをクリックし、目的の組織内の環境の名前をクリックします。
    
    ![Mule 3 の環境のログイン情報](/mulesoft/current/ja-jp/mule-gateway/_images/environment-api-manager.png)

環境のログイン情報は、プラットフォームのクラウド (2017 年 11 月) リリースバージョン以降でのみ使用できます。

### [](#組織のログイン情報の取得)組織のログイン情報の取得

1. Anypoint Platform にシステム管理者としてログインし、​**\[Access Management (アクセス管理)\]**​ をクリックします。
2. **\[Organization (組織)\]**​ タブをクリックし、組織または対応するビジネスグループの名前をクリックします。
    
    ![Mule 3 での名前、ID、クライアントシークレットなどの組織情報が表示されているフォーム](/mulesoft/current/ja-jp/mule-gateway/_images/orgid-api-manager.png)

## [](#スタンドアロンデプロイメントのログイン情報の設定)スタンドアロンデプロイメントのログイン情報の設定

### [](#runtime-manager-エージェントの自動セットアップメカニズム)Runtime Manager エージェントの自動セットアップメカニズム

スタンドアロンインスタンスをセットアップし、Runtime Manager エージェントを登録する場合は、次の手順を実行します。

1. Anypoint Platform にシステム管理者としてログインし、​**\[Runtime Manager\]**​ をクリックします。
2. **\[Servers (サーバー)\]**​ タブをクリックし、​**\[Add Server (サーバーを追加)\]**​ をクリックします。
3. 実行するように要求されたコマンドを実行します。次のようなコマンドです。
    
    ```text
    <MULE_HOME>/bin/./amc_setup -H bb123456-789c-1234-9fd3-58f4b5e2d82e---123 server-name
    ```
    
    `MULE_HOME`​ は Mule Runtime インストールのルートディレクトリが保持されている変数です。例: `/opt/Mule/mule-enterprise-standalone/`​。

このコマンドを実行すると、Runtime エージェントが設定され、自動的に正しい組織のログイン情報が URL と共に Mule Runtime に追加されるため、Mule Runtime は特定の組織にリンクされます。

エージェントを登録すると、wrapper.conf ファイルは必要なデータで変更されるため、設定の変更は永続的になります。

### [](#手動設定)手動設定

オンプレミスのインスタンスが特定の組織を参照するようにセットアップする場合、ログイン情報を ​`wrapper.conf`​ ファイルに追加するか (永続的アプローチ)、コマンドラインを使用してログイン情報データを指定する必要があります。

#### [](#wrapper-conf-ファイルの使用)wrapper.conf ファイルの使用

設定ファイルは ​`<MULE_HOME>/conf`​ ディレクトリに置かれます。MULE\_HOME は Mule Runtime インストールのルートディレクトリが保持される変数です。

1. $MULE\_HOME ディレクトリに移動します。
2. `/conf/wrapper.conf`​ にあるファイルを開きます。
3. Anypoint Platform 組織のログイン情報を次のように追加します。
    
    ```text
    wrapper.java.additional.<n>=-Danypoint.platform.client_id=XXXXXXXX (1)
    wrapper.java.additional.<n>=-Danypoint.platform.client_secret=XXXXXXXX
    wrapper.java.additional.<n>=-Danypoint.platform.platform_base_uri=https://www.anypoint.mulesoft.com/apiplatform
    wrapper.java.additional.<n>=-Danypoint.platform.coreservice_base_uri=https://www.anypoint.mulesoft.com/accounts
    wrapper.java.additional.<n>=-Danypoint.platform.contracts_base_uri=https://www.anypoint.mulesoft.com/apigateway/ccs
    wrapper.java.additional.<n>=-anypoint.platform.analytics_base_uri=https://analytics-ingest.anypoint.mulesoft.com
    ```
    
    <table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td><code>&lt;n&gt;</code>​ は、そのファイル内の他のエントリで使用されていない一意の数値にする必要があります。リストの前のエントリに増分した値を使用することをお勧めします。</td></tr></tbody></table>

複数の行が同じ ​`<n>`​ 識別子を使用している場合、その数値を持つ最初の値のみが考慮されます。

\+ 組織が EU コントロールプレーンに定義されている場合、EU 固有の URL を定義する必要があります。

+

```text
wrapper.java.additional.<n>=-Danypoint.platform.base_uri=https://eu1.anypoint.mulesoft.com/apiplatform
wrapper.java.additional.<n>=-Danypoint.platform.coreservice_base_uri=https://eu1.anypoint.mulesoft.com/accounts
wrapper.java.additional.<n>=-Danypoint.platform.contracts_base_uri=https://eu1.anypoint.eu1.mulesoft.com/apigateway/ccs
wrapper.java.additional.<n>=-anypoint.platform.analytics_base_uri=https://analytics-ingest.eu1.anypoint.mulesoft.com
```

\+ Private Cloud Edition に定義されている組織を参照する場合も同様です。Private Cloud Edition インストールの URL を指定する必要があります。

#### [](#コマンドラインの使用)コマンドラインの使用

次の引数を使用して起動時にログイン情報を渡すことができます。

Mac OS X/Linux

```console
MULE_HOME/bin/mule \
-M-Danypoint.platform.client_id=XXXXXXXX \
-M-Danypoint.platform.client_secret=XXXXXXXX \
-M-Danypoint.platform.platform_base_uri=https://www.anypoint.mulesoft.com/apiplatform \
-M-Danypoint.platform.coreservice_base_uri=https://www.anypoint.mulesoft.com/accounts \
-M-Danypoint.platform.contracts_base_uri=https://www.anypoint.mulesoft.com/apigateway/ccs \
-M-Dnypoint.platform.analytics_base_uri=https://analytics-ingest.anypoint.mulesoft.com
```

Windows

```console
MULE_HOME\bin\mule.bat -M-Danypoint.platform.client_id=XXXXXXXX -M-Danypoint.platform.client_secret=XXXXXXXX -M-Danypoint.platform.platform_base_uri=https://www.anypoint.mulesoft.com/apiplatform  -M-Danypoint.platform.coreservice_base_uri=https://www.anypoint.mulesoft.com/accounts  -M-Danypoint.platform.contracts_base_uri=https://www.anypoint.mulesoft.com/apigateway/ccs  -M-Dnypoint.platform.analytics_base_uri=https://analytics-ingest.anypoint.mulesoft.com
```

組織が EU コントロールプレーンに定義されている場合、EU 固有の URL を定義する必要があります。

Mac OS X/Linux

```console
MULE_HOME/bin/mule \
-M-Danypoint.platform.client_id=XXXXXXXX \
-M-Danypoint.platform.client_secret=XXXXXXXX \
-M-Danypoint.platform.platform_base_uri=https://eu1.anypoint.mulesoft.com/apiplatform \
-M-Danypoint.platform.coreservice_base_uri=https://eu1.anypoint.mulesoft.com/accounts \
-M-Danypoint.platform.contracts_base_uri=https://eu1.anypoint.mulesoft.com/apigateway/ccs \
-M-Dnypoint.platform.analytics_base_uri=https://analytics-ingest.eu1.anypoint.mulesoft.com
```

Windows

```console
MULE_HOME\bin\mule.bat -M-Danypoint.platform.client_id=XXXXXXXX -M-Danypoint.platform.client_secret=XXXXXXXX -M-Danypoint.platform.platform_base_uri=https://eu1.anypoint.mulesoft.com/apiplatform
-M-Danypoint.platform.coreservice_base_uri=https://eu1.anypoint.mulesoft.
com/accounts  -M-Danypoint.platform.contracts_base_uri=https://eu1.anypoint.mulesoft.com/apigateway/ccs  -M-Dnypoint.platform.analytics_base_uri=https://analytics-ingest.eu1.anypoint.mulesoft.com
```

Private Cloud Edition に定義されている組織を参照する場合も同様です。Private Cloud Edition インストールの URL を指定する必要があります。

## [](#anypoint-studio-6-でのログイン情報の設定)Anypoint Studio 6 でのログイン情報の設定

エンドポイントに適用される接続性とガバナンスをテストするために、Anypoint Platform 組織で機能するように Studio 7 を設定できます。

1. Anypoint Studio で、上部のメニューバーから ​**\[Anypoint Studio\]**​ をクリックし、​**\[Preferences (プリファレンス)\]**​ をクリックします。
2. Anypoint Studio で、​**\[API Manager\]**​ をクリックします。
3. **\[Environment Credentials (環境のログイン情報)\]**​ でクライアント ID とクライアントシークレットを入力します。
    
    ![API Manager の設定が含まれるウィンドウ](/mulesoft/current/ja-jp/mule-gateway/_images/org-credentials-config-mule3-af73e.png)
    
    デフォルトでは、デフォルトの URI が設定されています。

組織が EU コントロールプレーンに定義されている場合、​**\[Override url configuration (URL 設定を上書き)\]**​ チェックボックスをオンにして、必要な EU コントロールプレーン URI を追加します。  

+

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">URI</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Platform URI (API プラットフォーム URI)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>https://eu1.anypoint.mulesoft.com/apiplatform</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コアサービス URI</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>https://eu1.anypoint.mulesoft.com/accounts</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Analytics URI</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>https://eu1.anypoint.mulesoft.com/apigateway/ccs</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Contracts URI (コントラクト URI)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>https://analytics-ingest.eu1.anypoint.mulesoft.com</p>
</div></div></td>
</tr>
</tbody>
</table>

\+ image::org-credentials-config-mule3-9d90b.png\["Anypoint Platform の URL やログイン情報などのペアリングプロパティを設定するためのフォーム",align=center\]

\+ Private Cloud Edition に定義されている組織を参照する場合も同様です。Private Cloud Edition インストールの URL を指定する必要があります。

## [](#runtime-manager-でのデプロイしたアプリケーションのログイン情報の設定)Runtime Manager でのデプロイしたアプリケーションのログイン情報の設定。

### [](#自動生成プロキシデプロイメカニズムによる自動設定)自動生成プロキシデプロイメカニズムによる自動設定

自動生成されたプロキシを API から直接 CloudHub にデプロイできます。

1. Anypoint Platform にシステム管理者としてログインし、​**\[API Manager\]**​ をクリックします。
2. 使用可能な API のリストから、プロキシの自動生成元にする API の API バージョンをクリックします。
3. **\[Settings (設定)\]**​ タブをクリックし、​**\[Deployment Configuration (デプロイメント設定)\]**​ に移動します。
4. ランタイムバージョンとプロキシアプリケーション名を設定し、​**\[Deploy (デプロイ)\]**​ をクリックします。

このメカニズムを使用してプロキシをデプロイすると、組織のログイン情報 (該当する場合は URL も) が自動的に設定されます。\[Runtime Manager\] → <アプリケーション名> → \[Settings (設定)\] → \[Properties (プロパティ)\] で確認できます。

### [](#手動設定-2)手動設定

1. Anypoint Platform で ​**\[Runtime Manager\]**​ に移動します。
2. デプロイされたアプリケーションの ​**\[Properties (プロパティ)\]**​ セクションにアクセスします。アプリケーションが初めてデプロイされる場合、\[Properties (プロパティ)\] セクションはデプロイメント設定時に表示されます。
3. \[Properties (プロパティ)\] セクションで、次のプロパティを追加します。
    
    ```text
    anypoint.platform.client_id=XXXXXXXX
    anypoint.platform.client_secret=XXXXXXXX
    anypoint.platform.platform_base_uri=https://www.anypoint.mulesoft.com/apiplatform
    anypoint.platform.coreservice_base_uri=https://www.anypoint.mulesoft.com/accounts
    anypoint.platform.contracts_base_uri=https://www.anypoint.mulesoft.com/apigateway/ccs
    anypoint.platform.analytics_base_uri=https://analytics-ingest.anypoint.mulesoft.com
    ```
    
    組織が EU コントロールプレーンに定義されている場合、または Mule Private Cloud Edition を使用している場合、2 つのキーを追加することでベース URL を定義する必要があります。
    
    ```text
    anypoint.platform.client_id=XXXXXXXX
    anypoint.platform.client_secret=XXXXXXXX
    anypoint.platform.platform_base_uri=https://eu1.anypoint.mulesoft.com/apiplatform
    anypoint.platform.coreservice_base_uri=https://eu1.anypoint.mulesoft.com/accounts
    anypoint.platform.contracts_base_uri=https://eu1.anypoint.mulesoft.com/apigateway/ccs
    anypoint.platform.analytics_base_uri=https://analytics-ingest.eu1.anypoint.mulesoft.com
    ```
    
    Private Cloud Edition に定義されている組織を参照する場合も同様です。Private Cloud Edition インストールの URL を指定する必要があります。

## [](#関連情報)関連情報

- [Mule 3 アプリケーションでの Mule ゲートウェイの API 自動検出の設定](https://docs.mulesoft.com/jp/mule-gateway/mule-gateway-config-autodiscovery-mule3)