---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f97495afd341a38c71874964c82a1079bcb01e1a557c13ebc43e5f0012f53e8f
title: "Salesforce Data Cloud セットアップガイド:fins-version: 1.9"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/financial-services/1.9/sfdc-data-cloud-setup-guide.md
canonical_url: https://docs.mulesoft.com/jp/financial-services/1.9/sfdc-data-cloud-setup-guide
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5f2341ea8d601d453420c597127bca9b5b59c2cb8a98d3be977dacfa9e95508c
description: MuleSoft Documentation Site
products:
  - Financial Services
release: "1.9"
latest: false
---
# Salesforce Data Cloud セットアップガイド:fins-version: 1.9

[Data Cloud を使用したカスタマーエクスペリエンスの最適化](https://anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-financial-services/minor/{fins-version}/pages/Use%20case%205%20-%20Optimize%20customer%20experiences%20with%20CDP/)​のユースケースに必要な Salesforce Data Cloud セットアップに関する指標を以下に示します。ユースケースとは関係なく [FINS Salesforce Data Cloud System API (FINS Salesforce Data Cloud システム API)](https://anypoint.mulesoft.com/exchange/org.mule.examples/fins-salesforce-cdp-sys-api)​ をリリースする場合は、このいくつかの手順を省略できます。

## [](#data-cloud-プロビジョニング)Data Cloud プロビジョニング

Data Cloud インスタンスがすでにプロビジョニングされている場合、このセクションをスキップしてください。プロビジョニングされていない場合は、次の手順に従ってプロビジョニングします。

1. システム管理者メールに記載されているリンクを使用して Data Cloud インスタンスにログインし、提供されているログイン情報を使用します。これが既存の Salesforce インスタンスにリリースされている場合は、現在の Salesforce システム管理者パスワードを使用してください。
2. \[設定\] 歯車アイコンをクリックして、​`[Data Cloud 設定]`​ をクリックします。
    
    - このオプションが表示されない場合は、ページを更新するか、ログアウトしてシステム管理者ユーザーのログイン情報を使用して再度ログインしてください。
3. `[使用開始]`​ をクリックして Data Cloud インスタンスをプロビジョニングします。これには数分かかる場合があります。報告されたすべての問題を修正して、セットアップを終了します。すべてのステップに緑のチェックマークが表示され、何も実行する必要がない場合、Data Cloud インスタンスは正常に設定されたとみなされます。  
      
    ![fins-cdp-setup-cdp-provisioning.png](https://www.mulesoft.com/ext/solutions/images/fins-cdp-setup-cdp-provisioning.png)

## [](#データコネクタの作成)データコネクタの作成

コネクタは、外部ソースと通信してデータを Data Cloud データソースオブジェクトに転送する、特殊なデータストリームです。Data Cloud には、Marketing Cloud Email Studio 用、MobileConnect 用、MobilePush 用、Marketing Cloud データエクステンション用、Salesforce CRM 用、取り込み API 用、Interaction Studio、およびクラウドストレージプロバイダー経由の Salesforce 外部のデータ用のコネクタがあります。

### [](#ユースケースの要件)ユースケースの要件

[CDP を使用したカスタマーエクスペリエンスの最適化](https://anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-financial-services/minor/{fins-version}/pages/Use%20case%205%20-%20Optimize%20customer%20experiences%20with%20CDP/)​のユースケースでは、次のコネクタを使用します。

- Salesforce CRM - データを Salesforce CRM インスタンスから Data Cloud に接続します。
- Marketing Cloud - マーケティングの目的でセグメンテーション結果を受け取ります。
- 取り込み API - MuleSoft の Salesforce CDP Connector を介して Snowflake、Databricks、Amazon S3 などの外部ソースシステムのデータを接続します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">このユースケースは、アクセラレーターの多くのユースケースで必要とされる顧客同期プロセスをサポートするように接続済みの Salesforce CRM インスタンスがすでに設定されていることを前提とします。特に、これは ID 解決の目的で一意のグローバル関係者識別子の存在に依存します。詳細は、​<a href="https://docs.mulesoft.com/jp/financial-services/1.9/sfdc-fsc-setup-guide" class="xref page">『Salesforce Financial Services Cloud setup guide (Salesforce Financial Services Cloud 設定ガイド)』</a>​を参照してください。</td></tr></tbody></table>

### [](#salesforce-crm-connector)Salesforce CRM Connector

Data Cloud では、CRM コア上に構築された他の Salesforce 組織への接続を確立できます。以下の手順に従って、このいずれかの接続を作成します。

1. Data Cloud で \[設定\] 歯車アイコンを選択して、​`[Data Cloud 設定]`​ をクリックします。
2. `[CONFIGURATION]`​ の下の左ナビゲーションから ​`[Salesforce CRM]`​ を選択します。
3. Salesforce 組織を Data Cloud に接続するには、\[新規\] をクリックします。
4. \[別の組織を接続\] セクションの横にある ​`[接続]`​ ボタンをクリックして、外部 Salesforce 組織 (Salesforce FSC Banking (Salesforce FSC バンキング) など) に接続します。
5. ユーザーログイン情報を入力して、Data Cloud との接続を確立します。
6. Salesforce 組織を接続したら、接続の詳細を ​`[コネクタ]`​ で確認できます。
    
    - _コネクタ名_​: Data Cloud に接続された Salesforce 組織の名前。
    - _コネクタタイプ_​: データ接続のタイプを Salesforce CRM として識別します。
    - _状況_​: 組織の現在の状況を示します。
    - _組織 ID_​: 接続された組織の識別子。
    - _更新_​: Salesforce 組織が Data Cloud に接続された日付とタイムスタンプ。

接続が確立されると、Data Cloud 管理者は、データを自動的にリリースできるバンドルを使用するか、独自のデータストリームを設定できます。この後者の方法について以下で説明します。

[CDP を使用したカスタマーエクスペリエンスの最適化](https://anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-financial-services/minor/{fins-version}/pages/Use%20case%205%20-%20Optimize%20customer%20experiences%20with%20CDP/)​のユースケースでは、新しい接続の ​`[コネクタ名]`​ 項目の上にマウスポインターを置いて、鉛筆アイコンをクリックしてコネクタの名前を​`「Salesforce FSC Banking」`​ (Salesforce FSC バンキング) に変更します。この名前は、新しいデータストリームの作成中に ​`[Salesforce 組織]`​ ドロップダウンに表示されます。

### [](#marketing-cloud-connector)Marketing Cloud Connector

Marketing Cloud をデータのソースとして使用するかセグメンテーション結果の対象として使用するには、Marketing Cloud Connector が必要です。実行する手順の簡単な概要を以下に示します。詳細は、 [オンラインドキュメント](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_marketing_cloud_connection.htm&type=5)​を参照してください。

1. `[Data Cloud 設定]`​ アプリケーションの左ナビゲーションメニューから ​`[Marketing Cloud]`​ を選択します。
2. Marketing Cloud アカウントを認証するためのログイン情報を入力します。セットアップの次のステップには、認証が成功した場合のみ進むことができます。
3. データソース設定 - このステップは省略可能です。データを Marketing Cloud から Data Cloud に取り込むように計画している場合のみ、設定する必要があります。このステップは、 [CDP を使用したカスタマーエクスペリエンスの最適化](https://anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-financial-services/minor/{fins-version}/pages/Use%20case%205%20-%20Optimize%20customer%20experiences%20with%20CDP/)​のユースケースでは不要です。
4. 有効化するビジネスユニットを選択 - セグメントを Marketing Cloud に公開するためのビジネスユニットを選択します。

コネクタを使用する前にすべての設定済み項目に緑の円が表示されていることを確認します。

### [](#取り込み-api-コネクタ)取り込み API コネクタ

取り込み API を使用して、外部システムのデータを Data Cloud にプッシュできます。この RESTful API は、一括とストリーミングという 2 つのインタラクションパターンを提供します。ストリーミングパターンでは、データセットへの変更が取得されるたびに増分的な更新を受け入れます。一括パターンでは、定期的に実行されるデータの同期時に CSV ファイルを受け入れます。同じデータストリームで、ストリーミングと一括インタラクションからのデータを受け入れることができます。

[CDP を使用したカスタマーエクスペリエンスの最適化](https://anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-financial-services/minor/{fins-version}/pages/Use%20case%205%20-%20Optimize%20customer%20experiences%20with%20CDP/)​のユースケースでは、取り込み API を使用して MuleSoft の Salesforce CDP Connector を介して Data Cloud にプッシュされるデータが外部システムの Snowflake、Databricks、および Amazon S3 に含まれます。取り込み API のスキーマファイルについては、 [FINS Salesforce CDP System API (FINS Salesforce Data Cloud システム API)](https://anypoint.mulesoft.com/exchange/org.mule.examples/fins-salesforce-cdp-sys-api/)​ 実装テンプレートで確認できます。このスキーマには、次のオブジェクトの定義が含まれています。

- FinancialAccount
- FinancialTransaction
- ExternalFinancialAccount
- WebEngagement

Salesfoce Data Cloud での取り込み API の作成に進む前にこのテンプレートをダウンロードしてスキーマファイルにアクセスしてください。

#### [](#取り込み-api-コネクタの作成)取り込み API コネクタの作成

以下の手順に従って、外部システムからデータをプッシュするように取り込み API をセットアップします。

1. Data Cloud の \[設定\] 歯車アイコンで ​`[CDP 設定]`​ を選択します。
2. `[CONFIGURATION]`​ の下の左ナビゲーションから ​`[取り込み API]`​ を選択します。
3. `[新規]`​ をクリックし、API ソースの名前 (「​FINS\_B​anking-Data-Connector」など) を入力して、​`[保存]`​ をクリックします。
4. 新しいコネクタの詳細ページで、​`.yaml`​ ファイル拡張子を付けた OpenAPI (OAS) 形式でスキーマファイルをアップロードする必要があります。スキーマファイルは、API を介して転送されるデータの構造を記述します。  
    **注意:**​ 取り込み API スキーマには一定の要件があります。スキーマのアップロード中に問題が発生した場合は、以下のスキーマ要件を確認してください。
5. `[スキーマをアップロード]`​ をクリックし、使用するファイルの場所に移動します。ファイルを選択し、\[開く\] をクリックします。 [CDP を使用したカスタマーエクスペリエンスの最適化](https://anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-financial-services/minor/{fins-version}/pages/Use%20case%205%20-%20Optimize%20customer%20experiences%20with%20CDP/)​のユースケースでは、スキーマファイル ​`mule-cdp-connector-schema.yaml`​ は、 [FINS Salesforce CDP System API (FINS Salesforce Data Cloud システム API)](https://anypoint.mulesoft.com/exchange/org.mule.examples/fins-salesforce-cdp-sys-api/)​ 実装テンプレートの ​`src/test/resources/cdp-schema`​ で使用できます。
6. 検出されたすべてのオブジェクトとその属性をスキーマでプレビューします。
7. `[保存]`​ をクリックします。

コネクタページには更新された状況が反映されています。スキーマファイルをアップロードしたら、データストリームを作成して、新しい取り込み API コネクタを介してソースシステムからデータを取り込むことができます。

#### [](#data-cloud-取り込み-api-用の接続アプリケーションの作成)Data Cloud 取り込み API 用の接続アプリケーションの作成

Mulesoft の Salesforce CDP Connector で取り込み API を使用してデータを Data Cloud に送信する前に、接続アプリケーションを設定する必要があります。実行する手順の簡単な概要を以下に示します。接続アプリケーションの作成についての詳細は、 [オンラインドキュメント](https://help.salesforce.com/s/articleView?id=sf.c360_a_create_ingestion_api_connected_app.htm&type=5)​を参照してください。

1. \[設定\] アプリケーションから、​`[アプリケーション]->[アプリケーションマネージャー]`​ ページに移動します。
2. 右上で ​`[新規接続アプリケーション]`​ ボタンをクリックします。
3. 接続アプリケーション名 (「FINS Salesforce CDP System API」 (FINS Salesforce Data Cloud システム API) など) を入力します。
4. 新しい連絡先メールアドレスを入力します。
5. `[OAuth 設定の有効化]`​ オプションを選択し、​`[コールバック URL]`​ として「http://localhost」と入力します。
6. \[選択した OAuth 範囲\] セクションで、​`[利用可能な OAuth 範囲]`​ リストから次の範囲を追加します。
    
    - `Customer Data Platform の計算済みインサイトデータを管理 (cdp_calculated_insight_api)`
    - `Customer Data Platform の ID 解決を管理 (cdp_identityresolution_api)`
    - `Customer Data Platform の取り込み API データを管理 (cdp_ingest_api)`
    - `Customer Data Platform のプロファイルデータを管理 (cdp_profile_api)`
    - `API を使用してユーザーデータを管理 (api)`
    - `Customer Data Platform データに対する ANSI SQL クエリを実行 (cdp_query_api)`
    - `Perform requests on your behalf at any time (ユーザーに代わっていつでも要求を実行) (refresh_token, offline_access)`
7. `[保存]`​、​`[完了]`​ の順にクリックして、接続アプリケーションを作成します。

接続アプリケーションを作成したら、アプリケーションの詳細ページで ​`[コンシューマーの詳細を管理]`​ ボタンをクリックして、自分の ID を確認し、​`[コンシューマーキー]`​ と ​`[コンシューマーの秘密]`​ の値を記録します。これらの値は、リリースの [FINS Salesforce CDP System API (FINS Salesforce Data Cloud システム API)](https://anypoint.mulesoft.com/exchange/org.mule.examples/fins-salesforce-cdp-sys-api/)​ 実装テンプレートの設定で必要になります。このアプリケーションでは、Data Cloud にデータを送信するためのパイプラインをユーザーに提供する Salesforce CDP 用 MuleSoft Connector が使用されます。設定と使用可能な操作についての詳細は、 [Salesforce CDP Connector ドキュメント](https://docs.mulesoft.com/salesforce-cdp-connector/1.0/)​を参照してください。

#### [](#スキーマ要件)スキーマ要件

Data Cloud で取り込み API ソースを作成するには、アップロードするスキーマファイルが特定の要件を満たしている必要があります。

- アップロードするスキーマは、.yml または .yaml 拡張子を持つ有効な OpenAPI 形式である必要があります。OpenAPI バージョン 3 がサポートされます (3.0.0、3.0.1、3.0.2)。
- オブジェクトにオブジェクトをネストすることはできません。
- 各スキーマには 1 つ以上のオブジェクトが必要です。各オブジェクトには 1 つ以上の項目が必要です。
- オブジェクトの項目数の上限は 1000 件です。
- オブジェクト名の最大長は 80 文字です。
- オブジェクト名で使用できる文字は a-z、A-Z、0-9、\_、- のみです。Unicode 文字は使用できません。
- 項目名で使用できる文字は a-z、A-Z、0-9、\_、- のみです。Unicode 文字は使用できません。
- 項目名では、予約語である date\_id、location\_id、dat\_account\_currency、dat\_exchange\_rate、pacing\_period、pacing\_end\_date、row\_count、version は使用できません。項目名では \_\_ は使用できません。
- 項目名の最大長は 80 文字です。
- 項目は、次の型と形式を満たしている必要があります。
    
    - テキストまたはブール型: String (文字列)
    - 数値型: Number (数値)
    - 日付型: String (文字列)、形式: 日付文字列
- 重複するオブジェクト名は使用できません。大文字と小文字は区別されません。
- オブジェクト内で重複する項目名は使用できません。大文字と小文字は区別されません。
- オブジェクトペイロード内の日付文字列は、​`yyyy-MM-dd’T’HH:mm:ss.SSS’Z`​ 形式の ISO 8601 UTC Zulu である必要があります。

スキーマを更新するときは、次の点に注意してください。

- 既存の項目データ型は変更できません。
- オブジェクトを更新するときは、そのオブジェクトの既存の項目がすべて存在する必要があります。
- 更新されたスキーマファイルには変更されたオブジェクトのみが含まれるため、毎回オブジェクトの完全なリストを用意する必要はありません。
- プロファイルまたはエンゲージメントカテゴリを対象とするオブジェクトには日付項目が必要です。​`other`​ 型のオブジェクトにこの同じ要件は適用されません。

[このスキーマの例](https://help.salesforce.com/s/articleView?id=sf.c360_a_connect_an_ingestion_source.htm&type=5)​を参考にしてください。

## [](#データストリームの作成)データストリームの作成

データストリームは、Customer Data Platform に取り込まれる接続および関連データです。Data Cloud には、さまざまな更新スケジュールで操作できる多くのデータストリームが含まれています。これらのデータストリームの更新方法と更新タイミングについては、 [「Data Cloud のデータストリームスケジュール」](https://help.salesforce.com/s/articleView?id=c360_a_data_stream_schedule.htm&type=5&language=en_US)​を参照してください。

### [](#salesforce-crm-データストリームの作成)Salesforce CRM データストリームの作成

Salesforce CRM データソース (Salesforce FSC Banking (Salesforce FSC バンキング) インスタンスなど) から Data Cloud へのデータのフローを開始するには、データストリームを作成して標準およびカスタムのオブジェクトと項目を取り込む必要があります。CRM コア上に構築されたすべての Salesforce 組織を接続できます。

#### [](#ユースケースの要件-2)ユースケースの要件

[CDP を使用したカスタマーエクスペリエンスの最適化](https://anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-financial-services/minor/{fins-version}/pages/Use%20case%205%20-%20Optimize%20customer%20experiences%20with%20CDP/)​のユースケースでは、次のオブジェクトごとに別々のデータストリームを作成し、Salesforce FSC インスタンスから必要なデータを取り込む必要があります。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Salesforce CRM のオブジェクト</th>
<th class="tableblock halign-left valign-top">DataStream の名前</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">取引先</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">FINS_B​anking-Account</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">取引先責任者</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">FINS_B​anking-Contact</p></td>
</tr>
</tbody>
</table>

各オブジェクトで選択する項目の最小セットを次に示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">取引先</th>
<th class="tableblock halign-left valign-top">Contact (取引先責任者)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">取引先 説明</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account ID (取引先 ID)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account ID (取引先 ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">会社電話</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">取引先名</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">取引先責任者 ID</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">取引先番号</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Created Date (作成日)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">取引先種別</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メール</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">有効なリード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">First Name (名)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Created Date (作成日)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global Individual Id (グローバル個人 ID)*</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">メール</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Last Modified Date (最終更新日)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">First Name (名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Last Name (姓)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global Individual Id (グローバル個人 ID)*</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global Party Id (グローバル関係者 ID)*</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Last Modified Date (最終更新日)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Last Name (姓)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mailing City (市区郡(郵送先))</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">国(郵送先)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">緯度(郵送先)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">経度(郵送先)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">都道府県(郵送先)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">町名・番地(郵送先)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">郵便番号(郵送先)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">携帯</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">親取引先 ID</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

\*これらのカスタム項目は、顧客同期プロセスによってソース Salesforce インスタンスに追加されている必要があります。

#### [](#crm-データストリームの作成)CRM データストリームの作成

Salesforce CRM データソースからデータストリームを作成する手順は、次のとおりです。

1. Data Cloud で \[データストリーム\] に移動して、​`[新規]`​ をクリックします。
2. `[Salesforce CRM]`​ データソースを選択し、​`[次へ]`​ をクリックします。
3. データストリームを作成するには、Salesforce 組織を選択します (Data Cloud に接続されている Salesforce 組織が 1 つしかない場合は、それがデフォルトで選択されます)。
4. `[すべてのオブジェクト]`​ ボタンをクリックし、同期する対象オブジェクト (​`取引先`​など) を選択して、​`[次へ]`​ をクリックします。
5. `[カテゴリ]`​ では、​`[プロファイル]`​ オプションを選択します。
6. データストリームに含める項目を確認します。デフォルトでは、すべての項目が事前に選択され、オブジェクトで使用可能な項目の合計数が括弧内に示されます。
7. `[次へ]`​ をクリックして、リリースの詳細を入力します。
    
    - _データストリーム名_​: デフォルトでオブジェクトの表示ラベルと Salesforce 組織 ID に設定されますが、編集できます。
    - _進行中の更新設定_​: 新しいデータ取得の頻度とタイミング。頻度は時間単位であり、自動的に設定されます。
8. `[リリース]`​ をクリックして、Salesforce CRM データストリームを作成します。

Salesforce インスタンスから取り込む各オブジェクト (取引先と取引先責任者) で上記の手順を繰り返します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">これらのオブジェクトを追加できないというエラーが表示された場合は、 <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_user_permissions_external_salesforce_org.htm&amp;type=5">Data Cloud で Salesforce CRM にアクセスするためのオブジェクトと項目権限を有効にする</a>​ことが必要になる場合があります。詳細は、以下を参照してください。</td></tr></tbody></table>

#### [](#数式項目の追加)数式項目の追加

標準オブジェクトのデータストリームを作成したら、数式項目を追加して、関連付けられた関係者が個人を表すかどうかを識別する必要があります。 [CDP を使用したカスタマーエクスペリエンスの最適化](https://anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-financial-services/minor/{fins-version}/pages/Use%20case%205%20-%20Optimize%20customer%20experiences%20with%20CDP/)​のユースケースで適切な ID 解決とセグメンテーションを行うには、これが必要です。上記で作成した両方のデータストリームで次の手順を繰り返します。

1. \[データストリーム\] リストビューでデータストリームをクリックすると、詳細ページが表示されます。
2. 右上のアクションリストから ​`[新規数式項目]`​ アクションを選択します。アクションを見つけるには、\[その他\] 下矢印をクリックすることが必要になる場合があります。
3. 次の値を入力します。
    
    - _項目の表示ラベル_​: `PartyType`
    - _項目 API 参照名_​: `PartyType`​ (デフォルトで自動的に設定されます)
    - _数式の戻り値のデータ型_​: `テキスト`
    - _変換数式_​: `IF(ISEMPTY(sourceField['Global_Individual_Id_pc']), 'None', 'Individual')_`_  
        ​**注意:**​ ソース項目の名前は、「取引先責任者」オブジェクトの ​`Global_Individual_Id`_`c`​ になる場合があります。
4. `[テスト]`​ ボタンを使用して、空の値と空以外の値の両方で数式出力を検証します。
5. `[保存]`​ をクリックして新しい数式項目を保存します。

#### [](#オブジェクト権限の更新)オブジェクト権限の更新

データストリームの作成時に Data Cloud でオブジェクトアクセスエラーが発生した場合、ソース Salesforce インスタンスでオブジェクトとその項目に対する権限を追加してみてください。

1. Data Cloud に取り込むオブジェクトと項目が含まれる Salesforce 組織にログインします。
2. \[設定\] ページから、\[クイック検索\] ボックスに「権限」と入力し、​`[権限セット]`​ を選択します。
3. `[Customer Data Platform Salesforce Connector Integration (Customer Data Platform Salesforce Connector インテグレーション)]`​ 権限セットを選択します。  
    **注意:**​ この権限セットは、CRM 組織を Data Cloud に接続した後でのみ使用可能になります。
4. アプリケーションから \[オブジェクト設定\] を選択します。
5. Data Cloud に取り込むオブジェクト (​`取引先`​など) を選択します。
6. オブジェクト権限を変更するには、\[編集\] をクリックします。
7. オブジェクトの \[参照\] および \[すべて表示\] 権限と、各項目の \[参照アクセス権\] を有効にします。上記の表を参考にしてください。
8. \[保存\] をクリックします。

Data Cloud に取り込むすべてのオブジェクトと項目で上記の手順を繰り返します。 [CDP を使用したカスタマーエクスペリエンスの最適化](https://anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-financial-services/minor/{fins-version}/pages/Use%20case%205%20-%20Optimize%20customer%20experiences%20with%20CDP/)​のユースケースでは、これには​`取引先`​オブジェクトと​`取引先責任者`​オブジェクトが含まれます。

### [](#取り込み-api-データストリームの作成)取り込み API データストリームの作成

[必要な取り込み API コネクタを作成します](#ingestion-api-connector)​ (まだ作成していない場合)。コネクタが使用可能になったら、API を介してコンシュームされたソースオブジェクトからデータストリームを作成できます。

#### [](#ユースケースの要件-3)ユースケースの要件

[CDP を使用したカスタマーエクスペリエンスの最適化](https://anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-financial-services/minor/{fins-version}/pages/Use%20case%205%20-%20Optimize%20customer%20experiences%20with%20CDP/)​のユースケースでは、取り込み API のスキーマ内のすべてのオブジェクトを選択してデータストリームを作成します。データストリームの作成で使用する必要がある値を以下に示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">取り込み API 内のソースオブジェクト</th>
<th class="tableblock halign-left valign-top">カテゴリ</th>
<th class="tableblock halign-left valign-top">プライマリキー</th>
<th class="tableblock halign-left valign-top">DataStream の名前</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ExternalFinancialAccount</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">プロファイル</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">individualId</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">FINS_B​anking-Data-Connector-ExternalFinancialAccount</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FinancialAccount</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">プロファイル</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">globalAccountId</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">FINS_B​anking-Data-Connector-FinancialAccount</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FinancialTransaction</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">プロファイル</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">globalTransactionId</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">FINS_B​anking-Data-Connector-FinancialTransaction</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">WebEngagement</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">プロファイル</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">sessionId</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">FINS_B​anking-Data-Connector-WebEngagement</p></td>
</tr>
</tbody>
</table>

#### [](#取り込みデータストリームの作成)取り込みデータストリームの作成

1. Data Cloud で \[データストリーム\] を選択して、​`[新規]`​ をクリックします。
2. `[取り込み API]`​ を選択し、​`[次へ]`​ をクリックします。
3. 以前に設定したコネクタをドロップダウンから選択します。
4. 上記の表のとおりに、スキーマで見つかったすべてのオブジェクトを選択し、​`[次へ]`​ をクリックします。
5. \[新規データストリーム\] ダイアログで、​`[設定するオブジェクト]`​ の下に表示されているオブジェクトを選択し、上記の表の詳細を使用して各オブジェクトを設定します。
    
    - _プライマリキー_​: Data Cloud では真の主キーを利用する必要があります (金融口座の globalAccountId など)。これが存在しない場合、主キーの数式項目を作成する必要があります。
    - _カテゴリ_​: `[プロファイル]`​ オプションを選択します。
6. `[保存]`​ をクリックします。
7. ダイアログが閉じたら、​`[次へ]`​ をクリックします。
8. 最後の概要画面で、Data Cloud で作成されたデータストリームのリストを確認し、​`[リリース]`​ をクリックします。

リリースされたら、ビューが更新され、最近参照したすべてのデータストリームが表示されます。データストリームのデータを使用する前にマッピングします。データストリームにデータが表示されるまで最大で 1 時間ほどかかります。

#### [](#数式項目の追加-2)数式項目の追加

標準オブジェクトについては、数式項目を各取り込み API オブジェクトに追加して、関連付けられた関係者が個人を表すかどうかを識別する必要があります。 [CDP を使用したカスタマーエクスペリエンスの最適化](https://anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-financial-services/minor/{fins-version}/pages/Use%20case%205%20-%20Optimize%20customer%20experiences%20with%20CDP/)​のユースケースで適切な ID 解決とセグメンテーションを行うには、これが必要です。上記で作成した各データストリームで次の手順を繰り返します。

1. \[データストリーム\] リストビューでデータストリームをクリックすると、詳細ページが表示されます。
2. 右上のアクションリストから ​`[新規数式項目]`​ アクションを選択します。アクションを見つけるには、\[その他\] 下矢印をクリックすることが必要になる場合があります。
3. 次の値を入力します。
    
    - _項目の表示ラベル_​: `PartyType`
    - _項目 API 参照名_​: `PartyType`​ (デフォルトで自動的に設定されます)
    - _数式の戻り値のデータ型_​: `テキスト`
    - _変換数式_​: `IF(ISEMPTY(sourceField['individualId']), 'None', 'Individual')`  
        ​**注意:**​ 「FinancialAccount」オブジェクトでは ​`primaryAccountOwner`​ をソース項目として使用し、「FinancialTransaction」オブジェクトでは ​`accountOwnerId`​ を使用します。
4. `[テスト]`​ ボタンを使用して、空の値と空以外の値の両方で数式出力を検証します。
5. `[保存]`​ をクリックして新しい数式項目を保存します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">カスタムオブジェクトの数式項目は、データストリームの作成時に定義するか、後で追加することができます。</td></tr></tbody></table>

## [](#データモデリングおよびマッピング)データモデリングおよびマッピング

データストリームを作成したら、データソースオブジェクト (DSO) をデータモデルオブジェクト (DMO) に関連付ける必要があります。リレーションによりマッピングされた項目およびオブジェクトのみをセグメンテーションと有効化で使用できます。

### [](#ユースケースの要件-4)ユースケースの要件

[CDP を使用したカスタマーエクスペリエンスの最適化](https://anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-financial-services/minor/{fins-version}/pages/Use%20case%205%20-%20Optimize%20customer%20experiences%20with%20CDP/)​のユースケースでのデータストリームとデータモデルオブジェクトのマッピングの概要を次の表に示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">データストリーム名</th>
<th class="tableblock halign-left valign-top">カスタムデータモデルオブジェクト (DMO)</th>
<th class="tableblock halign-left valign-top">標準データモデルオブジェクト (DMO)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FINS_B​anking-Account</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account (取引先)、Contact Point Address (連絡先住所)、Contact Point Email (連絡先メール)、Contact Point Phone (連絡先電話)、Individual (個人)、Party Identification (関係者 ID)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FINS_B​anking-Contact</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AccountContact、Contact Point Address (連絡先住所)、Contact Point Email (連絡先メール)、Contact Point Phone (連絡先電話)、Individual (個人)、Party Identification (関係者 ID)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FINS_B​anking-Data-Connector-ExternalFinancialAccount</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">FINS_B​anking_ExternalFinancialAccount</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Contact Point Email (連絡先メール)、Individual (個人)、Party Identification (関係者 ID)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FINS_B​anking-Data-Connector-FinancialAccount</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">FINS_B​anking_FinancialAccount</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Individual (個人)、Party Identification (関係者 ID)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FINS_B​anking-Data-Connector-FinancialTransaction</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">FINS_B​anking_FinancialTransaction</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Individual (個人)、Party Identification (関係者 ID)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FINS_B​anking-Data-Connector-WebEngagement</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">FINS_B​anking_WebEngagement</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Contact Point Email (連絡先メール)、Individual (個人)、Party Identification (関係者 ID)</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">DMO に付ける名前は、計算済みインサイトで使用され、後の手順でセグメントの作成で使用されるため非常に重要です。</td></tr></tbody></table>

各オブジェクトのデフォルトのスキーマは次のセクションで指定されます。​`PartyType`​ 数式項目が含まれていることに注意してください。

#### [](#fins_banking_externalfinancialaccount-カスタム-dmo-のスキーマ)FINS\_B​anking\_ExternalFinancialAccount カスタム DMO のスキーマ

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目名</th>
<th class="tableblock halign-left valign-top">項目の API 参照名</th>
<th class="tableblock halign-left valign-top">データ型</th>
<th class="tableblock halign-left valign-top">プライマリキー</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">accountStatus</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">accountStatus__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">accountType</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">accountType__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ageOfAccount</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ageOfAccount__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">averageDailyBalance</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">averageDailyBalance__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">emailAddress</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">emailAddress__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">individualId</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">individualId__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">institutionName</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">institutionName__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">lengthOfTimeAsClient</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">lengthOfTimeAsClient__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PartyType</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">PartyType__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">totalNumberOfAccounts</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">totalNumberOfAccounts__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

#### [](#fins_banking_financialaccount-カスタム-dmo-のスキーマ)FINS\_B​anking\_FinancialAccount カスタム DMO のスキーマ

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目名</th>
<th class="tableblock halign-left valign-top">項目の API 参照名</th>
<th class="tableblock halign-left valign-top">データ型</th>
<th class="tableblock halign-left valign-top">プライマリキー</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">accountBalance</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">accountBalance__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">accountCurrency</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">accountCurrency__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">accountNumber</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">accountNumber__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">accountType</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">accountType__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">availableBalance</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">availableBalance__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">createdBy</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">createdBy__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">createdDate</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">createdDate__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DateTime</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">depositAccountType</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">depositAccountType__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">globalAccountId</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">globalAccountId__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">id__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">institutionId</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">institutionId__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">isDeleted</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">isDeleted__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">loanDurationMonths</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">loanDurationMonths__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">name</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">name__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">openedDate</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">openedDate__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DateTime (日時)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PartyType</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">PartyType__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">primaryAccountOwner</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">primaryAccountOwner__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">taxIdentificationNumber</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">taxIdentificationNumber__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">updatedBy</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">updatedBy__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">updatedDate</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">updatedDate__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DateTime (日時)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

#### [](#fins_banking_financialtransaction-カスタム-dmo-のスキーマ)FINS\_B​anking\_FinancialTransaction カスタム DMO のスキーマ

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目名</th>
<th class="tableblock halign-left valign-top">項目の API 参照名</th>
<th class="tableblock halign-left valign-top">データ型</th>
<th class="tableblock halign-left valign-top">プライマリキー</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">accountId</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">accountId__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">accountOwnerId</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">accountOwnerId__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">createdBy</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">createdBy__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">createdDate</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">createdDate__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DateTime (日時)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">creditAccountId</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">creditAccountId__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">debitAccountId</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">debitAccountId__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">description</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">description__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">globalTransactionId</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">globalTransactionId__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">id__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">isDeleted</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">isDeleted__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">isDisputed</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">isDisputed__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">name</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">name__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PartyType</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">PartyType__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">transactionAmount</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">transactionAmount__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">transactionDate</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">transactionDate__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DateTime (日時)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">transactionNumber</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">transactionNumber__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">transactionStatus</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">transactionStatus__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">transactionSubType</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">transactionSubType__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">transactionType</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">transactionType__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">updatedBy</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">updatedBy__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">updatedDate</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">updatedDate__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DateTime (日時)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

#### [](#fins_banking_webengagement-カスタム-dmo-のスキーマ)FINS\_B​anking\_WebEngagement カスタム DMO のスキーマ

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目名</th>
<th class="tableblock halign-left valign-top">項目の API 参照名</th>
<th class="tableblock halign-left valign-top">データ型</th>
<th class="tableblock halign-left valign-top">プライマリキー</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">channelType</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">channelType__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">createdBy</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">createdBy__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">createdDate</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">createdDate__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DateTime (日時)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">emailAddress</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">emailAddress__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">individualId</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">individualId__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">isDeleted</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">isDeleted__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">pagesPerSession</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">pagesPerSession__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PartyType</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">PartyType__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sessionId</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">sessionId__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">プライマリキー</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">timeBetweenChannels</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">timeBetweenChannels__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">timeInChannel</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">timeInChannel__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">updatedBy</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">updatedBy__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Text (テキスト)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">updatedDate</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">updatedDate__c</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DateTime (日時)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#データマッピングの作成)データマッピングの作成

カスタムデータモデルオブジェクト (DMO) 対象を必要とするデータマッピングを作成する場合、その作成は、標準データモデルオブジェクトを追加する​**前**​に行う必要があります。上記の表に従って、以下の該当する手順に従います。たとえば、​`FINS_Banking-Data-Connector-FinancialTransaction`​ データストリームには、カスタムの ​`FINS_Banking_FinancialTransaction`​ DMO と標準の​`個人`​ DMO および​`関係者 ID`​ DMO が必要です。

#### [](#カスタム-dmo-が必要な場合)カスタム DMO が必要な場合

1. \[データストリーム\] ビューから対象のデータストリームをクリックします。
2. データストリームの詳細ページで、​`[データマッピングを開始]`​ をクリックします。
3. データをマッピングするための ​`[ビジュアルビュー]`​ が選択されていることを確認します。
4. `[オブジェクトの選択]`​ をクリックし、​`[カスタムデータモデル]`​ タブを選択します。
5. データストリームに必要な DMO が​_すでに存在する_​場合は、次の手順を実行します。
    
    - プラス記号をクリックして、オブジェクトを選択します。緑のチェックマークが表示されていることを確認します。
    - `[完了]`​ をクリックして、デフォルトのマッピングを生成します。
6. 必要な DMO が​_存在しない_​場合は、次の手順を実行します。
    
    - `[新規カスタムオブジェクト]`​ ボックスをクリックします。
    - 上記の表の DMO の値を ​_\[オブジェクトの表示ラベル\]_​ 項目にコピーします。
    - _\[オブジェクト API 参照名\]_​ を同じ値に設定します (デフォルトで設定されていない場合)。
    - _\[オブジェクトカテゴリ\]_​ として ​`[プロファイル]`​ が選択されていることを確認します。
    - `[保存]`​ をクリックして、デフォルトのマッピングを生成します。
7. `[保存して閉じる]`​ をクリックして、ストリームの詳細ページに戻ります。
8. \[データマッピング\] セクションの下部にある ​`[マッピングの確認]`​ リンクをクリックします。
9. 右側の \[データモデルエンティティ\] グループの横にある鉛筆アイコンボタンをクリックします。
10. `[標準データモデル]`​ タブで、プラス記号ボタンをクリックして、(上記の表のとおりに) マッピングする必要があるオブジェクトを選択します。
11. `[完了]`​ をクリックして、オブジェクトの選択を保存します。
12. 以下の​[「標準オブジェクトマッピング」](#standard-object-mappings)​セクションに進みます。

#### [](#カスタム-dmo-が不要な場合)カスタム DMO が不要な場合

1. \[データストリーム\] ビューから対象のデータストリームをクリックします。
2. データストリームの詳細ページで、​`[データマッピングを開始]`​ をクリックします。
3. データをマッピングするための ​`[ビジュアルビュー]`​ が選択されていることを確認します。
4. `[オブジェクトの選択]`​ をクリックし、プラス記号ボタンをクリックして、(上記の表のとおりに) マッピングする必要がある\`標準データモデルオブジェクトを選択します。
5. `[完了]`​ をクリックして、オブジェクトの選択を保存し、以下の​[「標準オブジェクトマッピング」](#standard-object-mappings)​セクションに進みます。

#### [](#標準オブジェクトマッピング)標準オブジェクトマッピング

選択すると、カスタムオブジェクトのマッピングが自動的に生成されますが、標準オブジェクトのマッピングは手動で生成する必要があります。以下のデータマッピング表を参考にして、次の手順に従います。

1. \[データストリーム\] ビューから対象のデータストリームをクリックします。
2. \[データマッピング\] セクションの下部にある ​`[マッピングの確認]`​ リンクをクリックします。
3. \[データストリーム\] マッピングキャンバスでは、DSO と対象 DMO の両方のすべての項目を参照できます。
4. [以下のマッピング表](#detailed-data-mappings)​のとおりに、DSO のすべての項目を対象 DMO にマッピングします。項目を別の項目にマッピングするには、まず右側の対象 DMO の ​`[マッピングなし]`​ セクションを展開します。左側の DSO の項目をクリックし、対象項目をクリックして右側の DMO に接続します。たとえば、左側の DSO の ​`[PartyType]`​ 項目をクリックし、右側の ​`[Party Identification (関係者 ID)]`​ DMO の ​`[Party Identification Type (関係者 ID 種別)]`​ 項目をクリックします。DMO のマッピングが完了したら、​`[マッピングなし]`​ セクションを折りたたんで、スペースを節約します。
5. すべての DMO のマッピングが完了したら、​`[保存]`​ ボタンをクリックして、変更を保存します。プライマリキーに関連するエラーが発生した場合、マッピングをダブルクリックします。当面、「ID 解決」の警告は無視します。
6. マッピングした DMO ごとに「リンク」アイコンをクリックして DMO の ​`[オブジェクトリレーション]`​ ダイアログを表示し、以下の​[「DMO 間のデータリレーション」](#data-relationships-between-dmos)​の表のとおりにリレーションが表示されていることを確認します。表のとおりに表示されていない場合は、​`[新規]`​ ボタンをクリックして、必要なリレーションを追加します。
7. `[保存]`​ および ​`[閉じる]`​ をクリックして、マッピングとリレーションの変更を記録します。

ユースケースで必要なすべてのデータストリームで上記の手順を繰り返します。特定のオブジェクトの標準 DMO 間のリレーションをすでに確認している場合、そのリレーションを再検証する必要はありませんが、通常、カスタム DMO と標準 DMO 間のリレーションは手動で作成する必要があります。

### [](#詳細なデータマッピング)詳細なデータマッピング

データストリームと標準 DMO 間の詳細なデータマッピングを以下に示します。

#### [](#fins_banking-account-データストリームから標準-dmo)FINS\_B​anking-Account データストリームから標準 DMO

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 14.2857%;">
<col style="width: 14.2857%;">
<col style="width: 14.2857%;">
<col style="width: 14.2857%;">
<col style="width: 14.2857%;">
<col style="width: 14.2857%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">FINS_B​anking-Account</th>
<th class="tableblock halign-left valign-top">取引先</th>
<th class="tableblock halign-left valign-top">Contact Point Address (連絡先住所)</th>
<th class="tableblock halign-left valign-top">連絡先メール</th>
<th class="tableblock halign-left valign-top">連絡先電話</th>
<th class="tableblock halign-left valign-top">Individual (個人)</th>
<th class="tableblock halign-left valign-top">関係者 ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account Description (取引先 説明)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account Description (取引先 説明)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account ID (取引先 ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account Id (取引先 ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Contact Point Address Id (連絡先住所 ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Contact Point Email Id (連絡先メール ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Contact Point Phone Id (連絡先の電話 ID)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account Name (取引先名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account Name (取引先名)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account Number (取引先番号)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account Number (取引先番号)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account Type (取引先種別)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account Type (取引先種別)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Active Leads (有効なリード)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Created Date (作成日)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Created Date (作成日)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Email (メール)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Email Address (メールアドレス)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">First Name (名)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">First Name (名)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global Individual Id (グローバル個人 ID)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Individual Id (個人 ID)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global Party Id (グローバル関係者 ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Party (関係者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Party (関係者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Party (関係者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Party (関係者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global Party (グローバル関係者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Party Identification Id (関係者 ID)、Identification Number (ID 番号)、Party (関係者)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Last Modified Date (最終更新日)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Last Modified Date (最終更新日)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Last Name (姓)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Last Name (姓)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mailing City (市区郡(郵送先))</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">City (市区郡)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mailing Country (国(郵送先))</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Country (国)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mailing Latitude (緯度(郵送先))</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Geo Latitude (緯度 (地理位置情報))</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mailing Longitude (経度(郵送先))</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Geo Longitude (経度 (地理位置情報))</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mailing State/Province (都道府県(郵送先))</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">State Province (都道府県)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mailing Street (町名・番地(郵送先))</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Address Line 1 (町名・番地 1)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mailing Zip/Postal Code (郵便番号(郵送先))</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Postal Code (郵便番号)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mobile (モバイル)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Formatted E164 Phone Number (形式設定済み E164 電話番号)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parent Account ID (親取引先 ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Parent Account (親取引先)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PartyType</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Identification Name (ID 名)、Party Identification Type (関係者 ID 種別)</p></td>
</tr>
</tbody>
</table>

#### [](#fins_banking-contact-データストリームから標準-dmo)FINS\_B​anking-Contact データストリームから標準 DMO

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 16.6666%;">
<col style="width: 16.6666%;">
<col style="width: 16.6666%;">
<col style="width: 16.6666%;">
<col style="width: 16.6666%;">
<col style="width: 16.667%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">FINS_B​anking-Contact</th>
<th class="tableblock halign-left valign-top">取引先-取引先責任者</th>
<th class="tableblock halign-left valign-top">連絡先メール</th>
<th class="tableblock halign-left valign-top">連絡先電話</th>
<th class="tableblock halign-left valign-top">Individual (個人)</th>
<th class="tableblock halign-left valign-top">関係者 ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account ID (取引先 ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account (取引先)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Contact Point Email Id (連絡先メール ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Contact Point Phone Id (連絡先の電話 ID)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Business Phone (会社電話)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Business Phone (会社電話)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Formatted E164 Phone Number (形式設定済み E164 電話番号)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Contact Id (取引先責任者 ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account Contact Id (取引先-取引先責任者 ID)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Created Date (作成日)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Created Date (作成日)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Email (メール)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Email Address (メールアドレス)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">First Name (名)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">First Name (名)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global Individual Id (グローバル個人 ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Individual (個人)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Party (関係者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Party (関係者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Individual Id (個人 ID)、Global Party (グローバル関係者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Party Identification Id (関係者 ID)、Identification Number (ID 番号)、Party (関係者)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Last Modified Date (最終更新日)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Last Modified Date (最終更新日)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Last Name (姓)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Last Name (姓)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PartyType</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Identification Name (ID 名)、Party Identification Type (関係者 ID 種別)</p></td>
</tr>
</tbody>
</table>

#### [](#fins_banking-data-connector-externalfinancialaccount-データストリームから標準-dmo)FINS\_B​anking-Data-Connector-ExternalFinancialAccount データストリームから標準 DMO

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">FINS_B​anking-Data-Connector-ExternalFinancialAccount</th>
<th class="tableblock halign-left valign-top">連絡先メール</th>
<th class="tableblock halign-left valign-top">Individual (個人)</th>
<th class="tableblock halign-left valign-top">関係者 ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">accountStatus</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">accountType</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ageOfAccount</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">averageDailyBalance</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">emailAddress</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Email Address (メールアドレス)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">individualId</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Contact Point Email Id (連絡先メール ID 名)、Party (関係者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global Party (グローバル関係者)、Individual Id (個人 ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Identification Number (ID 番号)、Party (関係者)、Party Identification Id (関係者 ID)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">institutionName</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">lengthOfTimeAsClient</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PartyType</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Identification Name (ID 名)、Party Identification Type (関係者 ID 種別)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">totalNumberOfAccounts</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

#### [](#fins_banking-data-connector-financialaccount-データストリームから標準-dmo)FINS\_B​anking-Data-Connector-FinancialAccount データストリームから標準 DMO

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">FINS_B​anking-Data-Connector-FinancialAccount</th>
<th class="tableblock halign-left valign-top">Individual (個人)</th>
<th class="tableblock halign-left valign-top">関係者 ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">accountBalance</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">accountCurrency</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">accountNumber</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">accountType</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">availableBalance</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">createdBy</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">createdDate</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">depositAccountType</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">globalAccountId</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">institutionId</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">isDeleted</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">loanDurationMonths</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">openedDate</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PartyType</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Identification Name (ID 名)、Party Identification Type (関係者 ID 種別)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">primaryAccountOwner</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global Party (グローバル関係者)、Individual Id (個人 ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Identification Number (ID 番号)、Party (関係者)、Party Identification Id (関係者 ID)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">taxIdentificationNumber</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">updatedBy</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">updatedDate</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

#### [](#fins_banking-data-connector-financialtransaction-データストリームから標準-dmo)FINS\_B​anking-Data-Connector-FinancialTransaction データストリームから標準 DMO

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">FINS_B​anking-Data-Connector-FinancialTransaction</th>
<th class="tableblock halign-left valign-top">Individual (個人)</th>
<th class="tableblock halign-left valign-top">関係者 ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">accountId</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">accountOwnerId</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global Party (グローバル関係者)、Individual Id (個人 ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Identification Number (ID 番号)、Party (関係者)、Party Identification Id (関係者 ID)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">createdBy</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">createdDate</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">creditAccountId</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">debitAccountId</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">description</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">globalTransactionId</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">id</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">isDeleted</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">isDisputed</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">name</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PartyType</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Identification Name (ID 名)、Party Identification Type (関係者 ID 種別)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">transactionAmount</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">transactionDate</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">transactionNumber</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">transactionStatus</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">transactionSubType</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">transactionType</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">updatedBy</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">updatedDate</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

#### [](#fins_banking-data-connector-webengagement-データストリームから標準-dmo)FINS\_B​anking-Data-Connector-WebEngagement データストリームから標準 DMO

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">FINS_B​anking-Data-Connector-WebEngagement</th>
<th class="tableblock halign-left valign-top">連絡先メール</th>
<th class="tableblock halign-left valign-top">Individual (個人)</th>
<th class="tableblock halign-left valign-top">関係者 ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">channelType</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">createdBy</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">createdDate</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">emailAddress</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Email Address (メールアドレス)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">individualId</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Contact Point Email Id (連絡先メール ID 名)、Party (関係者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global Party (グローバル関係者)、Individual Id (個人 ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Identification Number (ID 番号)、Party (関係者)、Party Identification Id (関係者 ID)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">isDeleted</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">pagesPerSession</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PartyType</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Identification Name (ID 名)、Party Identification Type (関係者 ID 種別)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sessionId</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">timeBetweenChannels</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">timeInChannel</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">updatedBy</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">updatedDate</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

#### [](#dmo-間のデータモデルリレーション)DMO 間のデータモデルリレーション

次の表は、データストリームからマッピングされたプライマリ DMO と他の DMO とのリレーションを示しています。作成する必要があるリレーションの場合、ソース項目と対象項目が括弧内に示されています。個人オブジェクトはデータストリームのソースとして使用されないため、個人 DMO と他の DMO 間のリレーションは、他の DMO の観点からのみ記載されています。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">オブジェクト</th>
<th class="tableblock halign-left valign-top">基数</th>
<th class="tableblock halign-left valign-top">関連オブジェクト</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account (取引先)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">N:1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account (取引先)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account (取引先)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">N:1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Individual (個人)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account Contact (取引先-取引先責任者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">N:1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account (取引先)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account Contact (取引先-取引先責任者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">N:1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Contact Point Phone (連絡先電話)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account Contact (取引先-取引先責任者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">N:1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Individual (個人)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Contact Point Address (連絡先住所)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">N:1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account (取引先)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Contact Point Address (連絡先住所)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">N:1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Individual (個人)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Contact Point Email (連絡先メール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">N:1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account (取引先)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Contact Point Email (連絡先メール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">N:1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Individual (個人)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Contact Point Phone (連絡先電話)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">N:1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Account (取引先)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Contact Point Phone (連絡先電話)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">N:1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Individual (個人)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FINS_B​anking_ExternalFinancialAccount (individualId)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">N:1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Individual (id) (個人 (ID))</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FINS_B​anking_FinancialAccount (primaryAccountOwner)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">N:1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Individual (id) (個人 (ID))</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FINS_B​anking_FinancialTransaction (accountOwnerId)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">N:1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Individual (id) (個人 (ID))</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FINS_B​anking_WebEngagement (individualId)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">N:1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Individual (id) (個人 (ID))</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Party Identification (関係者 ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">N:1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Individual (個人)</p></td>
</tr>
</tbody>
</table>

## [](#id-解決)ID 解決

ID 解決を使用して、人に関するデータを照合して調整し、​_統合プロファイル_​という顧客の包括的なビューにまとめます。ID 解決では、一致ルールセットと調整ルールセットを使用して、各統合プロファイルに関連付けられたすべてのプロファイルから最も関連性の高いデータが結び付けられます。ID 解決は、Data Cloud に統合オブジェクトを作成するためのルールセットにより強化されます。

ID 解決ルールセットの作成は、エンティティがマッピングされ、リレーションが確立された後にのみ行うことができます。ID 解決についての詳細は、次のリンクを参照してください。

- [ID 解決一致ルールの関係者識別子](https://help.salesforce.com/s/articleView?id=sf.c360_a_partyidentifier.htm&type=5)
- [ID 解決での匿名プロファイルと既知プロファイル](https://help.salesforce.com/s/articleView?id=c360_a_identity_resolution_summary_anonymous_vs_known_profiles.htm&type=5&language=en_US)
- [ID 解決の最適化](https://help.salesforce.com/s/articleView?id=c360_a_resolution_troubleshooting.htm&type=5&language=en_US)
- [Data Cloud のプロファイルエクスプローラー](https://help.salesforce.com/s/articleView?id=c360_a_profile_explorer.htm&type=5&language=en_US)

### [](#ユースケースの要件-5)ユースケースの要件

[CDP を使用したカスタマーエクスペリエンスの最適化](https://anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-financial-services/minor/{fins-version}/pages/Use%20case%205%20-%20Optimize%20customer%20experiences%20with%20CDP/)​のユースケースでは、​`[Global Party Id (グローバル関係者 ID)]`​ の照合で​`関係者 ID オブジェクト`​の ​`[ID 番号]`​ 項目を使用するカスタム一致ルールを作成し、その後、​`標準化メールアドレス`​ルールを作成します。次に例を示します。  
![fins-cdp-setup-identity-match-rules.png](https://www.mulesoft.com/ext/solutions/images/fins-cdp-setup-identity-match-rules.png)  

以下はカスタム一致ルールの詳細です。  
![fins-cdp-setup-id-match-rules-party-id.png](https://www.mulesoft.com/ext/solutions/images/fins-cdp-setup-id-match-rules-party-id.png)  

以下はメール一致ルールの詳細です。  
![fins-cdp-setup-id-match-rules-email-address.png](https://www.mulesoft.com/ext/solutions/images/fins-cdp-setup-id-match-rules-email-address.png)  

### [](#id-解決ルールの作成)ID 解決ルールの作成

以下の手順に従って、必要な ID 解決ルールを作成します。まずは、ルールセット自体を作成します。

1. メインナビゲーションバーの \[ID 解決\] タブに移動します。
2. 右上にある ​`[新規]`​ をクリックします。
3. `[プライマリデータモデルオブジェクト]`​ として ​`[個人]`​ を選択します。この時点ではルールセット ID を追加しないでください。
4. `[次へ]`​ をクリックします。
5. `[ルールセット名]`​ にわかりやすい値 (「FINS\_Ruleset」など) を入力し、簡単な説明 (省略可能) を入力します。
6. `[ルールセット出力オブジェクト]`​ のリストを確認し、​`[保存]`​ をクリックして、ルールセットを保存します。
7. ルールセットの詳細ページの ​`[ルールセットのプロパティ]`​ タブで ​`[設定]`​ ボタンをクリックします。
8. `[一致ルール 1]`​ の横にある \[設定\] ボタンをクリックして、一致ルールを設定します。
9. `[カスタムルール]`​ オプションを選択し、​`[次へ]`​ をクリックします。
10. 上記の図のとおりに、次の値を使用して「Global Party ID Match (グローバル関係者 ID 一致)」ルールを作成します。
    
    - _オブジェクト_​: `関係者 ID`
    - _項目_​: `ID 番号`
    - _照合方法_​: `完全`
    - _関係者 ID 種別_​: `個人`
    - _関係者 ID 名_​: `個人`
    - _一致ルール名_​: `Global Party ID Match`​ (グローバル関係者 ID 一致)
11. `[次へ]`​ をクリックして新しいルールを保存し、​`[一致ルールを追加]`​ をクリックして別のカスタムルールを作成します。
12. 上記の図のとおりに、「メール一致」ルールで次の値を使用します。
    
    - _オブジェクト_​: `連絡先メール`
    - _項目_​: `メールアドレス`
    - _照合方法_​: `完全`
    - _一致ルール名_​: `Email Address Match`​ (メールアドレス一致)
13. `[保存]`​ をクリックして、新しいルールセットを保存します。

新しいルールセットは保存後に公開されます。Data Cloud でプロファイル調整プロセスが実行されたら、 [\[解決の概要](https://help.salesforce.com/s/articleView?language=en_US&type=5&id=sf.c360_a_resolution_summary.htm)\]​ 情報と \[処理履歴\] タブを確認して、ID 解決ルールが正しく動作していることを確認します。また、必要に応じて、適用可能な [個人調整ルール](https://help.salesforce.com/s/articleView?id=sf.c360_a_reconciliation_rules.htm&type=5)​を追加することもできます。

## [](#計算済みインサイト)計算済みインサイト

計算済みインサイト機能を使用すると、Data Cloud に保存されているデジタルステート全体で複数ディメンション評価指標を定義および計算できます。

計算済みインサイトは、計算済みインサイトビルダー、ANSI SQL、Salesforce パッケージ、またはストリーミングインサイトを使用して作成できます。すべてのオプションとユースケースについての詳細は、Data Cloud ヘルプドキュメントを参照してください。計算済みインサイトスケジュールについては、 [計算済みインサイトの処理](https://help.salesforce.com/s/articleView?id=sf.c360_a_processing_calculated_insights.htm&type=5)​も参照してください。

作成した計算済みインサイトは属性ライブラリで使用できます。計算済みインサイトはデータエクスプローラーで確認および検証することもできます。

### [](#ユースケースの要件-6)ユースケースの要件

[CDP を使用したカスタマーエクスペリエンスの最適化](https://anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-financial-services/minor/{fins-version}/pages/Use%20case%205%20-%20Optimize%20customer%20experiences%20with%20CDP/)​のユースケースでは、統合された顧客プロファイルのデータと組み合わせて金融口座 (内部と外部の両方) と顧客エンゲージメント全体を可視化するための計算済みインサイトを作成します。以下で説明されている計算済みインサイトは、ユースケースで示されているセグメントの要件を満たすためにのみ作成されます。

### [](#cross-selling-money-market-account-クロスセル金融市場口座-のインサイト)Cross-selling money market account (クロスセル金融市場口座) のインサイト

`Cross-selling money market account (クロスセル金融市場口座)`​ セグメント (後の手順で作成) では、2 つの計算済みインサイトを作成する必要があります。

1. `Cross-sell Account Summary Metrics (クロスセル口座概要評価指標)`​。口座残高、口座の期間に関する評価指標を提供します。
2. `Cross-sell Account Type Metrics (クロスセル口座種別評価指標)`​。特定の口座種別の口座数に関する評価指標を提供します。

これらの計算済みインサイトを作成するには、以下の手順を実行します。注意: インサイトの名前を変更する場合、以下でセグメントを作成するときに参照も変更する必要があります。

**Cross-sell Account Summary Metrics (クロスセル口座概要評価指標)**

1. メインナビゲーションバーの \[計算済みインサイト\] タブを選択します。
2. `[新規]`​ ボタンをクリックして、新しいエントリを作成します。
3. `[SQL で作成]`​ を選択して、​`[次へ]`​ をクリックします。
4. `[計算済みインサイト名]`​ を「Cross-sell Account Summary Metrics」 (クロスセル口座概要評価指標) として指定します。​`計算済みインサイトの API 参照名`​の値が自動的に入力されます。
5. 必要に応じて、​`[説明]`​ の値を入力します。
6. 次のクエリをコピーして ​`[式]`​ 項目に貼り付けます。
    
    ```sql
     SELECT INDV.si_individual_id__c AS individual_id__c, MAX(MONTHS_BETWEEN(CURRENT_DATE(),FINS_Banking_FinancialAccount__dlm.openedDate__c)) AS max_age__c, COUNT(FINS_Banking_FinancialAccount__dlm.globalAccountId__c) As count_of_accounts__c,SUM(FINS_Banking_FinancialAccount__dlm.accountBalance__c) as all_account_balances__c FROM FINS_Banking_FinancialAccount__dlm LEFT JOIN (SELECT ssot__Individual__dlm.ssot__Id__c AS si_individual_id__c, APPROX_COUNT_DISTINCT(ssot__Individual__dlm.ssot__Id__c) AS si_count__c FROM ssot__Individual__dlm GROUP BY ssot__Individual__dlm.ssot__Id__c) AS INDV ON FINS_Banking_FinancialAccount__dlm.primaryAccountOwner__c=INDV.si_individual_id__c WHERE ((FINS_Banking_FinancialAccount__dlm.depositAccountType__c='SAVINGS') or (FINS_Banking_FinancialAccount__dlm.depositAccountType__c='CHECKING')) GROUP BY individual_id__c
    ```
7. `[保存して実行]`​ をクリックして、エントリを検証します。新しいインサイトの詳細を確認します。

**Cross-sell Account Type Metrics (クロスセル口座種別評価指標)**

1. \[計算済みインサイト\] リストビューに戻って ​`[新規]`​ をクリックして別の SQL インサイトを作成します。
2. `[計算済みインサイト名]`​ を「Cross-sell Account Type Metrics」 (クロスセル口座種別評価指標) として指定します。
3. `[式]`​ 項目に以下のクエリを入力します。
    
    ```sql
     SELECT INDV.ss_individual_id__c AS individual_id__c, COUNT(FINS_Banking_FinancialAccount__dlm.depositAccountType__c) AS count_deposit_account_type__c, FINS_Banking_FinancialAccount__dlm.depositAccountType__c As deposit_account_type__c FROM FINS_Banking_FinancialAccount__dlm LEFT JOIN (SELECT ssot__Individual__dlm.ssot__Id__c AS ss_individual_id__c, APPROX_COUNT_DISTINCT(ssot__Individual__dlm.ssot__Id__c) AS ss_count__c FROM ssot__Individual__dlm GROUP BY ssot__Individual__dlm.ssot__Id__c) AS INDV ON FINS_Banking_FinancialAccount__dlm.primaryAccountOwner__c=INDV.ss_individual_id__c GROUP BY individual_id__c,deposit_account_type__c
    ```
4. `[保存して実行]`​ をクリックして、エントリを検証します。新しいインサイトの詳細を確認します。

完了したら、\[計算済みインサイト\] リストビューに次のような内容が表示されます。  
![fins-cdp-setup-calculated-insights-cross-sell.png](https://www.mulesoft.com/ext/solutions/images/fins-cdp-setup-calculated-insights-cross-sell.png)  

### [](#upselling-mortgage-account-アップセル住宅ローン口座-のインサイト)Upselling mortgage account (アップセル住宅ローン口座) のインサイト

`Upselling mortgage account (アップセル住宅ローン口座)`​ セグメント (後の手順で作成) では、3 つの計算済みインサイトを作成する必要があります。

1. `Upsell Account Summary Metrics (アップセル口座概要評価指標)`​。合計口座残高、口座の期間に関する評価指標を提供します。
2. `Upsell Account Type Metrics (アップセル口座種別評価指標)`​。特定の口座種別の口座数に関する評価指標を提供します。
3. `Upsell Web Engagement Metrics (アップセル Web エンゲージメント評価指標)`​。顧客の Web エンゲージメントデータに関する評価指標を提供します。

計算済みインサイトを作成するには、次の手順に従います。

**Upsell Account Summary Metrics (アップセル口座概要評価指標)**

1. メインナビゲーションバーの \[計算済みインサイト\] タブを選択します。
2. `[新規]`​ ボタンをクリックして、新しいエントリを作成します。
3. `[SQL で作成]`​ を選択して、​`[次へ]`​ をクリックします。
4. `[計算済みインサイト名]`​ を「Upsell Account Summary Metrics」 (アップセル口座概要評価指標) として指定します。​`計算済みインサイトの API 参照名`​の値が自動的に入力されます。
5. 必要に応じて、​`[説明]`​ の値を入力します。
6. 次のクエリをコピーして ​`[式]`​ 項目に貼り付けます。
    
    ```sql
     SELECT INDV.si_individual_id__c AS individual_id__c, (SUM(IFNULL(S.ext_o_daily_balance__c,S.inv_o_daily_bal__c))) AS total_balance__c, (MAX(IFNULL(S.ext_o_time_as_client__c,S.inv_o_acc_opened_date__c))) AS time_as_client__c FROM (SELECT FEA.ext_daily_balance__c AS ext_o_daily_balance__c,FEA.ext_indv__c AS ext_o_indv__c, FEA.ext_time_as_client__c AS ext_o_time_as_client__c, FA.inv_daily_bal__c AS inv_o_daily_bal__c, FA.int_indv__c AS int_o_indv__c, FA.int_acc_opened_date__c AS inv_o_acc_opened_date__c FROM (SELECT SUM(FINS_Banking_ExternalFinancialAccount__dlm.averageDailyBalance__c) AS ext_daily_balance__c, FINS_Banking_ExternalFinancialAccount__dlm.individualId__c AS ext_indv__c, (MAX(IFNULL(FINS_Banking_ExternalFinancialAccount__dlm.lengthOfTimeAsClient__c,0))*12) AS ext_time_as_client__c FROM FINS_Banking_ExternalFinancialAccount__dlm WHERE FINS_Banking_ExternalFinancialAccount__dlm.accountType__c='Savings' OR FINS_Banking_ExternalFinancialAccount__dlm.accountType__c='Checking' OR FINS_Banking_ExternalFinancialAccount__dlm.accountType__c='Money Market' GROUP BY FINS_Banking_ExternalFinancialAccount__dlm.individualId__c) AS FEA FULL JOIN (SELECT SUM(FINS_Banking_FinancialAccount__dlm.accountBalance__c) AS inv_daily_bal__c, FINS_Banking_FinancialAccount__dlm.primaryAccountOwner__c AS int_indv__c, (MONTHS_BETWEEN(CURRENT_DATE(),MAX(FINS_Banking_FinancialAccount__dlm.openedDate__c))) AS int_acc_opened_date__c FROM FINS_Banking_FinancialAccount__dlm WHERE FINS_Banking_FinancialAccount__dlm.depositAccountType__c IS NOT NULL GROUP BY FINS_Banking_FinancialAccount__dlm.primaryAccountOwner__c) AS FA ON FEA.ext_indv__c= FA.int_indv__c) AS S LEFT JOIN (SELECT ssot__Individual__dlm.ssot__Id__c AS si_individual_id__c, APPROX_COUNT_DISTINCT(ssot__Individual__dlm.ssot__Id__c) AS si_count__c FROM ssot__Individual__dlm GROUP BY ssot__Individual__dlm.ssot__Id__c) AS INDV ON IFNULL(S.ext_o_indv__c,S.int_o_indv__c)=INDV.si_individual_id__c group by individual_id__c
    ```
7. `[保存して実行]`​ をクリックして、エントリを検証します。新しいインサイトの詳細を確認します。

**Upsell Account Type Metrics (アップセル口座種別評価指標)**

1. \[計算済みインサイト\] リストビューに戻って ​`[新規]`​ をクリックして別の SQL インサイトを作成します。
2. `[計算済みインサイト名]`​ を「Upsell Account Type Metrics」 (アップセル口座種別評価指標) として指定します。
3. `[式]`​ 項目に以下のクエリを入力します。
    
    ```sql
     SELECT SUM(IFNULL(S.i_count_type__c ,S.e_count_type__c)) AS count__c, IFNULL(S.i_deposit_account_type__c,S.e_deposit_account_type__c) AS account_type__c,INDV.si_individual_id__c id__c FROM (SELECT FA.count_type__c AS i_count_type__c, FA.deposit_account_type__c as i_deposit_account_type__c, FA.individual_id__c AS i_individual_id__c,FEA.count_type__c AS e_count_type__c, FEA.deposit_account_type__c as e_deposit_account_type__c, FEA.individual_id__c AS e_individual_id__c FROM (SELECT IFNULL(COUNT(FINS_Banking_ExternalFinancialAccount__dlm.accountType__c),0) as count_type__c, SUBSTRING(UPPER(FINS_Banking_ExternalFinancialAccount__dlm.accountType__c),0,5) AS deposit_account_type__c, FINS_Banking_ExternalFinancialAccount__dlm.individualId__c AS individual_id__c FROM FINS_Banking_ExternalFinancialAccount__dlm group by SUBSTRING(UPPER(FINS_Banking_ExternalFinancialAccount__dlm.accountType__c),0,5),FINS_Banking_ExternalFinancialAccount__dlm.individualId__c) AS FEA FULL JOIN (SELECT IFNULL(COUNT(FINS_Banking_FinancialAccount__dlm.depositAccountType__c),0) AS count_type__c, SUBSTRING(UPPER(FINS_Banking_FinancialAccount__dlm.depositAccountType__c),0,5) AS deposit_account_type__c, FINS_Banking_FinancialAccount__dlm.primaryAccountOwner__c AS individual_id__c FROM FINS_Banking_FinancialAccount__dlm group by SUBSTRING(UPPER(FINS_Banking_FinancialAccount__dlm.depositAccountType__c),0,5), FINS_Banking_FinancialAccount__dlm.primaryAccountOwner__c) AS FA ON FEA.individual_id__c = FA.individual_id__c) AS S LEFT JOIN (SELECT ssot__Individual__dlm.ssot__Id__c AS si_individual_id__c , APPROX_COUNT_DISTINCT(ssot__Individual__dlm.ssot__Id__c) AS si_count__c FROM ssot__Individual__dlm GROUP BY ssot__Individual__dlm.ssot__Id__c) AS INDV ON S.i_individual_id__c=INDV.si_individual_id__c GROUP BY id__c, account_type__c
    ```
4. `[保存して実行]`​ をクリックして、エントリを検証します。新しいインサイトの詳細を確認します。

**Upsell Web Engagement Metrics (アップセル Web エンゲージメント評価指標)**

1. \[計算済みインサイト\] リストビューに戻って ​`[新規]`​ をクリックして別の SQL インサイトを作成します。
2. `[計算済みインサイト名]`​ を「Upsell Web Engagement Metrics」 (アップセル Web エンゲージメント評価指標) として指定します。
3. `[式]`​ 項目に以下のクエリを入力します。
    
    ```sql
     SELECT I.ss_individual_id__c AS individual_id__c, FINS_Banking_WebEngagement__dlm.channelType__c AS channel_type__c, SUM(FINS_Banking_WebEngagement__dlm.timeInChannel__c) AS total_time_spent__c, SUM(FINS_Banking_WebEngagement__dlm.pagesPerSession__c) AS total_pages_visited__c FROM FINS_Banking_WebEngagement__dlm LEFT JOIN (SELECT ssot__Individual__dlm.ssot__Id__c AS ss_individual_id__c, APPROX_COUNT_DISTINCT(ssot__Individual__dlm.ssot__Id__c) AS ss_count__c FROM ssot__Individual__dlm GROUP BY ssot__Individual__dlm.ssot__Id__c) AS I ON FINS_Banking_WebEngagement__dlm.individualId__c=I.ss_individual_id__c GROUP BY channel_type__c, individual_id__c
    ```
4. `[保存して実行]`​ をクリックして、エントリを検証します。新しいインサイトの詳細を確認します。

完了したら、\[計算済みインサイト\] リストビューに次のような内容が表示されます。  
![fins-cdp-setup-calculated-insights-up-sell.png](https://www.mulesoft.com/ext/solutions/images/fins-cdp-setup-calculated-insights-up-sell.png)  

## [](#セグメントの作成と有効化)セグメントの作成と有効化

セグメンテーションを使用してデータを便利ないくつかのセグメントに分割し、顧客の把握、対象の絞り込み、分析を行います。データモデルの任意のエンティティでセグメントを作成し、選択したスケジュールでまたは必要に応じて公開することができます。

### [](#ユースケースの要件-7)ユースケースの要件

[CDP を使用したカスタマーエクスペリエンスの最適化](https://anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-financial-services/minor/{fins-version}/pages/Use%20case%205%20-%20Optimize%20customer%20experiences%20with%20CDP/)​のユースケースでは、クロスセルとアップセルの両方のシナリオで個人のセグメントを作成する必要があります。

### [](#cross-selling-money-market-account-クロスセル金融市場口座-セグメント)Cross-selling money market account (クロスセル金融市場口座) セグメント

このセグメントでは、以前に作成した計算済みインサイトを使用してデータを集計した後、このユースケースで定義された条件を使用してデータを絞り込みます。セグメントを次のように作成します。

1. メインナビゲーションバーの \[セグメント\] タブを選択します。
2. `[新規]`​ ボタンをクリックして、新しいエントリを作成します。
3. セグメント化の対象のオブジェクトとして ​`[個人]`​ を選択します。
4. セグメント名として、​`「Cross-selling money market account」`​ (クロスセル金融市場口座) と入力します。
5. 当面、​`[公開スケジュール]`​ オプションを ​`[更新しない]`​ のままにして、​`[保存]`​ をクリックします。
6. セグメントが作成されたら、​`[個人]`​ のエントリが左ナビゲーションの \[直接属性\] セクションに表示されます。このエントリを展開すると、以前に作成した計算済みインサイトの属性を含めすべての使用可能な属性が明らかになります。
7. \[計算済みインサイト\] で ​`[Cross-sell Account Summary Metrics (クロスセル口座概要評価指標)]`​ エントリを選択し、​`all_account_balances__c`​ 属性をメインキャンバス領域 (\[ここに別の属性を追加\] が表示されている場所) にドラッグアンドドロップします。
8. \[演算子\] では ​`[次の値以上]`​ を選択し、\[値\] には​`「3000」`​と入力します。​`[完了]`​ をクリックして、条件を保存します。
9. 次に、​`max_age__c`​ 属性をドラッグしてキャンバスにドロップします。
10. \[演算子\] では ​`[次の値より大きい]`​ を選択し、\[値\] には​`「12」`​と入力します。​`[完了]`​ をクリックして、保存します。
11. インサイト属性リストのヘッダーの \[戻る\] 矢印ボタンを押して、完全なリストに戻ったら、​`[Cross-sell Account Type Metrics (クロスセル口座種別評価指標)]`​ インサイトを選択します。
12. 別の条件として ​`count_deposit_account_type__c`​ 属性を追加し、\[演算子\] を ​`[次の値以上]`​、\[値\] を​`「1」`​とします。
13. `[ディメンションを追加]`​ ボタンをクリックして属性 ​`deposit_account_type__c`​ のディメンションを追加し、\[演算子\] を ​`[次の文字列を含む]`​、\[値\] を​`「SAVINGS」`​とします。
14. `[完了]`​ をクリックして、新しい条件とそのディメンションを保存します。
15. 最後に、新規条件として ​`count_deposit_account_type__c`​ 属性を再度追加し、\[演算子\] を ​`[値なし]`​ とします。
16. この条件にもディメンションを追加し、属性を ​`deposit_account_type__c`​、\[演算子\] を ​`[次の文字列を含む]`​、\[値\] を​`「MONEY_MARKET」`​とします。
17. `[完了]`​ をクリックして新しい条件を保存した後、​`[保存]`​ をクリックしてセグメント自体を保存します。

完了したセグメントは次のようになります。  
![fins-cdp-setup-segment-cross-sell.png](https://www.mulesoft.com/ext/solutions/images/fins-cdp-setup-segment-cross-sell.png)  

セグメントが正常に実行され、予測される結果が生成されたら、戻ってセグメントを更新し、​`[公開スケジュール]`​ を定期的に自動実行するように変更します。セグメントをさらに変更する必要がある場合は、最初にスケジュールを無効にすることをお勧めします。

### [](#upselling-mortgage-account-アップセル住宅ローン口座-セグメント)Upselling mortgage account (アップセル住宅ローン口座) セグメント

このセグメントでは、以前に作成した計算済みインサイトを使用してデータを再度集計した後、このユースケースで必要な条件を使用してデータを絞り込みます。セグメントの作成に必要な詳細な手順は、上記の​[クロスセルセグメント](#cross-selling-money-market-accounts-segment)​を参照してください。

1. \[セグメント\] リストで ​`[新規]`​ ボタンをクリックして、新しいエントリを作成します。
2. セグメント化の対象のオブジェクトとして ​`[個人]`​ を選択し、セグメント名として​`「Upselling mortgage account」`​ (アップセル住宅ローン口座) と入力し、​`[保存]`​ をクリックします。
3. `[Upsell Account Summary Metrics (アップセル口座概要評価指標)]`​ 計算済みインサイトの属性のリストを展開します。
4. 属性 ​`total_balance__c`​ の条件を追加し、\[演算子\] を ​`[次の値以上]`​、値を​`「10000」`​とします。​`[完了]`​ をクリックして、条件を保存します。
5. `time_as_client__c`​ 属性の条件を追加し、\[演算子\] を ​`[次の値より大きい]`​、値を​`「36」`​ (月単位の口座の期間) とします。​`[完了]`​ をクリックして、条件を保存します。
6. 現在の属性リストを ​`[Upsell Account Summary Metrics (アップセル口座概要評価指標)]`​ 計算済みインサイトに切り替えます。
7. `count__c`​ 属性の条件を追加し、\[演算子\] として ​`[次の値以上]`​ を選択し、\[値\] として​`「1」`​と入力します。
8. `[ディメンションを追加]`​ ボタンをクリックして、\[属性\] として ​`account_type__c`​、\[演算子\] として ​`[次の文字列を含む]`​ を選択し、\[値\] として​`「MONEY」`​と入力します。​`[完了]`​ をクリックします。
9. 最後に、現在の属性リストを ​`[Upsell Web Engagement Metrics (アップセル Web エンゲージメント評価指標)]`​ 計算済みインサイトに切り替えます。
10. `total_time_spent__c`​ の条件を追加し、\[演算子\] を ​`[次の値以上]`​、値を​`「20」`​ (分単位のかかる時間) とします。
11. `channel_type__c`​ のディメンションを追加し、\[演算子\] を ​`[次の文字列を含む]`​、\[値\] を​`「real estate」`​ (不動産) とします。
12. `[完了]`​ をクリックして新しい条件を保存した後、​`[保存]`​ をクリックしてセグメント自体を保存します。

完了したセグメントは次のようになります。  
![fins-cdp-setup-segment-up-sell.png](https://www.mulesoft.com/ext/solutions/images/fins-cdp-setup-segment-up-sell.png)  

セグメンテーション結果に満足したら、公開スケジュールを変更することを忘れないでください。

### [](#有効化対象)有効化対象

有効化対象を作成し、Data Cloud を使用してデータセグメントを作成、有効化します。 [CDP を使用したカスタマーエクスペリエンスの最適化](https://anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-financial-services/minor/{fins-version}/pages/Use%20case%205%20-%20Optimize%20customer%20experiences%20with%20CDP/)​のユースケースでは、AWS S3 有効化対象と Marketing Cloud 有効化対象を作成します。

#### [](#aws-s3-有効化対象)AWS S3 有効化対象

この有効化対象を使用してセグメントを AWS S3 に公開します。有効化対象を作成するには、S3 アクセスキーとシークレットキーが必要です。

1. 上部のナビゲーションメニューから ​`[有効化対象]`​ を選択します。
2. `[新規]`​ ボタンをクリックして、新しいエントリを作成します。
3. `aws | S3`​ 外部プラットフォームを選択し、​`[次へ]`​ をクリックします。
4. わかりやすい一意の名前 (「Data Cloud Segmentation Results Bucket」 (Data Cloud セグメンテーション結果バケット) など) を入力し、​`[次へ]`​ をクリックします。
5. システム管理者から提供された、有効化対象の S3 バケットと親フォルダーを指定します。
6. バケットの S3 アクセスキーとシークレットキーを入力します。提供された S3 ログイン情報は、s3:PutObject、s3:GetObject、s3:ListBucket、s3:DeleteObject、s3:GetBucketLocation の権限を持っている必要があります。  
    **注意:**​ S3 アクセスキーまたはシークレットキーを削除するには、まず有効化対象を削除します。
7. エクスポートファイルの形式 (JSON など) を選択します。
8. `[保存]`​ をクリックして、有効化対象を作成します。

AWS S3 有効化対象が作成されると、次の項目がバケットに追加されます。

- セグメント定義を記述するメタデータファイル。
- 追加の属性を持つセグメントメンバーを含むデータファイル。
- フォルダーへの出力ファイルの書き込みが完了したことを示すセグメントデータフォルダー。このファイルがない場合は、ファイルが書き込み中であるか、データが一部のみ書き込まれてプロデューサーが失敗したことを示します。

AWS S3 対象に対するセグメントを作成して有効化すると、最初のセグメントがクラウドファイルストレージに対して有効化されるときに ​`Salesforce-c360-Segments`​ というサブフォルダーが自動的に作成されます。バケットに書き込まれるセグメンテーションデータにアクセスする手順は、次のとおりです。

1. AWS にログインして S3 サービスを選択します。
2. 有効化対象で設定したバケットに移動します。
3. `/Salesforce_c360_Segments`​ に移動して、生成されたセグメントを参照します。

実際のセグメントは、​`YYYY/MM/DD/HH/{セグメント名の最初の 100 文字}​_{20 文字の有効化名}_​{yyyyMMddHHmmsssSSS 形式のタイムスタンプ}`​ のプレフィックス付きで作成されます。

#### [](#marketing-cloud-有効化対象)Marketing Cloud 有効化対象

Data Cloud で有効化対象を作成して、セグメントを Marketing Cloud ビジネスユニットに公開します。最初に、​[上記の手順に従って](#marketing-cloud-connector)​ Marketing Cloud Connector を必ず設定します。設定しない場合、Marketing Cloud Connector は対象として表示されません。

1. 上部のナビゲーションメニューから ​`[有効化対象]`​ を選択します。
2. `[新規]`​ ボタンをクリックして、新しいエントリを作成します。
3. 対象として ​`[Marketing Cloud]`​ を選択し、​`[次へ]`​ をクリックします。
4. わかりやすい一意の名前 (「Data Cloud Segmentation Results MC」 (Data Cloud セグメンテーション結果 MC) など) を入力します。  
    **IMPORTANT:**​ Marketing Cloud 有効化対象名は、128 文字を超えたり、アンダースコアで始めたり、すべて数字にしたりすることはできず、次の文字を含めることはできません: `@ % ^ = < ' * + # $ / \ ! ? ( ) { } [ ] , . (space)`
5. `[次へ]`​ をクリックします。
6. 公開セグメントを受信するビジネスユニット (BU) を追加または削除するには、2 つの列間の矢印をクリックします。有効化対象に複数の BU がある場合、有効化によって取引先責任者が BU で絞り込まれます。セグメントは、Marketing Cloud へのデータエクステンション (DE) ではなく、共有データエクステンション (SDE) として有効化されます。有効化対象に複数のビジネスユニットが設定されている場合は、有効化対象設定を変更して 1 つのビジネスユニットのみを含めます。
7. 変更を保存します。

Marketing Cloud 有効化対象が作成されます。

### [](#有効化)有効化

有効化は、セグメントを具体化して有効化プラットフォームに公開するプロセスです。有効化対象は、特定の有効化プラットフォームの認証および承認情報を保存するために使用されます。連絡先と追加の属性を含めセグメントを有効化対象に公開することができます。Data Cloud でセグメントを作成したら、セグメントを有効化対象に公開できます。

#### [](#ユースケースの要件-8)ユースケースの要件

[CDP を使用したカスタマーエクスペリエンスの最適化](https://anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-financial-services/minor/{fins-version}/pages/Use%20case%205%20-%20Optimize%20customer%20experiences%20with%20CDP/)​のユースケースでは、両方の有効化対象 (AWS S3 と Marketing Cloud) に対する有効化を作成します。

#### [](#cross-selling-money-market-account-クロスセル金融市場口座upselling-mortgage-account-アップセル住宅ローン口座)Cross-selling money market account (クロスセル金融市場口座)/Upselling mortgage account (アップセル住宅ローン口座)

有効化を作成する手順は、次のとおりです。

1. 上部のナビゲーションメニューから ​`[有効化対象]`​ を選択します。
2. `[新規]`​ ボタンをクリックして、新しいエントリを作成します。
3. セグメント (​`[Cross-selling money market account (クロスセル金融市場口座)]`​ または ​`[Upselling mortgage account (アップセル住宅ローン口座)]`​ など) を選択します。
4. 以前作成した有効化対象のいずれか (AWS S3 または Marketing Cloud) を選択します。
5. \[有効化メンバーシップ\] ドロップダウンから ​`[取引先]`​ を選択します。​`[次へ]`​ をクリックします。
6. 連絡先を選択します。  
    **注意:**​ S3 有効化の場合は、連絡先の選択は任意です。連絡先がマッピングされている場合、既存のパスを選択するか、\[編集\] をクリックします。
7. 追加属性を有効化するには、​`[属性を追加]`​ をクリックします。
8. 属性 ​`[取引先 ID]`​ と ​`[取引先名]`​ をキャンバスにドラッグします。​`[保存]`​ をクリックします。
9. `[統合個人 <ruleset>]`​ で、​`[グローバル関係者]`​ 項目を選択し、関連するパスを ​`[取引先]`​ から選択します。​`[次へ]`​ をクリックします。
10. 有効化の名前と説明を入力します。  
    **IMPORTANT:**​ 名前項目に次の文字を含めることはできません: `+ ! @ # $ % ^ * ( ) = { } [ ] \ . < > / " : ? | , _ &`
11. `[保存]`​ をクリックします。

これで、 [CDP を使用したカスタマーエクスペリエンスの最適化](https://anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-financial-services/minor/{fins-version}/pages/Use%20case%205%20-%20Optimize%20customer%20experiences%20with%20CDP/)​のユースケースで必要な Data Cloud の設定は完了です。

## [](#関連情報)関連情報

- [前提条件](https://docs.mulesoft.com/jp/financial-services/1.9/prerequisites)
- [MuleSoft Accelerator for Financial Services](https://docs.mulesoft.com/jp/financial-services/1.9/)