---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f6ae28265be3c5177c1e84315c6299596545d0c7b68995f8b3b1af768e231065
title: Tableau Server のトポロジの変更
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/rmt-tableau-server-topology-changes.md
canonical_url: https://help.tableau.com/current/server/ja-jp/rmt-tableau-server-topology-changes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8462d47ae6765cd57a016c9078d26dbb2c92852472ca56e1f0880658a4186cb7
description: Update the Resource Monitoring Tool after Tableau Server topology changes.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Tableau Server のトポロジの変更

この記事は、Tableau Server に特定のトポロジ変更を加えたときに必要な操作を理解するのに役立ちます。変更には、ノードの追加または削除、ノードからのプロセスの追加または削除、ノード上のプロセス数の変更などがあります。

## ノードの追加

Tableau Server に新しいノードを追加する場合、このノードにエージェントをインストールする必要があります。Tableau Server クラスターにエージェントをインストールする詳細については、[Tableau Resource Monitoring Tool のインストール](https://help.tableau.com/current/server/ja-jp/rmt-admin-installation.htm#installing-agent-on-multinode-tableau-server) のインストールを参照してください。エージェントをインストールするまで、このノードに関する情報はレポートに含まれません。

## ノードの削除

Tableau Server クラスタから既存のノードを削除する場合、RMT サーバー上の環境を更新する必要があります。

**環境を更新するには、以下のステップを行います。**

1. RMT サーバー Web インターフェイスにログインします。
2. \[**管理**\] メニューから \[**環境**\] を選択します。この変更を反映する環境を選択します。
    
    ![Tableau Resource Monitoring Tool の管理メニュー。](/tableau/current/ja-jp/server/ja-jp/Img/rmt-admin-environment-menu.png)
3. \[**環境の編集**\] を選択します。 これにより、環境に関する詳細情報が表示されます。
    
    ![環境を作成および編集するためのボタン。](/tableau/current/ja-jp/server/ja-jp/Img/rmt-env-edit.png)
4. \[**サーバー**\] タブで、Tableau Server から削除されたノードを選択し、\[**削除**\]を選択します。
    
    注: ホスト名はノードの名前または IP アドレスと一致する必要があります。
    
    ![Demo Dot 環境内のサーバー コントロール パネル。](/tableau/current/ja-jp/server/ja-jp/Img/rmt-remove-node.png)

## エージェントの再登録

エージェントを再登録する必要がある場合があります。そのようなユース ケースの 1 つは、1 つのノードまたは Tableau クラスタ全体に別の環境を指定する場合です。別の例は、Tableau Server ノードのイメージを再適用する必要があり、エージェントをインストールして再登録する必要がある場合です。エージェントを再登録するには、次の手順を実行します。

監視データの履歴を保持するかどうかに応じて、エージェントを再登録する方法は 2 つあります。

1. RMT サーバー Web インターフェイスで、**\[管理\]** -> **\[環境\]** に移動します。環境を選択します。**\[サーバー\]** タブで、エージェントを再登録するノードをクリックして編集します。**\[サーバーの詳細\]** ページが表示されます。**\[登録解除\]** を選択し、この環境でこのノードのエージェント登録を削除します。これで、rmtadmin register コマンドを実行して、このノードにエージェントを登録できます。この方法では、このノードから収集された監視履歴が保持されます。
2. RMT サーバー Web インターフェイスで、**\[管理\]** -> **\[環境\]** に移動します。環境を選択します。**\[サーバー\]** タブで、\[削除\]をクリックして、この環境のこのノードのエージェント登録を完全に削除します。これにより、このノードで収集された監視データの履歴も削除されます。この方法は、履歴を失っても問題がないシナリオで使用します。たとえば、このノードに新しい環境を指定することを計画している場合、履歴データを削除して、新しい環境から始めても構いません。

**注:** RMT サーバー Web インターフェイスでは、Tableau Server の各ノードは**サーバー**と呼ばれます。Tableau サーバー全体が環境を構成します。詳細については、[概念](https://help.tableau.com/current/server/ja-jp/rmt-concepts.htm)を参照してください。

## 実行可能なユーザー

トポロジの変更を実行するには、Tableau Server 管理者と Resource Monitoring Tool 管理者の両方の役割が必要です。