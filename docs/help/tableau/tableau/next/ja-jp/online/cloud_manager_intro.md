---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c0aa138232ce31846d493ce7190f3dad058b5c1c48b51f9b68e8a49773873ac6
title: Tableau Cloud Manager の使用
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/online/cloud_manager_intro.md
canonical_url: https://help.tableau.com/v0.0/online/ja-jp/cloud_manager_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 277beef2c6946b01e3ffa0928c17e16379c0267d617eef759f7ecda5f51fb036
description: Use Tableau Cloud Manager as a centralized management interface for overseeing Tableau Cloud sites.
---
[メイン コンテンツに進む](#main-content)

# Tableau Cloud Manager の使用

Tableau Cloud Manager (TCM) は、組織の Tableau Cloud サイトを監視できる、一元的な管理インターフェイスを管理者に提供します。Cloud 管理者は、サイトの作成と編集、ユーザーの管理、複数のサイトにわたるライセンスの使用数の監視を、TCM を使用して 1 つの場所から実行できます。TCM 内で行われた変更はすべて最上位レベルであるテナントに適用され、関連するすべてのサイトにわたって共有されるため、管理とガバナンスが合理化されます。

Tableau Cloud Manager REST API の機能の詳細については、[「Tableau Cloud Manager REST API」](https://help.tableau.com/current/api/cloud-manager/ja-jp/index.html)を参照してください。

Cloud 管理者は、TCM 内で明示的に割り当てられたロールである Tableau Cloud Manager にアクセスできる唯一のユーザーです。通常、ほとんどの Cloud 管理者は単一の TCM テナントにアクセスしますが、組織の構造によっては複数のテナントへのアクセスを許可することもできます。

TCM の機能について説明したので、次は Tableau Cloud 内で TCM が管理する概念について詳しく見ていきましょう。

## Tableau Cloud のテナントとサイトの管理の理解

Tableau Cloud Manager (TCM) を使い始める前に、テナントとサイトの概念を学習して Tableau Cloud の管理構造を理解することが重要です。

**テナント:** Tableau Cloud のテナントは、組織の Tableau Cloud の展開を網羅する最上位の管理レイヤーです。テナントは、すべてのサイト、ユーザー、ライセンスを包含する入れ物と考えることができます。Cloud 管理者は TCM を通じてこのレベルで操作し、Tableau Cloud を一元的に制御します。この構造内で、TCM は、ユーザーの追加や削除、ライセンス管理など、複数のサイトの設定を変更できる一元的な場所として機能します。

**サイト:** 比較すると、サイトはテナントの下にあり、特定のチーム、部門、またはプロジェクトのためのワークスペースまたは専用環境と考えることができます。各サイトには一連のコンテンツ、ユーザー、パーミッションが独自にあり、サイト管理者がそれらを管理します。サイト管理者は、ワークブック、データ ソース、ユーザー アクセス権の管理など、個々のサイトを制御できますが、テナント レベルで設定された制約の範囲内で操作します。サイトは、テナントの管理機能を渡すことなく、コラボレーションと分析に集中できる場所です。

![](/tableau/next/ja-jp/online/ja-jp/Img/tcm_tenant_sites.png)

要約すると、テナントはすべてのサイトを包含する管理レイヤーであり、サイトはチームが独立して作業できる囲まれた環境です。この構造により、テナント レベルでの一元的な制御とサイト レベルでの柔軟な管理が可能になり、組織は Tableau Cloud を効率的に、かつセキュリティを確保して拡張できるようになります。

## このセクションの他の記事