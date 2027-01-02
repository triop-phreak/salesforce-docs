---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0f64602b8993bf6111b2a25f8fe3c7fa2ecd3446c147a00fe46fe635eda6cbdf
title: Resource Monitoring Tool のアンインストール
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/rmt-admin-uninstallation.md
canonical_url: https://help.tableau.com/current/server/ja-jp/rmt-admin-uninstallation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 203bc3cbb8e2db6f0ccb518406bb8bbfb9c8f6251613b731e387d05e4e61ffad
description: Uninstall the Tableau Resource Monitoring Tool and its components.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Resource Monitoring Tool のアンインストール

Resource Monitoring Tool のインストーラーには、アンインストーラーが含まれています。Windows 上で実行している場合は、**\[プログラムの追加と削除\]** からアンインストールを実行できます。

**注:** Resource Monitoring Tool のアンインストール中に問題が発生した場合は、「[RMT アンインストールエラーのトラブルシューティング](https://help.tableau.com/current/server/ja-jp/rmt-troubleshoot-uninstall.htm)」を参照してください。

Resource Monitoring Tool をアンインストールするには、以下のステップを行います。

1. アンインストールを確実に行うには、次のプログラムをすべて削除します。
    
    RMT サーバーにインストールされているプログラム:
    
    - Tableau Resource Monitoring Tool
    - Tableau Resource Monitoring Tool Erlang 構成
    - Tableau Resource Monitoring Tool PostgreSQL 構成
    - Tableau Resource Monitoring Tool 前提条件
    - Tableau Resource Monitoring Tool 前提条件のセットアップ
    - Tableau Resource Monitoring Tool RabbitMQ 構成
    
    エージェント マシンで、Tableau Resource Monitoring Tool エージェントをアンインストールします。
2. 上記のすべてのプログラムをアンインストールしたら、RMT サーバーとエージェント マシンで Tableau Resource Monitoring Tool ディレクトリを削除します。データ ディレクトリのデフォルトの場所は、`C:\Program Files\Tableau\Tableau Resource Monitoring Tool` です。
    
    **注:** Tableau Resource Monitoring Tool ディレクトリを削除しないと、ユーザー名、パスワード、構成設定のような特定の情報が保持され、後で Resource Monitoring Tool を再インストールする場合に再利用されます。

## 実行可能なユーザー

Resource Monitoring Tool をアンインストールするには、次のものがすべて必要です。

- Resource Monitoring Tool をインストールするマシンでの管理者パーミッション。
- Tableau Server の管理者サイト ロール
- Resource Monitoring Tool 管理者アカウント。