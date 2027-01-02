---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b78d1d66e41fdf36265fb1adda32a445826790493b5887f2396c4d04f262f163
title: SAP Connector 5.3 の Studio 設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/sap-connector/5.3/sap-connector-studio.md
canonical_url: https://docs.mulesoft.com/jp/sap-connector/5.3/sap-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ee7a457ef6605ac38c1fb496d7c1576a667785db76092b4cba0d842ef23b00fe
description: MuleSoft Documentation Site
products:
  - SAP Connector
release: "5.3"
latest: false
---
# SAP Connector 5.3 の Studio 設定

SAP Connector をインストールし、Anypoint Studio でコネクタを設定します。 まず、SAP から取得した SAP Java Connector (JCo) ライブラリをインストールします。これで、1 つ以上の SAP Connector 操作を含むアプリケーションを作成できます。Studio を使用すると、アプリケーションを作成して、そのアプリケーションにブラウザーからアクセスできます。

Anypoint Studio で SAP Connector を設定する手順は、次のとおりです。

1. コネクタを Mule プロジェクトに追加します。
2. SAP Connector を設定します。
3. コネクタの入力元を設定します。

## [](#add-connector-to-project)コネクタを Mule プロジェクトに追加する

SAP Connector を Mule プロジェクトに追加して、XML コードにコネクタの名前空間およびスキーマの場所を自動的に入力し、プロジェクトの ​`pom.xml`​ ファイルに必須の連動関係を追加します。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[(X) Search in Exchange ((X) Exchange 内を検索)\]**​ をクリックします。
2. **\[Add Dependencies to Project (連動関係をプロジェクトに追加)\]**​ ウィンドウで、検索項目に「​`sap`​」と入力します。
3. **\[Available modules (使用可能なモジュール)\]**​ で ​**\[SP Connector (VM Connector)\]**​ をクリックします。
4. **\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。

Studio でコネクタを Mule プロジェクトに追加しても、Studio ワークスペースの他のプロジェクトはそのコネクタを使用できません。

## [](#ソース操作を選択する)ソース操作を選択する

1. Anypoint Studio で ​**\[Mule Palette (Mule パレット)\]**​ をクリックして、「​`sap`​」と入力します。
2. 操作を選択します。  
    SAP からオブジェクトが送信されたときにアプリケーションを開始する場合、次のいずれかの操作を選択し、操作を Studio キャンバスの ​**\[Source (ソース)\]**​ 領域にドラッグします。
    
    - **Document source**​ は IDoc の変更をリスンします。IDoc が変更されると、アプリケーションが実行されます。
    - **Function source**​ は SAP 関数モジュールの変更をリスンします。対象の関数モジュールが変更されると、アプリケーションが実行されます。
        
        項目値については、​[「SAP Connector リファレンス」](https://docs.mulesoft.com/jp/sap-connector/5.3/sap-connector-reference)​を参照してください。 **Document source**​ 操作または ​**Function source**​ 操作を選択した場合は、次のセクションに進んで SAP ライブラリをインストールします。
3. 代わりに、​**HTTP リスナー**​や​**スケジューラー**​など、このコネクタの入力元を設定して、操作を Studio キャンバスにドラッグすることもできます。  
    HTTP リスナーを使用すると、ブラウザーからアプリケーションを開始できます。スケジューラーは特定の時間にアプリケーションを開始します。
4. SAP ライブラリをインストールします。

## [](#sap-ライブラリをインストールする)SAP ライブラリをインストールする

Mule プロジェクトで SAP ライブラリを使用するには、まずライブラリをコンピューターにダウンロードする必要があります。Anypoint Studio では 3 つのライブラリを変換せずに直接使用できます。ライブラリをダウンロードするには、SAP ID が必要です。

各ライブラリのファイル種別は、オペレーティングシステムによって異なります。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">OS</th>
<th class="tableblock halign-left valign-top">ファイル種別</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Windows</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>sapidoc3.jar</p>
</li>
<li>
<p>sapjco3.jar</p>
</li>
<li>
<p>sapjco3.dll</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mac OS</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>sapidoc3.jar</p>
</li>
<li>
<p>sapjco3.jar</p>
</li>
<li>
<p>libsapjco3.jnilib</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Linux</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>sapidoc3.jar</p>
</li>
<li>
<p>sapjco3.jar</p>
</li>
<li>
<p>libsapjco3.so</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">SAP Connector では、SAP JCo ライブラリバージョン 3.0.x および 3.1.x がサポートされています。</td></tr></tbody></table>

ライブラリをインストールしたら、グローバル要素プロパティをカスタマイズして、接続をテストできます。

## [](#anypoint-studio-でライブラリを設定する)Anypoint Studio でライブラリを設定する

SAP Connector を Studio にインストールして、コネクタを Mule プロジェクトに追加したら、ライブラリを設定します。

1. フローでコネクタをダブルクリックします。
2. **\[Connector Configuration (コネクタ設定)\]**​ 項目の右にあるプラス記号 (​**+**​) をクリックします。  
    次の画面が表示されます。
    
    ![sap connector configuration 01](/mulesoft/current/ja-jp/sap-connector/5.3/_images/sap-connector-configuration-01.png)

### [](#idoc-ライブラリをインストールする)IDOC ライブラリをインストールする

1. **\[Add Dependency (連動関係を追加)\]**​ をクリックします。
2. **\[Install (インストール)\]**​ をクリックします。
    
    ![sap connector configuration 02](/mulesoft/current/ja-jp/sap-connector/5.3/_images/sap-connector-configuration-02.png)
3. **\[Install (インストール)\]**​ メニューで、​**\[Browse (参照)\]**​ をクリックして、ライブラリファイルを見つけます。
4. 一意のグループ ID、アーティファクト ID、バージョンを指定します。
    
    ![sap connector configuration 02 in](/mulesoft/current/ja-jp/sap-connector/5.3/_images/sap-connector-configuration-02-in.png)
5. **\[Finish (完了)\]**​ をクリックするか、キャンセルする場合は、​**\[Remove Dependency (連動関係を削除)\]**​ をクリックします。
    
    ![sap connector configuration 02 finish](/mulesoft/current/ja-jp/sap-connector/5.3/_images/sap-connector-configuration-02-finish.png)

### [](#jco-ライブラリをインストールする)JCO ライブラリをインストールする

1. **\[Add Dependency (連動関係を追加)\]**​ をクリックします。
2. **\[Install (インストール)\]**​ をクリックします。
    
    ![sap connector configuration 02](/mulesoft/current/ja-jp/sap-connector/5.3/_images/sap-connector-configuration-02.png)
3. **\[Install (インストール)\]**​ メニューで、​**\[Browse (参照)\]**​ をクリックして、ライブラリファイルを見つけます。
4. 一意のグループ ID、アーティファクト ID、バージョンを指定します。
    
    ![sap connector configuration 03 in](/mulesoft/current/ja-jp/sap-connector/5.3/_images/sap-connector-configuration-03-in.png)
5. **\[Finish (完了)\]**​ をクリックするか、キャンセルする場合は、​**\[Remove Dependency (連動関係を削除)\]**​ をクリックします。
    
    ![sap connector configuration 03 finish](/mulesoft/current/ja-jp/sap-connector/5.3/_images/sap-connector-configuration-03-finish.png)

### [](#jco-native-ライブラリをインストールする)JCO Native ライブラリをインストールする

1. **\[Add Dependency (連動関係を追加)\]**​ をクリックします。
2. **\[Install (インストール)\]**​ をクリックします。
    
    ![sap connector configuration 02](/mulesoft/current/ja-jp/sap-connector/5.3/_images/sap-connector-configuration-02.png)
3. **\[Install (インストール)\]**​ メニューで、​**\[Browse (参照)\]**​ をクリックして、ライブラリファイルを見つけます。
    
    MacOS では、JCO バージョン 3.1.2 以降、ネイティブライブラリの拡張子が ​`jnilib`​ から ​`dylib`​ に変更されました。
    
    1. ローカルマシンからライブラリをインストールした後:
    2. **\[Shared Folder (共有フォルダー)\]**​ ウィンドウの一番下に移動します。
    3. **\[Any (任意)\]**​ を選択して、​`dylib`​ ネイティブライブラリを選択します。
    4. **\[Install file into local repository (ローカルリポジトリにファイルをインストール)\]**​ ウィンドウで、次の項目の値を入力します。
        
        - **Group ID (グループ ID)**
        - **Artifact ID (アーティファクト ID)**
        - **Version (バージョン)**
4. 一意のグループ ID、アーティファクト ID、バージョンを指定します。
    
    ![sap connector configuration 04 in](/mulesoft/current/ja-jp/sap-connector/5.3/_images/sap-connector-configuration-04-in.png)
5. **\[Finish (完了)\]**​ をクリックするか、キャンセルする場合は、​**\[Remove Dependency (連動関係を削除)\]**​ をクリックします。
    
    ![sap connector configuration 04 finish](/mulesoft/current/ja-jp/sap-connector/5.3/_images/sap-connector-configuration-04-finish.png)

ライブラリのインストールが終了したら、正常にインストールされた各ライブラリに緑色のチェックマークが付いた次のような設定画面が表示されます。

![sap connector libraries installed](/mulesoft/current/ja-jp/sap-connector/5.3/_images/sap-connector-libraries-installed.png)

## [](#接続をテストする)接続をテストする

1. SAP ログインにサインインして必要な情報を取得し、​[Studio での設定](#gepparms)​の説明に従って、残りの ​**\[Global Element Properties (グローバル要素プロパティ)\]**​ 項目を設定します。
2. **\[Test Connection (接続をテスト)\]**​ をクリックして、ログイン情報が正しいことを確認します。

## [](#コネクタの設定)コネクタの設定

Mule プロジェクトに複数の SAP Connector インスタンスがある場合、グローバル SAP 要素を作成できます。SAP Connector オブジェクトには、SAP サーバーに接続できるようにする設定プロパティが保持されています。

SAP Connector の設定を作成する手順は、次のとおりです。

1. **\[Global Elements (グローバル要素)\]**​ セクションに移動し、​**\[Create (作成)\]**​ をクリックします。
2. **\[Connector Configuration (コネクタ設定)\]**​ セクションで ​**\[SAP Inbound (SAP インバウンド)\]**​ または ​**\[SAP Outbound (SAP アウトバウンド)\]**​ のいずれかを選択します。
3. **\[General (一般)\]**​ タブペインで、SAP 接続を定義するのに必要なパラメーターを入力します。これは、SAP システム管理者が提供できます。

SAP グローバル要素プロパティにより、接続プロパティを定義したり、必要な SAP 連動関係をプロジェクトに追加したりできます。

SAP Connector では、使いやすいように最も一般的なプロパティのみがコネクタパラメーターとして表示されます。​**\[Properties (プロパティ)\]**​ パネルにリストされていないプロパティを設定するには、​[「拡張プロパティの定義」](https://docs.mulesoft.com/jp/sap-connector/5.3/sap-connector-config-topics)​トピックを参照してください。

最低限定義する必要のある属性は次のとおりです。

<table id="gepparms" class="tableblock frame-all grid-all stretch">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Application Server Host (アプリケーションサーバーホスト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SAP エンドポイント。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Username (ユーザー名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>認証された SAP ユーザーのユーザー名。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Password (パスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>認証された SAP ユーザーのパスワードログイン情報。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>System Number (システム番号)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SAP システムに接続するために使用されるシステム番号。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Client (クライアント)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SAP システムに接続するために使用される SAP クライアント ID (通常は数値)。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Login Language (ログイン言語)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SAP 接続で使用される言語。たとえば、英語の場合は ​<code>EN</code>​ になります。</p>
</div></div></td>
</tr>
</tbody>
</table>

プロパティプレースホルダー構文は簡単かつ再利用可能な方法であるため、この方法を使用してログイン情報を読み込むことをお勧めします。

SAP インスタンスへの接続が正しいことを確認するには、​**\[Test Connection (接続をテスト)\]**​ をクリックします。ログイン情報が正しければ、​`Test Connection Successful`​ というメッセージが表示されます。

## [](#view-app-log)アプリケーションログの表示

問題を確認するため、アプリケーションログを次の方法で表示できます。

- アプリケーションを Anypoint Platform から実行している場合、出力は Anypoint Studio のコンソールウィンドウに表示される。
- コマンドラインから Mule を使用してアプリケーションを実行している場合、アプリケーションログは OS コンソールに表示される。

アプリケーションのログファイル (​`log4j2.xml`​) でログファイルパスがカスタマイズされていない場合、デフォルトの場所 ​`MULE_HOME/logs/<app-name>.log`​ でアプリケーションログを表示することもできます。

## [](#次のステップ)次のステップ

Studio でこのコネクタを設定したら、​[「追加設定情報」](https://docs.mulesoft.com/jp/sap-connector/5.3/sap-connector-config-topics)​トピックで設定に関する他のトピックを参照してください。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)