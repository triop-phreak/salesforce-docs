---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c6c22f49f71d250fe506a4b68eec6ec3bf6d52c0db2f6a2709ff7329402cbd6e
title: Tableau Cloud+ を使い始める
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/to_tab_cloud_plus_get-started.md
canonical_url: https://help.tableau.com/current/online/ja-jp/to_tab_cloud_plus_get-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ad00c059833c1b58bd35f913efa4b05ea39b3a8e52d44fc294e5ca29733bf534
description: Get started with Tableau Cloud+ edition features.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Tableau Cloud+ エディションを使い始める

Tableau Cloud+ エディションは Tableau Cloud で利用できます。AI を搭載したセルフサービス分析を、組織の隅々まで浸透させることを目的として設計されています。大規模または複雑な環境向けに設計された高度な機能を備えており、Tableau Agent を活用した高度な AI 機能、50 サイトの上限、リリース プレビュー、Tableau Cloud の Premier Success などを利用できます。

Tableau Cloud+ エディションには設定が必要な機能がいくつか含まれており、このトピックでは、それぞれの機能に対して必要な操作を説明します。一部は Tableau Cloud+ 固有の機能ですが、Tableau Cloud の他のエディションと共有する機能もあります。いくつかの機能は、Salesforce での設定が必要です。

最初のステップは、お客様のタイプによって異なります。

- Tableau の新しいお客様
    
    Tableau Cloud の新しいお客様は、Tableau Cloud+ エディションの独自の機能を試してみる前に、Tableau Cloud に慣れておく必要があります。最初に「[はじめに](https://help.tableau.com/current/online/ja-jp/to_get_started.htm)」と「[Tableau Cloud+ Edition について](https://help.tableau.com/current/online/ja-jp/to_tab_cloud_plus_features.htm)」を参照してから、以下の設定手順を実行してください。
- Tableau Cloud の既存のお客様
    
    Tableau Cloud の既存のお客様が Tableau Cloud+ にアップグレードする場合は、「移行」に関して行うことはほとんどありません。既存のサイトはそのまま残ります (サイトを「移行」する必要はありません) が、Tableau Cloud+ 独自の設定をいくつか行う必要があります。

## Tableau Cloud+ 機能を使用するための Tableau Cloud と Salesforce の構成

以下の Tableau Cloud+ 機能を使用するには、事前の構成が必要です。

- **Tableau Pulse**: [Tableau Pulse 用にサイトをセットアップする](https://help.tableau.com/current/online/ja-jp/pulse_set_up.htm)を参照してください (**注:** 同じトピック[Tableau Pulse における Tableau の AI](https://help.tableau.com/current/online/ja-jp/pulse_set_up.htm#tableau-ai)で説明されているように、主要なメトリクスの Tableau Pulse サマリーを必ず有効化してください)。
- Prep、Catalog、Web 作成における **Tableau Agent**: Tableau Agent を有効にするには、「[Tableau Cloud サイトで AI を有効にする](https://help.tableau.com/current/online/ja-jp/setup_tabAI_site_setting.htm)」を参照してください。
    
    そのためには、各 Tableau Cloud サイト_および_ Einstein 生成 AI が構成されている Salesforce 組織での構成が必要です。また、Data 360 インスタンスも必要になります。
    
    - Data 360 のインスタンスを所有していない Tableau Cloud+ のお客様には、インスタンスが提供されます。
    - Enterprise エディション以上の Salesforce 組織をお持ちでないお客様には、Tableau Cloud+ ライセンスの一部として 1 つ提供されます。
- **Data 360** 管理者ユーザーを設定し、Data 360 をオンにして Data 360 を構成します。「[ステップ 2: Data Cloud アーキテクト ユーザーを設定する](https://help.tableau.com/current/online/ja-jp/setup_tabAI_site_setting.htm#setup_dc_permissions)」を参照してください。

以下の機能は Tableau Cloud+ に固有のものではありませんが、Tableau Cloud インスタンスに重要な追加機能を提供します。

- **データ管理**: [データ管理 について](https://help.tableau.com/current/online/ja-jp/dm_overview.htm) (リソース ブロックが 1 つ付属。詳細については、「[リソース ブロック](https://help.tableau.com/current/online/ja-jp/to_resource_blocks.htm)」を参照してください)。
- **Advanced Management**: [Tableau Cloud 上の Tableau Advanced Management について](https://help.tableau.com/current/online/ja-jp/itm_intro.htm)
- **Tableau Cloud Manager**: TCM を使用して複数の Tableau Cloud サイトを管理します。Tableau Cloud+ のお客様は、最大 50 サイトを利用できます。TCM の詳細については、「[Tableau Cloud Manager の使用](https://help.tableau.com/current/online/ja-jp/cloud_manager_intro.htm)」を参照してください。
- [Premier Success](https://www.salesforce.com/jp/services/success-plans/overview/premier-success-plans/): 専門家のガイダンスと迅速なサポートにより、Tableau の価値を最大限に引き出します。
- [eLearning](https://www.tableau.com/ja-jp/learn/training/elearning): 自分のスケジュールに合わせて、自分のペースで Tableau を学ぶことができます。