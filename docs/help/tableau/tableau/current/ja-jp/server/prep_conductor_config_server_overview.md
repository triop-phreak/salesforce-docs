---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 15a8671d05377c7acd2c3f9e3bd410d7b6a3bbb5ec3b9079ead8b93676625b9e
title: Tableau Server での Tableau Prep Conductor の有効化および構成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/prep_conductor_config_server_overview.md
canonical_url: https://help.tableau.com/current/server/ja-jp/prep_conductor_config_server_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 865c7975a33b34f657e6c434e81a6d6080e9a54fa064438692998dda91c9c29b
description: Enable and configure Tableau Prep Conductor on Tableau Server with Data Management.
products:
  - Tableau Prep
  - Tableau Data Management
---
[メイン コンテンツに進む](#main-content)

# Tableau Server での Tableau Prep Conductor の有効化および構成

_Tableau Server バージョン 2019.1 以降でサポートされています。_

Tableau Prep Conductor は データ管理 を介して、ユーザーベースまたはコアベースである展開ごとにライセンスされています。展開には、ライセンスされている本番環境の Tableau Server インストールのほか、本番環境インストールをサポートし、ライセンスされている非本番環境の Tableau Server インストールが含まれています。展開の詳細については、「[Tableau 導入ガイド](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_welcome.htm)」を参照してください。

Tableau Prep Conductor のライセンス発行の仕組みについては、[データ管理 のライセンス](https://help.tableau.com/current/server/ja-jp/dm_license.htm)を参照してください。

### Server のトポロジ

Tableau Server をインストールし、データ管理 プロダクト キーを使用して Tableau Prep Conductor を有効にすると、セットアップ プログラムによって Tableau Prep Conductor が既定で自動的に有効になります。

分散インストールでは、バックグラウンダーをインストールしている任意のノードで Tableau Prep Conductor の 1 つのインスタンスが既定で有効になっています。下の例では、バックグラウンダーも有効になっているノード 2 と 3 で Tableau Prep Conductor が有効になっていますが、ノード 1、4、5 では有効になっていません。

![Tableau Server の \[ステータス\] ページでは、バックグラウンダーも有効になっているノード 2 と 3 で Tableau Prep Conductor が有効になっていますが、ノード 1、4、5 では有効になっていないことを示しています。](Img/prep_conductor_multinode.png)

以下は、そのワークフローを視覚的に表現したものです。

![新しい Tableau Server のインストールと構成、および既存の Tableau Server のアップグレードのプロセスを説明するフローチャート。](/tableau/current/ja-jp/server/ja-jp/Img/prep_conductor_config_server_workflow.png)

## 次の手順:

Tableau Server の新規インストール: [手順 1 (新規インストール): Tableau Server を Tableau Prep Conductor と一緒にインストール](https://help.tableau.com/current/server/ja-jp/prep_conductor_new_install.htm)

既存の Tableau Server のインストール: [手順 1 (既存インストール): Tableau Prep Conductor の有効化](https://help.tableau.com/current/server/ja-jp/prep_conductor_add_to_existing_install.htm)

### 実行可能なユーザー

サーバー管理者は Tableau Server をインストールし、Tableau Prep Conductor を有効にすることができます。

サーバーレベルの設定は Tableau Server 管理者が構成でき、サイトレベルの設定は、Tableau Server およびサイトの管理者が構成できます。

## このセクションの他の記事