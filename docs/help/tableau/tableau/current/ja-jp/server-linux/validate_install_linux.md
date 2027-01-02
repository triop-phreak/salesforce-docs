---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0599fd216db015d0f9a7a8c90a795a87e6696939a4e4ef7e4f28b6ce29486446
title: インストールの検証
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/validate_install_linux.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/validate_install_linux.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f4be7bf4b8bed7878f9170429a64af6cdd62673f2d703f859c4b6ee6b6474c04
description: Validate a Tableau Server installation on Linux using the PostgreSQL driver.
---
[メイン コンテンツに進む](#main-content)

# インストールの検証

Tableau Server がインストールされて適切に稼働していることを検証し、組み込みの管理ビューを確認するには、PostgreSQL ドライバーをインストールする必要があります。

## 前提条件

このトピックの手順を実行する前に、[Tableau Server のインストールと構成](https://help.tableau.com/current/server-linux/ja-jp/install_config_top.htm)の指示に従って、次の前提条件を満たしてください。

- [TSM のインストールと初期化](https://help.tableau.com/current/server-linux/ja-jp/setup.htm)
- [Tableau Server のライセンス認証と登録](https://help.tableau.com/current/server-linux/ja-jp/activate.htm)
- [初期ノード設定の構成](https://help.tableau.com/current/server-linux/ja-jp/config_general.htm)
- [管理者アカウントの追加](https://help.tableau.com/current/server-linux/ja-jp/startup.htm)

## PostgreSQL ドライバーのインストールとインストールの検証

インストールを検証するには、次のようにします。

1. [「ドライバーのダウンロード」](https://www.tableau.com/ja-jp/support/drivers)ページから PostgreSQL ドライバーをダウンロードしてください。
2. .jar ファイルをこのフォルダーにコピーします (手動で作成する必要がある場合があります): `/opt/tableau/tableau_driver/jdbc`
3. TSM を再起動します:
    
    `tsm restart`
4. ドライバーがインストールされていることを検証するには、Tableau Server で[管理ビュー](https://help.tableau.com/current/server-linux/ja-jp/adminview.htm) に移動します。