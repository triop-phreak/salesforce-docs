---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1ad6fd3ee4b9e6b2c8ad0fa4dab6497c044644ef19c21fcd69231d55c1b1718f
title: Tableau Bridge の導入
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/blueprint/bp_tableau_bridge.md
canonical_url: https://help.tableau.com/current/blueprint/ja-jp/bp_tableau_bridge.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 195b5556316069e31094a0e67bb6be974b1d7842b342a59d075c544fffcb842a
description: Blueprint guidance on deploying Tableau Bridge to connect Tableau Cloud to private data, with management models.
---
[メイン コンテンツに進む](#main-content)

# Tableau Bridge の導入

> [!TIP]
> 
> このコンテンツは、Tableau Blueprint の一部です。Tableau Blueprint は、組織がデータの活用方法を拡大および改善して、影響力を強化できるよう支援する成熟したフレームワークです。使用を開始する前に、まず[評価](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment)を受けてください。

注: このトピックは、Tableau Cloud にのみ適用されます。

ほとんどの企業はハイブリッドなデータ アーキテクチャを採用していて、パブリック クラウドの環境 (AWS Redshift、Snowflake、Google BiqQuery、Azure Synapse など)、オンプレミスの環境 (SQL Server、Oracle、ファイル)、およびプライベート クラウドの環境 (VPC) にデータを置いています。Tableau Bridge は、Tableau Cloud でプライベート環境のデータを利用できるようにし、最新の状態を維持するとともに分析に対応できるようにします。Tableau Bridge は、完全なオンプレミスか仮想プライベート クラウドかを問わず、ネットワーク内のマシン上で動作するクライアント ソフトウェアです。

追加料金なしで提供される Tableau Bridge はスタンドアローンのソフトウェアであり、Tableau Cloud とともに使用します。このシンクライアントをファイアウォールの内側にインストールすると、オンプレミスのデータと Tableau Cloud を接続できます。Tableau Cloud とともに使用することで、Tableau Cloud から直接は接続できないデータソースが、アウトバウンドの暗号化接続でオンプレミスのデータに接続されて最新の状態に維持されます。

Bridge はスケール アップとスケール アウトをできるように設計されています。ほとんどのケースでは、組織内でいくつかのクライアントまたはクライアントのプールの設定と管理が必要になります。各 Bridge は複数のライブクエリ、複数の抽出更新を同時に実行できます。

## 管理モデル

組織内での Bridge の設定と管理に制約はありませんが、Bridge の導入は通常、次の 2 つの標準的な管理モデルで管理されます。使用する管理モデルは、Bridge 導入環境がサポートする必要のあるオンプレミスデータのタイプによって異なります。

大多数のケースに対しては、一元管理モデルを使用して Tableau Bridge を管理することを推奨します。

- 一元管理モデルとは、プールされたリソースとしてクライアントが機能し、使用が分散され、負荷のバランスがとられる方法です。これにより、Bridge の使用を簡単に拡大できます。
- データソースが、通信に制限がある複数のネットワークセグメントにわたる場合は、混合管理モデルの使用が最適です。Bridge を各セグメントに導入して、Tableau Cloud と直接通信できるようにする必要があります。

## 集中管理

一元管理モデルは、クライアントのプールをサポートし、リレーショナルデータを最新に保ちます。クライアントがプールとして構成されるため、ライブクエリおよび更新ジョブは、利用可能なクライアント間で並行して行われます。

たとえば、更新が 20、稼働中で利用可能なクライアントが 5 つある場合、各クライアントには 4 つの更新ジョブが割り当てられることが想定されます。

このモデルを使う意味

- サイト管理者として、Bridge クライアントを必要に応じて設定したり停止したりできます。
- データソース所有者は次のことが可能です。
    - Bridge が必要かどうかを検出する、中断のないパブリッシュワークフロー
    - データベースの認証資格情報を Tableau Cloud から直接編集または更新
- 推奨スケジュールを使用して、Tableau Cloud から直接、更新のスケジュールを設定できます。
- ファイルデータについては、一元管理によって、組織全体で利用可能なデータへのアクセスが提供されます (ネットワーク共有内のファイルなど)。ファイルが特定のマシンでのみ利用可能な場合は、次のセクションをご覧ください。

## 混在管理

Bridge によって、ネットワーク内で利用可能なデータおよび個別のマシンでのみ利用可能なファイルデータに接続するデータソースへの接続を行う場合は、混合管理モデルが必要になります。このモデルの場合、一元管理モデルの利点を備えているとともに、「指名」または指定されたクライアントを個別に監視して一部のファイルデータをサポートする必要があります。

このモデルを使う意味

- 更新をスケジュールできるようにするには、ファイル データに接続するデータ ソースを特定のクライアントに割り当てる必要があります。更新スケジュールの設定時、そのクライアントは、同じ Tableau Cloud アカウントのクライアント自体にサインインしているデータソース所有者にのみ表示されます。
- ファイル データに接続するデータ ソースに対する更新は、一度に 1 回だけ実行できます。複数の更新を同時に実行する必要がある場合は、より高いスループットをサポートできるように、追加の「指名」クライアントを指定することを検討してください。
- サイト管理者がクライアントの所有権を維持したい場合は、その特定のクライアントに割り当てられたデータソースも所有する必要があります。

Tableau Bridge の導入に関する主な考慮事項:

- サイト管理者として展開を計画する際は、ユーザーが接続しているデータ、使用している接続の種類、接続の種類がデータ ソースの管理方法に与える影響を知ることが重要です。詳しくは、Tableau Bridge との接続に関するトピックをご覧ください。
- Bridge を実行する仮想環境のハードウェアに関するガイドラインを理解する。詳しくは、Tableau Bridge に推奨されるハードウェアに関するトピックをご覧ください。
- 最新のセキュリティおよび更新された機能を活用するためには、Tableau Bridge リリースのページから Bridge クライアントの最新バージョンをインストールする。詳細については、Bridge のインストールに関するトピックを参照してください。
- Bridge のインストールおよび設定は簡単です。ただし、導入を進める前に実行する必要のある追加手順がいくつかあります。詳しくは、Bridge の導入に関するトピックをご覧ください。
- 同時実行のキャパシティから、組織に導入する Tableau Bridge の数を判断する。ベストプラクティスは、1 つの Tableau Bridge または仮想マシンが突然ダウンしたときに備えて、必要な数よりも 1 つ多く Bridge をセットアップすることです。詳しくは、キャパシティのプールに関するトピックをご覧ください。

詳細については、以下を参照してください。

- [Tableau Bridge ホームページ](https://help.tableau.com/current/online/ja-jp/data_fresh_sync_section.htm)
- [Tableau Bridge の使用の開始](https://help.tableau.com/current/online/ja-jp/qs_refresh_local_data.htm)
- [Bridge の展開計画](https://help.tableau.com/current/online/ja-jp/to_bridge_scale.htm)
- [Tableau Bridge を使用した接続](https://help.tableau.com/current/online/ja-jp/to_sync_local_data.htm)
- [Tableau Bridge のセキュリティ](https://help.tableau.com/current/online/ja-jp/to_bridge_security.htm)