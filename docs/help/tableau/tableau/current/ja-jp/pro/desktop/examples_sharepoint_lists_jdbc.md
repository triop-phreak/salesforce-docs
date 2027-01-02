---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e24957a102042d1c86ce5c298cff7d6b6e96009acee89a09caa88d3e7ace4aae
title: SharePoint リスト (JDBC)
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/examples_sharepoint_lists_jdbc.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/examples_sharepoint_lists_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cbd7bd280f7389c22381f6036675a78a62bfbb8ff2e08b106739e5dece6ec0a8
description: Connect Tableau to the SharePoint Lists (JDBC) driver and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[メイン コンテンツに進む](#main-content)

# SharePoint リスト (JDBC)

この記事では、Tableau を SharePoint リスト (JDBC) に接続し、データ ソースを設定する方法について説明します。

**注:** SharePoint リスト JDBC コネクタには、Tableau 2022.3 以降と SharePoint リスト JDBC ドライバーが必要です。

## 接続の準備

開始する前に、次の接続情報を収集します。

- 接続したいリストが含まれている SharePoint サイトの URL
- お使いの SharePoint サーバーのエディション: オンプレミスまたは SharePoint Online
- 認証方法: Azure AD、サードパーティー SSO、または統合認証
- 必要に応じてユーザー名またはメール アドレス、パスワード、SSO ドメイン (任意)

### 必要な API パーミッション

SharePoint で、Tableau に次のアプリケーション プログラミング インターフェイス (API) 権限を付与します。

- profile
- openid
- email
- AllSites.Manage
- offline\_access
- User.Read

### カスタム OAuth クライアントの使用

Tableau では、独自の IT ポリシーに従って OAuth 設定を完全に制御できるように、カスタム OAuth クライアントを設定することをお勧めします。独自の OAuth クライアントを使用するオプションにより、Tableau のリリース サイクルや、Tableau の OAuth クライアントのローテーション スケジュールに縛られることもなくなります。独自の OAuth クライアントを設定する方法については、[「サイトのカスタム OAuth の構成」](https://help.tableau.com/current/server/ja-jp/config_oauth_azure_ad.htm#custom)を参照してください。

### 必要なドライバー

このコネクタにはデータベースとやり取りするためのドライバーが必要です。ドライバーがコンピューターにインストールされていない場合、Tableau によって[「ドライバー ダウンロード」](https://www.tableau.com/ja-jp/support/drivers)ページへのリンクを含むメッセージが接続ダイアログ ボックスに表示されます。このページで、ドライバーのリンクとインストール手順を確認できます。

### Tableau Server の SharePoint Lists (JDBC) の設定

Tableau Server を使用している場合、まず、コネクタとドライバの両方を各サーバー ノードにインストールする必要があります。

1. パッケージ化された Sharepoint Lists (JDBC) の Tableau コネクタ (TACO) ファイルまたは「cdata.sharepoint.taco」を [Tableau Exchange](https://exchange.tableau.com/ja-jp/products/728) からダウンロードします。
2. .taco ファイルを Tableau Server インスタンスの各ノードにある以下のディレクトリに移動します。

- **Windows**: C:\\ProgramData\\Tableau\\Tableau Server\\data\\tabsvc\\vizqlserver\\Connectors
- **Linux**: \[Tableau Server インストール ディレクトリ\]/data/tabsvc/vizqlserver/Connectors

1. SharePoint Lists (JDBC) ドライバーを [Tableau ドライバー センター](https://www.tableau.com/ja-jp/support/drivers)からダウンロードしてインストールします。JDBC ドライバー (data.tableau.sharepoint.jar) は、Tableau Server インスタンスの各ノードにある以下のディレクトリに配置する必要があります。

- **Windows**: C:\\Program Files\\Tableau\\Drivers
- **Linux**: /opt/tableau/tableau\_driver/jdbc

1. Tableau Server を再起動します。
2. SharePoint リスト (JDBC) で OAuth を使用する予定の場合は、Tableau Server の追加の構成も必要になります。詳細については、「[OAuth と最新の認証用に Azure AD を構成する](https://help.tableau.com/current/server/ja-jp/config_oauth_azure_ad.htm)」を参照してください。

## 接続してデータ ソースを設定する

1. Tableau を起動し、**\[接続\]** で **\[SharePoint リスト (JDBC)\]** を選択します。
2. \[Server\] テキスト ボックスに **SharePoint URL** を入力します。
3. **エディション**を次の中から選択します: **\[オンプレミス\]** または **\[SharePoint Online\]**。
4. **認証**方法を次の中から選択します: **Azure AD**、**ユーザー名とパスワード**、**NTLM**、**ADFS** または **Basic**。
5. Azure AD を選択した場合は、**\[サインイン\]** を選択します。
6. 他の認証方法を選択した場合は、必要な情報を入力し、**\[サインイン\]** を選択します。

\[データ ソース\] ページで、次の手順を行います。

1. (任意) ページ上部にある既定のデータ ソース名を選択し、Tableau で使用する一意のデータ ソース名を入力します。

たとえば、データの他のユーザーが、どのデータ ソースに接続するか推測するのに役立つ命名規則を使用します。

1. 分析を開始するには、シート タブを選択します。

## Mac でのサインイン

Mac で Tableau Desktop を使用するには、サーバー名を入力して接続するとき、「mydb」や「mydb.test」などの相対ドメイン名ではなく、「mydb.test.ourdomain.lan」などの完全修飾ドメイン名を使用してください。

また、Mac コンピューターの \[検索ドメイン\] リストにドメインを追加し、接続する際には、サーバー名のみを提供する必要があります。\[検索ドメイン\] リストを更新するには、\[システム環境設定\] > \[ネットワーク\] > \[詳細\] に移動し、\[DNS\] タブを開きます。

Mac ではどちらの認証方法でもユーザー名とパスワードを入力して接続する必要があります。

## データの更新

Tableau は SharePoint リストで、抽出接続のみをサポートし、ライブ接続はサポートしません。抽出を更新してデータを更新できます。増分更新はサポートされません。詳細については、[抽出の更新](https://help.tableau.com/current/pro/desktop/ja-jp/extracting_refresh.htm)を参照してください。更新スケジュールの詳細については、[ワークブックをパブリッシュする際に抽出の更新をスケジュールする](https://help.tableau.com/current/pro/desktop/ja-jp/publish_workbooks_schedules.htm)を参照してください。

## 関連項目

- [データ ソースの設定](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
- [グラフの構築とデータの分析](https://help.tableau.com/current/pro/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。