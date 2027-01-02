---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 431402291c06a5e31d47df2637aa0895a96fb1367fc272ed85f32ca5d32bcf84
title: Data Connect のセキュリティ
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/data_connect_security.md
canonical_url: https://help.tableau.com/current/online/ja-jp/data_connect_security.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 44163071bc85b31e0509657de6dfc6dfcf6fbde12b9f758c71fa80957edd2b39
description: Understand Data Connect security architecture, layers, and authentication.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Data Connect のセキュリティ

2025 年 9 月の時点で、新しい展開で Tableau Data Connect を利用することができなくなりました。既存のお客様は、Data Connect 展開を [プライベート接続](https://help.tableau.com/current/online/ja-jp/private_connect_migrate_from_bridge.htm)または [Tableau Bridge](https://help.tableau.com/current/online/ja-jp/data_fresh_sync_section.htm)に移行することをお勧めします。Data Connect は今後廃止される予定です。

Data Connect は責任共有モデルでとして機能します。このモデルでは、ユーザーが物理または仮想コンピューティング リソースを提供し、Tableau がそれらのリソース上で Data Connect Kubernetes クラスターをホストおよび管理します。Tableau は、Kubernetes クラスターをリモートで管理、監視、メンテナンスすることで、管理のオーバーヘッドを削減します。Tableau では、継続的な可用性を実現するための修復アクションを実行できるため、トラフィックと接続ステータスを監視する必要がなくなります。さらに、Data Connect を使用すれば、遅延を減らして、ネットワークの混雑を軽減するために、パフォーマンス要件に最適なデータ センター、エッジの場所、環境を決定することができます。このモデルでは、Tableau が Data Connect サービスを安全に運用する責任を負い、ユーザーはインフラストラクチャとネットワーク レイヤーを管理する責任を負います。

![Data Connect 環境のさまざまなコンポーネントと、それらのコンポーネントを管理する責任。](/tableau/current/ja-jp/online/ja-jp/Img/data_connect-security_894x611.png)

## セキュリティ設計

Data Connect は以下のセキュリティ設計を適用しています。

- Data Connect サービスはコントロール プレーン サービスであり、データにはアクセスできません。Data Connect サービスの基盤となるコンポーネントは Tableau Bridge です。
- データ転送を安全かつ円滑に行うために、Data Connect は Tableau Bridge を使用します。Tableau Bridge は、安全な Web ソケットを活用して Tableau Cloud との永続的な接続を確立します。
- Data Connect サービスでは、データベースの認証資格情報やデータベース アクセスなどの通信はありません。データベースの認証資格情報は Tableau Cloud に安全に保存され、更新を実行するために選択された Tableau Bridge クライアントに渡されます。
- すべての通信はファイアウォールの内部で開始されるため、例外を管理するための明示的な受信ファイアウォール ルールを追加する必要はありません。

とくに、Bridge クライアントは、データにアクセスし、Tableau Cloud との安全な Web ソケット接続を確立する役割を担っています。「[Bridge のセキュリティ](https://help.tableau.com/current/online/ja-jp/to_bridge_security.htm)」を参照してください。

## アーキテクチャ

![](/tableau/current/ja-jp/online/ja-jp/Img/data_connect_setup_579x566.png)

1. Tableau Cloud は Kubernetes オーケストレーション サービスと通信して、Kubernetes オーケストレーションを展開、監視、管理します。
2. Data Connect を開始すると、ポート 443 を介してオーケストレーション プロバイダー サービスとの安全な接続が確立されます。
3. サービスが構成されると、Kubernetes クラスターは Bridge クライアントを使用して コンテナを展開します。これらの Bridge クライアントは、Tableau ワークロードの実行を担当します。
4. Tableau Cloud ユーザーは Tableau Cloud にサインインして、Data Connect サービスとやり取りします。
5. Bridge クライアントはセットアップ時に、HTTPS を使用して、Tableau Cloud との接続を開始します。接続が成功すると、Bridge クライアントは、WebSocket (wss://) 接続を使用して、Tableau Cloud 環境との安全な双方向通信を開始します。
6. Tableau Cloud から開始されたクエリは、エンド ユーザーの分析をサポートするために、データベースに対して実行されます。

## セキュリティのレイヤー

Data Connect ソリューションには 3 つのレイヤーがあります。インフラストラクチャにインストールされる_アプリケーション_、アプリケーションの展開と管理に使用される_オーケストレーション_ レイヤー、および支援ネットワークとハードウェアの_インフラストラクチャ_。

- アプリケーション レイヤー: データベース認証、Tableau Cloud へのデータ送信、ネットワークの考慮事項については、「[Bridge のセキュリティ](https://help.tableau.com/current/online/ja-jp/to_bridge_security.htm)」を参照してください。
- オーケストレーション レイヤー: 以下の「[コンテナ オーケストレーション](#orchestration)」のセクションを参照してください。
- インフラストラクチャ レイヤー: Data Connect の共有責任モデルでは、インフラストラクチャ自体のセキュリティはお客様の責任となります。Data Connect オーケストレーション レイヤーとインフラストラクチャとの通信に関するセキュリティの詳細は、以下のセクションで説明します。

## サービス構成

Data Connect の設定中は、ネットワーク内からサービスを設定して、開始する責任はお客様にあります。このプロセスにより、適切なアクセス レベルが提供され、Tableau Cloud サイトと統合するデータ アクセス ノードが指定されます。Data Connect のサービス設定の詳細については、[ステップ 1: クラスターを設定する](https://help.tableau.com/current/online/ja-jp/data_connect_setup.htm#setup-cluster)を参照してください。

Data Connect ソリューションの初期化時に、次の処理が行われます。

- Data Connect ノードの正常性が検証されます。
- ポート 443 を介してオーケストレーション プロバイダー サービスとの安全な接続が確立されます。
- Kubernetes 運用ソフトウェアがダウンロードされ、コンピューターにインストールされます。このソフトウェアにより、Tableau が Data Connect をリモートで展開および管理できるようになります。
- サービスの正常性を維持するため、Data Connect ノードの情報は安全な接続を介してクエリされます。

データがオーケストレーション接続を介して転送されることはありません。

## Tableau Cloud に関するコミュニケーション

インフラストラクチャから Tableau Cloud へのすべての通信は、ファイアウォールの内部で開始されます。例外を追加して管理する必要はありません。

Data Connect の通信とインフラストラクチャの構成の詳細については、「[ネットワーク仕様](https://help.tableau.com/current/online/ja-jp/data_connect_get_started.htm#Networki)」を参照してください。

## Tableau Cloud 認証

Data Connect は、Tableau Bridge から Tableau Cloud への接続を保護するために使用される認証トークンを作成します。これらのトークンはサイト固有であり、関連付けられている Bridge クライアントのプールによって使用されます。トークンは、Data Connect によって管理される、クラスターの [Kubernetes シークレット](http://kubernetes.io/docs/concepts/configuration/secret/) に保存されます。そのクラスターに展開されている Bridge クライアントは、これらのトークンにアクセスして Tableau Cloud にログインしますが、トークンはクライアントに保存されません。

Data Connect サービスを円滑に実行し続けるために、Data Connect を使用するすべてのサイトのサイト管理者は、Tableau Cloud で 90 日ごとにプールのトークンを更新する必要があります。トークンが更新されないと、そのプール内の Bridge クライアントは Tableau Cloud サイトへの認証を行えなくなり、そのプールを使用するジョブは失敗します。

## データベース認証

認証の詳細については、「[Bridge のセキュリティ](https://help.tableau.com/current/online/ja-jp/to_bridge_security.htm)」を参照してください。

データベース認証のコンテキストでは、Data Connect は Bridge 更新スケジュールのみをサポートし、Bridge レガシー スケジュールはサポートしないことを理解することが重要です。

## コンテナ オーケストレーション

オーケストレーション レイヤーは制御レイヤーとしてのみ機能し、データ レイヤーにはアクセスできないため、顧客データとの対話はありません。Data Connect でデータ レイヤーと対話するのは、インフラにインストールされたアプリケーションだけです。このアプリケーションは Bridge クライアントです。

## セキュリティに関するよくある質問

### コンテナにはどのようなコードがプロビジョニングされますか?

Kubernetes 運用に必要なソフトウェア (kops) に加えて、コンテナで使用する Tableau Bridge for Linux が導入されています。ベース イメージを作成するときに、データベース ドライバーをプロビジョニングする必要があります。

### Data Connect によって展開されたソフトウェアで検出された脆弱性はどのように管理できますか?

Data Connect によって展開されるすべてのソフトウェアをベース イメージを通じて提供します。展開されたソフトウェアを変更するには、新しいベース イメージを提供します。その後、そのイメージはそのプール内のすべての Data Connect ノードに展開されます。

### Data Connect にはどのようなレベルのコンピューター アクセスが必要ですか?

Data Connect には、インフラストラクチャへの管理者レベルのアクセスが必要です。このアクセスにより、Tableau はサービスを更新および保守できるようになります。