---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b26757f112542aa2d78dbb7a018b83371fc27f81f42e982ddc148390eb72cf7d
title: 評価に関する役割と責任
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/blueprint/bp_tableau_admin_roles_responsibilities.md
canonical_url: https://help.tableau.com/current/blueprint/ja-jp/bp_tableau_admin_roles_responsibilities.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 445a8d9fc2f0502b299ff520cbd3328019468caa9893fd648cd51d06a9d9fece
description: Blueprint guidance on assigning measurement and monitoring responsibilities to admin roles.
---
[メイン コンテンツに進む](#main-content)

# 評価に関する役割と責任

> [!TIP]
> 
> このコンテンツは、Tableau Blueprint の一部です。Tableau Blueprint は、組織がデータの活用方法を拡大および改善して、影響力を強化できるよう支援する成熟したフレームワークです。使用を開始する前に、まず[評価](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment)を受けてください。

最初の計画段階では、[Tableau プロジェクトチームの役割と責任](https://help.tableau.com/current/blueprint/ja-jp/bp_project_team_roles_responsibilities.htm)を定義し、割り当てました。組織や導入環境の規模によっては、評価と監視の責任を複数のチームで分担することがあります。

少なくとも、1 人の Tableau Server 管理者または 1 人の Tableau Cloud サイト管理者を指定することが必要です。組織が Tableau を使い始めたばかりの場合や、導入規模が小さい場合は、1 人の担当者がモニタリングと測定の責任を果たすだけでなく、コンテンツの構成、パーミッション、ユーザーとユーザー グループの管理といった日々の業務を行うタスクもこなすことができます。より大規模な導入環境の場合、これらの役割は通常、技術プラットフォームと、Tableau Server または Tableau Cloud アプリケーションの監視のみに注力します。詳しくは、「[監視に関する役割と責任](https://help.tableau.com/current/blueprint/ja-jp/bp_administrative_roles_responsibilities.htm)」をご覧ください。

Tableau の使用をさらに広く拡張するようになると、コンテンツ使用状況、ユーザーエンゲージメント、採用を評価する責任を、それぞれの分野でのビジネス目標や主要指標、予想されるトラフィックおよび振る舞いに関してより深く理解している他のユーザーに委任することが必要になります。Tableau サイト管理者およびプロジェクトリーダーの役割には管理責任範囲があります。サイト管理者の責任範囲は Tableau Server サイトレベルまたは Tableau Cloud サイトレベルであり、プロジェクトリーダーの責任範囲はプロジェクトです。

<table class="table--plain">
                    <thead>
                        <tr>
                            <th>
                                <p>Tableau に関する役割</p>
                            </th>
                            <th>
                                <p>評価責任</p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <p>Tableau サイト管理者</p>
                            </td>
                            <td>
                                <p>サイトで Tableau Server のユーザー、グループ、コンテンツの一部を分離する必要がある場合、Tableau Server サイト管理者は既定およびカスタムのサイトレベルの管理ビューを使用して、コンテンツとデータ ソースのトラフィック、コンテンツのパフォーマンスとサイズ、ジョブのステータス、直接および 間接的なユーザーの関わり、およびログイン頻度や最終ログインからの日数などのその他の行動を測定します。</p>
                                <p>Tableau Cloud の場合、サイト管理者は最高レベルの管理者の役割を担います。Tableau Cloud サイト管理者は、既定のサイトレベルの管理ビューと Tableau Cloud 管理者インサイトを使用して、コンテンツとデータソースのトラフィック、コンテンツのパフォーマンスとサイズ、ジョブのステータス、直接的および間接的なユーザーエンゲージメントのほか、ログイン頻度や最終ログインからの日数などの振る舞いを評価します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>プロジェクトリーダー</td>
                            <td>プロジェクトリーダー設定により、複数のユーザーがプロジェクトとその子プロジェクト、およびそれらプロジェクト内のすべてのワークブックとデータソースにアクセスできるように設定できます。プロジェクト リーダーは、プロジェクト所有者や管理者でなくてもかまいません。プロジェクトリーダーは、Tableau Server インサイトまたは Tableau Cloud インサイトから作成されたコンテンツを使用して、それぞれのプロジェクトのコンテンツ使用状況とユーザーエンゲージメントを評価します。</td>
                        </tr>
                    </tbody>
                </table>