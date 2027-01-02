---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a12f1d777e84246dc1b97e57d76d0bca78ccfe0b7d55cd565ed3d66f05bd5d56
title: Tableau Server 用のスイッチとプロパティのインストール
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/silent_installer_flags.md
canonical_url: https://help.tableau.com/current/server/ja-jp/silent_installer_flags.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fc41e0422cdb432de0751b5d9d6b73881f9b87d429d14561460bec0665154475
description: Reference for install switches and properties for Tableau Server on Windows.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server 用のスイッチとプロパティのインストール

コマンド ラインから Tableau Server on Windows をインストールしている場合、以下のインストーラー スイッチを使用できます。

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
                                <p>セットアップを実行して Tableau Server をインストール、修復、またはアンインストールするか、<code>/layout</code> を使用して、指定したディレクトリにインストール バンドルの完全なローカル コピーを作成します。</p>
                            </td>
                            <td>既定では、UI とすべてのプロンプトをインストールして表示します。新規インストールでディレクトリが指定されていない場合は、<code>C:\Program Files\Tableau\Tableau Server</code> が使用されます。Tableau Server が既にインストールされている場合、セットアップは現在のインストールと同じ場所を使用します。</td>
                        </tr>
                        <tr>
                            <td><code>/passive</code>
                            </td>
                            <td>
                                <p>最小限の UI を使用してセットアップを実行します。プロンプトは表示されません。</p>
                            </td>
                            <td>Tableau Server が <code>/passive</code> モードでインストールされている場合、自動的に起動しません。Tableau Server を起動するには、<code>tsm start</code> を使用します。</td>
                        </tr>
                        <tr>
                            <td><code>/quiet</code> | <code>/silent</code></td>
                            <td>
                                <p>無人の完全なサイレント モードでセットアップを実行します。UI もプロンプトも表示されません。</p>
                            </td>
                            <td>Tableau Server が <code>/silent</code> モードまたは <code>/quiet</code> モードでインストールされている場合、自動的に起動しません。Tableau Server を起動するには、<code>tsm start</code> を使用します。<p class="note"><b>注:</b>&nbsp;<code>/silent</code> または <code>/quiet</code> のいずれか (両方ではない) を使用します。</p></td>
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
                            <td>指定したファイルおよびパスに情報を記録します。<p></p><p><strong>注:</strong> バージョン 2021.2.0 以降、<code>/log</code> オプションを使用した場合の動作が変更されました。詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/whatsnew_server.htm" class="xref">Tableau Server のリリース ノート</a>」を参照してください。</p>.<p></p></td>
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
                            <td>プロパティ (大文字と小文字が区別されます)</td>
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
                            <td><code>ACTIVATIONSERVICE="1"|"0"</code>
                            </td>
                            <td>実行承認 (ATR) サービスを使用して、<span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> をアクティブ化します。"1" = サーバー ATR を使用する。"0" = サーバー ATR を使用しない。<p class="note"><strong>重要:</strong> バージョン 2025.1.0 以降、ATR ライセンス サービスを使用しない場合は、このオプションを使用して従来の (ATR 以外の) サービスを使用することを指定し、コマンド ラインから Server をインストールする必要があります。例:</p><pre xml:space="preserve">TableauServer-64bit-&lt;version&gt;.exe /silent ACCEPTEULA=1 ACTIVATIONSERVICE="0"</pre></td>
                            <td>
                                <p>このオプションは、新規インストールのみに使用でき、アップグレードには使用できません。次の場合にこのオプションを選択します。</p>
                                <ul>
                                    <li>オンラインで Tableau Server をアクティブ化する場合</li>
                                    <li>Tableau Server をクラウドにインストールする場合</li>
                                    <li>仮想マシンまたはその他の非永続的な環境に Tableau Server をインストールする場合</li>
                                </ul>
                                <p>次の場合にはこのオプションを使用しないでください。</p>
                                <ul>
                                    <li>オフラインで Tableau Server をアクティブ化する場合</li>
                                    <li>エアギャップ環境に Tableau Server をインストールする場合</li>
                                </ul>
                                <p>詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/atr_service.htm" target="_blank" class="xref">実行承認 (ATR) サービスを使用して Tableau Server をライセンス認証する</a>」を参照してください。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>BOOTSTRAPFILE="&lt;path\to\bootstrap\file&gt;"</code>
                            </td>
                            <td>クラスタにノードを追加する際に必要です。bootstrap ファイルには追加ノードで使用される構成が含まれます。</td>
                            <td>例:<code>&lt;Setup file&gt; /silent ACCEPTEULA=1 BOOTSTRAPFILE="C:\Users\tableauadmin\Downloads\bootstrap.json" </code></td>
                        </tr>
                        <tr>
                            <td><code>CONTROLLERPORT=</code>
                            </td>
                            <td>任意の項目です。Tableau Services Manager (TSM) の コントローラーが実行するポート。</td>
                            <td>指定しない場合、デフォルトは 8850 です。</td>
                        </tr>
                        <tr>
                            <td><code>COORDINATIONSERVICECLIENTPORT=</code>
                            </td>
                            <td>任意の項目です。Tableau Services Manager (TSM) の調整サービスのクライアントを実行するポート。 </td>
                            <td>含まれていない場合、デフォルトは動的にマップされたポートになります。詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/ports.htm" class="xref">Tableau サービス マネージャーのポート</a>」を参照してください。</td>
                        </tr>
                        <tr>
                            <td><code>COORDINATIONSERVICEPEERPORT=</code>
                            </td>
                            <td>任意の項目です。Tableau Services Manager (TSM) の調整サービスのピアを実行するポート。 </td>
                            <td>含まれていない場合、デフォルトは動的にマップされたポートになります。詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/ports.htm" class="xref">Tableau サービス マネージャーのポート</a>」を参照してください。</td>
                        </tr>
                        <tr>
                            <td><code>COORDINATIONSERVICELEADERPORT=</code>
                            </td>
                            <td>任意の項目です。Tableau Services Manager (TSM) の調整サービスのリーダーを実行するポート。</td>
                            <td>含まれていない場合、デフォルトは動的にマップされたポートになります。詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/ports.htm" class="xref">Tableau サービス マネージャーのポート</a>」を参照してください。</td>
                        </tr>
                        <tr>
                            <td><code>DATADIR="&lt;path\to\data\directory&gt;"</code>
                            </td>
                            <td>オプション。Tableau Server のソフトウェア構成とデータが保存されている場所。データ ディレクトリ パスを指定せず、Tableau Server が既定の場所にインストールされている場合 (INSTALLDIR が指定されていない場合)、既定のデータ ディレクトリ <code>C:\ProgramData\Tableau\Tableau Server</code> が使用されます。データ ディレクトリー パスを指定せず、INSTALLDIR を指定した場合は、DATADIR も INSTALLDIR の場所に設定されます。</td>
                            <td>例: <code>DATADIR="D:\TableauServerData"</code></td>
                        </tr>
                        <tr>
                            <td><code>EMBEDDEDCREDENTIAL=1|0</code>
                            </td>
                            <td>
                                <p>クラスタにノードを追加する際に必要であり、TSM コンピューター上の bootstrap ファイルには管理者の埋め込み認証資格情報が含まれています。</p>
                                <p>1 = true、0 = false.既定は 0 です。</p>
                            </td>
                            <td><code>/silent</code> または <code>/quiet</code>、および <code>BOOTSTRAPFILE</code> と一緒に使用する必要があります。<p>例:<code>&lt;Setup file&gt; /silent ACCEPTEULA=1 BOOTSTRAPFILE="C:\Users\tableauadmin\Downloads\bootstrap.json" EMBEDDEDCREDENTIAL=1</code></p></td>
                        </tr>
                        <tr>
                            <td><code>INSTALLDIR="&lt;path\to\installation\directory&gt;"</code>
                            </td>
                            <td>指定した既定以外のインストール場所にインストールします。</td>
                            <td>
                                <p>インストール サーバーの場所を指定します。使用されていない場合、Tableau Server は <code>C:\Program Files\Tableau\Tableau Server
</code> にインストールされています</p>
                                <p>例: <code>&lt;Setup file&gt; /silent INSTALLDIR="D:\Tableau\Tableau Server"
					</code></p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>LICENSESERVICEVENDORDAEMONPORT=</code>
                            </td>
                            <td>任意の項目です。ライセンス サービス ベンダー デーモンを実行するポート。これは、ノード間のライセンス関連の通信のために分散インストールで使用されます。</td>
                            <td>含まれていない場合、デフォルトは動的にマップされたポートになります。詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/ports.htm" class="xref">Tableau サービス マネージャーのポート</a>」を参照してください。</td>
                        </tr>
                        <tr>
                            <td><code>SKIPPYTHONINSTALL=1|0</code>
                                <p>バージョン 2021.3.0 での追加</p>
                            </td>
                            <td>任意の項目です。0 (既定) に設定すると、セットアップ プログラムで付属の Python パッケージがインストールされます。1 に設定すると、セットアップ プログラムで Tableau Server の一部として Python パッケージがインストールされないように指定されます。<p><strong>注:</strong> Pythonは、高度な分析機能をサポートするために Tableau Server の将来のリリースで使用される予定です。Python のインストールをスキップすることを選択した場合、Tableau Server ユーザーは、これらの高度な分析機能が利用可能になったときに、それらの機能にアクセスできません。</p></td>
                            <td>含まれていない場合、既定で Tableau Server の一部として Python がインストールされます。</td>
                        </tr>
                    </tbody>
                </table>