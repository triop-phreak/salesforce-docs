---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: eed2dec68774b068eaa8cd88dbfb123c8d3bac402218e9db149a545bceeb0c2b
title: フローメトリクス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-manager/flow-metrics.md
canonical_url: https://docs.mulesoft.com/jp/runtime-manager/flow-metrics
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9bac620e98faa4ddab31328736e2012d03d5aef2714a72baa6b907a502b016c7
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
# フローメトリクス

 [![logo cloudhub 2.0 active](https://docs.mulesoft.com/mulesoft/current/ja-jp/_/img/icons/clouds.svg "CloudHub 2.0")CloudHub 2.0](deployment-strategies#cloudhub-2-0)[ ![logo cloudhub active](https://docs.mulesoft.com/mulesoft/current/ja-jp/_/img/icons/cloudhub.svg "CloudHub")CloudHub ](deployment-strategies#cloudhub)[ ![logo server active](https://docs.mulesoft.com/mulesoft/current/ja-jp/_/img/icons/server-cloud.svg "Anypoint Platform PCE")Private Cloud Edition](deployment-strategies#anypoint-platform-private-cloud-edition)

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">MuleSoft は、2019 年 12 月 9 日にフローメトリクス機能を非推奨としました。アプリケーションと API の監視には、​<a href="https://docs.mulesoft.com/jp/monitoring/" class="xref page">Anypoint Monitoring</a>​ の使用をお勧めします。</td></tr></tbody></table>

オンプレミスのサーバーにデプロイされたアプリケーション (ハイブリッドまたは Anypoint Platform Private Cloud Edition) の個々のフローのパフォーマンスメトリクスの推移を表示できます。

## [](#ハイブリッドでのフローメトリクスの有効化)ハイブリッドでのフローメトリクスの有効化

ハイブリッドデプロイメント環境に新しいアプリケーションをデプロイすると、デフォルトではフローメトリクス機能は有効になっていません。フローメトリクスを有効にするには、アカウントに次のいずれかの権限が付与されている必要があります。

- **Manage Application Data (アプリケーションデータの管理)**
- **Create Applications (アプリケーションの作成)**
- **Manage Settings (設定の管理)**

フローメトリクスを有効にする手順は、次のとおりです。

1. Runtime Manager から、​**\[Applications (アプリケーション)\]**​ をクリックします。
2. フローメトリクスを有効にするアプリケーションを選択し、​**\[Manage Application (アプリケーションを管理)\]**​ をクリックします。
3. **\[Settings (設定)\]**​ をクリックし、​**\[Flow Monitoring (フローの監視)\]**​ タブを選択します。
    
    ![flow metrics enable](/mulesoft/current/ja-jp/runtime-manager/_images/flow-metrics-enable.png)
4. **\[Enabled (有効)\]**​ を選択します。
5. **\[Apply Changes (変更を適用)\]**​ をクリックします。

## [](#フローメトリクスへのアクセス)フローメトリクスへのアクセス

フローメトリクスを表示するには、目的のアプリケーションに対する「Read Application (アプリケーションの参照)」権限が必要です。

1. Runtime Manager で、​**\[Applications (アプリケーション)\]**​ タブを選択します。
2. 実行中のアプリケーションの設定を入力 (サイドパネルで ​**\[Manage Application (アプリケーションを管理)\]**​ ボタンをクリックするか、テーブル内のアプリケーション名自体をクリック) します。
3. 左のサイドバーで ​**\[Flows (フロー)\]**​ タブを選択します。
4. 1 つ以上のフローを選択します。
    
    ![flow metrics c8f9d](/mulesoft/current/ja-jp/runtime-manager/_images/flow-metrics-c8f9d.png)

## [](#サーバー状況の確認)サーバー状況の確認

アプリケーションがクラスターまたはサーバーグループにデプロイされている場合、アプリケーションが実行されている各サーバーでのフローの状況を表示できます。

![flow metrics 86a1a](/mulesoft/current/ja-jp/runtime-manager/_images/flow-metrics-86a1a.png)

この情報を使用して、サーバー間での状態の不整合につながる通信の問題がないことを確認できます。

## [](#フローメトリクスの表示)フローメトリクスの表示

1 つ以上のフローを選択したら、​**\[Metrics (メトリクス)\]**​ タブを表示できます。

![flow metrics e26c4](/mulesoft/current/ja-jp/runtime-manager/_images/flow-metrics-e26c4.png)

このタブには、次の 3 つのメトリクスのグラフが含まれています。

- Mule messages (Mule メッセージ)
- Errors (エラー)
- Flow response time (フローの応答時間)

すべてのメトリクスは、選択した時間単位に対して相対的な平均として表示されます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">フローメトリクスの保持期間は 2 週間です。</td></tr></tbody></table>

## [](#メトリクスの操作)メトリクスの操作

すべてのグラフは、右上隅にある目的の期間を選択することで、異なる時間単位で表示できます。

![flow metrics 801cc](/mulesoft/current/ja-jp/runtime-manager/_images/flow-metrics-801cc.png)

アプリケーションがクラスターまたはサーバーグループで実行されている場合、サーバーセット全体の集計メトリクスが 1 本の折れ線として表示されます。

グラフの任意の点にマウスポインターを置くことで、その時点のアクティビティに関する数値の詳細がフロート表示されます。

![flow metrics c2b16](/mulesoft/current/ja-jp/runtime-manager/_images/flow-metrics-c2b16.png)

いずれかのメトリクスが長時間にわたって重大値に達した場合に自動的に通知されるようにアラートをセットアップできます。

## [](#関連情報)関連情報

- [Anypoint Monitoring](https://docs.mulesoft.com/jp/monitoring/)
- [アラート](https://docs.mulesoft.com/jp/runtime-manager/alerts-on-runtime-manager)
- [インサイト](https://docs.mulesoft.com/jp/runtime-manager/insight)
- [フロー管理](https://docs.mulesoft.com/jp/runtime-manager/flow-management)
- [アプリケーションの監視](https://docs.mulesoft.com/jp/runtime-manager/monitoring)