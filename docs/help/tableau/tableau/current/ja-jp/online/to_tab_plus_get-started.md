---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 82eb4e4f7fde2ccb8ef4c4f56ce6e3af8f77180beede0b8e3bc04201071f3ea3
title: Tableau+ Bundle の使用の開始
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/to_tab_plus_get-started.md
canonical_url: https://help.tableau.com/current/online/ja-jp/to_tab_plus_get-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4bd1cafd226bba85312e573526e62666fb3162ac28f04f37d2a38b043d4218f6
description: Get started with Tableau+ Bundle features.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Tableau+ Bundle の使用の開始

Tableau+ Bundle は、Tableau Cloud および Tableau Next 上で、セルフサービス分析と AI エージェントによる分析を組織全体に浸透させるために設計された包括的なパッケージです。大規模または複雑な環境向けに設計された高度な機能を備えており、リリース プレビュー、50 サイトの上限、Tableau Agent などの高度な AI 機能、Tableau Cloud の Premier Success などを利用できます。Tableau+ Bundle を利用すると、AI エージェントを活用した世界初の分析プラットフォームである Tableau Next にもアクセスできます。

Tableau+ Bundle には設定が必要な機能がいくつか含まれており、このトピックでは、それぞれの機能に対して必要な操作について説明します。Tableau+ Bundle 固有の機能もあれば、Tableau Cloud のエディションと共有される機能もあります。いくつかの機能は、Salesforce での設定が必要です。

最初のステップは、お客様のタイプによって異なります。

- Tableau の新しいお客様
    
    Tableau Cloud の新しいお客様は、Tableau+ Bundle の独自の機能を試してみる前に、Tableau Cloud に慣れておく必要があります。最初に[はじめに](https://help.tableau.com/current/online/ja-jp/to_get_started.htm)と[Tableau+ Bundle について](https://help.tableau.com/current/online/ja-jp/to_tab_plus_features.htm)を参照してから、以下の設定手順を実行してください。
- Tableau Cloud の既存のお客様
    
    Tableau Cloud の既存のお客様が Tableau+ Bundle にアップグレードする場合、「移行」に関して行うことはほとんどありません。既存のサイトはそのまま残ります (サイトを「移行」する必要はありません) が、Tableau+ Bundle 独自の機能を利用するにはいくつかの設定を行う必要があります。

## Tableau+ Bundle 機能を使用するための Tableau Cloud と Salesforce の構成

以下の Tableau+ Bundle 機能を使用するには、事前の構成が必要です。

- **Tableau Pulse**: [Tableau Pulse 用にサイトをセットアップする](https://help.tableau.com/current/online/ja-jp/pulse_set_up.htm)を参照してください (**注:** 同じトピック[Tableau Pulse における Tableau の AI](https://help.tableau.com/current/online/ja-jp/pulse_set_up.htm#tableau-ai)で説明されているように、主要なメトリクスの Tableau Pulse サマリーを必ず有効化してください)。
- Prep、Catalog、Web 作成における **Tableau Agent**: Tableau Agent を有効にするには、「[Tableau Cloud サイトで AI を有効にする](https://help.tableau.com/current/online/ja-jp/setup_tabAI_site_setting.htm)」を参照してください。
    
    そのためには、各 Tableau Cloud サイト_および_ Einstein 生成 AI が構成されている Salesforce 組織での構成が必要です。また、Data 360 インスタンスも必要になります。
    
    - Data 360 インスタンスをお持ちでない Tableau+ Bundle のお客様には、Data 360 インスタンスが提供されます。
    - Enterprise Edition 以上の Salesforce 組織をお持ちでないお客様には、Tableau+ バンドルの一部として 1 つ提供されます。
- **Data 360** 管理者ユーザーを設定し、Data 360 をオンにして Data 360 を構成します。「[ステップ 2: Data Cloud アーキテクト ユーザーを設定する](https://help.tableau.com/current/online/ja-jp/setup_tabAI_site_setting.htm#setup_dc_permissions)」を参照してください。

以下の機能は Tableau+ Bundle に固有のものではありませんが、Tableau Cloud インスタンスに重要な追加機能を提供します。

- **データ管理**: [データ管理 について](https://help.tableau.com/current/online/ja-jp/dm_overview.htm) (リソース ブロックが 1 つ付属。詳細については、「[リソース ブロック](https://help.tableau.com/current/online/ja-jp/to_resource_blocks.htm)」を参照してください)。
- **Advanced Management**: [Tableau Cloud 上の Tableau Advanced Management について](https://help.tableau.com/current/online/ja-jp/itm_intro.htm)
- **Tableau Cloud Manager (TCM)**: TCM を使用して複数の Tableau Cloud サイトを管理します。Tableau+ Bundle のお客様は、最大 50 サイトまで利用できます。TCM の詳細については、「[Tableau Cloud Manager の使用](https://help.tableau.com/current/online/ja-jp/cloud_manager_intro.htm)」を参照してください。
- [Premier Success](https://www.salesforce.com/jp/services/success-plans/overview/premier-success-plans/): 専門家のガイダンスと迅速なサポートにより、Tableau の価値を最大限に引き出します。
- [eLearning](https://www.tableau.com/ja-jp/learn/training/elearning): 自分のスケジュールに合わせて、自分のペースで Tableau を学ぶことができます。