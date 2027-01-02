---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b763c26df4c67a2eb078ec4d91df2bd44cc9b55b2742fb1eb5642cc5f6a37686
title: Tableau の導入
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/blueprint/bp_deployment.md
canonical_url: https://help.tableau.com/current/blueprint/ja-jp/bp_deployment.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0ec83f54894044df0f676fa3e71aea7b719629b9213e159e088c55791b775d88
description: Blueprint overview of planning a Tableau deployment to solve business problems at any scale.
---
[メイン コンテンツに進む](#main-content)

# Tableau の導入

> [!TIP]
> 
> このコンテンツは、Tableau Blueprint の一部です。Tableau Blueprint は、組織がデータの活用方法を拡大および改善して、影響力を強化できるよう支援する成熟したフレームワークです。使用を開始する前に、まず[評価](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment)を受けてください。

データと分析に重きを置くのに、これほど良いタイミングはありません。規模にかかわらず企業はすでにデータを収集していますが、まず間違いなくその一部だけを分析して、ビジネス上の問題の解決、競争優位性の獲得、企業変革の推進を行っているはずです。急増する企業データやデータベーステクノロジー、そして分析スキルの需要の高まりに伴い、今日の最も有能な IT 組織はすでに、セルフサービスの実現に重点を移しました。その方法が、規模に応じた Tableau の導入と運用に加え、ビジネスユーザーとエキスパートが同様にコンテンツを作成し利用できるように、多種多様なデータソースの整理、統合、一元管理を行うことです。

Tableau は、エンタープライズアーキテクチャを左右するのではなく、それに合わせられる柔軟性の幅を重視しています。Tableau Server および Tableau Cloud は、既存のテクノロジー投資を活用し、IT インフラストラクチャと融合して、ユーザーのためのセルフサービス型モダン分析プラットフォームを実現します。オンプレミス、クラウド、ホスティングという選択肢があり、お客様の要件に合ったバージョンの Tableau を利用できます。3 つのタイプの比較表を以下に示します。

<table style="width: 100%;">
                    <colgroup><col>
                    <col>
                    <col>
                    </colgroup><thead>
                        <tr>
                            <td>タイプ</td>
                            <td>長所</td>
                            <td>短所</td>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Tableau Server -オン プレミス</td>
                            <td>
                                <p>ハードウェアとソフトウェアの完全な管理</p>
                                <p>インフラストラクチャとデータはファイアウォールの内側</p>
                            </td>
                            <td>
                                <p>ハードウェアとソフトウェアの管理に専任の管理者が必要</p>
                                <p>ネットワーク外 (モバイル、外部) からのアクセスには別のインフラストラクチャが必要</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau Server - パブリック クラウド (IaaS)</td>
                            <td>
                                <p>マネージドハードウェア上のソフトウェアの完全な管理</p>
                                <p>インフラストラクチャとデータは同じ場所 (クラウドに移行した場合)</p>
                                <p>必要に応じてハードウェアの運用を開始/停止できる柔軟性</p>
                            </td>
                            <td>
                                <p>ソフトウェアの管理に専任の管理者が必要</p>
                                <p>ネットワーク外 (モバイル、外部) からのアクセスには別のインフラストラクチャが必要</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau Cloud (SaaS)</td>
                            <td>
                                <p>完全ホスティング型のソリューション (ハードウェア、ソフトウェアのアップグレード)</p>
                                <p>迅速な導入</p>
                                <p>外部のオーディエンスでもアクセスが簡単</p>
                            </td>
                            <td>
                                <p>マルチテナント環境のシングルサイト</p>
                                <p>キューブは非サポート</p>
                                <p>ゲストアカウントのアクセス不可</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

発見の段階で、IT 部門は対応する導入タイプについて「[Tableau のエンタープライズアーキテクチャの調査](https://help.tableau.com/current/blueprint/ja-jp/bp_enterprise_architecture.htm)」を終え、組織の部門やチームから「[Tableau のデータと分析の調査](https://help.tableau.com/current/blueprint/ja-jp/bp_data_analytics_survey.htm)」を回収しているはずです。この「エンタープライズアーキテクチャの調査」は、Tableau と統合する予定のテクノロジーやプラットフォームに対する、社内の標準とプロセスを明確にするのに役立ちます。

組織内の役割と責任に応じて、システム管理者と指名された Tableau Server 管理者が、IT 部門の担当者と協力して Tableau Server をインストールする必要があります。Tableau Cloud の場合は、既存のテクノロジーと統合してサイト設定を構成します。ビジネス チームが実施するデータと分析の調査で、データのユースケース、対象ユーザーの規模、ユーザーを特定し、優先順位を付けます。この両方の調査で集められた情報を使って、Tableau Server のサイジングやインストール、構成、または Tableau Cloud の統合や構成など、導入戦略を策定することになります。管理者は、Tableau Server のインストールまたは Tableau Cloud の構成に加え、該当する場合はクライアントソフトウェア (Tableau Prep Builder、Tableau Desktop、Tableau Mobile、Tableau Cloud 向け Tableau Bridge) のインストールの計画も行う必要があります。

このヘルプでは、システム統合と導入のベストプラクティスが取り上げられています。導入戦略の策定に役立ててください。なお、Tableau Server のインストール前に計画 ([Windows](https://help.tableau.com/current/server/ja-jp/plan.htm) | [Linux](https://help.tableau.com/current/server-linux/ja-jp/plan.htm)) と、ベースライン構成 ([Windows](https://help.tableau.com/current/server/ja-jp/server_baseline_config.htm) | [Linux](https://help.tableau.com/current/server-linux/ja-jp/server_baseline_config.htm)) を見直しましょう。全ヘルプは、「Tableau Server を始める前に」 ([Windows](https://help.tableau.com/current/server/ja-jp/get_started_server.htm) | [Linux](https://help.tableau.com/current/server-linux/ja-jp/get_started_server.htm)) で見ることができます。エンタープライズ IT 管理者の方は、リファレンスアーキテクチャのコンテキストで企業向けの手引きとなる導入ガイダンス、「[企業環境への Tableau Server 導入ガイド](https://help.tableau.com/current/guides/enterprise-deployment/ja-jp/edg_intro.htm)」もご覧ください。リファレンスアーキテクチャは、業界標準の企業環境への導入を反映しています。このリファレンスアーキテクチャは、セキュリティ、スケール、パフォーマンスの各ベンチマークへの準拠を検証し、業界標準のベストプラクティスを確認しています。

Tableau Cloud サイトの構成と管理については、「[サイト管理者のロールとタスク](https://help.tableau.com/current/online/ja-jp/to_site_startup.htm)」をご覧ください。

## このセクションの他の記事