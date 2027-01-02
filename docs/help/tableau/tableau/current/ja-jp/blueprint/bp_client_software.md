---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a200752e5dafd8424a680ae2a6ce127d8f3078add823762294d27ad2c7b864a9
title: Tableau Desktop と Tableau Prep Builder の導入
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/blueprint/bp_client_software.md
canonical_url: https://help.tableau.com/current/blueprint/ja-jp/bp_client_software.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c71303f95f16ad4da00eea2a87d1ff23b27052d7c5165402020b227878a3759b
description: Blueprint guidance on deploying Tableau Desktop and Prep Builder to Creator-licensed users.
---
[メイン コンテンツに進む](#main-content)

# Tableau Desktop と Tableau Prep Builder の導入

> [!TIP]
> 
> このコンテンツは、Tableau Blueprint の一部です。Tableau Blueprint は、組織がデータの活用方法を拡大および改善して、影響力を強化できるよう支援する成熟したフレームワークです。使用を開始する前に、まず[評価](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment)を受けてください。

管理者は Creator ライセンスを持つユーザーに対し、[Tableau Desktop と Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_automate.htm) の配布やインストールを行います。パッケージ化したインストールファイルを作成する場合、インストールをカスタマイズし、インストール作業中にエンドユーザーに対してメッセージを表示しないようにすることができます。また、Windows や Mac の PC に Tableau Desktop か Tableau Prep Builder をインストールする場合は、既定のデータベース接続のドライバーもインストールされます。既定のドライバーの一覧は、「[インストールの前に](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_intro.htm)」をご覧ください。これらの一部またはすべてのドライバーをインストールしない場合は、Tableau Desktop のインストール プログラムの \[カスタマイズ\] ペインでリストをカスタマイズすることができます。[既定のドライバー以外のドライバー](http://tableau.com/ja-jp/support/drivers)が必要な場合は、各 PC にインストールする必要があります。

仮想デスクトップサポートの機能を使うと、非永続仮想デスクトップや定期的にイメージの再適用を行う PC で、Tableau 導入環境を最適化することができます。仮想デスクトップサポートを有効にした場合、Tableau がホスティングするライセンス有効性確認のサービスに Tableau Desktop や Tableau Prep Builder が接続できないと、所定の時間後に Tableau ライセンスのプロダクトキーやログインベースのライセンス管理は自動的に認証が解除されます。つまり、Tableau ライセンスのプロダクトキーやログインベースのライセンス管理を使用している場合は、更新やライセンス認証解除を行う必要はありません。なお、Tableau ライセンスのプロダクトキーを使用している PC では、定期的にインターネットに接続する必要があります。ログインベースのライセンス管理が行われている仮想デスクトップでは、Tableau Server と通信する必要があります。詳細については、「[仮想デスクトップ サポートの構成」](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_license_deactivate.htm)を参照してください。

ベストプラクティスによる推奨事項

ログインベースのライセンス管理を強く推奨します。有効化の最大数に達したことによるエラーを減らし、仮想デスクトップのユーザーエクスペリエンスを強化できるうえ、プロダクトキーを管理する必要もありません。  

ログインベースのライセンス管理の場合、Tableau Desktop の使用状況は Tableau Server の既定の管理ビューで確認できます。またプロダクト キーを使用している場合は、[Tableau Desktop ライセンス レポートの構成](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_reporting_admin.htm)の手順に従って Tableau Desktop ライセンス レポートをセットアップおよび構成し、ライセンス追跡のセクションの説明に従って、サーバーの構成を続行することができます。