---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 432bf0aba7d18986dda9e7be2a1934dceb06b5609aefd0b434301c06809ab9dc
title: Tableau Server のインストールと構成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/install_config_top.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/install_config_top.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d3857066042343738150c81f45c0f4114114cffc25045c52a1777a658376007a
description: Install and configure Tableau Server, including the initial node setup.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server のインストールと構成

このページの下部で参照されているトピックは、Tableau Server のインストールおよび構成を行うためのステップを説明しています。分散展開 (クラスター) をインストールする場合、このトピックの手順を使用して最初のノードをインストールし、次に追加ノードをインストールするために[分散型高可用性 Tableau Server インストール](https://help.tableau.com/current/server-linux/ja-jp/distrib_ha.htm)を参照してください。

インストールの実行後、ライセンス認証、Tableau Server の登録、認証などのさまざまな設定を行い、セットアップを続行する必要があります。

## その他のインストール方法

Tableau Server のインストールに使用できる代わりの方法がいくつかあります。

- 本番以外の環境で Tableau Server をインストールするためのクイック スタート手順が必要な場合は、[インストールのジャンプスタート](https://help.tableau.com/current/server-linux/ja-jp/jumpstart.htm)を参照してください。
- エンタープライズ対応の 4 ノードのリファレンス アーキテクチャを階層型データ センターに導入する方法を説明するエンドツーエンドの手順については、「[企業環境への Tableau Server 導入ガイド](https://help.tableau.com/current/guides/enterprise-deployment/ja-jp/edg_intro.htm)」を参照してください。
- インターネットへの接続がない環境で Tableau Server をしている場合は、[Tableau Server を未接続の (エア ギャップ) 環境にインストールする](https://help.tableau.com/current/server-linux/ja-jp/install_air_gapped.htm)を参照してください。
- Tableau Server をさまざまなクラウド プラットフォームにインストールすることもできます。[パブリック クラウド サービスで Tableau Server をセルフホストする](https://help.tableau.com/current/server-linux/ja-jp/ts_tableau_server_cloud_overview.htm)を参照してください。

## サーバー展開計画の検証

組織に新しい Tableau Server 展開をインストールする前に、オプションを注意深く評価する必要があります。ほとんどの組織の場合、Tableau Cloud は、セルフホストしている Tableau Server よりも信頼性、パフォーマンス、コスト効率が高い分析ソリューションを提供します。組織に対する Tableau Cloud の有効性に関する詳細については、ブログ投稿「[分析を Cloud に移行する必要がありますか (英語)](https://www.tableau.com/ja-jp/blog/should-i-move-my-analytics-cloud)」を参照してください。

すでに Tableau Server を実行していて、Tableau Cloud への移行を検討している場合は、「[Tableau Cloud 手動移行ガイド](https://help.tableau.com/current/guides/migration/ja-jp/emg_intro.htm)」を参照してください。

## はじめる前に

Tableau Server をインストールするには、ハードウェア要件を満たすコンピューターが必要です。使用するコンピューターが最小要件を満たしているが、推奨される最小要件を満たしていない場合、情報メッセージが表示されます。この場合は、コンピューターのハードウェアは Tableau のトライアル版をインストールできますが、これは本番環境には適切ではありません。詳細については、[インストールの前に...](https://help.tableau.com/current/server-linux/ja-jp/requ.htm)を参照してください。

## インストール手順

次の手順では、1 台のコンピューターで Tableau Server をインストールする方法について説明します。この手順を使用して、単一サーバー展開に Tableau Server をインストールします。この手順を使用して、マルチノード Tableau Server 展開に最初のノードをインストールします。手順を連続して実行します。

1. [TSM のインストールと初期化](https://help.tableau.com/current/server-linux/ja-jp/setup.htm)
2. [Tableau Server のライセンス認証と登録](https://help.tableau.com/current/server-linux/ja-jp/activate.htm)
3. [初期ノード設定の構成](https://help.tableau.com/current/server-linux/ja-jp/config_general.htm)
4. [管理者アカウントの追加](https://help.tableau.com/current/server-linux/ja-jp/startup.htm)
5. [インストールの検証](https://help.tableau.com/current/server-linux/ja-jp/validate_install_linux.htm)

## このセクションの他の記事