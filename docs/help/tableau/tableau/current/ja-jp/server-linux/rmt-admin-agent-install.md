---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 51493c9b6eaf95753ae0b89cb819bc69ab68109d090c68df38ef8456cc9055f9
title: Web インターフェイスを使用したエージェントのインストール
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/rmt-admin-agent-install.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/rmt-admin-agent-install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cffb15916fc61d0b9f3d4f9427cd1c6bc9e9066018a9a3ab9ee004232c2193e2
description: Install the Resource Monitoring Tool Agent using the web interface.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Web インターフェイスを使用したエージェントのインストール

エージェントは、最小のサーバー リソースを消費して Resource Monitoring Tool サーバー (RMT サーバー) にデータを送信する軽量なプロセスです。Tableau Server の各ノードに Resource Monitoring Tool エージェントをインストールします。エージェントをインストールして登録するには、エージェントの bootstrap 構成ファイルをダウンロードして、Resource Monitoring Tool エージェント ノードがアクセスできる場所に保存します。

Web インターフェイスを使用したインストールは、現在 Windows インストールでのみサポートしています。Linux でインストールする場合は、[コマンド ラインを使用してエージェントをインストールする](https://help.tableau.com/current/server-linux/ja-jp/rmt-admin-agent-install-cli.htm)を参照してください。

**注**: バージョン 2026.3.4 以降、Windows インストーラーの更新により、インストールのワークフローが若干変更されました。

## インストールの前に

- bootstrap ファイルをダウンロードします。**bootstrap ファイルは、ダウンロードしてから 24 時間のみ有効です。bootstrap ファイルを 24 時間を超えて使用している場合は、bootstrap ファイルを再生成する必要があります。**
- エージェント登録を完了するには、https エンドポイントと RabbitMQ の両方を介して通信する必要があります。これらの通信のために、ポート 443 とポート 5672 の両方が開いていることを確認してください。

## エージェントの bootstrap ファイルをダウンロードするステップ

RMT サーバーから bootstrap ファイルをまだダウンロードしていない場合は、次の手順を実行します。

1. RMT サーバーの Web インターフェイス (_https://<hostname>_) を使用し、\[Admin\] メニューから \[Environments\] を選択します。
2. bootstrap ファイルは、ホーム ページの \[環境の概要\] タブから直接ダウンロードできます。
    
    **注:** RMT サーバーのセットアップの一部として環境を作成していない場合は、[Web インターフェイスを使用した RMT サーバーのインストール](https://help.tableau.com/current/server-linux/ja-jp/rmt-admin-master-install.htm)トピックで説明されている手順 12 ～ 15 に従ってください。
3. bootstrap 構成ファイルを、Resource Monitoring Tool エージェントをインストールしている Tableau Server ノードからアクセス可能な場所に保存します。

## エージェントをインストールするステップ

現在、Web インターフェイスを使用したインストールは、[Windows インストール](https://help.tableau.com/current/server-linux/ja-jp/rmt-admin-agent-install.htm#steps-to-install-agent)のみでサポートされています。Linux でインストールする場合は、[コマンド ラインを使用してエージェントをインストールする](https://help.tableau.com/current/server-linux/ja-jp/rmt-admin-agent-install-cli.htm)を参照してください。

## 実行できるユーザー

Resource Monitoring Tool をインストールするには、次のものがすべて必要です。

- Resource Monitoring Tool をインストールするマシンでの管理者パーミッション。
- Tableau Server の管理者サイト ロール

## 次のステップ

[Resource Monitoring Tool サーバー構成](https://help.tableau.com/current/server-linux/ja-jp/rmt-config-configGui.htm#post-install-config)