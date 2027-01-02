---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e383068a1e886448f2e411bec332cfd01593333e15489c23e6128111e0069580
title: プライベート ネットワーク データ用の Data Connect
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/data_connect_intro.md
canonical_url: https://help.tableau.com/current/online/ja-jp/data_connect_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0c4c45c36193b06f613039285ba48917f357baeb1572780d3c3e6e7f5be166bf
description: Introduction to Data Connect for accessing private-network data, now being retired.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# プライベート ネットワーク データ用の Data Connect

2025 年 9 月の時点で、新しい展開で Tableau Data Connect を利用することができなくなりました。既存のお客様は、Data Connect 展開を [プライベート接続](https://help.tableau.com/current/online/ja-jp/private_connect_migrate_from_bridge.htm)または [Tableau Bridge](https://help.tableau.com/current/online/ja-jp/data_fresh_sync_section.htm)に移行することをお勧めします。Data Connect は今後廃止される予定です。

Data Connect は、Tableau Cloud Enterprise および Tableau+ のお客様が利用できる有料のサブスクリプション サービスです。Data Connect を購入すると、サイト管理者は Tableau Cloud の設定ページでサービスを設定できるようになります。

Tableau Bridge は、企業のファイアウォールの背後にあるプライベート ネットワーク データ、または仮想プライベート クラウド内にロックダウンされているプライベート ネットワーク データにアクセスする方法を提供します。Tableau Cloud への接続が確立された後、要求が到着すると、Bridge はローカル データを照会し、プライベートな結果を Tableau Cloud に送り返します。

Data Connect は、Tableau Bridge と同様にプライベート ネットワークのデータへのアクセスを提供しますが、リモートからの管理や監視も提供する、オンプレミス データへの接続のための合理化されたソリューションです。

![Data Connect 環境のさまざまなコンポーネントと、それらのコンポーネントを管理する責任。](/tableau/current/ja-jp/online/ja-jp/Img/data_connect-security_656x447.png)

Data Connect は責任共有モデルでとして機能します。このモデルでは、環境内でホストされる Data Connect Kubernetes クラスターで構成されたコンピューティング リソースをユーザーが提供し、Tableau がクラスターの管理を担当します。Tableau は、Kubernetes クラスターをリモートで管理、監視、メンテナンスすることで、管理のオーバーヘッドを削減します。Tableau では、継続的な可用性を実現するための修復アクションを実行できるため、トラフィックと接続ステータスを監視する必要がなくなります。さらに、Data Connect を使用すれば、遅延を減らして、ネットワークの混雑を軽減するために、パフォーマンス要件に最適なデータ センター、エッジの場所、環境を決定することができます。

## このセクションの他の記事