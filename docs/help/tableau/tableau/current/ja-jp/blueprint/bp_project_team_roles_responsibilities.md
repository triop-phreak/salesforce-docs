---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 28f2510854aa8a1c57acbe6e230b686a5430c4723519bd49263087cc78976d82
title: Tableau プロジェクトチームの役割と責任
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/blueprint/bp_project_team_roles_responsibilities.md
canonical_url: https://help.tableau.com/current/blueprint/ja-jp/bp_project_team_roles_responsibilities.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 97be777c43373c6eb6230e0d8ad3b124a76d753f2c29a6794b12fcf38163ffad
description: Blueprint overview of the cross-functional project team roles across IT, admins, and content creators.
---
[メイン コンテンツに進む](#main-content)

# Tableau プロジェクトチームの役割と責任

> [!TIP]
> 
> このコンテンツは、Tableau Blueprint の一部です。Tableau Blueprint は、組織がデータの活用方法を拡大および改善して、影響力を強化できるよう支援する成熟したフレームワークです。使用を開始する前に、まず[評価](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment)を受けてください。

部門の枠を超えたプロジェクトチームには、IT/BI プロフェッショナル、Tableau 管理者、一部のコンテンツ作成者 (データスチュワードとコンテンツ作成者) が参加し、次のことに取り組みます。

- [Tableau のガバナンス](https://help.tableau.com/current/blueprint/ja-jp/bp_governance.htm)のプロセス、ポリシー、ガイドラインの確立を含め、分析への取り組みを規定して維持する
- ビジネス上の要件や法規制上の要件に従って組織のデータを管理するために、役割と責任を規定する
- Tableau 導入を計画して遂行し、モダン分析に対する組織のビジョンを実現する
- ポリシーと手順を定期的に見直して、変化し続けるビジネスニーズに対応しそれに合わせて発展する

下に示したそれぞれの役割では、組織の規模と、個々の役割の特化の度合いに応じて、大規模な組織なら 1 人が 1 つの役割を、小規模な組織なら各人が複数の役割を受け持つ場合もあります。何より重要なのは、各役割は必要になった時点で割り当てるのであり、プロジェクトチームの人数に割り当てるのではないということです。下の図には、プロジェクトチームの役割が組織の構造のどこに当てはまる可能性があるかが示されています (大規模な導入の場合、各事業部門にコミュニティリーダーがいることもあります)。

![プロジェクト チームの役割が会社の報告構造のどこに位置づけられるかを視覚的に表す階層型組織図。](/tableau/current/ja-jp/blueprint/ja-jp/Img/bp_project_team_roles_responsibilities.png)

注: Tableau Server と Tableau Cloud はどちらもマルチテナンシーをサポートしています。Tableau Server 管理者は、ユーザーやコンテンツを分割して管理タスクの責任を委任するためにサイトを作成し、サイトレベルの管理を行うサイト管理者を指名することができます。一方、Tableau Cloud サイト管理者は、サイト設定の管理、コンテンツ整理のためのプロジェクト作成、管理タスクの責任の委任を行います。

## IT/BI プロフェッショナルの役割

IT/BI プロフェッショナルは、Tableau をエンタープライズアーキテクチャに統合し、Tableau ユーザーがセキュアで管理された状態でデータを利用できるようにすることに、全員で責任を持つ役割を持っています。IT と分析の担当部門が同じか分かれているかは、企業によって異なります。導入の計画、インストール、構成、そして継続的な管理と監視には、IT/BI プロフェッショナルが必ず関わらなければなりません。

当初はミーティングを 1 ～ 2 週間に 1 回開いて、プロジェクトチーム全体で導入の計画と進捗状況の確認を行ってください。運用手順が固まったら、アップグレード、サーバーインフラストラクチャのスケーリング、他システムとの統合を予定していない限り、ミーティングの頻度を減らすことができます。

<table class="table--plain">
                    <thead>
                        <tr>
                            <th>
                                <p>IT/BI プロフェッショナルの役割</p>
                            </th>
                            <th>
                                <p>責務</p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <p>分析ディレクターまたは <br>IT サービスオーナー</p>
                            </td>
                            <td>
                                <p>分析ディレクターは、組織内での分析の導入や適応、戦略的な取り組みに基づいた調整、ユーザーイネーブルメントおよびユーザー利用などを含めた、Tableau の利用を担当します。<br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>エンタープライズアーキテクト</p>
                            </td>
                            <td>
                                <p>エンタープライズアーキテクトはテクノロジー面の要件を明らかにし、Tableau をエンタープライズアーキテクチャの標準に組み込みます。</p>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>セキュリティ &amp; コンプライアンス管理者</p>
                            </td>
                            <td>
                                <p>セキュリティ &amp; コンプライアンス管理者は、セキュリティとデータセキュリティに関する社内のポリシー、そして社外の法規制上の要件を会社に順守させることに責任を負います。</p>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>データベース管理者</p>
                            </td>
                            <td>
                                <p>データベース管理者は、組織内でデータベースの管理、監視、メンテナンス、セキュリティに責任を持ちます。データエンジニアやデータスチュワードと連携して、データアクセスを提供し、Tableau に接続するデータソースのモデル化、構造化、最適化を支援します。<br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>システム管理者</p>
                            </td>
                            <td>
                                <p>システム管理者はデータセンターまたはクラウドで、Tableau Server か Tableau Bridge がインストールされているハードウェアとオペレーティングシステムのインストール、構成、管理、メンテナンスを行うとともに、ビジネスおよびテクノロジー上の戦略に従って会社のポリシーを実施します。<br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>ネットワーク管理者</p>
                            </td>
                            <td>
                                <p>ネットワーク管理者は、Tableau Server または Tableau Cloud にアクセスするための SSL、VPN、Tableau Bridge、モバイルネットワークなどのネットワークの通信と接続を維持します。</p>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>クライアント管理者</p>
                            </td>
                            <td>
                                <p>クライアント管理者は、データベースドライバー、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>、Tableau Prep Builder、Tableau Mobile、Tableau Bridge などのクライアントソフトウェアのインストールと構成を行います。</p>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>プロジェクトマネージャー</p>
                            </td>
                            <td>
                                <p>プロジェクトマネージャーは、効果的な人員配置とさまざまなグループとの関係管理を行い、効率的にリソースを割り当てて活用し、協力的で意欲が高く成功するチームを維持することによって、プロジェクトが予定通りに予算内で実施されるようにします。<br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>コミュニティリーダー</p>
                            </td>
                            <td>
                                <p>コミュニティリーダーは、サポートリソース、エンゲージメントイベント、社内ユーザー間のつながりの構築、分析の普及活動などを含めた、ユーザーイネーブルメントに関係した取り組みを調整します。</p>
                                <p>注: すべての組織が、これらの責任を担う専任のポジションを設けているわけではありません。<br></p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## Tableau 管理者の役割

Tableau Server 管理者はサーバーアプリケーションの運用に責任を負い、Tableau サイト管理者は[サイトが使用される場合に](https://help.tableau.com/current/server/ja-jp/sites_intro.htm)、担当するサイト、パーミッション、コンテンツ、ユーザーに責任を負います。

当初はミーティングを 1 ～ 2 週間に 1 回開いて、プロジェクトチーム全体で導入の進捗状況、コンテンツ使用状況、ユーザーエンゲージメントの確認を行ってください。運用手順が固まったら、アップグレード、インフラストラクチャの変更やスケーリング、あるいはモバイルや高度な分析環境、拡張可能な機能などの新機能の導入を予定していない限り、管理者ミーティングを月 1 回に減らすことができます。

<table class="table--plain">
                    <thead>
                        <tr>
                            <th>
                                <p>管理者の役割</p>
                            </th>
                            <th>
                                <p>責務</p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <p>Tableau Server の管理者</p>
                            </td>
                            <td>
                                <p>Server 管理者は、Tableau Server の設定、Server 上のすべてのサイト、ユーザーおよびグループ、すべてのコンテンツ資産 (プロジェクト、データソース、ワークブックなど) へのフルアクセス権を保有し、サーバーヘルス全体を監視および維持します。</p>
                                <p>&nbsp;</p>
                                <p>Tableau Server 管理者向けの KPI については、「<a href="https://help.tableau.com/current/blueprint/ja-jp/bp_monitoring.htm" class="xref">Tableau の監視</a>」をご覧ください。<br><br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Tableau サイト管理者</p>
                            </td>
                            <td>
                                <p>Tableau Server の場合、Tableau サイト管理者は、サイトのユーザーとグループの作成および管理、サイト上のコンテンツを整理するためのプロジェクト作成、ユーザー (グループ) のコンテンツアクセスに対するパーミッションの割り当てを実行します。また、コンテンツの宣伝や認定、サイト内での分析の利用状況の測定も行っています。</p>
                                <p>Tableau Cloud の場合、サイト管理者は最高レベルの管理者の役割を担います。サイト設定の管理、コンテンツ整理のためのプロジェクト作成、管理タスクの責任の委任を行います。また、コンテンツの宣伝や認定、サイト内での分析の利用状況の測定も行っています。</p>
                                <p>&nbsp;</p>
                                <p>Tableau サイト管理者向けの KPI については、「<a href="https://help.tableau.com/current/blueprint/ja-jp/bp_measure_user_engagement.htm" class="xref">Tableau のユーザーエンゲージメントとユーザー利用の評価</a>」をご覧ください。</p>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## Tableau コンテンツ作成者の役割

コンテンツ作成者にはデータスチュワードも含まれます。プロジェクトチームに選ばれたそれぞれのコンテンツ作成者は、自身のビジネス分野とデータを深く理解するとともに、組織のポリシーと手順の作成に大きく貢献することが重要です。プロジェクトチームに任命されたコンテンツ作成者は、Tableau チャンピオンと呼ばれます。詳しくは、「[Tableau サポートのプロセス](https://help.tableau.com/current/blueprint/ja-jp/bp_support_processes.htm)」をご覧ください。

当初の導入時、データスチュワードとコンテンツ作成者は、立ち上げの時点でコンテンツ利用者が使う認証済みデータソースと関連するワークブックを作成する必要があります。このグループが見出したボトルネックや問題はすべて、導入のどの段階にあるかに応じて、検討や解決のためにプロジェクトチーム全体やエグゼクティブの「管理機関」と共有しなければなりません。

当初はミーティングを 1 ～ 2 週間に 1 回開いて、プロジェクトチーム全体で導入の進捗状況、コンテンツ使用状況、ユーザーエンゲージメントの確認を行ってください。コンテンツ作成者の週次ミーティングでは、ベストプラクティスの共有、計画に加え、コンテンツ作成やワークフロー設計、コンテンツ使用状況の指標の追跡を行います。運用手順が固まったら、アップグレードのテスト、あるいはモバイルや高度な分析環境、拡張可能な機能などの新機能の導入を行っていない限り、ミーティングを月 1 回に減らすことができます。  

<table class="table--plain">
                    <thead>
                        <tr>
                            <th>
                                <p>コンテンツ作成者の役割</p>
                            </th>
                            <th>
                                <p>責務</p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <p>データ案内人</p>
                            </td>
                            <td>
                                <p>データスチュワードはビジネス分野について理解し、ビジネスプロセスと分析の間の相互関係についても理解しています。また、データへのアクセスと使用に関する手順やガイドラインが文書化されていることを確認するとともに、データベース管理者やデータエンジニアと連携して、全社規模のデータガバナンスとコンプライアンスポリシーを計画し実施します。データスチュワードには Tableau Creator ライセンスが必要です。<br><br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>コンテンツ作成者</p>
                            </td>
                            <td>
                                <p>コンテンツ作成者はダッシュボードやデータソースを作成し、パブリッシュします。また、Tableau のスキルを強化しようとしている他のユーザーにとってのリソースにもなります。コンテンツ作成者には Tableau Creator ライセンスが必要です。<br></p>
                            </td>
                        </tr>
                    </tbody>
                </table>