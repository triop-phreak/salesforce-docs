---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 258d7692067e264a0c5888c60aecf7e3f1b5da5a39972f8a02f05abb02745d9e
title: Tableau Server の独立したゲートウェイのスイッチとプロパティのインストール
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/server_tsig_install_switches.md
canonical_url: https://help.tableau.com/current/server/ja-jp/server_tsig_install_switches.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 07d0c9d514eda08cadf3fde898a15ee06042759e750c47c240121fca6f1af554
description: Reference for install switches and properties for Independent Gateway.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Tableau Server の独立したゲートウェイのスイッチとプロパティのインストール

<table class="simple-table">
                    <colgroup><col>
                    <col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>スイッチ</td>
                            <td>説明</td>
                            <td>コメント</td>
                        </tr>
                        <tr>
                            <td><code>/install</code> | <code>/repair</code> | <code>/uninstall</code> | <code>/layout</code> "<code>&lt;directory&gt;</code>"</td>
                            <td>
                                <p>セットアップを実行して Tableau Server の独立したゲートウェイをインストール、修復、またはアンインストールするか、<code>/layout</code> を使用して、指定したディレクトリにインストール バンドルの完全なローカル コピーを作成します。</p>
                            </td>
                            <td>既定では、UI とすべてのプロンプトをインストールして表示します。新規インストールでディレクトリが指定されていない場合は、<code>C:\Program Files\Tableau\Tableau Server\ independentgateway</code> が使用されます。TSIG が既にインストールされている場合、セットアップには現在のインストールと同じ場所を使用します。</td>
                        </tr>
                        <tr>
                            <td><code>/passive</code>
                            </td>
                            <td>
                                <p>最小限の UI を使用してセットアップを実行します。プロンプトは表示されません。</p>
                            </td>
                            <td>
                            </td>
                        </tr>
                        <tr>
                            <td><code>/quiet</code> | <code>/silent</code></td>
                            <td>
                                <p>無人の完全なサイレント モードでセットアップを実行します。UI もプロンプトも表示されません。</p>
                            </td>
                            <td>
                                <p class="note"><b>注:</b>&nbsp;<code>/silent</code> または <code>/quiet</code> のいずれか (両方ではない) を使用します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>/norestart</code>
                            </td>
                            <td>
                                <p>再起動が必要な場合でも、Windows を再起動せずにセットアップを実行します。</p>
                            </td>
                            <td>
                                <p class="note"><strong>注:</strong> まれに、このオプションを使用しても再起動を抑制できない場合があります。これは、他のソフトウェアのインストール中など、以前のシステムの再起動がスキップされた場合に生じる可能性が最も高くなります。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>/log "&lt;drive&gt;\&lt;path&gt;\&lt;log-file&gt;.&lt;ext&gt;"</code>
                            </td>
                            <td>指定したファイルおよびパスに情報を記録します。</td>
                            <td>
                                <p>このスイッチをパスとログ ファイル名とともに使用すると、インストールの完了後にログを使用できるようになります。</p>
                                <p>このスイッチをログ ファイル名で使用しているもののパスがない場合、ログ ファイルは一時的な場所に書き込まれ、インストールの完了時に削除されます。</p>
                                <p>このスイッチを使用しているものの、ログ ファイル名が指定されていない場合、スイッチは無視され、ファイルは <code>%TEMP%</code> に書き込まれます。</p>
                                <p>このスイッチを使用しない場合、ログ ファイルは <code>%TEMP%</code> に書き込まれます。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

<table class="simple-table">
                    <colgroup><col style="width: 30%;">
                    <col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>プロパティ</td>
                            <td>説明</td>
                            <td>コメント</td>
                        </tr>
                        <tr>
                            <td><code>ACCEPTEULA=1|0</code>
                            </td>
                            <td>エンド ユーザー ライセンス契約 (EULA) に同意します。最初のノードと追加ノードのどちらにおいても、静的インストール、サイレント インストール、パッシブ インストールに必要です。1 = true、EULA を受け入れる、0 = false、EULA を受け入れない。</td>
                            <td>
                                <p><code>/passive</code>、<code>/silent</code>、または <code>/quiet</code> の使用時に含まれていない場合は、セットアップはダイアログを表示せずに失敗します。</p>
                                <p>含まれているが 0 に設定されている場合、セットアップは失敗します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>DATADIR="&lt;path\to\data\directory&gt;"</code>
                            </td>
                            <td>オプション。TSIG のソフトウェア構成とデータが保存されている場所データ ディレクトリ パスを指定せず、TSIG が既定の場所にインストールされている場合 (INSTALLDIR が指定されていない場合)、既定のデータ ディレクトリ <code>C:\ProgramData\Tableau\Tableau Server</code> が使用されます。データ ディレクトリー パスを指定せず、INSTALLDIR を指定した場合は、DATADIR も INSTALLDIR の場所に設定されます。</td>
                            <td>例: <code>DATADIR="D:\TableauServerData"</code></td>
                        </tr>
                        <tr>
                            <td>&nbsp;</td>
                            <td>&nbsp;</td>
                            <td>&nbsp;</td>
                        </tr>
                        <tr>
                            <td><code>HKPORT="&lt;port&gt;"</code>
                            </td>
                            <td>Tableau Server クラスタからのハウスキーピング要求をリッスンするポート<p>既定は <code>21319</code> です。</p></td>
                            <td>&nbsp;</td>
                        </tr>
                        <tr>
                            <td><code>HKPROTOCOL="&lt;protocol&gt;"</code>
                            </td>
                            <td>ハウスキーピング要求のプロトコル<p>オプションは <code>http</code> または <code>https</code> です。既定は <code>http</code> です。</p></td>
                            <td>&nbsp;</td>
                        </tr>
                        <tr>
                            <td><code>INSTALLDIR="&lt;path\to\installation\directory&gt;"</code>
                            </td>
                            <td>指定した既定以外のインストール場所にインストールします。</td>
                            <td>インストール サーバーの場所を指定します。使用されていない場合、Tableau Server の独立したゲートウェイは <code>C:\Program Files\Tableau\Tableau Server\independentgateway
</code> にインストールされています<p>例: <code>&lt;Setup file&gt; /silent INSTALLDIR="D:\Tableau\Tableau Server\independentgateway"
					</code></p></td>
                        </tr>
                        <tr>
                            <td><code>INSTANCEID="&lt;computer_identifier&gt;"</code>
                            </td>
                            <td>この TSIG インスタンスの一意の識別子<p>既定は "%COMPUTERNAME%" です。</p></td>
                            <td>&nbsp;</td>
                        </tr>
                        <tr>
                            <td>
                                <p><code>PORT="&lt;port&gt;"</code>
                                </p>
                            </td>
                            <td>外部要求をリッスンするポート<p>既定は "80" です。</p></td>
                            <td>&nbsp;</td>
                        </tr>
                        <tr>
                            <td><code>PROTOCOL="&lt;protocol&gt;"</code>
                            </td>
                            <td>外部要求のプロトコル選択肢は　<code>http</code>　または <code>https</code> です。既定は <code>http</code> です。</td>
                            <td>&nbsp;</td>
                        </tr>
                        <tr>
                            <td><code>TSCLUSTER="&lt;nodes&gt;"</code>
                            </td>
                            <td>TSIG ハウスキーピング要求を受信できる Tableau Server ノードのネットワーク上の場所<p>これらはすべてクラスタ コントローラーまたは管理エージェントを備えたノードであるため、クラスター内のすべてのノードが含まれます。</p><p>これは必須です。このオプションの既定値はありません。</p></td>
                            <td>Apache httpd mod_authz_host "Require" ディレクティブ (<a href="https://httpd.apache.org/docs/2.4/mod/mod_authz_host.html" target="_blank">https://httpd.apache.org/docs/2.4/mod/mod_authz_host.html</a>) で受け入れ可能な形式の 1 つである必要があります。<p>例: <code> "ip 192.1.168.0/24"</code>, <code>"host ts.example.org"</code></p><p>スペースが埋め込まれている場合は、引用符を使用します。</p></td>
                        </tr>
                        <tr>
                            <td>&nbsp;</td>
                            <td>&nbsp;</td>
                            <td>&nbsp;</td>
                        </tr>
                    </tbody>
                </table>