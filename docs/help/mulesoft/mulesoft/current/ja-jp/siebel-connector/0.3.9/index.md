---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 744d5652c15e8706a7647db5f017c76c91f983af8b06668b3c85941d95fb7863
title: Siebel Connector
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/siebel-connector/0.3.9/index.md
canonical_url: https://docs.mulesoft.com/jp/siebel-connector/0.3.9/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 298459a51436796fb1f8f88e4caaeda57043ffbf2004be799c289479850d3b1b
description: MuleSoft Documentation Site
products:
  - Oracle Siebel Connector
release: 0.3.9
latest: false
---
# Siebel Connector

_Premium_​

Siebel 用 Anypoint Connector は、Mule インテグレーションアプリケーションと Oracle Siebel カスタマーリレーションシップマネージャー (CRM) との接続を実現します。

**リリースノート**​: [Siebel Connector リリースノート](#release-notes::connector/siebel-connector-release-notes.adoc)​

Siebel Connector は 3 つの個別モジュールで構成されており、それぞれのモジュールに Siebel アプリケーションを接続するための異なるオプションが用意されています。

- Oracle Siebel ビジネスオブジェクト: Siebel ビジネスコンポーネントを作成、更新、アップサート、クエリおよび削除します。
- Oracle Siebel インテグレーションオブジェクト: Siebel インテグレーションオブジェクトを作成、更新、アップサート、クエリ、削除、ページクエリ、実行、および同期します。
- Oracle Siebel ビジネスサービス: Siebel ビジネスサービスを実行します。

各オプションは、対応する Siebel Connector のインストール後に利用可能になります。 Siebel Connector は、Siebel Java Data Beans インターフェースを使用して構築されています。Java Data Beans は、Siebel オブジェクトマネージャーにアクセスするためのネイティブ Java インターフェースを提供します。 Siebel オブジェクトマネージャーにより、コネクタは、カスタムインストールに依存しない汎用インターフェースを使用できます。Siebel オブジェクトのメタデータをデザイン時に発見するには、Anypoint Studio で DataSense を使用します。Siebel Connector は、Siebel リポジトリを利用して、利用可能なオブジェクトのリストと構造を Siebel カスタムインストールで表示します。 オブジェクトは、インストールしたコネクタ種別に基づいて、ビジネスコンポーネント、ビジネスオブジェクト、インテグレーションオブジェクト、またはビジネスサービスのいずれかになります。

## [](#前提条件)前提条件

コネクタは Siebel CRM と密接に結合されているため、このドキュメントでは読者が Siebel ビジネスコンポーネント、ビジネスオブジェクト、ビジネスサービス、およびインテグレーションオブジェクトに精通していることを前提としています。 このドキュメントでは、読者が Mule、Anypoint Connector、Anypoint Studio の基礎、Mule フローの要素、グローバル要素に精通していることも前提としています。

このドキュメントでは、Anypoint Studio のコンテキスト内の実装例、Mule のグラフィカルユーザーインターフェースについて説明します。並行して、XML エディターで同じことを行う設定の詳細が含まれています。

### [](#要件)要件

Siebel Connector では、Siebel.jar と SiebelJI\_xxx.jar の 2 つの Siebel JAR ファイルが必要です。

SiebelJI\_xxx.jar は、Siebel インストールのロケールに従って選択してください。たとえば、Siebel インストールのロケールが ​US\_EN​ である場合は SiebelJI\_enu.jar を使用します。 Siebel.jar と SiebelJI\_enu.jar は、Siebel サーバーの ​`%SIEBEL_HOME%\8.1\Tools_1\CLASSES`​ フォルダーにあります。 %​SIEBEL\_HOME​% は Siebel のインストールディレクトリです。

Siebel グローバル要素の設定中に JAR ファイルを Studio プロジェクトに追加できます。

### [](#連動関係)連動関係

このコネクタを使用するには、Mule Runtime が動作することが必要です。

### [](#互換性マトリックス)互換性マトリックス

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">アプリケーション/サービス</th>
<th class="tableblock halign-left valign-top">バージョン</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule Runtime</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.6.1 以上</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Siebel</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v8.1</p></td>
</tr>
</tbody>
</table>

Siebel v3.x Connector は、Oracle Siebel 8.1 と IP2016.17 を使用して構築およびテストされています。Java Data Bean インターフェースは汎用であるため、Siebel v3.x Connector は Siebel バージョン 7.7、7.8、8.0 と連携します。ただし、8.1 と IP2016.17 以外のバージョンでのコネクタの互換性についてはテストされていません。このコネクタは Siebel v7.5 以下とは互換性がありません。

## [](#このコネクタのインストール方法)このコネクタのインストール方法

1. Anypoint Studio で、Studio タスクバーの Exchange アイコンをクリックします。
2. Anypoint Exchange で \[Login (ログイン)\] をクリックします。
3. コネクタを検索して \[Install (インストール)\] をクリックします。
4. 画面の指示に従ってコネクタをインストールします。

Studio の更新がある場合、右下隅にメッセージが表示されます。メッセージをクリックすると、更新をインストールできます。

インストールする Siebel Connector を選択する必要があります (Oracle Siebel ビジネスオブジェクト、Oracle Siebel ビジネスサービス、Oracle Siebel インテグレーションオブジェクトの中から選択)。各 Siebel Connector は個別にインストールされます。

Siebel Connector を本番環境で使用するには、Mule を使用するための Enterprise ライセンス、または CloudHub Starter、Professional、または Enterprise アカウントが必要です。

いずれかのライセンスを手配するには、MuleSoft 営業チームにお問い合わせください。​[「Enterprise ライセンスのインストール」](#3.9@mule-runtime::installing-an-enterprise-license.adoc)​も参照してください。 Studio でインストールした Siebel Connector がパレットに表示されます。

表示されるコネクタは次のとおりです。

- Oracle Siebel ビジネスオブジェクト: ビジネスロジックを定義してテーブルデータをカプセル化する Siebel ビジネスオブジェクトおよびコンポーネントに接続します。
- Oracle Siebel ビジネスサービス: Siebel ビジネスサービスに接続して特定のビジネス機能またはタスクを実行します。
- Oracle Siebel インテグレーションオブジェクト: Siebel インテグレーションオブジェクトに接続し、ビジネスコンポーネントの動的かつ階層的な構造を提供します。

### [](#以前のバージョンからの更新)以前のバージョンからの更新

利用可能な Siebel Connector は 3 つあります (Oracle Siebel Business Objects Connector、Siebel Business Services Connector、Siebel Integration Objects Connector)。

いずれかのコネクタをインストールすることを選択した場合、以前のバージョンのコネクタをアンインストールして新しいバージョンのコネクタをインストールするよう要求する画面が表示されます。

インストールが完了したら、インストールした Siebel Connector で利用可能な操作を使用できます。他の操作を使用するには、残りの Siebel Connector をインストールする必要があります。

### [](#新規プロジェクトを作成する)新規プロジェクトを作成する

Mule アプリケーションプロジェクトで Siebel Connector を使用する手順は、次のとおりです。

1. Studio で、\[File (ファイル)\] > \[New (新規)\] > \[Mule Project (Mule プロジェクト)\] を選択します。
2. 新しいプロジェクトの名前を入力し、残りのオプションをデフォルト値のままにします。
3. Git を使用する場合、プロジェクトの \[Create a .gitignore file (.gitignore ファイルを作成)\] チェックボックスをオンにして Studio プロジェクトのデフォルトの gitignore ファイルを作成し、\[Next (次へ)\] をクリックします。
4. \[Finish (完了)\] をクリックして、プロジェクトを作成します。

## [](#studio-ビジュアルエディターでの-siebel-グローバル要素の設定)Studio ビジュアルエディターでの Siebel グローバル要素の設定

Mule アプリケーションで Siebel Connector を使用するには、使用する Siebel Connector 用にグローバル要素を設定します。

- ビジネスオブジェクト
- ビジネスサービス
- インテグレーションオブジェクト

Mule アプリケーションで Siebel Connector のグローバル要素を設定する手順は、次のとおりです。

1. キャンバスの下部にある \[Global Elements (グローバル要素)\] タブをクリックします。
2. \[Global Mule Configuration Elements (グローバル Mule 設定要素)\] 画面で、\[Create (作成)\] をクリックします。
3. \[Choose Global Type (グローバル種別の選択)\] ウィザードで、\[Connector Configuration (コネクタ設定)\] を展開し、Oracle Siebel ビジネスオブジェクト、Oracle Siebel ビジネスサービス、Oracle Siebel インテグレーションオブジェクトの中から設定するコネクタを選択します。
4. \[OK\] をクリックします。
5. グローバル要素のプロパティを入力します。  
    
    1. Oracle Siebel Business Objects Connector の場合:  
        
        ![siebel bo config](/mulesoft/current/ja-jp/siebel-connector/0.3.9/_images/siebel-bo-config.png)
        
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
<td class="tableblock halign-left valign-top"><p class="tableblock">RSA Encryption (RSA 暗号化)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RSA 暗号化を使用する場合に選択します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Name (名前)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>後から参照するためにコネクタの名前を入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユーザー</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する Siebel ユーザー名を入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Password (パスワード)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>対応する Siebel パスワードを入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">サーバー</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Siebel インスタンスのサーバー IP アドレスを入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Port (ポート)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ポート番号を入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Server Name (サーバー名)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Siebel Enterprise のサーバー名を入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Object Manager (オブジェクトマネージャー)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Siebel インスタンスのオブジェクトマネージャーの値を入力します。デフォルト値は EAIObjMgr_enu です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Language (言語)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Siebel インスタンスのロケールに対応した言語を入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Encoding (エンコード)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Siebel サーバーでサポートされるエンコード種別を入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enable DataSense (DataSense の有効化)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このオプションはデフォルトでオンになっています。このオプションを無効にするには、チェックボックスをクリックしてオフにします。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">DataSense Filters Business Components (DataSense 検索条件ビジネスコンポーネント):</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>(下記の 2 つの項目、Default View Mode (デフォルトのビューモード) と DataSense Filter Query (DataSense 検索条件クエリ) で構成されています)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Default View Mode (デフォルトのビューモード)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DataSense のデフォルトビューを入力します。この項目のデフォルト値は 3 です。</p>
</div>
<div class="paragraph">
<p>サポートされる値:<br></p>
</div>
<div class="ulist">
<ul>
<li>
<p>0 (SalesRepView):<br></p>
<div class="ulist">
<ul>
<li>
<p>単一の役職または営業チームに従ってアクセス制御を適用します。</p>
</li>
<li>
<p>ユーザーの役職またはユーザーの役職を含む営業チームのいずれかに従ってレコードを表示します。ビジネスコンポーネントの Visibility (表示) 項目または Visibility MV (表示 MV) 項目によって表示を決定します。</p>
</li>
</ul>
</div>
</li>
<li>
<p>1 (ManagerView):<br>
ユーザーとユーザーの部下がアクセスできるレコードを表示します。たとえば、Siebel CRM が「My Team’s Accounts (私のチームのアカウント)」という表示検索条件で表示するレコードが含まれます。</p>
</li>
<li>
<p>2 (PersonalView):<br>
BusComp ビューモードオブジェクトの Visibility Field (表示項目) プロパティに従ってユーザーがアクセスできるレコードを表示します。たとえば、Siebel CRM が「My Accounts (私のアカウント)」という表示検索条件で表示するレコードが含まれます。</p>
</li>
<li>
<p>3 (AllView):<br>
有効なオーナーを含むすべてのレコードを表示します。たとえば、Siebel CRM が「All Accounts Across Organizations (組織全体のすべてのアカウント)」という表示検索条件で表示するレコードが含まれます。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">DataSense Filter Query (DataSense 検索条件クエリ)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この項目は、アプリケーションにダウンロードされるビジネスコンポーネントのメタデータに絞り込むためのクエリを作成する場合に使用します。</p>
</div>
<div class="admonitionblock note">
<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
検索指定を使用して DataSense で取得するオブジェクトを少ない数に制限してください。そうしないと、大量のメタデータの取得によって Studio の処理速度が遅くなります。
</td>
</tr>
</tbody></table>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">DataSense Filters Business Objects (DataSense 検索条件ビジネスオブジェクト):</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>(下記の 2 つの項目、Default View Mode (デフォルトのビューモード) と DataSense Filter Query (DataSense 検索条件クエリ) で構成されています)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Default View Mode (デフォルトのビューモード)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ビジネスコンポーネントの表示種別を設定するために使用します。サポートされる値:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>0 (SalesRepView):<br></p>
<div class="ulist">
<ul>
<li>
<p>単一の役職または営業チームに従ってアクセス制御を適用します。</p>
</li>
<li>
<p>ユーザーの役職またはユーザーの役職を含む営業チームのいずれかに従ってレコードを表示します。ビジネスコンポーネントの Visibility (表示) 項目または Visibility MV (表示 MV) 項目によって表示を決定します。</p>
</li>
</ul>
</div>
</li>
<li>
<p>1 (ManagerView):<br>
ユーザーとユーザーの部下がアクセスできるレコードを表示します。たとえば、Siebel CRM が「My Team’s Accounts (私のチームのアカウント)」という表示検索条件で表示するレコードが含まれます。</p>
</li>
<li>
<p>2 (PersonalView):<br>
BusComp ビューモードオブジェクトの [Visibility Field (表示項目)] プロパティに従ってユーザーがアクセスできるレコードを表示します。たとえば、Siebel CRM が「My Accounts (私のアカウント)」という表示検索条件で表示するレコードが含まれます。</p>
</li>
<li>
<p>3 (AllView):<br>
有効なオーナーを含むすべてのレコードを表示します。たとえば、Siebel CRM が「All Accounts Across Organizations (組織全体のすべてのアカウント)」という表示検索条件で表示するレコードが含まれます。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">DataSense Filter Query (DataSense 検索条件クエリ)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この項目は、アプリケーションにダウンロードされるビジネスオブジェクトのメタデータに絞り込むためのクエリを作成する場合に使用します。<br></p>
</div>
<div class="admonitionblock note">
<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
検索指定を使用して DataSense で取得するオブジェクトを少ない数に制限してください。そうしないと、大量のメタデータの取得によって Studio の処理速度が遅くなります。
</td>
</tr>
</tbody></table>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="5"><p class="tableblock">Required Dependencies (必要な連動関係)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[Add File (ファイルを追加)] をクリックして必要な JAR ファイルを参照してプロジェクトの Build パスに添付します。</p>
</div>
<div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/siebel-connector/0.3.9/_images/siebel-dep.png" alt="siebel dep">
</div>
</div>
<div class="paragraph">
<p>JAR ファイルが添付されると、プロジェクトのルートフォルダーの ​<code>lib\siebel</code>​ ディレクトリに表示されます。</p>
</div>
<div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/siebel-connector/0.3.9/_images/siebel-green-dep.png" alt="siebel green dep">
</div>
</div>
<div class="paragraph">
<p>間違ったファイル (無効な .jar またはまったく異なるライブラリ) を指定すると、Studio に次のエラーメッセージが表示されます。</p>
</div>
<div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/siebel-connector/0.3.9/_images/siebel-select-dep.png" alt="siebel select dep">
</div>
</div></div></td>
</tr>
</tbody>
</table>
    2. Siebel Business Services Connector の場合:
        
        ![siebel bs config](/mulesoft/current/ja-jp/siebel-connector/0.3.9/_images/siebel-bs-config.png)
        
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RSA Encryption (RSA 暗号化)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RSA 暗号化を使用する場合に選択します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Name (名前)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>後から参照するためにコネクタの名前を入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ユーザー</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この設定に使用する Siebel ユーザー名を入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Password (パスワード)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>対応する Siebel パスワードを入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバー</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Siebel インスタンスのサーバー IP アドレスを入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Port (ポート)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ポート番号を入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Server Name (サーバー名)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Siebel Enterprise のサーバー名を入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Object Manager (オブジェクトマネージャー)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Siebel インスタンスのオブジェクトマネージャーの値を入力します。デフォルトは EAIObjMgr_enu です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Language (言語)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Siebel インスタンスのロケールに対応した言語を入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Encoding (エンコード)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Siebel サーバーでサポートされるエンコード種別を入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enable DataSense (DataSense の有効化)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このオプションはデフォルトでオンになっています。このオプションを無効にするには、ボックスをクリックしてオフにします。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Default View Mode (デフォルトのビューモード)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デフォルトのビューモードは 3 です。ビジネスサービスの表示種別を設定するために使用します。</p>
</div>
<div class="paragraph">
<p>サポートされる値:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>0 (SalesRepView):<br></p>
<div class="ulist">
<ul>
<li>
<p>単一の役職または営業チームに従ってアクセス制御を適用します。</p>
</li>
<li>
<p>ユーザーの役職またはユーザーの役職を含む営業チームのいずれかに従ってレコードを表示します。ビジネスコンポーネントの Visibility (表示) 項目または Visibility MV (表示 MV) 項目によって表示を決定します。</p>
</li>
</ul>
</div>
</li>
<li>
<p>1 (ManagerView):<br>
ユーザーとユーザーの部下がアクセスできるレコードを表示します。たとえば、Siebel CRM が「My Team’s Accounts (私のチームのアカウント)」という表示検索条件で表示するレコードが含まれます。</p>
</li>
<li>
<p>2 (PersonalView):<br>
BusComp ビューモードオブジェクトの [Visibility Field (表示項目)] プロパティに従ってユーザーがアクセスできるレコードを表示します。たとえば、Siebel CRM が「My Accounts (私のアカウント)」という表示検索条件で表示するレコードが含まれます。</p>
</li>
<li>
<p>3 (AllView):<br>
有効なオーナーを含むすべてのレコードを表示します。たとえば、Siebel CRM が「All Accounts Across Organizations (組織全体のすべてのアカウント)」という表示検索条件で表示するレコードが含まれます。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DataSense Filter Query (DataSense 検索条件クエリ)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この項目は、アプリケーションにダウンロードされるビジネスサービスのメタデータに絞り込むためのクエリを作成する場合に使用します。</p>
</div>
<div class="admonitionblock note">
<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
検索指定を使用して DataSense で取得するオブジェクトを少ない数に制限してください。そうしないと、大量のメタデータの取得によって Studio の処理速度が遅くなります。Siebel Vanilla インストールには 8000 個の定義済みオブジェクトが付属しています。これに対して SFDC では 350 個です。
</td>
</tr>
</tbody></table>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Required Dependencies (必要な連動関係)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[Add File (ファイルを追加)] をクリックして必要な JAR ファイルをプロジェクトの Build パスに添付します。</p>
</div>
<div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/siebel-connector/0.3.9/_images/siebel-dep.png" alt="siebel dep">
</div>
</div>
<div class="paragraph">
<p>JAR ファイルが添付されると、プロジェクトのルートフォルダーの ​<code>lib/siebel</code>​ ディレクトリに表示されます。</p>
</div>
<div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/siebel-connector/0.3.9/_images/siebel-green-dep.png" alt="siebel green dep">
</div>
</div>
<div class="paragraph">
<p>間違ったファイル (無効な JAR ファイルまたはまったく異なるライブラリ) を指定すると、Studio に次のエラーメッセージが表示されます。</p>
</div>
<div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/siebel-connector/0.3.9/_images/siebel-select-dep.png" alt="siebel select dep">
</div>
</div></div></td>
</tr>
</tbody>
</table>
    3. Siebel Integration Objects Connector の場合:
        
        ![siebel op config](/mulesoft/current/ja-jp/siebel-connector/0.3.9/_images/siebel-op-config.png)
        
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
<td class="tableblock halign-left valign-top"><p class="tableblock">RSA Encryption (RSA 暗号化)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RSA 暗号化を使用する場合に選択します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Name (名前)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>後から参照するためにコネクタの名前を入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユーザー</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この設定に使用する Siebel ユーザー名を入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Password (パスワード)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>対応する Siebel パスワードを入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">サーバー</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Siebel インスタンスのサーバー IP アドレスを入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Port (ポート)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ポート番号を入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Server Name (サーバー名)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Siebel Enterprise のサーバー名を入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Object Manager (オブジェクトマネージャー)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Siebel インスタンスのオブジェクトマネージャーの値を入力します。デフォルトは EAIObjMgr_enu です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Language (言語)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Siebel インスタンスのロケールに対応した言語を入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Encoding (エンコード)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Siebel サーバーでサポートされるエンコード種別を入力します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enable DataSense (DataSense の有効化)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このオプションはデフォルトでオンになっています。このオプションを無効にするには、ボックスをクリックしてオフにします。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Default View Mode (デフォルトのビューモード)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この項目のデフォルト値は 3 です。インテグレーションオブジェクトの表示種別を設定するために使用します。</p>
</div>
<div class="paragraph">
<p>サポートされる値:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>0 (SalesRepView):<br></p>
<div class="ulist">
<ul>
<li>
<p>単一の役職または営業チームに従ってアクセス制御を適用します。</p>
</li>
<li>
<p>ユーザーの役職またはユーザーの役職を含む営業チームのいずれかに従ってレコードを表示します。ビジネスコンポーネントの Visibility (表示) 項目または Visibility MV (表示 MV) 項目によって表示を決定します。</p>
</li>
</ul>
</div>
</li>
<li>
<p>1 (ManagerView):<br>
ユーザーとユーザーの部下がアクセスできるレコードを表示します。たとえば、Siebel CRM が「My Team’s Accounts (私のチームのアカウント)」という表示検索条件で表示するレコードが含まれます。</p>
</li>
<li>
<p>2 (PersonalView):<br>
BusComp ビューモードオブジェクトの [Visibility Field (表示項目)] プロパティに従ってユーザーがアクセスできるレコードを表示します。たとえば、Siebel CRM が「My Accounts (私のアカウント)」という表示検索条件で表示するレコードが含まれます。 <br></p>
</li>
<li>
<p>3 (AllView):<br>
有効なオーナーを含むすべてのレコードを表示します。たとえば、Siebel CRM が「All Accounts Across Organizations (組織全体のすべてのアカウント)」という表示検索条件で表示するレコードが含まれます。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">DataSense Filter Query (DataSense 検索条件クエリ)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この項目は、アプリケーションにダウンロードされるインテグレーションオブジェクトのメタデータに絞り込むためのクエリを作成する場合に使用します。</p>
</div>
<div class="admonitionblock note">
<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
検索指定を使用して DataSense で取得するオブジェクトを少ない数に制限してください。そうしないと、大量のメタデータの取得によって Studio の処理速度が遅くなります。Siebel Vanilla インストールには 8000 個の定義済みオブジェクトが付属しています。これに対して SFDC では 350 個です。
</td>
</tr>
</tbody></table>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">DataSense Flat Fields (DataSense フラット項目)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このボックスをオンにすると、Studio で DataSense 用にオブジェクトをフラット化できます。</p>
</div>
<div class="admonitionblock note">
<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
Anypoint Studio では階層的なオブジェクトがサポートされていません。
</td>
</tr>
</tbody></table>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Required Dependencies (必要な連動関係)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[Add File (ファイルを追加)] をクリックして必要な JAR ファイルをプロジェクトの Build パスに添付します。
<span class="image"><img src="https://docs.mulesoft.com/jp/siebel-connector/0.3.9/_images/siebel-dep.png" alt="siebel dep"></span></p>
</div></div></td>
</tr>
</tbody>
</table>
6. \[Pooling Profile (プーリングプロファイル)\] タブと \[Reconnection (再接続)\] タブは、デフォルトエントリのままにします。
7. \[Test Connection (接続をテスト)\] をクリックして、グローバル Siebel Connector のパラメーターが正確であることと、Mule が Siebel のインスタンスに正常に接続できることを確認します。詳細は、​[「Testing Connections (接続のテスト)」](#6@studio::testing-connections.adoc)​を参照してください。
8. \[OK\] をクリックして、グローバルコネクタ設定を保存します。

## [](#コネクタの使用)コネクタの使用

Siebel Connector は操作ベースであるため、フローにコネクタを追加する際には、実行する操作を指定する必要があります。

それぞれの Siebel Connector で受け入れるデータ型と返されるデータ型については、下記の最新バージョンのテクニカルリファレンスドキュメントを参照してください。

- [Siebel Business Objects Connector API リファレンス](#siebel-bo-apidoc.adoc)
- [Siebel Business Services Connector API リファレンス](#siebel-bs-apidoc.adoc)
- [Siebel Integration Objects Connector API リファレンス](#siebel-io-apidoc.adoc)

### [](#ユースケース)ユースケース

Siebel Connector の一般的なユースケースを紹介します。

- 新しいレジストリがないか定期的に Siebel Connector をポーリングし、出力を Salesforce に送信する。
- 新しいレジストリがないか定期的に Salesforce Connector をポーリングし、出力を Siebel に送信する。

### [](#siebel-business-objects-connector-をフローに追加する)Siebel Business Objects Connector をフローに追加する

1. Anypoint Studio で新しい Mule プロジェクトを作成します。
2. フローを開始するための適切な Mule インバウンドエンドポイント (HTTP リスナーやファイルエンドポイントなど) を追加します。
3. Siebel Business Objects Connector をキャンバスにドラッグし、それを選択してプロパティエディターを開きます。
4. Business Objects Connector をキャンバスにドラッグし、それを選択してプロパティエディターを開きます。
5. コネクタのパラメーターを設定します。
    
    ![siebel query](/mulesoft/current/ja-jp/siebel-connector/0.3.9/_images/siebel-query.jpg)
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Display Name (表示名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コネクタの一意の表示ラベルを入力します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Connector Configuration (コネクタ設定)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ドロップダウンからグローバル Siebel Connector 要素を選択します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">General</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="admonitionblock note">
<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
[General (全般)] セクションの値は選択する操作によって異なります。下記の項目は Query Business Component 操作に固有です。利用可能なすべてのオプションの詳細な説明については、Siebel Connector の Mule API リファレンスドキュメントにアクセスしてください。
</td>
</tr>
</tbody></table>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Sort Specification (並び替え仕様)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クエリで返されるビジネスコンポーネントのリストの並び替え条件を指定します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Business Object Component Type (ビジネスオブジェクトコンポーネント種別)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アクションを実行する Siebel ビジネスオブジェクトの種別を定義します。Siebel Jdb Connector は、Siebel CRM で利用可能な多数のビジネスオブジェクトのいずれにもアクセスできます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Search Expression (検索式)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule Expression Language (MEL) を使用して、ビジネスコンポーネントのリストを返す検索式を定義します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">View Mode (ビューモード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コネクタによって返される結果の Siebel ビューモードを定義します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FieldstoRetrieve</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">このセクションを使用して、クエリで取得する項目のリストを指定します。</p>
<p class="tableblock">From Message (メッセージから): 受信ペイロードで指定するビジネスコンポーネント項目を指定します。</p>
<p class="tableblock">Create Object manually (オブジェクトを手動で作成): オブジェクトビルダーエディターを使用して項目を手動で指定します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Search Spec (検索指定)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">検索クエリで検索条件として使用する検索値を指定します。</p>
<p class="tableblock">From Message (メッセージから): 受信ペイロードで検索条件として使用する値を定義します。</p>
<p class="tableblock">Create Object manually (オブジェクトを手動で作成): オブジェクトビルダーエディターを使用して検索条件として使用する値を定義します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Generic</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">このコンポーネントで実行する必要があるアクションを定義します: 作成、削除、更新、更新/挿入、またはビジネスコンポーネントのクエリ。</p></td>
</tr>
</tbody>
</table>

### [](#siebel-business-services-connector-をフローに追加する)Siebel Business Services Connector をフローに追加する

1. Anypoint Studio で新しい Mule プロジェクトを作成します。
2. フローを開始するための適切な Mule インバウンドエンドポイント (HTTP リスナーやファイルエンドポイントなど) を追加します。
3. Siebel Business Services Connector をキャンバスにドラッグし、それを選択してプロパティエディターを開きます。
4. Business Services Connector をキャンバスにドラッグし、それを選択してプロパティエディターを開きます。
5. コネクタのパラメーターを設定します。
    
    ![コネクタのパラメーター](/mulesoft/current/ja-jp/siebel-connector/0.3.9/_images/siebel-bs-query.jpg)
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Display Name (表示名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コネクタの一意の表示ラベルを入力します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Connector Configuration (コネクタ設定)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ドロップダウンからグローバル Siebel Connector 要素を選択します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">このコンポーネントで実行する必要があるアクションを定義します:</p>
<p class="tableblock">Execute: SiebelPropertySets を使用して Siebel サービスを実行します。</p>
<p class="tableblock">Execute business service: SiebelPropertySet ではなくマップを使用して Siebel サービスを実行します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">General</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>
    
    Execute 操作を選択した場合:
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integration Object (インテグレーションオブジェクト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アクションを実行する Siebel インテグレーションオブジェクトの種別を定義します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Method Name (メソッド名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">実行するメソッドの名前を入力します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceName</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">実行する Siebel サービスの名前を入力します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Input Properties (入力プロパティ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">From Message (メッセージから): 受信ペイロードで SiebelPropertySet を定義します。</p>
<p class="tableblock">Create Object manually (オブジェクトを手動で作成): 手動で SiebelPropertySet を定義します。</p></td>
</tr>
</tbody>
</table>
    
    Execute business service 操作を選択した場合:  
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Business Service (ビジネスサービス)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アクションを実行する Siebel インテグレーションオブジェクトの種別を定義します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">From Message (メッセージから): 受信ペイロードで実行するサービスを指定します。</p>
<p class="tableblock">Create Object manually (オブジェクトを手動で作成): 手動で実行するサービスを指定します。</p></td>
</tr>
</tbody>
</table>

### [](#siebel-integration-objects-connector-をフローに追加する)Siebel Integration Objects Connector をフローに追加する

1. Anypoint Studio で新しい Mule プロジェクトを作成します。
2. フローを開始するための適切な Mule インバウンドエンドポイント (HTTP リスナーやファイルエンドポイントなど) を追加します。
3. Siebel Integration Objects Connector をキャンバスにドラッグし、それを選択してプロパティエディターを開きます。
4. コネクタのパラメーターを設定します。
    
    ![コネクタのパラメーター](/mulesoft/current/ja-jp/siebel-connector/0.3.9/_images/siebel-int-io.jpg)
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Display Name (表示名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コネクタの一意の表示ラベルを入力します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Connector Configuration (コネクタ設定)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ドロップダウンからグローバル Siebel Connector 要素を選択します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">このコンポーネントで実行する必要があるアクションを定義します: Execute Siebel Adapter。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">General</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Integration Object (インテグレーションオブジェクト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アクションを実行する Siebel インテグレーションオブジェクトの種別を定義します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Method (メソッド)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">EAI Siebel アダプターメソッドを定義します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Input Properties (入力プロパティ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">このセクションを使用して、クエリで取得する項目のリストを指定します。</p>
<p class="tableblock">From Message (メッセージから): 受信ペイロードからのインテグレーションオブジェクト項目をマップします。</p>
<p class="tableblock">Create Object manually (オブジェクトを手動で作成): オブジェクトビルダーエディターを使用してインテグレーションオブジェクト項目を手動でマップします。</p></td>
</tr>
</tbody>
</table>
5. キャンバス上の空白スペースをクリックして、コネクタ設定を保存します。

## [](#ユースケースの例)ユースケースの例

定期的に Siebel Connector をポーリングして新しいレジストリを探し、出力を Salesforce に送信します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">DataMapper 要素と DataWeave 要素は多くの場合、交換可能です。必要な変換を実現するには、多少の調整を行う必要があります。適切なドキュメントを参照してください。</td></tr></tbody></table>

これらの Mule 要素についての詳細は、\[Poll Scope (ポーリングスコープ)\]、DataMapper、または DataWeave、および Salesforce Connector に関するドキュメントを参照してください。

![デモフロー](/mulesoft/current/ja-jp/siebel-connector/0.3.9/_images/example-use-case.jpg)

1. Anypoint Studio で Mule プロジェクトを作成します。
2. \[Poll Scope (ポーリングスコープ)\] を新しいフローにドラッグします。  
    
    ![poll2](/mulesoft/current/ja-jp/siebel-connector/0.3.9/_images/poll2.jpg)
3. [Poll Reference](#3.9@mule-runtime::poll-reference.adoc)​ によって、内部に配置した Mule 要素が定期的な間隔で実行されます。この場合は Siebel エンドポイントです。
4. 次のように \[Poll Scope (ポーリングスコープ)\] を設定します。
    
    ![pollnew](/mulesoft/current/ja-jp/siebel-connector/0.3.9/_images/pollnew.jpg)
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">属性</th>
<th class="tableblock halign-left valign-top">Value (値)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Frequency (頻度)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">60000</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Start Delay (開始遅延)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Time Unit (時間単位)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">MILLISECONDS (ミリ秒)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enable Watermark (ウォーターマークの有効化)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オン</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Variable Name (変数名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">lastUpdate</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Default Expression (デフォルトの式)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[new org.joda.time.DateTime().withZone(org.joda.time.DateTimeZone.forID("PST8PDT")).minusSeconds(5).toString("MM/dd/yyyy HH:mm:ss")]</code>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Expression (更新式)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[new org.joda.time.DateTime().withZone(org.joda.time.DateTimeZone.forID("PST8PDT")).minusSeconds(5).toString("MM/dd/yyyy HH:mm:ss")]</code>​</p></td>
</tr>
</tbody>
</table>
    
    このポーリングスコープは 1 分に 1 回トリガーされます。ウォーターマークのおかげで、Siebel DB 内のレジストリが複数回処理されることはありません。これは、最後のポーリングで処理される最後の要素を追跡することで実現されます。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">ウォーターマークの動作と各属性の目的を確認するには、​<a href="https://docs.mulesoft.com/cloudhub/managing-schedules" class="xref page">ポーリングスケジューラー</a>​に関する記事をご覧ください。</td></tr></tbody></table>
5. Oracle Siebel Business Objects Connector を、\[Poll Scope (ポーリングスコープ)\] によって提供された領域にドラッグします。
    
    ![poll](/mulesoft/current/ja-jp/siebel-connector/0.3.9/_images/poll.jpg)
    
    Siebel Connector は、\[Poll Scope (ポーリングスコープ)\] で指定した間隔でポーリングされます。
6. Siebel Connector のプロパティエディターを開き、\[Config Reference (設定リファレンス)\] 項目の横で、プラス記号をクリックして新しいグローバル要素を追加します。
    
    ![boconfig](/mulesoft/current/ja-jp/siebel-connector/0.3.9/_images/boconfig.jpg)
7. \[Global Element Properties (グローバル要素プロパティ)\] ウィンドウで、下記の設定に従ってグローバル要素を設定します。
    
    ![config](/mulesoft/current/ja-jp/siebel-connector/0.3.9/_images/config.jpg)
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">属性</th>
<th class="tableblock halign-left valign-top">Value (値)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Name (名前)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Oracle_Siebel_Business_Object</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユーザー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Siebel ユーザー名</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Password (パスワード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Siebel パスワード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Port (ポート)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用しているポート</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Server Name (サーバー名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Siebel インスタンスがホストされているサーバー名</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Object Manager (オブジェクトマネージャー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用するオブジェクトマネージャー</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Default View Mode (デフォルトのビューモード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">DataSense Filter Query (DataSense 検索条件クエリ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>[Name] = 'Action_IO' OR [Name] = 'Contact_IO'</code>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Default View Mode (デフォルトのビューモード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">DataSense Filter Query (DataSense 検索条件クエリ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>[Name] = 'Action_IO' OR [Name] = 'Contact_IO'</code>​</p></td>
</tr>
</tbody>
</table>
    
    <table><tbody><tr><td class="icon"><i class="fa icon-warning" title="Warning"></i></td><td class="content">DataSense は取引先責任者およびアクションからのみデータを抽出するクエリを使用して絞り込まれます。これにより、不要なデータが抽出されなくなり、パフォーマンスが改善されます。</td></tr></tbody></table>
8. すべてが正しく設定されていることを確認するには、ウィンドウ下部の \[Test Connection (接続をテスト)\] をクリックします。
9. 次に、下記の設定に従って Oracle Siebel Business Objects Connector を設定します。
    
    ![boconfig1](/mulesoft/current/ja-jp/siebel-connector/0.3.9/_images/boconfig1.jpg)
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">属性</th>
<th class="tableblock halign-left valign-top">Value (値)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Display Name (表示名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Oracle Siebel ビジネスオブジェクト</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Connector Configuration (コネクタ設定)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Oracle_Siebel_Business_Object</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Business Object Component Type (ビジネスオブジェクトコンポーネント種別)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Contact.Contact</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Search Expression (検索式)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>[Last Update - SDQ] &gt; '#[flowVars.lastUpdate]'</code>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">View Mode (ビューモード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">fields-to-retrieve</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Object Manually (オブジェクトを手動で作成)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">search-spec</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Query business components</p></td>
</tr>
</tbody>
</table>
    
    注意: この検索式では、\[Poll Scope (ポーリングスコープ)\] によって更新される同じ変数を使用します。これにより、Siebel Connector で Mule が最後のポーリングで処理していない DB レコードのみが返されます。
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">子要素</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>siebel:fields-to-retrieve</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クエリの出力項目をリストします。</p>
</div></div></td>
</tr>
</tbody>
</table>
10. 出力メッセージの構造をセットアップするには、ビューを Studio XML エディターに切り替えます。XML コードの下記のタグに似たタグ内で Siebel Connector を探します。
    
    ```xml
    <siebel:query-business-components config-ref="Oracle_Siebel_Business_Object"
     businessObjectComponentType="Contact.Contact"
     searchExpression="[Last Update - SDQ] &gt; '#[flowVars.lastUpdate]'"
     doc:name="oracle siebel business objects">
    </siebel:query-business-components>
    ```
    
    siebel:query-business-components の開始タグと終了タグの間に、次の子要素構造を追加します。
    
    ```xml
    <siebel:fields-to-retrieve>
        <siebel:fields-to-retrieve>Last Name</siebel:fields-to-retrieve>
        <siebel:fields-to-retrieve>Email Address</siebel:fields-to-retrieve>
        <siebel:fields-to-retrieve>First Name</siebel:fields-to-retrieve>
        <siebel:fields-to-retrieve>Primary Organization</siebel:fields-to-retrieve>
        <siebel:fields-to-retrieve>Personal Contact</siebel:fields-to-retrieve>
        <siebel:fields-to-retrieve>Employee Number</siebel:fields-to-retrieve>
        <siebel:fields-to-retrieve>Account Integration Id</siebel:fields-to-retrieve>
    </siebel:fields-to-retrieve>
    ```
11. \[Logger (ロガー)\] を \[Poll (ポーリング)\] の後にドラッグして \[Poll (ポーリング)\] の出力を登録します。
    
    ![logger](/mulesoft/current/ja-jp/siebel-connector/0.3.9/_images/logger.jpg)
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">属性</th>
<th class="tableblock halign-left valign-top">Value (値)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message (メッセージ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Polling from Siebel #[payload]</code>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Level (レベル)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Info (情報)</p></td>
</tr>
</tbody>
</table>
12. Salesforce Connector を \[Logger (ロガー)\] の後にドラッグします。ポーリングの出力が Salesforce アカウントにアップロードされます。
    
    ![salesforce](/mulesoft/current/ja-jp/siebel-connector/0.3.9/_images/salesforce.jpg)
13. Salesforce Connector のプロパティエディターを開き、プラス記号をクリックして新しい Salesforce グローバル要素を追加します。
14. \[Choose Global Type (グローバル種別を選択)\] ウィンドウで、\[Salesforce: Basic authentication (Salesforce: 基本認証)\] をクリックして \[OK\] をクリックします。
    
    ![sfbasicauth](/mulesoft/current/ja-jp/siebel-connector/0.3.9/_images/sfbasicauth.jpg)
15. Salesforce グローバル要素のプロパティを設定します。  
    
    ![salesconfig](/mulesoft/current/ja-jp/siebel-connector/0.3.9/_images/salesconfig.jpg)
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">属性</th>
<th class="tableblock halign-left valign-top">Value (値)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Name (名前)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Username (ユーザー名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユーザー名</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Password (パスワード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パスワード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Security Token (セキュリティトークン)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">トークン</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Url</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce アカウントがホストされている URL</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Proxy Port (プロキシポート)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">80</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enable DataSense (DataSense の有効化)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オン</p></td>
</tr>
</tbody>
</table>
16. \[Test Connection (接続をテスト)\] をクリックしてすべてが正しく設定されていることを確認します。
17. 下記の設定に従って Salesforce Connector を設定します。  
    
    ![salesforce2](/mulesoft/current/ja-jp/siebel-connector/0.3.9/_images/salesforce2.jpg)
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">属性</th>
<th class="tableblock halign-left valign-top">Value (値)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Display Name (表示名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Connector Configuration (コネクタ設定)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create (作成)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sObject Type (sObject 型)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">取引先責任者</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sObjects</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>From Message:#[payload]</code>​</p></td>
</tr>
</tbody>
</table>
18. \[Logger (ロガー)\] と Salesforce Connector の間に DataWeave 要素を追加します。Siebel によって返されるデータ構造から Salesforce で必要となるデータ構造に項目がマップされます。
19. DataWeave 要素を次のように設定します。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-tip" title="Tip"></i></td><td class="content">すでに両方のコネクタを適切に設定している場合、DataWeave で自動的に Siebel が出力として与えている内容と Salesforce が入力として取得している内容が表示されます。</td></tr></tbody></table>
    
    入力:
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">属性</th>
<th class="tableblock halign-left valign-top">Value (値)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Connector (コネクタ)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Connector (コネクタ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Oracle_Siebel_Business_Object</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">query-business-components</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Object (オブジェクト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>List&lt;Contact.Contact&gt;</code>​</p></td>
</tr>
</tbody>
</table>
    
    出力:
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">属性</th>
<th class="tableblock halign-left valign-top">Value (値)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Connector (コネクタ)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Connector (コネクタ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create (作成)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Object (オブジェクト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>List&lt;Contact&gt;</code>​</p></td>
</tr>
</tbody>
</table>
20. フローの最後に \[Logger (ロガー)\] を追加し、操作の出力を登録します。  
    
    ![flow2](/mulesoft/current/ja-jp/siebel-connector/0.3.9/_images/flow2.png)
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">属性</th>
<th class="tableblock halign-left valign-top">Value (値)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message (メッセージ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload.toString()]</code>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Level (レベル)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Info (情報)</p></td>
</tr>
</tbody>
</table>
21. プロジェクトを保存し、Mule アプリケーションとして実行します。

## [](#xml-エディターまたはスタンドアロンでグローバル要素を設定する)XML エディターまたはスタンドアロンでグローバル要素を設定する

Mule アプリケーションで Siebel Connector を使用するには、使用する Siebel Connector 用にグローバル要素を設定します。

- ビジネスオブジェクト
- ビジネスサービス
- インテグレーションオブジェクト
    
    1. プロジェクトの開始時に、Salesforce グローバル要素を追加してこのコネクタのグローバル設定属性をセットアップします。
        
        ```xml
        <sfdc:config name="Salesforce" username="${salesforce.user}"
        password="${salesforce.password}" securityToken="${salesforce.securitytoken}"
         url="${salesforce.url}" doc:name="Salesforce">
        <sfdc:connection-pooling-profile initialisationPolicy="INITIALISE_ONE"
        exhaustedAction="WHEN_EXHAUSTED_GROW"/>
        </sfdc:config>
        ```
        
        <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">要素</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sfdc:config</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce の接続設定を定義します。</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">属性</th>
<th class="tableblock halign-left valign-top">Value (値)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">name (名前)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">username (ユーザー名)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユーザー名</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">password (パスワード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パスワード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">security token (セキュリティトークン)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セキュリティトークン</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">url (URL)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce アカウントがホストされている URL</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">doc:name</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">子要素</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sfdc:connection-pooling-profile</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce に接続するための接続プーリング設定を定義します。</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">属性</th>
<th class="tableblock halign-left valign-top">Value (値)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">initialisationPolicy</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">INITIALISE_ONE​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">exhaustedAction</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">WHEN_EXHAUSTED_GROW​</p></td>
</tr>
</tbody>
</table>
    2. Salesforce グローバル要素の後に、Siebel グローバル要素を追加してこのコネクタのグローバル設定属性をセットアップします。
        
        ```xml
        <siebel:config name="Oracle_Siebel_Business_Object" user="${siebel.user}"
         password="${siebel.password}" server="${siebel.server}"
         serverName="${siebel.servername}" objectManager="${siebel.mgr}"
         dataSenseFilterQueryBusComp="[Name] = 'Action_IO' OR [Name] = 'Contact_IO'"
         dataSenseFilterQueryBusObjects="[Name] = 'Action_IO' OR [Name] = 'Contact_IO'" doc:name="oracle siebel business objects">
               <siebel:connection-pooling-profile initialisationPolicy="INITIALISE_ONE" exhaustedAction="WHEN_EXHAUSTED_GROW"/>
            </siebel:config>
        ```
        
        <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">要素</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">siebel:config</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Siebel の接続設定を定義します。</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 60%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">属性</th>
<th class="tableblock halign-left valign-top">Value (値)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>name (名前)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Oracle_Siebel_Business_Object</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>user (ユーザー)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ユーザー名</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>password (パスワード)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>パスワード</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>server (サーバー)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Siebel サーバーの IP アドレス</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>serverName</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Siebel Enterprise のサーバー名</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>objectManager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用するオブジェクトマネージャー</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>dataSenseFilterQueryBusComp</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>[Name] = 'Action_IO' OR [Name] = 'Contact_IO'</code>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>dataSenseFilterQueryBusObjects</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>[Name] = 'Action_IO' OR [Name] = 'Contact_IO'</code>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>doc:name</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>oracle siebel business objects</p>
</div></div></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">子要素</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">siebel:connection-pooling-profile</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Siebel に接続するための接続プーリング設定を定義します。</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">属性</th>
<th class="tableblock halign-left valign-top">Value (値)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>initialisationPolicy</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​INITIALISE_ONE​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>exhaustedAction</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>WHEN_EXHAUSTED_GROW​</p>
</div></div></td>
</tr>
</tbody>
</table>
    3. 新しいフローを作成します。
        
        ```xml
        <flow name="Poll_Siebel_2_Salesforce" doc:name="Poll_Siebel_2_Salesforce" processingStrategy="synchronous">
            </flow>
        ```
    4. 新しいフロー内に \[Poll Scope (ポーリングスコープ)\] を追加します。
        
        ```xml
        <poll doc:name="Poll">
            <fixed-frequency-scheduler frequency="60000"/>
            <watermark variable="lastUpdate"
            default-expression="#[new org.joda.time.DateTime().withZone(org.joda.time.DateTimeZone.forID(&quot;PST8PDT&quot;)).minusSeconds(5).toString(&quot;MM/dd/yyyy HH:mm:ss&quot;)]" update-expression="#[new org.joda.time.DateTime().withZone(org.joda.time.DateTimeZone.forID(&quot;PST8PDT&quot;)).minusSeconds(5).toString(&quot;MM/dd/yyyy HH:mm:ss&quot;)]"/>
        </poll>
        ```
        
        <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">要素</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">poll (ポーリング)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Poll Scope (ポーリングスコープ)] によって、内部に配置した Mule 要素が定期的な間隔で実行されます。この場合は Siebel エンドポイントです。</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">子要素</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>fixed-frequency-scheduler</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ポーリングの間隔を設定します。</p>
</div></div></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">属性</th>
<th class="tableblock halign-left valign-top">Value (値)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>frequency (頻度)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>6000</p>
</div></div></td>
</tr>
</tbody>
</table>
        
        このポーリングスコープは 1 分に 1 回トリガーされます。ウォーターマークのおかげで、Siebel DB 内のレジストリが複数回処理されることはありません。これは、最後のポーリングで処理される最後の要素を追跡することで実現されます。
        
        <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">子要素</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ウォーターマーク</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ウォーターマークのおかげで、最後のポーリングで処理される最後の要素を追跡することにより、Siebel DB 内のレジストリが複数回処理されることはありません。</p>
</div></div></td>
</tr>
</tbody>
</table>
        
        <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">ウォーターマークの動作と各属性の目的を確認するには、​<a href="https://docs.mulesoft.com/cloudhub/managing-schedules" class="xref page">ポーリングスケジューラー</a>​に関する記事をご覧ください。</td></tr></tbody></table>
        
        <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">属性</th>
<th class="tableblock halign-left valign-top">Value (値)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>variable (変数)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>lastUpdate</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>default-expression</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[new org.joda.time.DateTime().withZone(org.joda.time.DateTimeZone.forID("PST8PDT")).minusSeconds(5).toString("MM/dd/yyyy HH: mm:ss&amp;quot ;)]</code>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>update-expression</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[new org.joda.time.DateTime().withZone(org.joda.time.DateTimeZone.forID("PST8PDT")).minusSeconds(5).toString("MM/dd/yyyy HH:mm:ss")]</code>​</p>
</div></div></td>
</tr>
</tbody>
</table>
    5. この \[Poll Scope (ポーリングスコープ)\] 内に、Siebel:query-business-components 要素を追加します。
        
        ```xml
        <siebel:query-business-components config-ref="Oracle_Siebel_Business_Object" businessObjectComponentType="Contact.Contact" searchExpression="[Last Update - SDQ] &gt; '#[flowVars.lastUpdate]'" doc:name="oracle siebel business objects">
            <siebel:fields-to-retrieve>
                <siebel:fields-to-retrieve>Last Name</siebel:fields-to-retrieve>
                <siebel:fields-to-retrieve>Email Address</siebel:fields-to-retrieve>
                <siebel:fields-to-retrieve>First Name</siebel:fields-to-retrieve>
                <siebel:fields-to-retrieve>Primary Organization</siebel:fields-to-retrieve>
                <siebel:fields-to-retrieve>Personal Contact</siebel:fields-to-retrieve>
                <siebel:fields-to-retrieve>Employee Number</siebel:fields-to-retrieve>
                <siebel:fields-to-retrieve>Account Integration Id</siebel:fields-to-retrieve>
            </siebel:fields-to-retrieve>
        </siebel:query-business-components>
        ```
        
        Siebel Connector は、\[Poll Scope (ポーリングスコープ)\] で指定した間隔でポーリングします。
        
        <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">要素</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>siebel:query-business-components</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Siebel ビジネスコンポーネントに接続します。</p>
</div></div></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">属性</th>
<th class="tableblock halign-left valign-top">Value (値)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>config-ref</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Oracle_Siebel_Business_Object</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>businessObjectComponentType</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Contact.Contact</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>searchExpression</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>doc:name</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>oracle siebel business objects</p>
</div></div></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">子要素</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>siebel:fields-to-retrieve</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クエリの出力項目をリストします。</p>
</div></div></td>
</tr>
</tbody>
</table>
    6. \[Poll Scope (ポーリングスコープ)\] の後に、\[Logger (ロガー)\] を追加してこのポーリングの出力を確認します。
        
        ```xml
        <logger message="Polling from Siebel #[payload]" level="INFO" doc:name="Logger"/>
        ```
        
        <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">要素</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Logger</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージを Mule コンソールにログ記録します。</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">属性</th>
<th class="tableblock halign-left valign-top">Value (値)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">message (メッセージ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Polling from Siebel #[payload]</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">level (レベル)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Info (情報)</p></td>
</tr>
</tbody>
</table>
    7. Salesforce Connector をこのロガーの後に追加します。ポーリングの出力が Salesforce アカウントにアップロードされます。
        
        ```xml
        <sfdc:create config-ref="Salesforce" type="Contact" doc:name="Salesforce">
            <sfdc:objects ref="#[payload]"/>
        </sfdc:create>
        ```
        
        <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">要素</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>sfdc:create</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>指定された Salesforce アカウントで取引先責任者エントリを作成します。</p>
</div></div></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">属性</th>
<th class="tableblock halign-left valign-top">Values (値)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>config-ref</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Salesforce</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>type (型)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Contact (連絡先)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>doc:name</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Salesforce</p>
</div></div></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">子要素</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>sfdc:objects</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>作成されたオブジェクトの構造を定義します。</p>
</div></div></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">属性</th>
<th class="tableblock halign-left valign-top">Values (値)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ref (参照)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload]</code>​</p>
</div></div></td>
</tr>
</tbody>
</table>
    8. 別のロガーを Salesforce Connector の後に追加し、操作が成功したことを確認します。
        
        ```xml
        <logger message="#[payload.toString()]" level="INFO" doc:name="Logger"/>
        ```
        
        <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">要素</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Logger</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージを Mule コンソールにログ記録します。</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">属性</th>
<th class="tableblock halign-left valign-top">Value (値)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">message (メッセージ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload.toString()]</code>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">level (レベル)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Info (情報)</p></td>
</tr>
</tbody>
</table>
    9. 最初のロガーと Salesforce Connector の間に DataWeave コンポーネントを追加します。Siebel によって返されるデータ構造から Salesforce で必要となるデータ構造に項目がマップされます。
        
        ```xml
        <data-mapper:transform doc:name="DataWeave"/>
        ```
    10. DataWeave を正しく設定するには Studio ビジュアルエディターに切り替えます。その項目を編集するには DataWeave アイコンをクリックします。
        
        <table><tbody><tr><td class="icon"><i class="fa icon-tip" title="Tip"></i></td><td class="content">すでに両方のコネクタを適切に設定している場合、DataWeave で実行する必要があるマッピングが自動的に提案される必要があります。</td></tr></tbody></table>
        
        入力:
        
        <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">属性</th>
<th class="tableblock halign-left valign-top">Value (値)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Connector (コネクタ)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Connector (コネクタ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Oracle_Siebel_Business_Object</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">query-business-components</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Object (オブジェクト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">List&lt;Contact.Contact&gt;</p></td>
</tr>
</tbody>
</table>
        
        出力:
        
        <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">属性</th>
<th class="tableblock halign-left valign-top">Value (値)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Connector (コネクタ)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Connector (コネクタ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">create (作成)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Object (オブジェクト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">List&lt;Contact&gt;</p></td>
</tr>
</tbody>
</table>
    11. \[Create mapping for DataWeave (DataWeave のマッピングを作成)\] をクリックして両方のデータ構造間のマッピングを作成します。
    12. 一部の項目では、Salesforce での名前が Siebel での名前と一致しません。これらは手動で設定する必要があります。
        
        <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Siebel での名前</th>
<th class="tableblock halign-left valign-top">Salesforce での名前</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Email_Address</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Email (メール)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">First_Name</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">FirstName</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Last_Name</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">LastName</p></td>
</tr>
</tbody>
</table>
        
        これらをリンクする方法は次の 2 つです。
        
        1. DataLoader のグラフィカルビューの両方の列で項目を探し、単純に一方から他方にドラッグアンドドロップします。
            
            この方法は通常は最も簡単ですが、項目数が多い場合、目的の項目を見つけるのが難しくなる場合があります。項目リストの上にある検索ボックスを使用すればこれらの項目をすばやく見つけることができます。
        2. DataLoader のスクリプトビューを入力し、次のコード行を元の内容の下に貼り付けます。
            
            ```text
            output.Email = input.Email_Address;
            output.FirstName = input.First_Name;
            output.LastName = input.Last_Name;
            ```
            
            コード全文は次のようになります。
            
            ```text
            //MEL
            //START -> DO NOT REMOVE
            output.__id = input.__id;
            //END -> DO NOT REMOVE
            output.Department = input.Department;
            output.Email = input.Email_Address;
            output.First_Name = input.First_Name;
            output.LastName = input.Last_Name;
            ```
    13. プロジェクトを保存し、Mule アプリケーションとして実行します。

## [](#クエリ結果の絞り込み)クエリ結果の絞り込み

Siebel インテグレーションオブジェクトを使用してクエリを実行する場合、 [Siebel クエリメソッド](http://docs.oracle.com/cd/E14004_01/books/EAI2/EAI2_UseEAIAdapt5.html)​の結果を絞り込む方法にはいくつかのオプションがあります。

1 つの方法としては、クエリに対する入力として与えられているプロパティセットを変更し、Siebel 式を使用して検索条件を入力する項目の値を変更して、結果を絞り込みます。

もう 1 つの方法は、絞り込むビジネスオブジェクトの「searchspec」項目を使用する方法です。レコードが正しく絞り込まれるように、searchspec 項目と一緒に他のビジネスオブジェクト項目を使用する必要はありません。

## [](#接続プールの管理)接続プールの管理

コネクタのプーリングプロファイルを手動で定義するには、コネクタの適切なグローバル要素の \[Pooling Profile (プーリングプロファイル)\] タブにアクセスします。

プーリングの背景情報は、​[「Tuning Performance (パフォーマンスのチューニング)」](#3.9@mule-runtime::tuning-performance.adoc)​を参照してください。

## [](#コードの例)コードの例

Anypoint Studio でユースケースのコード例が機能するように、Siebel アカウントと Salesforce アカウントの両方のログイン情報を指定する必要があります。コードで変数をそれらの値に置き換えるか、src/main/properties フォルダーに mule.properties という名前のファイルを追加して各変数の値を指定できます。

```xml
<?xml version="1.0" encoding="UTF-8"?>

<mule xmlns:context="http://www.springframework.org/schema/context"
	xmlns:dw="http://www.mulesoft.org/schema/mule/ee/dw"
	xmlns:siebel="http://www.mulesoft.org/schema/mule/siebel" xmlns:http="http://www.mulesoft.org/schema/mule/http" xmlns:data-mapper="http://www.mulesoft.org/schema/mule/ee/data-mapper" xmlns="http://www.mulesoft.org/schema/mule/core" xmlns:doc="http://www.mulesoft.org/schema/mule/documentation"
	xmlns:spring="http://www.springframework.org/schema/beans"
	xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
	xsi:schemaLocation="
http://www.springframework.org/schema/context http://www.springframework.org/schema/context/spring-context-current.xsd http://www.mulesoft.org/schema/mule/ee/dw http://www.mulesoft.org/schema/mule/ee/dw/current/dw.xsd
http://www.springframework.org/schema/beans http://www.springframework.org/schema/beans/spring-beans-current.xsd
http://www.mulesoft.org/schema/mule/core http://www.mulesoft.org/schema/mule/core/current/mule.xsd
http://www.mulesoft.org/schema/mule/http http://www.mulesoft.org/schema/mule/http/current/mule-http.xsd
http://www.mulesoft.org/schema/mule/siebel http://www.mulesoft.org/schema/mule/siebel/current/mule-siebel.xsd
http://www.mulesoft.org/schema/mule/ee/data-mapper http://www.mulesoft.org/schema/mule/ee/data-mapper/current/mule-data-mapper.xsd">

   <siebel:config name="Oracle_Siebel_Business_Object" user="${siebel.user}" password="${siebel.password}" server="${siebel.server}" serverName="${siebel.servername}" objectManager="${siebel.mgr}" dataSenseFilterQueryBusComp="[Name] = 'Action' OR [Name] = 'Contact'" dataSenseFilterQueryBusObjects="[Name] = 'Action' OR [Name] = 'Contact'" doc:name="oracle siebel business objects">
        <siebel:connection-pooling-profile initialisationPolicy="INITIALISE_ONE" exhaustedAction="WHEN_EXHAUSTED_GROW"/>
    </siebel:config>
    <context:property-placeholder location="mule.properties"/>
    <flow name="siebel2salesforce" >
        <poll doc:name="Poll">
            <fixed-frequency-scheduler frequency="60000"/>
            <watermark variable="lastUpdate" default-expression="#[new org.joda.time.DateTime().withZone(org.joda.time.DateTimeZone.forID(&quot;PST8PDT&quot;)).minusSeconds(5).toString(&quot;MM/dd/yyyy HH:mm:ss&quot;)]" update-expression="#[new org.joda.time.DateTime().withZone(org.joda.time.DateTimeZone.forID(&quot;PST8PDT&quot;)).minusSeconds(5).toString(&quot;MM/dd/yyyy HH:mm:ss&quot;)]"/>
            <siebel:query-business-components config-ref="Oracle_Siebel_Business_Object" businessObjectComponentType="Contact.Contact" searchExpression="[Last Update - SDQ] &gt; '#[flowVars.lastUpdate]'" doc:name="oracle siebel business objects">
                <siebel:fields-to-retrieve>
                    <siebel:fields-to-retrieve>Last Name</siebel:fields-to-retrieve>
                    <siebel:fields-to-retrieve>Email Address</siebel:fields-to-retrieve>
                    <siebel:fields-to-retrieve>First Name</siebel:fields-to-retrieve>
                    <siebel:fields-to-retrieve>Primary Organization</siebel:fields-to-retrieve>
                    <siebel:fields-to-retrieve>Personal Contact</siebel:fields-to-retrieve>
                    <siebel:fields-to-retrieve>Employee Number</siebel:fields-to-retrieve>
                    <siebel:fields-to-retrieve>Account Integration Id</siebel:fields-to-retrieve>
                </siebel:fields-to-retrieve>
            </siebel:query-business-components>
        </poll>
        <logger message="Polling from Siebel #[payload]" level="INFO" doc:name="Logger"/>
        <dw:transform-message doc:name="Transform Message">
            <dw:set-payload><![CDATA[%dw 1.0
%output application/java
---
{
  "SiebelMessage":payload.SiebelMessage
}]]></dw:set-payload>
        </dw:transform-message>

        <sfdc:create config-ref="Salesforce" type="Contact" doc:name="Salesforce">
            <sfdc:objects ref="#[payload]"/>
        </sfdc:create>
        <logger message="#[payload.toString()]" level="INFO" doc:name="Logger"/>
    </flow>
</mule>
```

## [](#関連情報)関連情報

- [Exchange の Siebel Connector](https://www.anypoint.mulesoft.com/exchange/org.mule.modules/mule-module-siebel-businessobject)
- [Mule トランスフォーマー](#3.9@mule-runtime::mule-transformers.adoc)​を使用する方法を学習します。