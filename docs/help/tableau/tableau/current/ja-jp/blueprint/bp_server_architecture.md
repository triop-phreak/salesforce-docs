---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 125cc93b73f559582ef6d06b27c86fbbc53ed0c3a439a72ff4b31cf7e34fd8f0
title: Tableau プラットフォームアーキテクチャ
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/blueprint/bp_server_architecture.md
canonical_url: https://help.tableau.com/current/blueprint/ja-jp/bp_server_architecture.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b555c7827f55016324538967f89a45ae86fe6826c6f4b7f5f6adda93531fb1ef
description: Blueprint overview of the Tableau platform architecture for Tableau Server and Tableau Cloud.
---
[メイン コンテンツに進む](#main-content)

# Tableau プラットフォームアーキテクチャ

> [!TIP]
> 
> このコンテンツは、Tableau Blueprint の一部です。Tableau Blueprint は、組織がデータの活用方法を拡大および改善して、影響力を強化できるよう支援する成熟したフレームワークです。使用を開始する前に、まず[評価](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment)を受けてください。

## Tableau Server

Tableau Server は、ユーザーに包括的なモダン分析プラットフォームを提供します。Tableau のアーキテクチャは柔軟なため、どこからでもプラットフォームを実行することができます。Tableau Server は、オンプレミスでも、プライベートクラウドやデータセンターにも、Amazon EC2、Google Cloud プラットフォーム、MS Azure、あるいは Alibaba Cloud にもインストールできます。Tableau Server は、仮想化プラットフォームでも実行できます。

複数のサーバープロセスが連携して、さまざまな階層でサービスを実行します。プロセスの連携方法について詳しくは、Tableau Public での「[Tableau Server プロセス](https://public.tableau.com/ja-jp/profile/technical.product.marketing#!/vizhome/TableauServerProcessScenarios/ServerArchitectureFlow?publish=yes)」をご覧ください。Tableau Server は IT インフラの多くのコンポーネントと統合されるため、Tableau Server が IT インフラとどのように統合されるかを理解することが重要です。プロセスについて詳しくは、「Tableau Server プロセス」 ([Windows](https://help.tableau.com/current/server/ja-jp/processes.htm) | [Linux](https://help.tableau.com/current/server-linux/ja-jp/processes.htm)) をご覧ください。企業に適した最小限の Tableau Server 導入のためのリファレンス アーキテクチャに導入されている Tableau Server プロセスの詳細については、「Tableau Server 導入ガイド」の[「パート 2 - Tableau Server 導入レファレンス アーキテクチャを理解する」](https://help.tableau.com/current/guides/enterprise-deployment/ja-jp/edg_part2.htm)を参照してください。

## Tableau Cloud

Tableau Cloud はサービスとしてのソフトウェア (SaaS) であり、マルチテナント (共有コンピューティング) 環境内で、地理的に分散した何千ものユーザーに何千ものサイトを提供するように拡張できます。Tableau Cloud は、高可用性とクラウドアーキテクチャのベストプラクティスを活用して、信頼できるエクスペリエンスを実現します。Tableau Cloud は、ネットワークの組み合わせ (オンプレミス、プライベートクラウド、パブリッククラウド) に対応するハイブリッドデータアーキテクチャをサポートしています。下図に、Tableau 社内の Tableau Cloud 導入環境の概要を示します。

![クライアントからさまざまなデータベースやクラウド プラットフォームを経由して Tableau Cloud サーバーに送信されるデータ要求のパスを示す図。](/tableau/current/ja-jp/blueprint/ja-jp/Img/bp_tol_architecture.png)

Tableau はさまざまなネットワークで多数のデータソースを管理します。それらには SQL Server、PostgreSQL、MySQL、Redshift、Snowflake、Google Big Query、およびフラットファイルが含まれます。パブリッククラウドのデータ接続は通常、直接行われます。プライベート接続については、Tableau Bridge サービスのプールにより、オンプレミスのライブクエリ機能または VPC データベースクエリ機能、およびスケジュールされた抽出の更新が容易になります。

詳細については、以下を参照してください。

- [Tableau Cloud の拡張性に関するホワイトペーパー](https://www.tableau.com/ja-jp/learn/whitepapers/tableau-online-scalability-overview-proof-points)
- [クラウドデータへの直接接続](https://help.tableau.com/current/online/ja-jp/to_connect_live_sql.htm)
- [Tableau Bridge の使用の開始](https://help.tableau.com/current/online/ja-jp/qs_refresh_local_data.htm)
- [Bridge の展開計画](https://help.tableau.com/current/online/ja-jp/to_bridge_scale.htm)