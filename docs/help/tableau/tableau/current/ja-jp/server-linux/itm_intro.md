---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b7467dd6ff821bdf1f2092eb3d577c79a184d67f45f8bfdf3a15278ed948dd33
title: Advanced Management について
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/itm_intro.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/itm_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 143208f984d7a48dde6d377174142cfae88639300d6ad7a3cbcb5473c8cf231f
description: Overview of Tableau Advanced Management capabilities on Tableau Cloud.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Tableau Server 上の Tableau Advanced Management について

**重要:** 2024 年 9 月 16 日以降、Advanced Management は独立したアドオン オプションとしては利用できなくなりました。Advanced Management 機能をご利用いただけるのは、以前に Advanced Management をご購入いただいた場合、または、次の特定のエディションのライセンスをご購入いただいている場合に限られます (Tableau Cloud で利用可能な Tableau Enterprise、Tableau Cloud+、Tableau+ Bundle、あるいは Tableau Server で利用可能な Tableau Enterprise、Tableau Server+)。

Tableau Advanced Management は、セキュリティ、管理性、拡張性の機能が強化された、Tableau Server の機能のコレクションです。Tableau Enterprise をお持ちの場合は、Advanced Management を利用できます。

**注:** Tableau Advanced Management には、いくつかの Tableau Server 機能と、個別にインストールされている 2 つのツール、Tableau Content Migration Tool と Tableau Resource Monitoring Tool が含まれています。詳細については、このトピック後半の[機能に関する表](#feature_table)を参照してください。

## Advanced Management のライセンス要件

Advanced Management は、Tableau Server での導入環境ごとにライセンスが付与され、ユーザーベースまたはコアベースの場合があります。展開には、ライセンスされている本番環境の Tableau Server インストールのほか、実稼働環境のインストールをサポートし、ライセンスされている非本番環境の Tableau Server インストールが 2 つ含まれています。展開の詳細については、[エンドユーザーライセンス契約に関する文書](https://mkt.tableau.com/files/Documentation.pdf?_ga=2.77356117.133433043.1563398594-1734029830.1510592172)を参照してください。

- Advanced Management は、ライセンスが付与されている Tableau Server 展開でのみ有効にすることができます。つまり、Advanced Management プロダクト キーを適用する前に、ユーザーベースまたはコアベースの有効なキーを使用して Tableau Server をまずライセンス認証する必要があります。Advanced Management 機能を購入してプロダクト キーを取得する方法については、アカウント マネージャーに問い合わせてください。
- プロダクト キーがアクティブで有効な場合は、Advanced Management に含まれているすべての機能を使用できます。
- Advanced Management のプロダクト キーを削除または非アクティブ化すると、有効な Advanced Management ライセンスを必要とする機能を使用できなくなります。関連付けられたデータは削除されません。ライセンスの有効期限が切れる場合の状況については、各機能にわずかな違いがある場合があります。個々の機能の詳細については、以下の表のリンクを参照してください。

次の表では、有効な Advanced Management ライセンスを必要とする含まれている機能を示しています。

<table style="width: 100%;" class="table--plain">
                        <colgroup><col>
                        <col>
                        </colgroup><thead>
                            <tr>
                                <th>機能</th>
                                <th>説明</th>
                                <th>機能を使用する要件</th>
                                <th>バージョン</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><a href="https://help.tableau.com/current/server-linux/ja-jp/rmt-intro.htm" class="xref">Tableau Resource Monitoring Tool について</a>
                                </td>
                                <td><span class="mc-variable Variables.ProductName variable">Tableau Server</span> の正常性を包括的に確認できます。<span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> を使用すると、読み込み時間の遅延、抽出の失敗、その他の重要な問題を引き起こす原因を特定でき、エンド ユーザー エクスペリエンスに影響を与える問題に前もって対応するのに役立ちます。</td>
                                <td>監視している <span class="mc-variable Variables.ProductName variable">Tableau Server</span> インストール には <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> ライセンスが必要です。</td>
                                <td>
                                    <p>2019.3 以降で利用可能です。</p>
                                    <p>Linux のサポートは、バージョン 2020.4 で導入されました。</p>
                                </td>
                            </tr>
                            <tr>
                                <td><a href="https://help.tableau.com/current/server-linux/ja-jp/cmt-intro.htm" class="xref">Tableau Content Migration Tool について</a>
                                </td>
                                <td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> を使用すると、Tableau Server のプロジェクト間、サイト間、展開間でコンテンツを簡単にコピーまたは移行できます。独立した Tableau Server インストールにあるプロジェクト間 (Tableau Server の開発インスタンスと本番インスタンスの間など)、または単一の Tableau Server インストールにあるプロジェクト間で実行可能です。</td>
                                <td>
                                    <ul>
                                        <li>移動元の Tableau Server (コンテンツの移動元である Server) と移動先の Tableau Server (コンテンツの移動先である Server) の両方には、有効な <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> ライセンスが必要です。</li>
                                        <li>Content Migration Tool は .NET 4.6.1 をサポートするバージョンの Microsoft Windows (Windows 7 以降、Windows Server 2008R2 以降) にインストールされる必要があります。</li>
                                    </ul>
                                </td>
                                <td>バージョン 2019.3 以降で利用可能です。</td>
                            </tr>
                            <tr>
                                <td><a href="https://help.tableau.com/current/server-linux/ja-jp/activity_log_overview.htm" class="xref">アクティビティ ログ</a>
                                </td>
                                <td>アクティビティ ログによって、イベントがローカル ハード ドライブの vizportal ログ フォルダーに書き込まれ、さらなる分析と監査が行われます。</td>
                                <td>
                                    <p>Tableau Server には有効な <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> ライセンスが必要です。</p>
                                </td>
                                <td>バージョン 2022.3 以降で利用可能です。</td>
                            </tr>
                            <tr>
                                <td><a href="https://help.tableau.com/current/server-linux/ja-jp/server_external_repo.htm" class="xref">Tableau Server 外部リポジトリ</a>
                                </td>
                                <td>Tableau Server リポジトリを Tableau Server 外部に展開できます。Tableau Server リポジトリは、すべてのユーザー インタラクション、抽出の更新などに関するデータを格納する PostgreSQL データベースです。</td>
                                <td>外部リポジトリを使用している Tableau Server には <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> ライセンスが必要です。</td>
                                <td>
                                    <p>バージョン 2019.3 以降で利用可能です。</p>
                                    <p>- AWS は、Tableau Server バージョン 2019.3 以降でサポートされています。</p>
                                    <p>- Azure は Tableau Server バージョン 2020.4 以降でサポートされています。</p>
                                </td>
                            </tr>
                            <tr>
                                <td><a href="https://help.tableau.com/current/server-linux/ja-jp/server_node_roles.htm" class="xref">ノード ロールによるワークロード管理</a>
                                </td>
                                <td>ノード ロールを使用すると、Tableau Server インストールで特定のタイプのワークロードが処理される場所を構成できます。ノード ロール機能を使用すると、リソースを特定のワークロード (抽出更新、サブスクリプションなど) 専用にしたり、ワークロードに合わせて拡張したりできます。</td>
                                <td>Tableau Server には有効な <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> ライセンスが必要です。</td>
                                <td>バージョン 2019.3 以降で利用可能です。</td>
                            </tr>
                            <tr>
                                <td><a href="https://help.tableau.com/current/server-linux/ja-jp/security_kms.htm" class="xref">Tableau Server のキー管理システム</a>
                                </td>
                                <td>Tableau Server で抽出暗号化のために AWS と KMS を使用するように構成する追加機能が得られます。</td>
                                <td>Tableau Server には有効な <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> ライセンスが必要です。</td>
                                <td>
                                    <p>バージョン 2019.3 以降で利用可能です。</p>
                                    <p>- AWS は、Tableau Server バージョン 2019.3 以降でサポートされています。</p>
                                    <p>- Azure は Tableau Server バージョン 2021.1 以降でサポートされています。</p>
                                </td>
                            </tr>
                            <tr>
                                <td><a href="https://help.tableau.com/current/server-linux/ja-jp/server_external_filestore_storage.htm" class="xref">Tableau Server 外部ファイル ストア</a>
                                </td>
                                <td>ネットワークに接続されているストレージ (NAS) をファイル ストアとして使用できます。これにより、ファイル ストアを Tableau Server でローカルに実行する必要がなくなりました。</td>
                                <td>Tableau Server には有効な <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> ライセンスが必要です。</td>
                                <td>バージョン 2020.1 以降で利用可能です。</td>
                            </tr>
                            <tr>
                                <td>Tableau バックグラウンダーのリソース制限</td>
                                <td>Tableau Server リソース制限マネージャーは、設定されたリソース制限に対するバックグラウンダー リソースの使用状況を追跡し、リソース制限が正しく適用されていることを確認します。</td>
                                <td>Tableau Server には有効な <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> ライセンスが必要です。</td>
                                <td>バージョン 2022.1 以降で利用可能です。</td>
                            </tr>
                            <tr>
                                <td><a href="https://help.tableau.com/current/server-linux/ja-jp/server_tsig_overview.htm" class="xref">Tableau Server の独立したゲートウェイ</a>
                                </td>
                                <td>Tableau Server の独立したゲートウェイを使用すると、Tableau Server が管理するリバース プロキシを別のコンピューターにインストールできます。DMZ に独立したゲートウェイをインストールして、サーバーのインストールとすべてのデータのセキュリティを確保します。独立したゲートウェイはさまざまな構成で使用でき、クライアント接続の要求に合わせて拡張できます。</td>
                                <td>Tableau Server には有効な <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> ライセンスが必要です。</td>
                                <td>バージョン 2022.1 以降で利用可能です。</td>
                            </tr>
                        </tbody>
                    </table>

## Advanced Management プロダクト キーを有効化する

Advanced Management ライセンスは Tableau Server インストールに適用され、ユーザーベースとコアベース両方のインストールに使用できます。

ここでは、Tableau Server インストールで Advanced Management を有効化する方法の概要を説明します。

TSM Web インターフェイスの使用

1. ブラウザーで TSM を開きます。
    
    https://<tsm-computer-name>:8850
2. **\[構成\]** タブで **\[ライセンス発行\]** をクリックします。**\[ライセンス認証\]** をクリックします。
3. Advanced Management プロダクト キーを入力するか貼り付けて、**\[アクティブ化\]** をクリックします。
4. **\[登録\]** ページで登録情報を入力し、**\[登録\]** をクリックします。
5. 登録が完了したら、プロンプトに従って Tableau Server を再起動します。
    
    **注:** これが新しい Tableau Server のインストールであり、Tableau Server プロダクト キーを適用する前に Advanced Management キーを適用する場合、エラーが表示されます。とはいえ、上記の手順でインストールを続行し、Tableau Server プロダクト キーを適用してかまいません。

TSM CLI の使用

1. Tableau Server クラスタ内のノードでコマンド プロンプトを管理者として開きます。
2. ライセンスを認証するには、次のコマンドを Advanced Management プロダクト キーと一緒に実行します。
    
    `tsm licenses activate -k <server-management-add-on-product key>`
    
    **注:** これが新しい Tableau Server インストールの場合、コマンドを 2 回実行してください。1 回目は Tableau Server プロダクト キーと一緒に、次に Advanced Management のプロダクト キーと一緒に実行します。
3. 変更を適用し、サーバーを再起動します。
    
    `tsm pending-changes apply`

### 実行可能なユーザー

Advanced Management ライセンス キーを認証できるのは、サーバー管理者だけです。

## このセクションの他の記事