---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c1cd436e1a8e9089a0e20290bb5900eecd6d384637f6ee2acc1abbe83acc99d9
title: サーバー情報の表示 (ハイブリッド)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-manager/servers-view-info.md
canonical_url: https://docs.mulesoft.com/jp/runtime-manager/servers-view-info
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b38c85c046609695a3f826834aed813d51ebbd7f0ebf2c98b66a45462c7142d2
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
# サーバー情報の表示 (ハイブリッド)

Runtime Manager の ​**\[Servers (サーバー)\]**​ タブでは、環境にあるサーバー、サーバーグループ、クラスター、API ゲートウェイのリストを参照できます。このタブから、これらのコンポーネントに対してアクションを実行することもできます。

1. Anypoint Platform から ​**\[Runtime Manager\]**​ を選択します。
2. **\[Servers (サーバー)\]**​ タブをクリックします。
    
    Runtime Manager には次の情報を含むサーバーのリストが表示されます。
    
    **Name (名前)**
    
    サーバー、API ゲートウェイ、サーバーグループ、またはクラスターの名前を表示します。
    
    **Status (状況)**
    
    現在の状況を表示します。
    
    **Type (種別)**
    
    コンポーネントが Mule サーバー、API ゲートウェイ、サーバーグループ、またはクラスターのいずれであるかを示します。
    
    **Version (バージョン)**
    
    API ゲートウェイまたは Mule のバージョンを表示します。
3. **\[Type (種別)\]**​ 列をクリックすると、追加のプロパティとアクションが詳細ペインに表示されます。
4. コンポーネントの名前をクリックしてそのダッシュボードを表示します。

## [](#詳細ペイン)詳細ペイン

詳細ペインには以下の情報が表示されます。

- コンポーネントの状況
- Mule または API ゲートウェイのバージョン
- Runtime Manager エージェントのバージョン
- **\[Settings (設定)\] (設定)**​ ページに移動するための ​**\[Manage Server (サーバーを管理)\]**​、​**\[Manage Group (グループを管理)\]**​、または ​**\[Manage Cluster (クラスターを管理)\]**​ ボタン
- サーバーのダッシュボードページに移動するための ​**\[View Dashboard (ダッシュボードを表示)\]**​ ボタン
    
    サーバーグループまたはクラスター内のサーバーのダッシュボードを表示するには、詳細ペインでサーバー名をクリックします。
- クラスターの場合は種別 (ユニキャストまたはマルチキャスト)

下部のタブでは、次の詳細を参照できます。

- クラスターとサーバーグループでは、サーバーのリストと各サーバーの状況
- 実行中のアプリケーションとそれぞれの状況
- プラグイン (Splunk、ELK など)

![\*\[Applications (アプリケーション)\]\* タブ、サーバーリスト、\*\[Plugins (プラグイン)\]\* タブ](_images/rtm-cluster-details-pane.png)

Figure 1. **\[Applications (アプリケーション)\]**​ タブ、サーバーリスト、​**\[Plugins (プラグイン)\]**​ タブが表示された画面。

## [](#サーバーダッシュボード)サーバーダッシュボード

[![logo hybrid active](https://docs.mulesoft.com/mulesoft/current/ja-jp/runtime-manager/_images/logo-hybrid-active.png "Hybrid")](deployment-strategies#hybrid-deployments)

サーバーダッシュボードには、ヒープメモリや CPU パフォーマンスなど、詳細なパフォーマンスメトリクスが表示されます。

![\*\[Heap Memory (ヒープメモリ)\]\* グラフ、アプリケーションリスト、\*\[CPU\]\* グラフ](_images/rtm-server-dashboards-page.png)

Figure 2. **\[Heap Memory (ヒープメモリ)\]**​ グラフ、アプリケーションリスト、​**\[CPU\]**​ グラフが表示された画面。

ダッシュボードには次の情報も表示されます。

- サーバーにデプロイされたアプリケーションのリスト
- 各アプリケーションの状況
- 各アプリケーションの Mule メッセージ
- 各アプリケーションのエラーメッセージ

## [](#関連情報)関連情報

- [サーバーの状況の状態](https://docs.mulesoft.com/jp/runtime-manager/managing-deployed-applications#server_status_states)
- [サーバーグループの状況の状態](https://docs.mulesoft.com/jp/runtime-manager/managing-deployed-applications#server_groups_status_states)
- [クラスターの状況の状態](https://docs.mulesoft.com/jp/runtime-manager/managing-deployed-applications#cluster_status_states)
- [外部分析ツールへのデータのエクスポート](https://docs.mulesoft.com/jp/runtime-manager/sending-data-from-arm-to-external-analytics-software)
- [Runtime Manager の監視ダッシュボード](https://docs.mulesoft.com/jp/runtime-manager/monitoring-dashboards)