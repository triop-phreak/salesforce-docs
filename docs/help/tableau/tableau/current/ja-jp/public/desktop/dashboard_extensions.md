---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2ccf6489c2a406782735a7407e7d0daa18d55d18547b1627bde0774254a77523
title: ダッシュボードの拡張機能の使用
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/dashboard_extensions.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/dashboard_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e06417d23034dc98fc8378c3ffafc3ee85217866f61611240bc9a181ac6bd142
description: Add and configure dashboard extensions to expand dashboards with third-party web applications.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# ダッシュボードの拡張機能の使用

拡張により、固有の機能をダッシュボードに追加したり、Tableau 以外のアプリケーションに直接統合できます。拡張の追加は簡単です。他のダッシュボード オブジェクトと同じようにダッシュボードのレイアウトに組み込みます。

拡張によりダッシュボードの機能は、サードパーティー開発者により作成された Web アプリケーションで改善しました。開発者が独自の拡張機能を作成したい場合は、GitHub のドキュメンテーション[「Tableau 拡張機能 API」](https://tableau.github.io/extensions-api/)を参照してください。

**注**: Tableau 管理者は、[Tableau Desktop](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_setting_changes.htm#dashboard_extensions)、[Tableau Server](https://help.tableau.com/current/server/ja-jp/dashboard_extensions_server.htm)、および [Tableau Cloud](https://help.tableau.com/current/online/ja-jp/dashboard_extensions_server.htm) のダッシュボードの拡張機能をオフにすることができます。

## 拡張機能をダッシュボードに追加する

1. Tableau ワークブックで、ダッシュボード シートを開きます。
2. \[オブジェクト\] セクションから、 \[拡張機能\] をダッシュボードにドラッグします。
    
    ![ダッシュボードに拡張機能を追加する方法を示した矢印。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/dashboard_extension_add.png)
3. \[Add an Extension (拡張機能の追加)\] ダイアログ ボックスで、次のいずれかを実行します。
    
    - 拡張機能を検索して選択します。
    - \[Access Local Extensions (ローカルの拡張機能にアクセス)\] をクリックして、先ほどダウンロードした .trex ファイルを開きます。
4. プロンプトが表示されたら、ワークブックにあるデータへのダッシュボードの拡張機能のアクセスを許可または拒否します。詳細については、[データ セキュリティ、Tableau の信頼できる拡張機能、ネットワーク対応拡張機能](#Data)を参照してください。
    
    アクセスを許可する場合は、画面上の指示に従って拡張機能を設定します。
    
    **注:** Tableau Server または Tableau Cloud を使用している場合、拡張機能オブジェクトは、印刷物、PDF、およびダッシュボードの画像 (登録メールの画像を含む) で空白表示されます。

### ダッシュボードの拡張機能の構成

機能をカスタマイズできる構成オプションを提供するダッシュボードの拡張機能もあります。

1. 拡張機能をダッシュボードで選択し、右上隅のドロップダウンメニューから\[構成\]をクリックします。
2. 画面上の指示に従って拡張機能を構成します。
    
    ![ダッシュボードで拡張機能を設定するためのコンテキスト メニュー。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/dashboard_extension_configure.png)

### ダッシュボードの拡張機能の再読み込み

ダッシュボードの拡張機能が応答しなくなったら、再読み込みする必要があります。これは、ブラウザーでWeb ページを更新するのと似ています。

1. 拡張機能をダッシュボードで選択し、右上隅のドロップダウンメニューから\[再読み込み\]をクリックします。
    
    ダッシュボードの拡張機能が更新され、その元々の状態に設定されます。
2. 拡張機能を再読み込みしても使用できる状態に復元できない場合は、ダッシュボードから削除して再度追加してみてください。

## データ セキュリティ、Tableau の信頼できる拡張機能、ネットワーク対応拡張機能

拡張機能は、次の 2 つの標準形式で提供される Web アプリケーションです。

- _Tableau Trusted 拡張機能_は、厳密に審査され、Tableau が管理するホスト上で展開されます。これらには、Tableau が開発および管理する拡張機能、Tableau Exchange パートナーが作成し、Tableau の拡張機能審査およびホスト サービスを通じて展開される拡張機能、および従来のサンドボックス拡張機能ホスト内の拡張機能が含まれます。
- _ネットワーク対応拡張機能_は、サードパーティーのホストに展開されています。これらの拡張機能を使用すると、開発者は Tableau を介さずに拡張機能の配信を管理できます。これらには、より優れた本番環境サポートを提供するためにパートナーが直接管理する拡張機能、ローカル ネットワーク内でホストおよび展開される拡張機能、および Tableau 外部のサードパーティー サービスとの通信を必要とする拡張機能が含まれます。

ネットワーク対応拡張機能を追加する前に、機能をホストする Web サイトが信頼できるサイトであることを確認します。

既定では、拡張機能は HTTPS プロトコルを使用します。これにより、データの送受信用の暗号化チャネルが保証され、ある程度のプライバシーとセキュリティが保証されます。ダッシュボードの拡張機能を使用する際のデータ セキュリティの詳細については、「[拡張機能のセキュリティ - 展開に関するベスト プラクティス](https://help.tableau.com/current/server/ja-jp/security_extensions.htm)」を参照してください。

### ネットワーク対応拡張機能の許可または拒否

既定では、ネットワーク対応拡張機能を実行するには、パーミッションを要求する必要があります。このパーミッション ダイアログには、ホスト元のサードパーティー サーバーと、拡張機能に必要なデータ アクセス レベルに関する情報が表示されます。拡張機能の実行を許可する前に、この情報を確認することをお勧めします。

拡張機能は、通常、ビュー内の表示データにアクセスします。拡張機能が「フル データ アクセス」を要求する際に、ワークブック内のより深いデータへのアクセスを要求することがあります。これには、参照元データへのフル アクセス、データ ソースのテーブル名とフィールド名、データ ソース接続に関する情報が含まれます。ワークブックで拡張機能の実行を許可する前に、拡張機能のパーミッション ダイアログで宣言された情報を確認し、拡張機能の実行とこのデータへのアクセスを許可するか拒否するかを決定する必要があります。

フルデータ アクセスを必要とするがアクセスが拒否されている拡張機能を含むダッシュボードを表示している場合は、拡張機能の代わりにメッセージが表示されます。拡張機能を信頼しこれを使用したい場合は、パーミッションをリセットして拡張機能の実行を許可します。

![ダッシュボード上の拡張機能のパーミッションをリセットするためのコンテキスト メニュー。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/dashboard_extension_reset_perms.png)

1. ダッシュボードで拡張機能を選択し、右上隅のドロップダウン メニューから \[パーミッションのリセット\] をクリックします。
2. \[許可\] をクリックして拡張機能を実効しデータにアクセスするか、または \[拒否\] をクリックして拡張機能の実行を防ぎます。

### Tableau Desktop で JavaScript が有効になっていることを確認する

ダッシュボードの拡張機能は JavaScript ライブラリである Tableau 拡張 APIライブラリを使用してデータを操作します。拡張機能を使用する場合は、ダッシュボードのセキュリティ設定で JavaScript が有効になっていることを確認します。

\[ヘルプ\]、\[設定とパフォーマンス\]、\[ダッシュボード Web 表示セキュリティの設定\]、\[JavaScript の有効化\] の順に選択します。

## 拡張機能が Tableau Cloud または Tableau Server で実行していることを確認する

拡張機能を、Tableau Desktop からパブリッシュするワークブックに追加したり、Tableau Cloud および Tableau Server の Web 作成モードに直接追加したりすることが可能です。Tableau 管理者は、拡張のサイトでの実行を可能にし、ネットワーク対応拡張を安全なリストに追加する必要があります。管理者は、テスト済みで信頼できる拡張だけを許容すべきです。

ダッシュボードの拡張機能を Tableau Cloud または Tableau Server で使用する場合は、管理者に[「ダッシュボードの拡張機能を Tableau Cloud で管理」](https://help.tableau.com/current/online/ja-jp/dashboard_extensions_server.htm)または[「ダッシュボードの拡張機能を Tableau Server で管理」](https://help.tableau.com/current/server/ja-jp/dashboard_extensions_server.htm)を参照するように指示します。

### 拡張機能にワークブックまたはビューにアクセスするパーミッションがあることを確認する

拡張機能を含むワークブックをパブリッシュする場合は、ビュー内の表示可能なデータに拡張機能がアクセスできることを確認してください。表示可能なデータは、サマリー データとも呼ばれます。Tableau Server または Tableau Cloud でこのアクセス権を付与するには、ワークブックまたはビューで \[サマリー データをダウンロード\] するパーミッションが許可されていることを確認します。拡張機能でデータがダウンロードされません。拡張機能には、ビュー内のデータを操作するためのパーミッションが必要です。

ワークブックをパブリッシュしたときにシートをタブとして表示するよう選択したかどうかに応じて、ワークブック レベルまたはビュー レベルのいずれかで \[サマリー データをダウンロード\] するパーミッションを設定します。シートがタブとして表示されない場合は、ビュー レベルでパーミッションを設定しています。

ワークブックまたはビューを Tableau Public にパブリッシュする場合、拡張機能には表示可能なデータへのアクセス権も必要です。パーミッションを付与するには、\[設定\] を開いて \[アクセスを許可\] を選択します。

### サンドボックス拡張機能でサポートされる Web ブラウザー

サンドボックス拡張機能は、Internet Explorer 11 を除くすべてのブラウザーでサポートされている [Tableau Server](https://www.tableau.com/ja-jp/products/techspecs#server) と [Tableau Cloud](https://www.tableau.com/ja-jp/products/techspecs#online) で実行されます。

### サンドボックス拡張機能でサポートされているバージョンの Tableau Server

サンドボックス拡張機能は、Tableau Server 2019.4 以降で使用できます。

## サードパーティーおよび Tableau パートナーが構築したダッシュボードの拡張機能についてのサポートを受ける

Tableau パートナーおよびサードパーティーの拡張機能は、Tableau では直接サポートされていません。ただし、サポートが必要な場合は、詳しい情報を確認できる方法がいくつかあります。

- Tableau Exchange の一部のパートナー ページには、**サポート**を直接受けることができるリンクが用意されています。
- Tableau Exchange の**開発者 Web サイトのリンク**から、コネクタの作成者に連絡できます。

拡張機能 API に関する質問については、[theDataDev Slack チャネル](https://tableau-datadev.slack.com/archives/CHJ9BHKG9)を通じて質問を共有してサポートを求めるか、拡張機能 API に関する[問題を GitHub から送信](https://github.com/tableau/extensions-api/issues)することをお勧めします。