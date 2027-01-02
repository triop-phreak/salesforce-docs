---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5542aa6f776c84e9c45a62ea2188c56d629d4e0fa231390d6f02fa12dee4b867
title: Data Connect を使用したパブリッシュ
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/data_connect_publish.md
canonical_url: https://help.tableau.com/current/online/ja-jp/data_connect_publish.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b7ad10c147647fcd0da2d030d1cf14698ee20def08e8650f3c0e724212bcfcd8
description: Publish and query private data with Data Connect, including query error troubleshooting.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Data Connect を使用したパブリッシュ

2025 年 9 月の時点で、新しい展開で Tableau Data Connect を利用することができなくなりました。既存のお客様は、Data Connect 展開を [プライベート接続](https://help.tableau.com/current/online/ja-jp/private_connect_migrate_from_bridge.htm)または [Tableau Bridge](https://help.tableau.com/current/online/ja-jp/data_fresh_sync_section.htm)に移行することをお勧めします。Data Connect は今後廃止される予定です。

Data Connect は、サイト管理者が管理する製品です。ただし、Tableau Cloud サイト上のすべてのユーザーにクエリ サービスを提供することもできます。コンテンツをパブリッシュする Creator は、Data Connect を使用してプライベート ネットワークのデータに接続する際に、いくつかの点に留意する必要があります。それらの項目の概要を以下に示します。Explorer と Viewer は Data Connect を利用しますが、それを利用しているかどうかをほとんど認識しません。

## データベース接続

Data Connect は、Bridge クライアントを実装してデータベース クエリを処理します。Data Connect が使用する Bridge クライアントは、コンテナ用の Linux 上の Tableau Bridge を個別に導入したものです。そのため、Data Connect は、コンテナ用の Linux 上の Tableau Bridge がサポートするすべてのデータベース コネクタとデータベース認証パターンをサポートします。詳細については、[Bridge を使用した接続](https://help.tableau.com/current/online/ja-jp/to_sync_local_data.htm)を参照してください。

Data Connect は、ライブ データ ソースと抽出データ ソースの両方をサポートします。

Data Connect は、Linux 用に構築されたデータベース ドライバーのみをサポートします。ドライバーは、サイト管理者が Data Connect のセットアップ中に設定する基本イメージに含める必要があります。

## Data Connect を使用してプライベート データを照会する

Data Connect を使用してプライベート ネットワークのデータに接続する必要がある Creator は、Tableau Desktop を使用してデータに接続して Tableau Cloud にパブリッシュするのと[同じプロセスに従います](https://help.tableau.com/current/pro/desktop/ja-jp/basicconnectoverview.htm)。Data Connect を使用してデータを最新の状態に保つには、次の 2 つの追加手順が必要です。

- Data Connect を設定するときに、サイト管理者はプールを作成します。プールは、Data Connect を使用するデータベース ドメインを定義します。そのデータベース ドメインへのクエリは、Data Connect Bridge クライアントに送信されます。
- (パブリッシュされたデータ ソースのみ) データ ソースの所有者は、データ接続を使用するために Tableau Cloud にデータ ソースをパブリッシュした後、データ ソースごとに追加のアクションを 1 つ実行する必要があります。

データ ソースがパブリッシュされた後、そのデータ ソースの認証資格情報をローテーションし、接続情報のその他の事項を更新できます。[Bridge の接続情報の更新](https://help.tableau.com/current/online/ja-jp/to_sync_client_settings.htm)を参照してください。

- **埋め込みデータソースの使用**: Data Connect は埋め込みデータ ソースのクエリをサポートします。集中管理されたデータ ソースの利用を拡大する上で、パブリッシュされたデータ ソースを使用することには多くの利点があります。詳細については、[「埋め込みデータ ソースの使用」](https://help.tableau.com/current/online/ja-jp/to_bridge_eds.htm)を参照してください。
- **更新スケジュールの設定**: Data Connect を使用すると、抽出データの更新を定期的にスケジュールできます。[プライベート ネットワークの更新スケジュールの設定](https://help.tableau.com/current/online/ja-jp/to_sync_schedule.htm)を参照してください。
- **メール アラートの管理**: メール アラートがサイト管理者によって有効にされている場合、所有するすべてのデータ ソースの更新の失敗についてメール アラートを受け取ることができます。Data Connect でデータ ソースの更新を管理する場合、受け取るアラートの種類、アラートを受け取るタイミング、および設定できるアラートは、Tableau Cloud の場合のアラートとは異なります。[「Bridge のメール アラートの管理」](https://help.tableau.com/current/online/ja-jp/to_bridge_eds.htm)を参照してください。

## 個々のクエリによるエラーのトラブルシューティング

個々のジョブは、Data Connect の Bridge クライアントによって処理されます。根本的な原因を特定するために必要なトラブルシューティング手順は、ユーザー シナリオによって異なります。

サイト管理者は、Data Connect によって提供されるすべての更新ジョブに関するデータにアクセスできます。このデータへのアクセスの詳細については、[Data Connect クエリの健全性の監視](https://help.tableau.com/current/online/ja-jp/data_connect_admin.htm#Monitori)を参照してください。

管理者インサイトのジョブ パフォーマンス データ ソースは、同じデータベースまたは同じ Data Connect エージェントで問題が共通して発生しているかどうかを特定するのに特に役立ちます。

ノードが不健全になった場合、Bridge クライアントとそれらが実行するクエリが失敗する可能性があります。ノードの健全性をトラブルシューティングするには、[サービスの初期化と健全性のトラブルシューティング](https://help.tableau.com/current/online/ja-jp/data_connect_admin.htm#Troubles)を参照してください。

### ライブ クエリ エラー

ライブ クエリ エラーは、Data Connect を使用するように設定されたライブ データ ソースを含むダッシュボードをユーザーが開くと発生します。これらのエラーは、データベースへの接続に問題があることを示しています。一般的なトラブルシューティング手順については、[ライブ クエリの問題の原因を特定する](https://help.tableau.com/current/online/ja-jp/to_bridge_troubleshoot.htm#livequery)を参照してください。

### 抽出更新エラー

抽出更新が失敗した場合、データ ソースの所有者はメール通知を受け取ります。これらのメール通知には、問題のトラブルシューティングに役立つエラー メッセージが含まれます。Data Source 所有者がジョブのトラブルシューティングを行う方法の詳細については、[スケジュールされた更新の問題の原因を特定する](https://help.tableau.com/current/online/ja-jp/to_bridge_troubleshoot.htm#refresh)を参照してください。