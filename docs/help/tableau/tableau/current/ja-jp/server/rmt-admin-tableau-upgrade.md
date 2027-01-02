---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dffe8b4792790ec3435c266609e98a739d3fe71d5a6f83766ed0b984267478e2
title: Tableau のアップグレード
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/rmt-admin-tableau-upgrade.md
canonical_url: https://help.tableau.com/current/server/ja-jp/rmt-admin-tableau-upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c86619480ba44a88f439f5d86ae533eea73404dd2b20875bd3329da1db933c34
description: Steps to follow when upgrading Tableau Server monitored by RMT.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Tableau のアップグレード

Tableau Resource Monitoring Tool で監視されている Tableau Server のインストールをアップグレードする場合、追加の手順をいくつか実行する必要があります。

## Resource Monitoring Tool で Tableau の新しいバージョンがサポートされていることを確認する

Tableau をアップグレードする前に、インストールしているバージョンの Resource Monitoring Tool が、アップグレードする Tableau のバージョンをサポートしていることを確認します。

最も簡単に確認する方法は、Resource Monitoring Tool Web インターフェイスにログインして、\[_Admin_\] | \[_Environments_\] 画面に移動することです。アップグレードする環境を編集し、アップグレードするバージョンの \[_Tableau Version_\] ドロップダウンをチェックします。

## エージェントの停止

Tableau Server のアップグレード中は、Resource Monitoring Tool エージェントを停止する必要があります。Tableau Server クラスタの各マシンで、次の手順に従います。

1. _\[スタート\]_ をクリックし、検索ボックスをクリックして「`services.msc`」と入力してから、Enter キーを押します。
2. Tableau Resource Monitoring Tool エージェント サービスを見つけて右クリックします。
3. コンテキスト メニューの _\[停止\]_ をクリックします。

## Tableau のアップグレード

Tableau Server をアップグレードするには、通常のプロセスに従います。このプロセスは、[Tableau Server のドキュメント](https://help.tableau.com/current/server/ja-jp/upgrade.htm)で概説されています。

## Resource Monitoring Tool での Tableau バージョンの更新

1. Resource Monitoring Tool Web インターフェイスにログインします。
2. _Admin_ | へ移動します。 _Environments_
3. アップグレードした環境を編集します。
4. _Tableau Version_ が一致するように修正します。

## エージェントの再起動

アップグレードが完了したら、Resource Monitoring Tool エージェントを再起動できます。Tableau Server クラスタの各マシンで、次の手順に従います。

1. _\[スタート\]_ をクリックし、検索ボックスをクリックして「`services.msc`」と入力してから、Enter キーを押します。
2. Tableau Resource Monitoring Tool エージェント サービスを見つけて右クリックします。
3. コンテキスト メニューの _\[開始\]_ をクリックします。

## 実行可能なユーザー

Resource Monitoring Tool をアップグレードするには、次のものがすべて必要です。

- Resource Monitoring Tool をインストールするマシンでの管理者パーミッション。
- Tableau Server の管理者サイト ロール
- Resource Monitoring Tool 管理者アカウント。