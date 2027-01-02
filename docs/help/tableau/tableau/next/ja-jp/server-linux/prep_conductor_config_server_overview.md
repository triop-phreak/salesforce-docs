---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc1d005efb5573732e575aa6acbe50370620cbb403c8ca5ec7a139dd5a0523ad
title: Tableau Server での Tableau Prep Conductor の有効化および構成
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/prep_conductor_config_server_overview.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/prep_conductor_config_server_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7a551e1a5f785c1351187c322f905e3a9d24059a4fdf9b45ae54c3a8826a23d7
description: Enable and configure Tableau Prep Conductor on Tableau Server with Data Management.
products:
  - Tableau Prep
  - Tableau Data Management
---
[メイン コンテンツに進む](#main-content)

# Tableau Server での Tableau Prep Conductor の有効化および構成

_Tableau Server バージョン 2019.1 以降でサポートされています。_

Tableau Prep Conductor は データ管理 を介して、ユーザーベースまたはコアベースである展開ごとにライセンスされています。展開には、ライセンスされている本番環境の Tableau Server インストールのほか、本番環境インストールをサポートし、ライセンスされている非本番環境の Tableau Server インストールが含まれています。展開の詳細については、「[Tableau 導入ガイド](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_welcome.htm)」を参照してください。

Tableau Prep Conductor のライセンス発行の仕組みについては、[データ管理 のライセンス](https://help.tableau.com/v0.0/server-linux/ja-jp/dm_license.htm)を参照してください。

### Server のトポロジ

Tableau Server をインストールし、データ管理 プロダクト キーを使用して Tableau Prep Conductor を有効にすると、セットアップ プログラムによって Tableau Prep Conductor が既定で自動的に有効になります。

分散インストールでは、バックグラウンダーをインストールしている任意のノードで Tableau Prep Conductor の 1 つのインスタンスが既定で有効になっています。下の例では、バックグラウンダーも有効になっているノード 2 と 3 で Tableau Prep Conductor が有効になっていますが、ノード 1、4、5 では有効になっていません。

![Tableau Server の \[ステータス\] ページでは、バックグラウンダーも有効になっているノード 2 と 3 で Tableau Prep Conductor が有効になっていますが、ノード 1、4、5 では有効になっていないことを示しています。](Img/prep_conductor_multinode.png)

以下は、そのワークフローを視覚的に表現したものです。

![新しい Tableau Server のインストールと構成、および既存の Tableau Server のアップグレードのプロセスを説明するフローチャート。](/tableau/next/ja-jp/server-linux/ja-jp/Img/prep_conductor_config_server_workflow.png)

## 次の手順:

Tableau Server の新規インストール: [手順 1 (新規インストール): Tableau Server を Tableau Prep Conductor と一緒にインストール](https://help.tableau.com/v0.0/server-linux/ja-jp/prep_conductor_new_install.htm)

既存の Tableau Server のインストール: [手順 1 (既存インストール): Tableau Prep Conductor の有効化](https://help.tableau.com/v0.0/server-linux/ja-jp/prep_conductor_add_to_existing_install.htm)

### 実行可能なユーザー

サーバー管理者は Tableau Server をインストールし、Tableau Prep Conductor を有効にすることができます。

サーバーレベルの設定は Tableau Server 管理者が構成でき、サイトレベルの設定は、Tableau Server およびサイトの管理者が構成できます。

## このセクションの他の記事