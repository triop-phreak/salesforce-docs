---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a56b78ddf81409a536be1c1db4f9977e0a4fb1b32e1f13ff0323fc8ef1e8e3f5
title: インストールの検証
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/validate_install_linux.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/validate_install_linux.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c4388025a47afa8e786168a96a47f9bdca122d3c9daac86602e237be7782e213
description: Validate a Tableau Server installation on Linux using the PostgreSQL driver.
---
[メイン コンテンツに進む](#main-content)

# インストールの検証

Tableau Server がインストールされて適切に稼働していることを検証し、組み込みの管理ビューを確認するには、PostgreSQL ドライバーをインストールする必要があります。

## 前提条件

このトピックの手順を実行する前に、[Tableau Server のインストールと構成](https://help.tableau.com/v0.0/server-linux/ja-jp/install_config_top.htm)の指示に従って、次の前提条件を満たしてください。

- [TSM のインストールと初期化](https://help.tableau.com/v0.0/server-linux/ja-jp/setup.htm)
- [Tableau Server のライセンス認証と登録](https://help.tableau.com/v0.0/server-linux/ja-jp/activate.htm)
- [初期ノード設定の構成](https://help.tableau.com/v0.0/server-linux/ja-jp/config_general.htm)
- [管理者アカウントの追加](https://help.tableau.com/v0.0/server-linux/ja-jp/startup.htm)

## PostgreSQL ドライバーのインストールとインストールの検証

インストールを検証するには、次のようにします。

1. [「ドライバーのダウンロード」](https://www.tableau.com/ja-jp/support/drivers)ページから PostgreSQL ドライバーをダウンロードしてください。
2. .jar ファイルをこのフォルダーにコピーします (手動で作成する必要がある場合があります): `/opt/tableau/tableau_driver/jdbc`
3. TSM を再起動します:
    
    `tsm restart`
4. ドライバーがインストールされていることを検証するには、Tableau Server で[管理ビュー](https://help.tableau.com/v0.0/server-linux/ja-jp/adminview.htm) に移動します。