---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7be7d404a456d86bad4c2b9887ea97a7c0e6ea44b100ea35653f1f0cecaff142
title: コマンド ラインのオプションとプロパティ
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/desktopdeploy/desktop_deploy_cli_ref.md
canonical_url: https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_cli_ref.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 953c93baf5b3101418a5c2b6a681c730c352ef141e90a872f10e1293f4e55c99
description: Reference of command-line installer options and properties for Tableau Desktop.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Prep
---
[メイン コンテンツに進む](#main-content)

# コマンド ラインのオプションとプロパティ

Tableau インストーラーのコマンド ラインは、オプションとプロパティの 2 種類の値を受け入れます。オプションは、コマンド ラインの動作を制御するフラグのリストです。プロパティは、実装するアクションまたはそのリストを提供します。

## インストーラー オプション

コマンド ラインの一部として 1 つ以上のオプションを指定できます。オプションに関して、次に注意してください。

- 各オプションには、プレフィックスとしてスラッシュ (`/`) が追加されます。
- オプションは、プロパティの前に置く必要があります。

<table class="simple-table"><colgroup><col style="width: 200px;"> <col></colgroup><tbody><tr><th>オプション</th><th>説明</th></tr><tr><td><code>quiet</code></td><td>メッセージ (ステータスやインストールの進捗状況) の表示や、ユーザーの介入なしにインストーラーを実行します。インストールの完了後に製品を起動しません。</td></tr><tr><td><code>passive</code></td><td>インストーラーを実行し、ダイアログ ボックスとインストールのステータスを表示します。ただし、ユーザーに対して入力を要求しません。製品は、インストール完了後に起動します。</td></tr><tr><td><code>norestart</code></td><td>再起動の試みを抑制します。既定では、インストーラーを静音モードで実行している場合を除き、再起動前にインストーラーによってプロンプトが表示されます。</td></tr><tr><td><code>log "<em>logfile.txt</em>"</code></td><td>指定したパスおよびファイルにインストール情報を記録します。パスとファイル名を指定してください (例:<code>/log "c:\logs\logfile.txt"</code>)。既定のログ ファイルはシステム <code>%TEMP%</code> ディレクトリです。</td></tr><tr><td><code>repair</code></td><td>インストーラーを実行し、Tableau の既存のインストールを修復します。</td></tr><tr><td><code>uninstall</code></td><td>Tableau の既存のインストールをアンインストールします。</td></tr><tr><td><code>h</code></td><td>ヘルプ - インストーラーのオプションとプロパティをリストします。</td></tr></tbody></table>

## インストーラーのプロパティ

インストーラーでは、コマンド ラインに 1 つ以上のプロパティを含めることができます。これらのプロパティに関して、次に注意してください。

- 初回のインストール後、これらのプロパティは、設定の更新に使用できません。

- プロパティ名と値では、大文字と小文字が区別されます。
- 等号 (=) のいずれの側にもスペースはありません。
- 各プロパティ セットは、スペースで区切られます。
- 一部のプロパティはバージョン固有です。

<table class="simple-table">
                    <colgroup><col style="width: 257px;">
                    <col>
                    <col style="width: 150px;">
                    <col style="width: 184px;">
                    </colgroup><tbody>
                        <tr>
                            <th>プロパティ</th>
                            <th>説明</th>
                            <th>製品バージョン</th>
                            <th>値</th>
                        </tr>
                        <tr>
                            <td><code>ACCEPTEULA</code>
                            </td>
                            <td>エンド ユーザー ライセンス契約 (EULA) に同意します。このオプションを <code>1</code> に設定しない場合、Tableau を静音モードまたはパッシブ モードでインストールできません。</td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: すべてのバージョン<p>Prep: すべてのバージョン</p><p>Reader: すべてのバージョン</p><p>Public: すべてのバージョン</p></td>
                            <td>1 = 承認する<br>0 = 承認しない (既定)</td>
                        </tr>
                        <tr>
                            <td><code>ACTIVATE_KEY</code>
                            </td>
                            <td>コマンド ラインから <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> または Tableau Prep Builder をライセンス認証します。<span class="mc-variable Variables.IBA_lowercase variable">ログインベースのライセンス管理</span> を使用する環境でアクティブ化する場合以外は、プロダクト キーが必要です。インストーラー オプション <code>ACTIVATE_KEY="&lt;key&gt;"</code> を含む単一のコマンド ラインを追加します。インストーラーで <code>-activate</code> を実行してプロダクト キーを適用します。<p>詳細については、「<a href="https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_automate.htm#license" class="xref">Tableau Desktop および Tableau Prep Builder の有効化</a>」を参照してください。</p></td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: すべてのバージョン<p>Prep: 2018.1.2 以降</p><p>Reader: 利用不可</p><p>Public: 利用不可</p></td>
                            <td>引用符を使用して入力したプロダクト キー。</td>
                        </tr>
                        <tr>
                            <td><code>ACTIVATIONSERVER</code>
                            </td>
                            <td><span class="mc-variable Variables.IBA_lowercase variable">ログインベースのライセンス管理</span> を使用するときにユーザーがライセンス認証で使用する Tableau Server の既定の URL を設定します。<p>詳細については、<a href="https://help.tableau.com/current/server/ja-jp/license_lblm.htm" target="_blank">「ログインベースのライセンス管理」</a>を参照してください。</p></td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: すべてのバージョン<p>Prep: すべてのバージョン</p><p>Reader: 利用不可</p><p>Public: 利用不可</p></td>
                            <td>ユーザーを承認する <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> の URL。</td>
                        </tr>
                        <tr>
                            <td><code>ATRENABLED</code>
                            </td>
                            <td>仮想デスクトップ サポートを有効にします。これはインストール時に有効にする必要があります。または、仮想デスクトップ サポートでライセンス認証を自動的に解除する場合はレジストリを編集して有効にする必要があります。<p>詳細については、<a href="https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_license_deactivate.htm" target="_blank">「仮想デスクトップ サポートの構成」</a>を参照してください。</p></td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: すべてのバージョン<p>Prep: すべてのバージョン</p><p>Reader: 利用不可</p><p>Public: 利用不可</p></td>
                            <td>1 = 有効 (既定)<br>0 = 無効</td>
                        </tr>
                        <tr>
                            <td><code>ATRREQUESTEDDURATIONSECONDS</code>
                            </td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> または Tableau Prep Builder が ATR サービスに接続せずに実行できる時間を設定し、その時間を過ぎるとライセンスが自動的に無効化されるようにします。既定値は 1209600 秒 (14 日) です。これは ATREnabled に設定している場合にのみ適用されます。<p>既定の 14 日間を使用する場合はこのオプションを設定する必要はありません。間隔を変更するには、このオプションを使用して新しい間隔を秒単位で指定してください。たとえば、次のコマンドを実行すると、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> がインストールされ、ライセンスが自動的に無効化されるように設定したうえで、時間を 14,400 秒 (4 時間) に設定します。<br><br><code>tableau-setup-std-x64.exe /quiet ACCEPTEULA=1 ATRENABLED=1 ATRREQUESTEDDURATIONSECONDS=14400</code></p></td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: すべてのバージョン<p>Prep: すべてのバージョン</p><p>Reader: 利用不可</p><p>Public: 利用不可</p></td>
                            <td>秒単位の整数値。最小は 14,400 秒 (4 時間) で、最大は 15,552,000 秒 (6 か月) です。<p>&nbsp;</p></td>
                        </tr>
                        <tr>
                            <td><code>AUTOSAVE</code>
                            </td>
                            <td>作業を自動保存するよう Tableau を構成します。Tableau が予期せず終了した場合、ユーザーはワークブック (.twbr) ファイルまたはフロー (tflr) ファイルの復元されたバージョンを開くことができます。<p><b><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></b>: <code>AUTOSAVE=0</code> を選択すると、ユーザーは <span class="uicontrol">[ヘルプ]</span> メニューで <span class="uicontrol">[自動保存]</span> 設定を変更するオプションを使用できなくなります。</p><p>このオプションは Tableau Reader や Tableau Public では使用できません。</p><p>詳細については、<a href="https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_setting_changes.htm#autosave_off" target="_blank" class="xref">ファイルの復元をオフにする</a>を参照してください。</p></td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>:&nbsp;すべてのバージョン<p>Prep: すべてのバージョン</p><p>Reader: 利用不可</p><p>Public: 利用不可</p></td>
                            <td>1 = はい (既定)<br>0 = いいえ</td>
                        </tr>
                        <tr>
                            <td><code>AUTOUPDATE</code>
                            </td>
                            <td>製品の更新を確認するよう Tableau を構成します。ユーザーがどのバージョンの <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> に更新するかを制御することもできます。<br><br><code>AUTOUPDATE=0</code> を選択すると、ユーザーは <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> の <span class="uicontrol">[ヘルプ]</span> メニューで <span class="uicontrol">[自動更新]</span> および <span class="uicontrol">[製品の更新をチェック]</span> の設定を変更するオプションを使用できなくなります。詳細については、<a href="https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_product_updates_admin.htm" class="xref">Tableau Desktop 製品の更新の制御</a>を参照してください。</td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: すべてのバージョン<p>Prep: 利用不可</p><p>Reader: 利用不可</p><p>Public: すべてのバージョン</p></td>
                            <td>1 = はい (既定)<br>0 = いいえ</td>
                        </tr>
                        <tr>
                            <td><code>AUTOUPDATESERVER</code>
                            </td>
                            <td>Tableau 製品の更新プログラムを確認するサーバーを指定します。Tableau インストーラーに従って <code>TableauAutoUpdate.xml</code> ファイルをカスタマイズおよびホストすることで、ユーザーの更新を制御できます。詳細については、<a href="https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_product_updates_admin.htm" class="xref">Tableau Desktop 製品の更新の制御</a>を参照してください。</td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: すべてのバージョン<p>Prep: 利用不可</p><p>Reader: 利用不可</p><p>Public: 利用不可</p></td>
                            <td><code>assets.internal.lan</code> などのホスト名。既定は<br><code>downloads.tableau.com</code></td>
                        </tr>
                        <tr>
                            <td><code>CRASHDUMP</code>
                            </td>
                            <td>Tableau に問題が起き、予想外にシャットダウンした場合、クラッシュ ダンプ ファイルとログが生成されます。このオプションを使用し、コマンド ラインからこのオプションを有効または無効にしてください。<p>詳細については、「エラー <a href="https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_setting_changes.htm#error_off" target="_blank" class="xref">エラー レポートをオフにする</a>を参照してください。</p><p>このオプションは、Mac では使用できません。</p></td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: すべてのバージョン<p>Prep: すべてのバージョン</p><p>Reader: すべてのバージョン</p><p>Public: すべてのバージョン</p></td>
                            <td>1 = はい (既定)<br>0 = いいえ</td>
                        </tr>
                        <tr>
                            <td><code>CUSTOMSAMPLESDIR</code>
                            </td>
                            <td>カスタムのサンプル ワークブックへのローカル ディレクトリ パスを指定します。Tableau の既定のアクセラレーター ワークブックを、組織で最大 5 つのカスタム サンプル ワークブックに置き換えることができます。<p>詳細については、「<a href="https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_setting_changes.htm#custom_samples" class="xref">アクセラレーター ワークブックをカスタム ワークブックに置き換える (Tableau Desktop のみ)</a>」を参照してください。</p><p>適用対象は <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> のみです。</p></td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>:&nbsp;すべてのバージョン<p>Prep: 利用不可</p><p>Reader: 利用不可</p><p>Public: 利用不可</p><p></p></td>
                            <td>作成したカスタム サンプル ディレクトリへの完全なローカル ファイル パス。<p>例 "C:\Users\mkim\Documents\マイ Tableau リポジトリ\CustomSamples"</p><p>ネットワーク ディレクトリはサポートされていません。</p></td>
                        </tr>
                        <tr>
                            <td><code>DESKTOPSHORTCUT</code>
                            </td>
                            <td>デスクトップ ショートカットを作成します。</td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: すべてのバージョン<p>Prep: すべてのバージョン</p><p>Reader: すべてのバージョン</p><p>Public: すべてのバージョン</p></td>
                            <td>1 = はい (既定)<br>0 = いいえ</td>
                        </tr>
                        <tr>
                            <td><code>DISABLEEXTENSIONS</code>
                            </td>
                            <td>Tableau およびサードパーティの開発者が作成した Web アプリケーションを活用して機能を拡張するには、Viz とダッシュボードの拡張機能を有効にします。<p>既定では、拡張機能は許可されていません。このオプションをユーザーが利用できるようにしたくない場合は、<code>DISABLEEXTENSIONS=1</code> を設定してこの機能を無効にします。</p><p>この機能の詳細については、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>オンライン ヘルプの<a href="https://help.tableau.com/current/pro/desktop/ja-jp/dashboard_extensions.htm" target="_blank">「ダッシュボードの拡張機能を使用する」</a>または<a href="https://help.tableau.com/current/pro/desktop/ja-jp/viz_extensions.htm">「ワークシートへの Viz 拡張機能の追加」</a>を参照してください。拡張機能を使用する際のデータ セキュリティの詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/security_extensions.htm" target="_blank">拡張機能のセキュリティ - 導入に関するベスト プラクティス</a>」を参照してください。インストール後にこの機能を無効にする方法については、「<a href="https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_setting_changes.htm#dashboard_extensions" class="xref">ダッシュボードと Viz 拡張機能を無効にする (Tableau Desktop のみ)</a>」を参照してください。</p></td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>:&nbsp;すべてのバージョン<p>Prep: 利用不可</p><p>Reader: すべてのバージョン</p><p>Public: 利用不可</p></td>
                            <td>1 = はい<br>0 = いいえ (既定)</td>
                        </tr>
                        <tr>
                            <td><code>DISABLENETWORKEXTENSIONS</code>
                            </td>
                            <td>ネットワーク対応拡張機能は、ローカル ネットワークの内部または外部に配置可能な、Tableau 以外の Web サーバーで実行される拡張機能です。ネットワーク対応拡張機能は、設計によっては他の Web リソースと通信する可能性があります。このオプションをユーザーが利用できないようにする場合は、<code>DISABLENETWORKEXTENSIONS=1</code> と設定します。<p>拡張機能の詳細については、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>ヘルプの<a href="https://help.tableau.com/current/pro/desktop/ja-jp/dashboard_extensions.htm#Data" target="_blank">「データ セキュリティ、ネットワーク対応、およびサンドボックス拡張機能」</a>を参照してください。拡張機能を使用する際のデータ セキュリティの詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/security_extensions.htm" target="_blank">拡張機能のセキュリティ - 導入に関するベスト プラクティス</a>」を参照してください。インストール後にこの機能を無効にする方法については、「<a href="https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_setting_changes.htm#dashboard_extensions" class="xref">ダッシュボードと Viz 拡張機能を無効にする (Tableau Desktop のみ)</a>」を参照してください。</p></td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: すべてのバージョン<p>Prep: 利用不可</p><p>Reader: すべてのバージョン</p><p>Public: 利用不可</p></td>
                            <td>1 = はい<br>0 = いいえ (既定)</td>
                        </tr>
                        <tr>
                            <td><code>DISABLESANDBOXEXTENSIONS</code>
                            </td>
                            <td>
                                <p>Tableau サンドボックス拡張機能は、Tableau Web サーバーで実行される Tableau の信頼できる拡張機能です。サンドボックス拡張機能は、コンテンツ セキュリティ ポリシー (CSP) などの W3C 標準を使用します。また、この拡張機能では、Tableauサンドボックス拡張機能のホスト以外でネットワーク呼び出しを行うことはできません。このオプションをユーザーが利用できないようにする場合は、<code>DISABLESANDBOXEXTENSIONS=1</code> と設定します。</p>
                                <p>この機能の詳細については、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>オンライン ヘルプの<a href="https://help.tableau.com/current/pro/desktop/ja-jp/dashboard_extensions.htm" target="_blank">「ダッシュボードの拡張機能を使用する」</a>または<a href="https://help.tableau.com/current/pro/desktop/ja-jp/viz_extensions.htm">「ワークシートへの Viz 拡張機能の追加」</a>を参照してください。拡張機能を使用する際のデータ セキュリティの詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/security_extensions.htm" target="_blank">拡張機能のセキュリティ - 導入に関するベスト プラクティス</a>」を参照してください。インストール後にこの機能を無効にする方法については、「<a href="https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_setting_changes.htm#dashboard_extensions" class="xref">ダッシュボードと Viz 拡張機能を無効にする (Tableau Desktop のみ)</a>」を参照してください。</p>
                            </td>
                            <td>
                                <p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: 2025.3 以降</p>
                                <p>Prep: 利用不可</p>
                                <p>Reader: すべてのバージョン</p>
                                <p>Public: 利用不可</p>
                            </td>
                            <td>
                                <p>1 = はい</p>
                                <p>0 = いいえ (既定)</p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>DISABLETABTRUSTEDEXTENSIONS</code>
                            </td>
                            <td>
                                <p>Tableau で作成された拡張機能は、Tableau Web サーバーで実行される Tableau の信頼できる拡張機能です。これらの拡張機能は、Salesforce ソフトウェア開発ライフサイクル (SDLC) 標準に従って、Tableau 開発によって構築および維持されています。このオプションをユーザーが利用できないようにする場合は、<code>DISABLETABTRUSTEDEXTENSIONS=1</code> と設定します。</p>
                                <p>この機能の詳細については、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>オンライン ヘルプの<a href="https://help.tableau.com/current/pro/desktop/ja-jp/dashboard_extensions.htm" target="_blank">「ダッシュボードの拡張機能を使用する」</a>または<a href="https://help.tableau.com/current/pro/desktop/ja-jp/viz_extensions.htm">「ワークシートへの Viz 拡張機能の追加」</a>を参照してください。拡張機能を使用する際のデータ セキュリティの詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/security_extensions.htm" target="_blank">拡張機能のセキュリティ - 導入に関するベスト プラクティス</a>」を参照してください。インストール後にこの機能を無効にする方法については、「<a href="https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_setting_changes.htm#dashboard_extensions" class="xref">ダッシュボードと Viz 拡張機能を無効にする (Tableau Desktop のみ)</a>」を参照してください。</p>
                            </td>
                            <td>
                                <p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: 2025.3 以降</p>
                                <p>Prep: 利用不可</p>
                                <p>Reader: すべてのバージョン</p>
                                <p>Public: 利用不可</p>
                            </td>
                            <td>
                                <p>1 = はい</p>
                                <p>0 = いいえ (既定)</p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>DISABLE3PTRUSTEDEXTENSIONS</code>
                            </td>
                            <td>
                                <p>Tableau の信頼できるパートナーが作成した拡張機能は、Tableau Web サーバーで実行される Tableau の信頼できる拡張機能です。これらの拡張機能は、サードパーティーの認定を受けた Salesforce または Tableau パートナーによって Tableau Exchange で開発および維持されますが、Tableau が審査を行い、展開します。このオプションをユーザーが利用できないようにする場合は、<code>DISABLE3PTRUSTEDEXTENSIONS=1</code> と設定します。</p>
                                <p>この機能の詳細については、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>オンライン ヘルプの<a href="https://help.tableau.com/current/pro/desktop/ja-jp/dashboard_extensions.htm" target="_blank">「ダッシュボードの拡張機能を使用する」</a>または<a href="https://help.tableau.com/current/pro/desktop/ja-jp/viz_extensions.htm">「ワークシートへの Viz 拡張機能の追加」</a>を参照してください。拡張機能を使用する際のデータ セキュリティの詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/security_extensions.htm" target="_blank">拡張機能のセキュリティ - 導入に関するベスト プラクティス</a>」を参照してください。インストール後にこの機能を無効にする方法については、「<a href="https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_setting_changes.htm#dashboard_extensions" class="xref">ダッシュボードと Viz 拡張機能を無効にする (Tableau Desktop のみ)</a>」を参照してください。</p>
                            </td>
                            <td>
                                <p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: 2025.3 以降</p>
                                <p>Prep: 利用不可</p>
                                <p>Reader: すべてのバージョン</p>
                                <p>Public: 利用不可</p>
                            </td>
                            <td>
                                <p>1 = はい</p>
                                <p>0 = いいえ (既定)</p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>DISCOVERPANEURL</code>
                            </td>
                            <td>https 対応の URL でホストしたカスタム コンテンツを作成し、Tableau が提供する既定のコンテンツの代わりに、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> の [スタート] ページの [詳しく学ぶ] ペインに表示します。<p>コンテンツに同じレイアウトを使用するには、この<a href="https://github.com/tableau/discover-pane-template" target="_blank">テンプレート</a>を使用します。</p><p>Windows の場合は、インストール時にコマンド ラインにプロパティ DISCOVERPANEURL="&lt;https://YourWebPage.com&gt;" を含めます。</p><p>例: <code>Tableau_&lt;product_installer_name&gt;.exe DISCOVERPANEURL="https://YourWebPage.com"</code></p><p>インストール後に [詳しく学ぶ] ペインのカスタム コンテンツを構成する方法については、<a href="https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_setting_changes.htm#custom_discover_pane" class="xref">カスタム コンテンツを表示するように [詳しく学ぶ] ペインを設定する (Tableau Desktop のみ)</a>を参照してください。</p></td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: すべてのバージョン<p>Prep: 利用不可</p><p>Reader: 利用不可</p><p>Public: 利用不可</p></td>
                            <td>カスタム Web ページの URL。"https://help.tableau.com" など。</td>
                        </tr>
                        <tr>
                            <td><code>DRIVERDIR</code>
                            </td>
                            <td>ドライバーの既定の場所は、Program Files/Tableau/Drivers です。この場所は、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>、Tableau Prep Builder、Tableau Bridge で共有されます。<p>Windows では、ドライバー用にインストール ディレクトリ (既定以外) を指定できます。このオプションによってディレクトリと、HKEY_LOCAL_MACHINE\ レジストリにエントリを作成します。</p><p>変更を行ったアプリケーションにかかわりなく、最後に変更されたディレクトリが、3 つすべてのアプリケーションが指し示す新しいディレクトリです。</p><p>ドライバー ディレクトリを変更する場合は、以前のディレクトリにインストールされたドライバーを、新しいディレクトリに手動で移動する必要があります。そうしないと、アプリケーションでドライバーが見つからないことがあります。</p><p>ドライバーのコネクタ要件の詳細については、オンライン ヘルプの「<a href="https://help.tableau.com/current/pro/desktop/ja-jp/help.htm#exampleconnections_overview.htm" target="_blank">コネクタの例</a>」を参照してください。ドライバーのダウンロードの詳細については、「<a href="https://www.tableau.com/ja-jp/support/drivers" target="_blank">ドライバーのダウンロード</a>」ページを参照してください。</p></td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: すべてのバージョン<p>Prep: すべてのバージョン</p><p>Reader: 利用不可</p><p>Public: 利用不可</p></td>
                            <td><code>D:\Drivers</code> などのパス。</td>
                        </tr>
                        <tr>
                            <td><code>INSTALLDIR</code>
                            </td>
                            <td>既定以外のインストール ディレクトリを指定します。<p>インストール場所にカスタム ディレクトリを指定し、同じ場所にその後のリリースをインストールする予定がある場合は、インストール先にバージョン固有のサブフォルダーを指定する必要があります。指定しない場合は、まず以前のバージョンをアンインストールする必要があります。</p><p>同じサブディレクトリでの複数のバージョンのサイドバイサイド インストールはサポートされていません。</p></td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: すべてのバージョン<p>Prep: すべてのバージョン</p><p>Reader: すべてのバージョン</p><p>Public: すべてのバージョン</p></td>
                            <td><code>D:\Software\Tableau</code> などのパス。</td>
                        </tr>
                        <tr>
                            <td><code>LBLM</code>
                            </td>
                            <td><code>enabled</code> (既定値) に設定すると、ライセンス発行画面に 2 種類のライセンス認証オプション (プロダクト キー、認証資格情報) が表示されます。<p><code>disabled</code> に設定すると、<span class="mc-variable Variables.IBA_lowercase variable">ログインベースのライセンス管理</span> がライセンス画面に表示されません。</p><p><code>required</code> に設定すると、<span class="mc-variable Variables.IBA_lowercase variable">ログインベースのライセンス管理</span> が <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> をライセンス認証する唯一の方法になります (ライセンス発行画面が表示されるとき、認証資格情報によるライセンス認証のオプションだけが表示されます)。</p></td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: すべてのバージョン<p>Prep: すべてのバージョン</p><p>Reader: 利用不可</p><p>Public: 利用不可</p></td>
                            <td>
                                <p>enabled</p>
                                <p>disabled</p>
                                <p>required</p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>RECLAIMLICENSE</code>
                            </td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> をアンインストールする際、<code>RECLAIMLICENSE=1</code> を含む単一のコマンドラインを追加すると、永続ライセンス (またはバージョン 2018.3 以降のサブスクリプション) のプロダクト キーを無効化できます。<p>このオプションは、Mac や Tableau Prep では使用できません。</p></td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: すべてのバージョン<p>Prep: 利用不可</p><p>Reader: 利用不可</p><p>Public: 利用不可</p></td>
                            <td>
                                <p>1 = はい<br>0 = いいえ (既定)</p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>REGISTER</code>
                            </td>
                            <td>インストール中に <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> または Tableau Prep Builder を自動的に登録します。インストーラー オプション <code>REGISTER=1</code> を含む単一のコマンド ラインを追加します。インストーラーは -register を実行して登録が完了します。<p>このオプションは、レジストリの場所 HKEY_CURRENT_USER\Software\Tableau\Registration\Data のレジストリ情報を使用します。この情報をレジストリに追加する方法については、<a href="https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_automate.htm#register" class="xref">Tableau Desktop および Tableau Prep Builder の登録</a>を参照してください。</p><p>このオプションは、Mac では使用できません。</p></td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: すべてのバージョン<p>Prep: すべてのバージョン</p><p>Reader: 利用不可</p><p>Public: 利用不可</p></td>
                            <td>
                                <p>1 = はい<br>0 = いいえ (既定)</p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>REMOVEINSTALLEDAPP</code>
                            </td>
                            <td>コマンド ラインからインストールするときに、バージョン 9.3 以降を自動的に削除します。バージョン 9.2 以前を削除するには、手動でアンインストールする必要があります。<p>このオプションは、Mac では使用できません。</p></td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: すべてのバージョン<p>Prep: 利用不可</p><p>Reader: すべてのバージョン</p><p>Public: すべてのバージョン</p></td>
                            <td>1 = はい<br>0 = いいえ (既定)</td>
                        </tr>
                        <tr>
                            <td><code>REPORTINGSERVER</code>
                            </td>
                            <td>デスクトップのライセンス レポート用です。ライセンス レポート情報の送信先となる Tableau Server の 1 つ以上のインスタンスを指定します。組織の Tableau Server で <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> ライセンス レポートが有効になっている必要があります。詳細については、「<a href="https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_reporting_admin.htm#enable" class="xref">Tableau Desktop のレポート機能の有効化と設定</a>」を参照してください。<br><br>複数のサーバー URL をコンマで区切ります。たとえば、次のコマンドは <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> をインストールし、2 つの Tableau Server インスタンスに報告するよう構成します。<br><br><code>tableau-setup-std-x64.exe /quiet ACCEPTEULA=1 REPORTINGSERVER="http://mytableau,https://mytableau02:8060"</code></td>
                            <td>Desktop: すべてのバージョン<p>Prep: 利用不可</p><p>Reader: 利用不可</p><p>Public: 利用不可</p></td>
                            <td><code>http://mytableau</code> などのサーバー URL。</td>
                        </tr>
                        <tr>
                            <td><code>SCHEDULEREPORTINTERVAL</code>
                            </td>
                            <td>デスクトップのライセンス レポート用です。<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> が Tableau Server にライセンス情報をレポートする間隔を指定します。<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> ライセンス レポートを行うには、Tableau Server を有効化する必要があります。詳細については、「<a href="https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_reporting_admin.htm#enable" class="xref">Tableau Desktop のレポート機能の有効化と設定</a>」を参照してください。<br><br>既定の 8 時間を使用する場合はこのオプションを設定する必要はありません。間隔を変更するには、このオプションを使用して新しい間隔を秒単位で指定してください。たとえば、次のコマンドは <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> をインストールして 2 つの Tableau Server インスタンスにレポートするように構成し、レポートの間隔を 4 時間 (14,400 秒) に設定します。<br><br><code>tableau-setup-std-x64.exe /quiet ACCEPTEULA=1 SCHEDULEREPORTINTERVAL=14400 REPORTINGSERVER="http://mytableau,https://mytableau02:8060"</code></td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: すべてのバージョン<p>Prep: 利用不可</p><p>Reader: 利用不可</p><p>Public: 利用不可</p><p></p></td>
                            <td>秒単位の整数値。<p>既定は <code>28800</code> (8 時間) です。</p></td>
                        </tr>
                        <tr>
                            <td><code>SENDTELEMETRY</code>
                            </td>
                            <td>
                                <p>Tableau は、データを収集して製品がどのように使用されているかを把握することで、既存の機能の改善や新しい機能の開発に役立てています。すべての使用状況データは、<a href="https://www.salesforce.com/company/privacy/" target="_blank">プライバシー ポリシー</a>に従って収集および処理されます。このオプションへの参加を希望しない場合、インストール時やインストール後にオプト アウトできます。</p>
                                <p>Windows では、インストール時にコマンド ラインからこのオプションをオフにするには、プロパティ <code>SENDTELEMETRY=0</code> を含むコマンド ラインを追加します。</p>
                                <p>Windows および Mac でインストール後にこのオプションを有効または無効にするには、<a href="https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_setting_changes.htm#usage" class="xref">利用状況レポートをオフにする</a>を参照してください。</p>
                            </td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: すべてのバージョン<p>Prep: すべてのバージョン</p><p>Reader: すべてのバージョン</p><p>Public: すべてのバージョン</p></td>
                            <td>1 = はい (既定)<br>0 = いいえ</td>
                        </tr>
                        <tr>
                            <td><code>SILENTLYREGISTERUSER</code>
                            </td>
                            <td>複数の仮想マシン環境で作業しているときにユーザーが登録ダイアログを完了する必要がないよう、ダイアログを表示せずに Tableau へ登録情報を送信します。</td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: 2019.4 以降<p>Prep: すべてのバージョン</p><p>Reader: すべてのバージョン</p><p>Public: すべてのバージョン</p></td>
                            <td>true = 有効</td>
                        </tr>
                        <tr>
                            <td><code>SKIPAPPLICATIONLAUNCH</code>
                            </td>
                            <td><code>SKIPAPPLICATIONLAUNCH=1</code> に設定して、インストール プロセスの完了時に新しいアプリケーションが自動的に開かないようにします。このオプションは、手動インストールおよび自動更新に適用されます。静的インストールではこのオプションを使用してもアプリケーションが自動的に開かないため、適用されません。<p>このオプションは、Mac では使用できません。</p></td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: すべてのバージョン<p>Prep: 利用不可</p><p>Reader: 利用不可</p><p>Public: すべてのバージョン</p></td>
                            <td>1 = はい<br>0 = いいえ (既定)</td>
                        </tr>
                        <tr>
                            <td><code>STARTMENUSHORTCUT</code>
                            </td>
                            <td>Windows スタート メニューに Tableau エントリを作成します。</td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: すべてのバージョン<p>Prep: すべてのバージョン</p><p>Reader: すべてのバージョン</p><p>Public: すべてのバージョン</p></td>
                            <td>1 = はい (既定)<br>0 = いいえ</td>
                        </tr>
                        <tr>
                            <td><code>SYNCHRONOUSLICENSECHECK</code>
                            </td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> の起動時に <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> ライセンスを確認し、複数の仮想マシン環境で作業しているときにライセンスの状態が最新になるようにします。</td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: すべてのバージョン<p>Prep: すべてのバージョン</p><p>Reader: 利用不可</p><p>Public: 利用不可</p></td>
                            <td>true = 有効</td>
                        </tr>
                        <tr>
                            <td><code>WEBVIEWTOGGLEWEBZONESENABLED</code>
                            </td>
                            <td>ダッシュボードの Web Page オブジェクトに対象 URL の表示を許可します。詳細については、<a href="https://help.tableau.com/current/pro/desktop/ja-jp/dashboards_create.htm#Add_objects" target="_blank">「ダッシュボード オブジェクトの追加」</a>を参照してください。</td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: すべてのバージョン<p>Prep: 利用不可</p><p>Reader: 利用不可</p><p>Public: すべてのバージョン</p></td>
                            <td>1 = はい (既定)<br>0 = いいえ</td>
                        </tr>
                    </tbody>
                </table>