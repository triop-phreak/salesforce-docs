---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 19b950bd0b274661d1151705bb1005b69eb5df42f8d1bc3a8376e6059c8bbb9f
title: Resource Monitoring Tool のアンインストール
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/rmt-admin-uninstallation.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/rmt-admin-uninstallation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0e882a5d3e14b952d1cf9a6b14336b8ef2510f347b1f8d30edeb7eeea8859304
description: Uninstall the Tableau Resource Monitoring Tool and its components.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Resource Monitoring Tool のアンインストール

Resource Monitoring Tool がサポートする「アンインストール」のシナリオは、主に 2 つあります。

- **Resource Monitoring Tool をアンインストール:** Resource Monitoring Tool をアンインストールには、`remove` コマンドを使用します。このコマンドを実行しているコンピュータから各 Tableau Resource Monitoring Tool サービスが削除されます。データや Resource Monitoring Tool ユーザーのアカウントとグループは削除されますが、設定ファイル、ログ、バックアップ ファイルは、`/opt/tableau/tabrmt/data` フォルダーの下の一時ディレクトに移動し、保持されます。
- **Resource Monitoring Tool を削除:** Resource Monitoring Tool をコンピューターから完全に削除したい場合は、Tableau 提供のスクリプトを使用すると、Resource Monitoring Tool とすべての関連ファイルを削除できます。_これにより、すべてのデータと Resource Monitoring Tool コンポーネントが削除されるので、コンピューターを Tableau 導入前の状態にリセットしたい場合にだけ行ってください。_テクニカルサポートがインストールに関する問題のトラブルシューティングを行う際に、このステップが推奨される場合は実行する必要があるかもしれません。事前に他のバージョンをアンインストールすることなく、Resource Monitoring Tool を完全に削除します。スクリプトはコンピューターに存在するすべての既存のバージョンをアンインストールします。既存のバージョンをすでにアンインストール済で、Tableau を完全に削除したい場合、そうするためのスクリプトを一時的な場所で検索可能です。

## `remove` を使用して Resource Monitoring Tool をアンインストール:

- CentOS を含む、RHEL のようなディストリビューションの場合:

`sudo yum remove tabrmt-master`

`sudo yum remove tabrmt-agent`

- Ubuntu ディストリビューションの場合:

`sudo apt remove tabrmt-master`

`sudo apt remove tabrmt-agent`

## `tableau-rmt-obliterate` スクリプトを使用して Resource Monitoring Tool を削除:

`remove` コマンドを使用してアンインストールするときに問題が発生した場合は、Tableau 提供の削除スクリプトを使用すると、コンピューターからすべてのインストール ファイルを削除できます。デフォルトでは、削除スクリプトは、`/opt/tableau/tabrmt/master/install-scripts/tableau-rmt-obliterate` (RMT サーバー マシン上) および `/opt/tableau/tabrmt/agent/install-scripts/tableau-rmt-obliterate` (エージェント マシン上) にあります。

`remove` コマンドで Resource Monitoring Tool をアンインストールしようとすると、削除スクリプトは自動的に `/var/tmp/tableau-rmt-obliterate` にコピーされます。

このスクリプトを実行するための情報を以下に示します。

1. root ユーザーとして、RMT サーバー上で次のコマンドを実行し、RMT サーバーを完全にアンインストールします。
    
    `/var/tmp/tableau-rmt-obliterate -m -y -y -y`
2. root ユーザーとして、各エージェント マシン上で次のコマンドを実行し、エージェントを完全にアンインストールします。
    
    `/var/tmp/tableau-rmt-obliterate -a -y -y -y`

次のパラメーターを使用すると、ログとバックアップを含むすべてのファイルを強制的に削除できます。

`-y`

必須。

このコンピューターから Resource Monitoring Tool を削除します。確定するには、3 回指定する (`-y-y-y`) 必要があります。

`-m`

RMT サーバーをアンインストールするために必要です。

RMT サーバーを削除します。

`-a`

エージェントをアンインストールするために必要です。

Resource Monitoring Tool エージェントがインストールされている場合は、このエージェントを削除します。

`-k`

任意の項目です。

バックアップを `logs-temp` ディレクトリにコピーしません。

`-g`

任意の項目です。

ログを `logs-temp` ディレクトリにコピーしません。

## 実行可能なユーザー

Resource Monitoring Tool をアンインストールするには、次のものがすべて必要です。

- Resource Monitoring Tool をインストールするマシンでの管理者パーミッション。
- Tableau Server の管理者サイト ロール
- Resource Monitoring Tool 管理者アカウント。