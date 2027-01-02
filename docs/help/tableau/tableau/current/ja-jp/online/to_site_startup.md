---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: abd42fb08379df7f72b5dd3406dbc296bfa0dac202e896f425a579b39b3408da
title: サイト管理者のロールとタスク
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/to_site_startup.md
canonical_url: https://help.tableau.com/current/online/ja-jp/to_site_startup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 15e630fe6508a1e0091478a3fe487dd19dfbd7dbc6b396312f1d52dc3cafa5d0
description: Understand the site administrator role and tasks on Tableau Cloud.
---
[メイン コンテンツに進む](#main-content)

# サイト管理者のロールとタスク

このトピックは、Tableau Cloud サイト管理者の典型的な役割と、関連するデータ マネージャーの役割との相違について説明します。その後、サイト管理者が Tableau Cloud サイトを設定するために完了するコア タスクを一覧します。このセクションの追加のトピックでは、各手順について詳しく説明しています。

## サイト管理者の役割の定義方法

サイト管理者は、組織内の Tableau Desktop ユーザーがデータ ソースおよびワークブックのパブリッシュ、共有、管理、およびそれらへの接続ができるようにフレームワークを作成および管理する責任を担う担当者として定義されています。たとえば、サイト マネージャーは、サイトにパブリッシュされたコンテンツを直接操作するのではなく、サイト ユーザーとそれらのパーミッションについて操作します。

Tableau Cloud サイト管理者は、通常、組織の IT チームに所属しています。組織に正式な IT チームがない場合、サイト管理者は、この役割を担う Tableau Desktop に精通したユーザーであることがあります (言わば、_障害対応管理者_)。

### 通常、サイト管理者の責任の範疇外のタスク

このドキュメントでは、サイト管理者とデータ マネージャーの役割を区別しています。データ マネージャーはデータ ソースを作成し、それを Tableau Cloud にパブリッシュする役割を担います。それでも、組織によっては同じ担当者が両方の役割を担う場合もあります。実際には、環境に適した方法でこれらの責任を分担することになります。データ マネージャーの責任の範疇の詳細については、[「データ ソースとワークブックのパブリッシュ」](https://help.tableau.com/current/pro/desktop/ja-jp/help.htm#publish_overview.htm)を参照してください。

## サイトの設定手順

次の表は、サイトを設定する手順の概略を示しています。組織にとって有意義な任意の順序で手順を完了できます。このトピックの末尾に、各手順の詳しい参照先へのリンクが一覧されています。

サイトを構成する前に、サイトの認証オプション、ユーザーのサイト ロール、プロジェクト、およびパーミッションに精通しておくことをお勧めします。プロジェクト、グループおよび全体のパーミッション戦略について計画を立案しドキュメント化してください。これらの問題を解決するために、さまざまな設定を試行するためのテスト プロジェクトを設定するのも良い方法です。ユーザーがサイトで作業を開始した後でも多くのサイト設定を変更できますが、本稼働後の変更は最小限に留めるように心がけてください。

<table style="width: 90%; margin-left: 0; margin-right: auto;" class="simple-table">
                    <colgroup><col>
                    <col>
                    </colgroup><thead>
                        <tr>
                            <td><strong>ロゴのアップロード</strong>
                            </td>
                            <td>
                                <p>このシンプルな最初の手順は、組織のブランドをサイトに統合する一方、環境に慣れるために役立ちます。サインインして、<span class="uicontrol">[設定]</span> ページに移動し、示された場所にロゴをアップロードします。</p>
                            </td>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><strong>サイト アクセスの構成</strong>
                            </td>
                            <td>
                                <p>組織でシングル サインオンを使用している場合は、Google アカウントまたは SAML 認証を使用するようにサイトを構成できます。それ以外の場合は、各ユーザーが <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span> に一意の電子メール アドレスとパスワードを使用してサインインする既定の Tableau ID 認証を使用できます。</p>
                                <p>認証タイプに加え、ユーザーが初回のサインインの後、Tableau <em>クライアント</em>から直接サインイン可能にするかどうかを決定できます。これは既定では有効になっています。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><strong>プロジェクトの作成</strong>
                            </td>
                            <td>
                                <p>プロジェクトは、サイトにパブリッシュされたデータ ソースおよびワークブックへのユーザーのアクセス (パーミッション) を管理するために役立ちます。<span class="uicontrol">既定</span>プロジェクトのすべてのコンテンツに既定のグループとパーミッションを設定し、プロジェクトをロックして、その後、それを作成するその他のプロジェクトのテンプレートとして使用できます。</p>
                                <p>プロジェクトはステージング環境として使用することもできます。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><strong>パーミッション構造の設定</strong>
                            </td>
                            <td>
                                <p>Tableau では、パーミッションはサイト ロールと連携して、サイトおよびそのコンテンツへのユーザーのアクセスを形成します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><strong>ユーザーの追加</strong>
                            </td>
                            <td>
                                <p><span class="mc-variable Variables.ProductName variable">Tableau Cloud</span> にアクセスする各ユーザーはサインインする必要があります。サイトにサインインできるユーザーを決定します。Google または SAML 認証が有効になっている場合、どのユーザーがシングル サインオン認証資格情報を使用してサインインし、どのユーザーが TableauID 認証資格情報を使用してサインインするかを決定します。</p>
                                <p>認証タイプに基づいて、一度に複数のユーザーを追加またはインポートできます。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><strong>データを <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span> に送る</strong>
                            </td>
                            <td>
                                <p>吟味されたデータ ソースをサイトにパブリッシュする <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> ユーザー (つまり、前述のデータ マネージャーの役割を担う担当者) を指名しておくことをお勧めします。これらは、他の Tableau ユーザーが接続できる共有データ ソースとなります。</p>
                                <p>サイト管理者として、データ ソース パーミッションを一元管理できます。サイト管理者またはデータ マネージャーが一元管理できるその他の属性には、接続情報 (認証資格情報、アクセス トークン) およびクラウド データ ソースの更新スケジュールがあります。詳細については、<a href="https://help.tableau.com/current/online/ja-jp/to_keep_data_fresh.htm" class="xref">データを最新に保つ</a>を参照してください。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><strong>サイトの使用率とパフォーマンスの分析</strong>
                            </td>
                            <td>パブリッシュされたデータ ソースとワークブックの使用率、抽出更新タスクの成功、ユーザー アクティビティなどを監視できます。</td>
                        </tr>
                    </tbody>
                </table>

## このセクションの他の記事