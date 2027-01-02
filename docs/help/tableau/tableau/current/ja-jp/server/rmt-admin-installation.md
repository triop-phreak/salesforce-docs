---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8698a61c63c903d86340874373189d1c9136a5c2baacc7269b75cbee74eaab64
title: Resource Monitoring Tool のインストール
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/rmt-admin-installation.md
canonical_url: https://help.tableau.com/current/server/ja-jp/rmt-admin-installation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cae41135b352dca78579307352836b915567283a51e432c844e3754d4ba20891
description: Install the Tableau Resource Monitoring Tool RMT Server and Agent.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Tableau Resource Monitoring Tool のインストール

Tableau Resource Monitoring Tool には、RMT サーバーとエージェントという 2 つのコンポーネントがあります。

Resource Monitoring Tool の必須コンポーネントと RMT サーバーは、必要なリソースを確保し、他のプログラムやソフトウェアとの間でマシン リソースの競合がないことを保証するため、専用のハードウェアにインストールする必要があります。これらは、例外的な場合 (たとえば、本番以外の環境での限られたデモ目的の場合) を除いて Tableau Server PC にはインストールしないでください。

エージェントは、監視する必要がある Tableau Server のすべてのノードにインストールされます。

Resource Monitoring Tool をインストールするためのインストーラーは [Advanced Management のダウンロード サイト](https://www.tableau.com/ja-jp/support/releases/server-management)にあります。**Tabrmt** で始まるファイルをすべてダウンロードします。

当社の企業価値である「平等」に合致させるため、包括的ではない用語を可能な限り変更しました。場面に応じて用語を変更すると重大な影響につながる可能性があるため、既存の用語を維持します。そのため、CLI コマンドとオプション、インストール フォルダー、構成ファイル、その他のインスタンスには、これらの用語が引き続き使用されます。詳細については、[「Tableau ヘルプについて」](https://help.tableau.com/current/tableau/ja-jp/about-tableau-help.htm)を参照してください。

## インストールのバージョン履歴

このセクションでは、インストール プロセスに関する重要な変更点を取り上げます。このセクションをよく読み、現在のバージョンとアップグレード先のバージョンの変更内容を理解してください。

- バージョン **2025.3.4** 以降、Windows インストーラーの更新により、ワークフローが若干変更されました。表示されるダイアログの表現は以前のバージョンと若干異なる場合があり、既定以外のインストール場所は、\[ようこそ\] ダイアログから \[Options\] をクリックして構成できます。
- バージョン **2022.3** 以降、Resource Monitoring Tool で使用する RabbitMQ メッセージング サービスと PostgreSQL データベースをクラウド プラットフォームで構成するオプションを利用できます。現在、RabbitMQ には AWS AMQ、PostgreSQL データベースには Amazon RDS がサポートされています。今回の追加により、リポジトリとメッセージ キュー サービスを RMT サーバーとともに同じマシンにインストールするか、AWS プラットフォームに個別にインストールするかを選択できるようになりました。
- バージョン **2020.4** 以降、Resource Monitoring Tool を Linux マシンにインストールできるようになりました。以前は、Resource Monitoring Tool インストールのみが Windows マシンでのみサポートされていました。

## Resource Monitoring Tool をインストールする前に

- 次の要件と手順を確認してください。
    - [Tableau Resource Monitoring Tool の最小ハードウェア要件と推奨事項](https://help.tableau.com/current/server/ja-jp/rmt-min-hardware-req.htm)
    - [インストール前チェックリスト - Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/ja-jp/rmt-install-checklist.htm)
    - 次の OS に対応しています。
        - Windows Server 2022 (バージョン 2023.3.1 以降)
        - Windows Server 2016
        - Windows Server 2019
- 監視対象の Tableau Server インストールが Advanced Management ライセンスでライセンスされていることを確認します。Resource Monitoring Tool を使用するには、有効な Advanced Management ライセンスが必要です。
- Tableau Server のログのサイズを確認します。エージェントをインストールして構成すると、Resource Monitoring Tool は Tableau Server ログの関連する履歴データを処理し、データを表示します。履歴ログ データが大量の場合は、情報処理にしばらく時間がかかる場合があるため、Server で新しいイベントを処理するのに遅延が発生する場合があります。
    
    遅延が懸念となり、履歴情報がなくても問題ない場合には、以下の手順で既存ファイルをクリーン アップできます。
    
    - [不必要なファイルの削除](https://help.tableau.com/current/server/ja-jp/maintenance_cleanup.htm) を選択し、ログ ファイルを削除する前に [ログ ファイルのスナップショット (ログのアーカイブ)](https://help.tableau.com/current/server/ja-jp/logs_archive.htm) を検討します。
    
    **注:** CPU 使用率やメモリ使用量などのパフォーマンス データは履歴ログ データを使用して収集されず、エージェントのインストールと構成が完了した後に収集されるため、履歴データをクリーン アップしてもパフォーマンス データへの影響はありません。
- 読み取り専用の組み込みユーザーを Tableau Server リポジトリに対して有効にします。このユーザーは Resource Monitoring Tool エージェントのインストール時に使用します。**これは、バージョン 2022.3 以降必須となります。**詳細については、[Tableau Server リポジトリでデータを収集する](https://help.tableau.com/current/server/ja-jp/perf_collect_server_repo.htm#enable-access-to-the-tableau-server-repository)を参照してください。
- リポジトリとメッセージ キュー サービスを Resource Monitoring Tool. の外部に構成するかどうかを決定します。

### セットアップ アーキテクチャ

Resource Monitoring Tool セットアップの概要。この図は、RMT サーバーによって監視されている 2 つの Tableau Server クラスターを示しています。

![運用と開発/テストの両方におけるマスター サーバーと Tableau サーバー クラスターの関係を示す図。](/tableau/current/ja-jp/server/ja-jp/Img/rmt-setup-architecture.png)

RMT サーバーおよびエージェントにインストールされた Resource Monitoring Tool コンポーネントの詳細ビュー。

![Tableau Resource Monitoring Tool のプログラムと依存関係を示す図。](/tableau/current/ja-jp/server/ja-jp/Img/rmt-setup-architecture-details.png)

## インストールの概要

RMT サーバーは、どちらのオペレーティング システムにもインストールでき、エージェントがインストールされているオペレーティング システムに依存しません。つまり、RMT サーバーとエージェントを異なるオペレーティング システムにインストールできます。

ただし、エージェントは Tableau Server クラスター ノードにインストールされるため、エージェントのオペレーティング システムの選択は、Tableau Server インストールに依存します。

同じ Resource Monitoring Tool を使用して、複数の Tableau Server クラスターを監視できます。各 Tableau クラスターは個別の環境として設定する必要があります。

### 外部構成

リポジトリとメッセージ キュー サービスは、いずれも AWS プラットフォーム上で RMT サーバーの外部でホストすることができます。リポジトリのホスティングには AWS RDS インスタンスを、メッセージ キューには AWS AMQ を使用します。構成、手順、その他詳細については、次を参照してください。

- [Tableau Resource Monitoring Tool の外部リポジトリ](https://help.tableau.com/current/server/ja-jp/rmt-external-repo.htm)
- [Tableau Resource Monitoring Tool の外部メッセージ キュー サービス (RabbitMQ)](https://help.tableau.com/current/server/ja-jp/rmt-external-messagequeue.htm)

### Windows でのインストール

Web インターフェイスまたはコマンド ラインを使用して、RMT サーバーとエージェントをインストールできます。

Resource Monitoring Tool をインストールする手順は次のとおりです。

1. [Web インターフェイスを使用](https://help.tableau.com/current/server/ja-jp/rmt-admin-master-install.htm)するか、[コマンド ラインを使用](https://help.tableau.com/current/server/ja-jp/rmt-admin-master-install-cli.htm)して RMT サーバーをインストールします。
    
    Resource Monitoring Tool のインストーラーを起動すると、Resource Monitoring Tool を実行するために必要な特定のプログラムが最初にインストールされます。インストールされるプログラムには、RabbitMQ、Erlang、専用の PostgreSQL データベースが含まれます。その後、RMT サーバーのインストールに進みます。
2. [Web インターフェイスを使用](https://help.tableau.com/current/server/ja-jp/rmt-admin-agent-install.htm)するか、[コマンド ラインを使用](https://help.tableau.com/current/server/ja-jp/rmt-admin-agent-install-cli.htm)してエージェントをインストールします。
    
    エージェントは、すべての Tableau Server ノードにインストールします。エージェントは、Tableau Server の使用状況とパフォーマンスに関する情報をレポート作成用に RMT サーバーに送信します。

### ウイルス対策

ウイルス対策ソフトウェアのスキャンから [Tableau Resource Monitoring Tool ログ ファイル](https://help.tableau.com/current/server/ja-jp/rmt-admin-logs.htm)を除外することをお勧めします。これにより、Resource Monitoring Tool でログ ファイルへの書き込みが行われたときの競合を回避してパフォーマンスを向上させることができます。

### HTTPS

ベスト プラクティスとして、機密情報やユーザー認証資格情報を保護するために HTTPS を使用することをお勧めします。

サーバー構成で**必要な HTTPS** 設定は、ユーザーと RMT サーバーとの間の通信に使用されます。エージェントを登録するときにも使用します。エージェントと RMT サーバーの間でデータを収集する定期的なエージェント通信は、Rabbit MQ を介して行われます。

既定では、自己署名証明書を使用して RMT サーバーをインストールし、エージェント登録時の通信を含む HTTPS 通信にその証明書を使用します。独自の証明書を使用して、自己署名証明書と置き換えることもできます。その置き換えは、RMT サーバーのインストール時に \[サーバの設定\] ページで行うか、インストールが完了した後に行うことができます。次のセクションでは、要件について説明します。

#### SSL 証明書のモードと要件

Resource Monitoring Tool では、SSL 証明書を使用する 3 つのモードがサポートされています。

- **既定:** このモードでは、インストーラーによって提供される既定の自己署名証明書が使用されます。
- **ストア:** このモードでは、Windows 証明書ストアにある証明書のサムプリントを入力することができます。
- **ローカル:** このモードでは、`<installation directory>\config` フォルダーにファイルベースの証明書を指定できます。既定では、これは `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\config` です。

独自の証明書を使用する場合、**\[ローカル\]** または **\[ストア\]**.のいずれかを選択できます。

- **\[ローカル\]** を選択する場合は、証明書、認証局、プライベート キーがグループ化されたファイルまたは単一のファイルで利用可能である必要があります。
- **\[ストア\]** を選択する場合は、証明書とサムプリントをあらかじめ保存しておき、インストール時に参照することができます。証明書とプライベート キーはまとめてパッケージ化して、親指の指紋認証により参照できるようにする必要があります。パッケージ化された証明書は、.NET の要件で定義されている特定の場所 (Microsoft の[この](https://docs.microsoft.com/en-us/dotnet/api/system.security.cryptography.x509certificates.storename?view=netcore-3.1) Web サイトに記載されています) に保存する必要があります。証明書をマシンにインポートしたら、この証明書を使用して HTTPS を構成できます。

証明書の次のガイドラインと要件に従ってください。

- 適切なドメインの HTTPS 証明書 (X.509 など) が必要です。これは、ローカルのセキュリティ ポリシーと証明書の要件によって異なります。たとえば、Resource Monitoring Tool で CName または SSL パススルー プロキシを使用している場合は、SAN 証明書を使用する必要がある場合があります。複数のサブドメインの場合は、ワイルドカード証明書がサポートされています。
- Resource Monitoring Tool では、PKCS＃12 および PEM 形式のみがサポートされています。
- Resource Monitoring Tool Web サーバーには、証明書、プライベート キー、およびオプションで信頼チェーンが必要です。
    
    プライベート キーは RSA または DSA のいずれかです。
    
    これらは、単一のファイルまたはグループ化されたファイルで提供できます。
    
    - 単一のファイルの例:
        - PKCS #12:.pfx または.p12 ファイル拡張子を持つ単一のファイル。
        - PEM: .pem 拡張子を持つ単一のファイルに、PEM でエンコードされた証明書 + プライベート キー (およびオプションでルート CA にチェーンする中間 Ca)。ファイル内のアイテムは、特定の順序にする必要はありません。
    - グループ化されたファイルの例:
        - .crt または .cer file ファイルに PEM でエンコードされた証明書 +
        - .key ファイルに PEM でエンコードされたプライベート キー、+ (オプションで)
        - 1 つ以上の .ca ファイルに PEM でエンコードされた認証局

### ファイルとディレクトリの既定の場所:

#### RMT サーバー:

- インストール ディレクトリ: `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master`
- 構成ファイル: `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\config.json`
- ログ ディレクトリ: `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\logs`

#### エージェント:

- インストール ディレクトリ: `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\agent`
- ログ ディレクトリ: `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\agent\logs`

## 実行可能なユーザー

Resource Monitoring Tool をインストールするには、次のものがすべて必要です。

- Resource Monitoring Tool をインストールするマシンでの管理者パーミッション。
- Tableau Server の管理者サイト ロール
- Resource Monitoring Tool 管理者アカウント。

## 次のステップ

RMT サーバーのインストール:

- [Web インターフェイスを使用](https://help.tableau.com/current/server/ja-jp/rmt-admin-master-install.htm)
- [コマンド ラインを使用](https://help.tableau.com/current/server/ja-jp/rmt-admin-master-install-cli.htm)

## このセクションの他の記事