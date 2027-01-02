---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e75bb71ccf29d7cef70da3d73a39f98dfeb74f4ec800b49ec5aaae22f3f551ed
title: サイトとは
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/sites.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/sites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 297bc4f246eceba69a44c72ed541e2e6745a7be96a00c153d0a103056925c71d
description: Understand what a site is and multi-tenancy in Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# サイトとは

これまで、_サイト_を「接続されているコンピューターの集まり」または「Web サイト」の略語として使用していた方もいるでしょう。Tableau では、サイトという言葉を、Tableau Server の同じインスタンス上の他のグループおよびコンテンツから壁で守られている、ユーザー、グループ、およびコンテンツ (ワークブック、データ ソース) の集まりを意味するために使用します。つまり、Tableau Server はマルチテナント機能をサポートしており、サーバー管理者はサーバー上で複数セットのユーザーやコンテンツ向けの複数のサイトを作成できます。

すべてのサーバー コンテンツは、サイト単位でパブリッシュ、アクセス、および管理されます。各サイトには専用の URL と専用のユーザー セットがあります (各サーバー ユーザーを複数のサイトに追加できる場合でも)。各サイトのコンテンツ (プロジェクト、ワークブック、およびデータ ソース) は、他のサイトのコンテンツから完全に隔離されます。

あなたがTableau Server展開のサーバー管理者なら、サイト、(プロジェクトに対して) いつサイトを使用するかなどについての詳細を、「**Manage Server** (サーバー管理)」セクションの[「サイトの概要」](https://help.tableau.com/current/server/ja-jp/sites_intro.htm "新しいブラウザー タブでトピックを開く")で学ぶことができます。

**注:** この記事は、Tableau Server 展開上でのサイトの構成に関する内容を記載しています。Tableau Cloud については、[「サイト管理者のロールとタスク」](https://help.tableau.com/current/online/ja-jp/to_site_startup.htm "新しいブラウザー タブで Tableau Cloud ヘルプを開きます。")を参照してください。

## サイト管理者のタスク

サーバー管理者サイト ロールがユーザーに Tableau Server 展開全体への無制限のアクセスを与える場合、サイト管理者サイト ロールは、ユーザーにサイトレベルで無制限または最小限の制限があるアクセスを与えます。サイト管理者 Creator とサイト管理者 Explorer の違いは、データ接続およびパブリッシュのアクセス レベルにあります。いずれのサイト ロールもサイト自体の管理とサイト ユーザーの管理を許可しています。詳細については、[ユーザーのサイト ロールの設定](https://help.tableau.com/current/server-linux/ja-jp/users_site_roles.htm)を参照してください。

サーバー管理者は、サーバー レベルとサイト レベルの両方で作業できますが、2 つのタスク レベルは区別されています。サイト管理者は、通常、組織内の Tableau ユーザーがデータ ソースおよびワークブックのパブリッシュ、共有、管理、およびそれらへの接続ができるようにするフレームワークを作成および管理する責任を担う担当者として定義されています。そのため、サイト管理者のタスクには以下のような作業が含まれます (どちらのサイト ロールもこのレベルのアクセスを許可しています)。

- サイトのデータ ソースおよびワークブックを整理するための、プロジェクト階層の作成。
    
    これには、プロジェクト レベルの管理をプロジェクト リーダーに委託することを含めることもできます。
- ユーザーに必要なコンテンツのみへのアクセスを許可するための、グループの作成およびパーミッションの割り当て。
- ユーザーの追加と削除、サイト ロールの割り当て。
    
    これは、サイトで既定で許可されています。ただし、サーバー管理者は、このアクセスをサーバー レベルのみに制限することができます。
- サイトの抽出およびサブスクリプション スケジュールの管理。
- サイト アクティビティの監視。

サーバー管理者とサイト管理者の違いについての詳細は、「**Manage Server (サーバー管理)**」セクションの [サイトへの管理者レベルのアクセス権](https://help.tableau.com/current/server-linux/ja-jp/sites_intro.htm#admin-access-sites)を参照してください。

## サイトの設定手順

次の表は、サイト設定の手順の概略と、詳細情報が入手できるトピックへのリンクを示しています。組織にとって有意義な任意の順序で手順を完了できます。

ただし、サイトを構成する手順を実行する前に、このセクションの記事に多少時間を割いて、サイトの認証、サイト ロール、プロジェクト、およびパーミッションについて学習することをお勧めします。理想的には、プロジェクト、グループおよび全体のパーミッション戦略について計画を立案しドキュメント化してください。そして、いくつかのプロジェクトを設定して、予備的なユーザーのセットを追加し、計画をテストして、残りのユーザーを追加する前に問題を解決します。ユーザーがサイトで作業を開始した後でも多くのサイト設定を変更できますが、本稼働後の変更は最小限に留めるように心がけてください。

<table class="simple-table" style="width: 90%; margin-left: 0; margin-right: auto;">
                    <colgroup><col style="width: 33%;">
                    <col style="width: 67%;">
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <p><strong>計画</strong>
                                </p>
                            </td>
                            <td>
                                <p>この表の上の推奨事項に加えて、どのようにサイト コンポーネントが一緒に機能しているかについての概要を<a href="https://help.tableau.com/current/server-linux/ja-jp/site_admin_planning.htm" class="xref">サイトの計画</a>で確認してください。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><strong>アクセスの構成</strong>
                            </td>
                            <td>
                                <p>サーバー管理者と作業し、ユーザーのサイトへのサインイン方法、サイトの適切な構成方法を決定します。</p>
                                <p>例えば、サーバーが SAML を使用したシングル サインオンで構成されている場合、サイトレベルでも SAML 認証を構成したいかもしれません。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><strong>プロジェクトの作成とパーミッション構造</strong>
                            </td>
                            <td>
                                <p>プロジェクトは、コンテンツの整理、プロジェクト レベルのコンテンツ管理の委託、パーミッションの効果的な管理に役立ちます。始めるには、<a href="https://help.tableau.com/current/server-linux/ja-jp/projects.htm" class="xref">プロジェクトを使用したコンテンツへのアクセスの管理</a>を参照してください。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><strong>ユーザーの追加</strong>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>サイトにサインインできるユーザーを決定します。<a href="https://help.tableau.com/current/server-linux/ja-jp/sites_addusers.htm" class="xref">サイトへのユーザーの追加</a>を参照してください。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><strong>データを <span class="mc-variable Variables.ProductName variable">Tableau Server</span> に送る</strong>
                            </td>
                            <td>
                                <p>プロジェクトとパーミッション構造作成後、吟味されたデータ ソースをサイト上の適切なプロジェクトにパブリッシュし管理するために、承認済みのユーザーを指定します。</p>
                                <p>組織によっては、1 人で複数の Tableau ロールを務める場合があります。通常、サイト管理者はデータ案内人でもあります。つまり、サイト管理者は Tableau データ接続の作成、パブリッシュ、および管理を行います。ご自分がサイト管理者である場合は、サイト管理者 Creator サイト ロールが割り当てられていることを確認してください。</p>
                                <p>サイトにコンテンツがパブリッシュされたら、接続情報 (認証資格情報、アクセス トークン) を管理しスケジュールを更新することができます。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/schedule_add.htm" class="xref">定期的なデータ更新</a>を参照してください。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><strong>サイトの使用率とパフォーマンスの分析</strong>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>使用、パフォーマンス、その他のメトリクスを監視します。<a href="https://help.tableau.com/current/server-linux/ja-jp/adminview.htm" class="xref">管理ビュー </a>を参照してください。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>