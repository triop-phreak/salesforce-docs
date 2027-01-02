---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a24659da56a90b0449e33b579b226aecf511a563879f21d57f95f8cbe93b2d5d
title: "Tableau Cloud: データを最新に保つ"
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/to_keep_data_fresh.md
canonical_url: https://help.tableau.com/current/online/ja-jp/to_keep_data_fresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aeb0d47fc81eddcdd3750909cff804c17dd57339e9fc2ad63f8b0c7ca735916e
description: Review your data freshness options and the authorized IP addresses that external applications need to access your data.
---
[メイン コンテンツに進む](#main-content)

# データを最新に保つ

ワークブックおよびデータ ソースを Tableau Cloud にパブリッシュ後、データを最新に保つ方法を決定できます。パブリッシュされたデータを最新に保つためのオプションは、データ ソースの特性によって異なります。

## データ ソース別のデータ鮮度オプション

次の表には、データ ソースに応じて使用できるデータ鮮度オプション (および例外) が記載されています。

#### 例外

- Tableau Cloud はいずれのキューブベースのデータ ソースの接続もサポートしていません。
- Tableau Cloud は、Kerberos 認証を使用するパブリッシュされた接続はサポートしていません。
- SAP BW データの抽出を Tableau Cloud にパブリッシュすることはできますが、更新はサポートされません。SAP BW データ ソースを更新する最適な方法は、それらを再パブリッシュすることです。

#### オプション

<table class="table--plain">
                    <thead>
                        <tr>
                            <th>ソース</th>
                            <th>パブリッシュ オプション</th>
                            <th>鮮度オプション</th>
                            <th>認証</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td style="background-color: #dcdcdc;" colspan="4">オンプレミス データ (プライベート ネットワークからのみアクセス可能)</td>
                        </tr>
                        <tr>
                            <td>
                                <p>ファイルベースのデータ</p>
                                <p>(Excel、.csv、.txt)</p>
                            </td>
                            <td>
                                <p>抽出のみ</p>
                            </td>
                            <td>
                                <p><a href="https://help.tableau.com/current/online/ja-jp/to_sync_local_data.htm">Tableau Bridge の使用</a> (推奨)</p>
                                <p><a href="https://help.tableau.com/current/online/ja-jp/to_refresh_desktop.htm"><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> からの手動更新</a>
                                </p>
                                <p><a href="https://help.tableau.com/current/online/ja-jp/to_refresh_extract_commandline.htm">自動コマンド ライン スクリプト</a>
                                </p>
                            </td>
                            <td>N/A</td>
                        </tr>
                        <tr>
                            <td>
                                <p>統計ファイル</p>
                                <p>(SAS (*.sas7bdat))</p>
                            </td>
                            <td>抽出のみ</td>
                            <td>
                                <p><a href="https://help.tableau.com/current/online/ja-jp/to_sync_local_data.htm">Tableau Bridge の使用</a> (推奨)</p>
                                <p><a href="https://help.tableau.com/current/online/ja-jp/to_refresh_desktop.htm"><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> からの手動更新</a>
                                </p>
                                <p><a href="https://help.tableau.com/current/online/ja-jp/to_refresh_extract_commandline.htm">自動コマンド ライン スクリプト</a>
                                </p>
                            </td>
                            <td>N/A</td>
                        </tr>
                        <tr>
                            <td>
                                <p>クラウド プラットフォームでホストされているデータ</p>
                                <p>(たとえば、Amazon RDS 上の Oracle)</p>
                            </td>
                            <td>
                                <p>ライブ接続または抽出 (データベースに依存)</p>
                            </td>
                            <td>
                                <p><a href="https://help.tableau.com/current/online/ja-jp/to_sync_local_data.htm">Tableau Bridge の使用</a> (推奨)</p>
                                <p><a href="https://help.tableau.com/current/online/ja-jp/to_refresh_desktop.htm"><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> からの手動更新</a>
                                </p>
                                <p><a href="https://help.tableau.com/current/online/ja-jp/to_refresh_extract_commandline.htm">自動コマンド ライン スクリプト</a>
                                </p>
                            </td>
                            <td>
                                <p>Tableau Bridge 設定での埋め込みクレデンシャル</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>リレーショナル データベース&nbsp;</p>
                                <p>(<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> が接続するリレーショナル データベース。たとえば、SQL Server、Oracle、IBM&nbsp;DB2)</p>
                            </td>
                            <td>
                                <p>ライブ接続または抽出 (データベースに依存)</p>
                            </td>
                            <td>
                                <p><a href="https://help.tableau.com/current/online/ja-jp/to_sync_local_data.htm">Tableau Bridge の使用</a> (推奨)</p>
                                <p><a href="https://help.tableau.com/current/online/ja-jp/to_refresh_desktop.htm"><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> からの手動更新</a>
                                </p>
                                <p><a href="https://help.tableau.com/current/online/ja-jp/to_refresh_extract_commandline.htm">自動コマンド ライン スクリプト</a>
                                </p>
                            </td>
                            <td>
                                <p>Tableau Bridge 設定での埋め込みクレデンシャル</p>
                            </td>
                        </tr>
                        <tr>
                            <td style="background-color: #dcdcdc;" colspan="4">クラウド データ (公共のインターネットからアクセス可能)</td>
                        </tr>
                        <tr>
                            <td>
                                <p>クラウド プラットフォームでホストされるデータ</p>
                                <p>(サポートされるプラットフォームのリストについては、<br><a href="https://help.tableau.com/current/online/ja-jp/to_connect_live_sql.htm" class="xref">クラウド プラットフォームにホスティングされたデータへのライブ接続の許可</a>を参照してください)</p>
                            </td>
                            <td>
                                <p>ライブ接続または抽出</p>
                            </td>
                            <td>
                                <p>
                                    </p><p>抽出:</p>
                                    <p><a href="https://help.tableau.com/current/online/ja-jp/schedule_add.htm#online">Tableau Cloud で直接スケジュールを設定</a>
                                    </p>
                                <p></p>
                            </td>
                            <td>
                                <p>埋め込みクレデンシャル + <a href="#safelist">IP セーフ リスト</a></p>
                                <p><a href="https://help.tableau.com/current/online/ja-jp/to_connections_modify.htm" class="xref">Tableau Cloud で接続を編集する</a>
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Salesforce、Google アナリティクス</p>
                            </td>
                            <td>
                                <p>抽出のみ</p>
                            </td>
                            <td>
                                <p><a href="https://help.tableau.com/current/online/ja-jp/schedule_add.htm#online">Tableau Cloud で直接スケジュールを設定</a>
                                </p>
                                <p><a href="https://help.tableau.com/current/online/ja-jp/to_fresh_data_saved_credentials.htm" class="xref">保存した認証資格情報を使用してデータを更新する</a>
                                </p>
                            </td>
                            <td><a href="https://help.tableau.com/current/online/ja-jp/protected_auth.htm" class="xref">OAuth 接続</a>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Google BigQuery,</p>
                                <p>Google スプレッドシート</p>
                            </td>
                            <td>
                                <p>ライブ接続または抽出</p>
                            </td>
                            <td>
                                <p>抽出:</p>
                                <p><a href="https://help.tableau.com/current/online/ja-jp/schedule_add.htm#online">Tableau Cloud で直接スケジュールを設定</a>
                                </p>
                                <p><a href="https://help.tableau.com/current/online/ja-jp/to_fresh_data_saved_credentials.htm" class="xref">保存した認証資格情報を使用してデータを更新する</a>
                                </p>
                            </td>
                            <td><a href="https://help.tableau.com/current/online/ja-jp/protected_auth.htm" class="xref">OAuth 接続</a>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>クラウド (Box、Dropbox、OneDrive、Google Drive) ファイルベース データ</p>
                                <p>(Excel、.csv、.txt、.tab、.tsv、.json)</p>
                            </td>
                            <td>
                                <p>ライブ接続または抽出</p>
                            </td>
                            <td>
                                <p>抽出:</p>
                                <p><a href="https://help.tableau.com/current/online/ja-jp/schedule_add.htm#online">Tableau Cloud で直接スケジュールを設定</a>
                                </p>
                                <p><a href="https://help.tableau.com/current/online/ja-jp/to_fresh_data_saved_credentials.htm" class="xref">保存した認証資格情報を使用してデータを更新する</a>
                                </p>
                            </td>
                            <td><a href="https://help.tableau.com/current/online/ja-jp/protected_auth.htm" class="xref">OAuth 接続</a>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Anaplan</p>
                                <p>Oracle Eloqua</p>
                                <p>ServiceNow ITSM</p>
                            </td>
                            <td>
                                <p>抽出のみ</p>
                            </td>
                            <td>
                                <p><a href="https://help.tableau.com/current/online/ja-jp/schedule_add.htm#online">Tableau Cloud で直接スケジュールを設定</a>
                                </p>
                                <p><a href="https://help.tableau.com/current/online/ja-jp/to_fresh_data_saved_credentials.htm" class="xref">保存した認証資格情報を使用してデータを更新する</a>
                                </p>
                            </td>
                            <td>
                                <p>埋め込み認証資格情報</p>
                                <p><a href="https://help.tableau.com/current/online/ja-jp/to_connections_modify.htm" class="xref">Tableau Cloud で接続を編集する</a>
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Marketo</p>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>抽出のみ</p>
                            </td>
                            <td>
                                <p><a href="https://help.tableau.com/current/online/ja-jp/schedule_add.htm#online">Tableau Cloud で直接スケジュールを設定</a>
                                </p>
                            </td>
                            <td>
                                <p>埋め込み認証資格情報</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Web データ コネクタ</p>
                            </td>
                            <td>
                                <p>抽出のみ</p>
                            </td>
                            <td>
                                <p>基本的なユーザー名およびパスワード認証資格情報の場合は、<a href="https://help.tableau.com/current/online/ja-jp/qs_refresh_local_data.htm">Tableau Bridge を使用します</a>。</p>
                                <p>カスタム (基本的なものと異なる) のユーザー名とパスワードの認証資格情報の場合、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> の <span class="uicontrol">[ソースから更新]</span> コマンドを使用するか、<a href="https://help.tableau.com/current/online/ja-jp/to_refresh_desktop.htm">[<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> からの手動更新]</a> を実行します。詳細については、Tableau Web データ コネクタ API ヘルプの<a href="https://tableau.github.io/webdataconnector/docs/wdc_authentication" target="_blank">「WDC Authentication」</a>トピックを参照してください。</p>
                            </td>
                            <td>
                                <p>Tableau&nbsp;Bridge: 埋め込みクレデンシャル</p>
                                <p>その他: 該当なし</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## データ プロバイダー認可用 IP アドレス

セキュリティ対策として、クラウドベースのデータ プロバイダーから、外部のアプリケーションがデータへのアクセスを求めるときに使用する、正式な送信元 IP アドレスを提示するように求められる場合があります。明示的に承認されていない IP アドレスからの要求は却下されます。Tableau Cloud にパブリッシュしているライブ接続が影響を受けないようにするには、Tableau Cloud をデータ プロバイダーの許可リストに追加します。

以下の表は、サイトが存在するポッドに基づいて Tableau Cloud が使用する [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1) の IP アドレスの一覧です。Tableau Cloud にサインインした後に表示される URL でポッドを確認できます。

次の表に各ポッドの IP アドレスを示します。また、Tableau Cloud データが Tableau Cloud インスタンスと同じリージョンにある場合に使用する Hyperforce VPCE ID も一覧表示されます。Tableau Cloud にサインインした後に表示される URL でポッドを確認できます。

**注:**

- Tableau Cloud の IP 範囲で通信を可能にすることに加え、通信の種類 (HTTP または HTTPS など) に応じて、データベースの適切なポート (80 または 443 など) へのアクセスを有効にする必要がある場合があります。
- IP アドレスは、Salesforce 専用であり、Salesforce によって管理されています。
- IP アドレス範囲は、Classless Inter-Domain Routing (CIDR) 表記で記載されています。

### Tableau Cloud の IP アドレス

Hyperforce の IP アドレスは定期的に追加されるため、データ プロバイダーの許可リストを更新する必要があります。サイト管理者は、新しい IP アドレスが利用可能になると警告するメール通知を受け取ります。

新しい IP アドレスに関する最新情報を入手するには、次の_いずれか_または_両方_のオプションも使用できます。

- **オプション 1 — 以下の IP アドレス表を定期的に確認する:** IP アドレスが有効になる少なくとも 30 日前に、以下の IP アドレス表が更新されます。

- **オプション 2 — JSON テキスト ファイルを使用して IP アドレスの更新を自動化する:** Salesforceでは、IP アドレスの更新を自動化して、データ プロバイダーの許可リストに [https://ip-ranges.salesforce.com/ip-ranges.json](https://ip-ranges.salesforce.com/ip-ranges.json) のテキスト ファイルを反映させることを推奨しています。新しい IP アドレスは、有効になる少なくとも 30 日前に追加されます。
    
    テキスト ファイルでは、ポッドの IP アドレスが、ポッドが存在する Hyperforce 地域別に一覧表示されます。Hyperforce 地域を特定するには、以下の表の「ポッド」および関連する「Hyperforce 地域」の列を参照してください。たとえば、ポッド名が「prod-ca-a」の場合、Hyperforce 地域は「ca-central-1」です。[https://ip-ranges.salesforce.com/ip-ranges.json](https://ip-ranges.salesforce.com/ip-ranges.json) のテキスト ファイルで「ca-central-1」を検索して適切な IP アドレスを探し、データ プロバイダーの許可リストに含めます。
    
    **注:**
    
    - 新しい IP アドレスが利用可能になると、新しい IP アドレスと既存の IP アドレスの両方を含む新しいバージョンのテキスト ファイルが以前のテキスト ファイルに置き換えられます。
    - テキスト ファイルのバージョンは、「createDate」(UTC内) で示されます。
    - Salesforce では、テキスト ファイルの前のバージョンを記録としてコピーしておくことをお勧めします。
    - すべての地域が同時に新しい IP アドレスを受け取るとは限りません。

#### IP アドレス

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 16%;">
                    <col style="width: 16%;">
                    <col style="width: 16%;">
                    <col style="width: 16%;">
                    <col style="width: 16%;">
                    <col style="width: 16%;">
                    </colgroup><tbody>
                        <tr>
                            <th colspan="2">場所</th>
                            <td><b>Hyperforce 地域</b>
                            </td>
                            <td style="font-weight: bold;">ポッド (<b>ポッド名</b>)</td>
                            <td><b>ポッドのタイム ゾーン</b>
                            </td>
                            <td><b>Hyperforce に移行後の IP アドレスと範囲</b>
                                <p>(または、「Hyperforce 地域」を <a href="https://ip-ranges.salesforce.com/ip-ranges.json" target="_blank">https://ip-ranges.salesforce.com/ip-ranges.json</a> で検索します)</p>
                            </td>
                        </tr>
                        <tr>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="6">アジア太平洋</td>
                            <td>
                                <p>オーストラリア</p>
                            </td>
                            <td>
                                <p>ap-southeast-2</p>
                            </td>
                            <td>
                                <p>prod-apsoutheast-a</p>
                            </td>
                            <td>AEDT/AEST</td>
                            <td>
                                <p>141.163.192.0/23</p>
                            </td>
                        </tr>
                        <tr>
                            <td>インド</td>
                            <td>ap-south-2</td>
                            <td>prod-in-a</td>
                            <td>UTC</td>
                            <td>141.163.216.0/24</td>
                        </tr>
                        <tr>
                            <td>
                                <p>インドネシア</p>
                            </td>
                            <td>
                                <p>ap-southeast-3</p>
                            </td>
                            <td>
                                <p>prod-apsoutheast-c</p>
                            </td>
                            <td>UTC</td>
                            <td>
                                <p>141.163.212.0/24</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>日本</p>
                            </td>
                            <td>
                                <p>ap-northeast-1</p>
                            </td>
                            <td>
                                <p>prod-apnortheast-a</p>
                            </td>
                            <td>JST&nbsp;</td>
                            <td>
                                <p>141.163.208.0/23</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>シンガポール</p>
                            </td>
                            <td>
                                <p>ap-southeast-1</p>
                            </td>
                            <td>
                                <p>prod-apsoutheast-b</p>
                            </td>
                            <td>UTC</td>
                            <td>
                                <p>141.163.196.0/23</p>
                            </td>
                        </tr>
                        <tr>
                            <td>韓国</td>
                            <td>ap-northeast-2</td>
                            <td>prod-kr-a</td>
                            <td>UTC</td>
                            <td>141.163.200.0/23</td>
                        </tr>
                        <tr>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;">カナダ</td>
                            <td>
                                <p>ケベック</p>
                            </td>
                            <td>
                                <p>ca-central-1</p>
                            </td>
                            <td>
                                <p>prod-ca-a</p>
                            </td>
                            <td>CST/CDT&nbsp;</td>
                            <td>
                                <p>155.226.152.0/23</p>
                            </td>
                        </tr>
                        <tr>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">ヨーロッパ</td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">ドイツ</td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">eu-central-1</td>
                            <td>
                                <p>dub01 (DUB01)</p>
                            </td>
                            <td>UTC</td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">145.224.208.0/23</td>
                        </tr>
                        <tr>
                            <td>
                                <p>eu-west-1a (EW1A)</p>
                            </td>
                            <td>UTC</td>
                        </tr>
                        <tr>
                            <td>スイス</td>
                            <td>eu-central-2</td>
                            <td>prod-ch-a</td>
                            <td>UTC</td>
                            <td>145.224.198.0/24</td>
                        </tr>
                        <tr>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="1">UK</td>
                            <td>
                                <p>eu-west-2</p>
                            </td>
                            <td>
                                <p>prod-uk-a</p>
                            </td>
                            <td>GMT/BST</td>
                            <td>
                                <p>145.224.200.0/23</p>
                            </td>
                        </tr>
                        <tr>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">米国 - 西部</td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">オレゴン</td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">us-west-2</td>
                            <td>
                                <p>10ax (10AX)</p>
                            </td>
                            <td>PST/PDT</td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">155.226.128.0/21</td>
                        </tr>
                        <tr>
                            <td>
                                <p>10ay (10AY)</p>
                            </td>
                            <td>PST/PDT&nbsp;</td>
                        </tr>
                        <tr>
                            <td>
                                <p>10az (10AZ)</p>
                            </td>
                            <td>PST/PDT&nbsp;</td>
                        </tr>
                        <tr>
                            <td>
                                <p>uw2b (UW2B)</p>
                            </td>
                            <td>UTC</td>
                        </tr>
                        <tr>
                            <td>
                                <p>prod-uswest-c</p>
                            </td>
                            <td>PST/PDT</td>
                        </tr>
                        <tr>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">米国 - 東部</td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">バージニア</td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">us-east-1</td>
                            <td>
                                <p>prod-useast-a</p>
                            </td>
                            <td>UTC</td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">155.226.144.0/22</td>
                        </tr>
                        <tr>
                            <td>
                                <p>prod-useast-b</p>
                            </td>
                            <td>EST/EDT</td>
                        </tr>
                        <tr>
                            <td>
                                <p>us-east-1 (useast-1)</p>
                            </td>
                            <td>UTC</td>
                        </tr>
                        <tr>
                            <td>
                                <p>prod-useast-c</p>
                            </td>
                            <td>UTC</td>
                        </tr>
                    </tbody>
                </table>

#### Hyperforce への移行について

2024 年 8 月から 2025 年 3 月にかけて、Tableau Cloud サイトを Salesforce の [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1) に移行しました。この移行により、より広範なコンプライアンスの強化、セキュリティとプライバシーの向上、地域の可用性の向上、将来のスケーラビリティの確保が可能になり、これらのメリットがより迅速かつ確実に世界中で提供されます。

**前の IP アドレス**

Hyperforce への移行により、Tableau Cloud の IP アドレスが変わりました。古い IP アドレスは、参照用として、またデータ プロバイダーの許可リストから非アクティブな IP アドレスを特定して削除するのに役立ちます。

アクティブな IP アドレスについては、[上記](#new_ip_addresses)の表を参照してください。

Hyperforce へ移行前の IP アドレス

<table style="width: 100%;" class="simple-table">
                            <colgroup><col style="width: 16%;">
                            <col style="width: 16%;">
                            <col style="width: 16%;">
                            <col style="width: 16%;">
                            <col style="width: 16%;">
                            </colgroup><tbody>
                                <tr>
                                    <th colspan="2">場所</th>
                                    <td><b>Hyperforce 地域</b>
                                    </td>
                                    <td><b>ポッド</b> (<b>ポッド名</b>)</td>
                                    <td><b>Hyperforce へ移行前の IP アドレス</b>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">アジア太平洋</td>
                                    <td>
                                        <p>オーストラリア</p>
                                    </td>
                                    <td>
                                        <p>ap-southeast-2</p>
                                    </td>
                                    <td>
                                        <p>prod-apsoutheast-a</p>
                                    </td>
                                    <td>
                                        <p>3.25.37.32/28</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>日本</p>
                                    </td>
                                    <td>
                                        <p>ap-northeast-1</p>
                                    </td>
                                    <td>
                                        <p>prod-apnortheast-a</p>
                                    </td>
                                    <td>
                                        <p>18.176.203.96/28</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;">カナダ</td>
                                    <td>
                                        <p>ケベック</p>
                                    </td>
                                    <td>
                                        <p>ca-central-1</p>
                                    </td>
                                    <td>
                                        <p>prod-ca-a</p>
                                    </td>
                                    <td>
                                        <p>3.98.24.208/28</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="3">ヨーロッパ</td>
                                    <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">
                                        <p rowspan="2">ドイツ</p>
                                        <p><b>注:</b> Hyperforce へ移行前はアイルランド地域でした。</p>
                                    </td>
                                    <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">eu-central-1</td>
                                    <td>
                                        <p>dub01 (DUB01)</p>
                                    </td>
                                    <td>
                                        <p>34.246.74.86</p>
                                        <p>52.215.158.213</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>eu-west-1a (EW1A)</p>
                                    </td>
                                    <td>
                                        <p>34.246.62.141</p>
                                        <p>34.246.62.203</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="1">UK</td>
                                    <td>
                                        <p>eu-west-2</p>
                                    </td>
                                    <td>
                                        <p>prod-uk-a</p>
                                    </td>
                                    <td>
                                        <p>18.134.84.240/28</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">米国 - 西部</td>
                                    <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">オレゴン</td>
                                    <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">us-west-2</td>
                                    <td>
                                        <p>10ax (10AX)</p>
                                    </td>
                                    <td>
                                        <p>34.208.207.197</p>
                                        <p>52.39.159.250</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>10ay (10AY)</p>
                                    </td>
                                    <td>
                                        <p>34.218.129.202</p>
                                        <p>52.40.235.24</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>10az (10AZ)</p>
                                    </td>
                                    <td>
                                        <p>34.218.83.207</p>
                                        <p>52.37.252.60</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>us-west-2b (UW2B)</p>
                                    </td>
                                    <td>
                                        <p>34.214.85.34</p>
                                        <p>34.214.85.244</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="3">米国 - 東部</td>
                                    <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="3">バージニア</td>
                                    <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="3">us-east-1</td>
                                    <td>
                                        <p>prod-useast-a</p>
                                    </td>
                                    <td>
                                        <p>3.219.176.16/28</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>prod-useast-b</p>
                                    </td>
                                    <td>
                                        <p>3.219.176.16/28</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>us-east-1 (useast-1)</p>
                                    </td>
                                    <td>
                                        <p>50.17.26.34</p>
                                        <p>52.206.162.101</p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

### Tableau Cloud の VPCE アドレス

Hyperforce への移行後、Amazon S3 バケットに保存されている Tableau Cloud データにアクセスするときに、いくつかの新しい要件が適用されます。

データが Tableau Cloud インスタンスと同じ_リージョンにある_場合:

- S3 データへのアクセスを制御する_には_、IP 送信元アドレスの代わりに VPC エンドポイント (VPCE) を使用する必要があります。
    
    VPC エンドポイントは、バーチャル プライベート クラウド (VPC) とリソース (S3 内のデータ) との間のプライベート接続です。IP アドレスは時間の経過とともに変化する可能性があるため、エンドポイントを使用する方が優れたソリューションです。

S3 バケットが Tableau Cloud サイトとは異なる_リージョンにある_場合:

- IP アドレスを使用して S3 バケットへのアクセスを制御する必要があります。

これは、Snowflake インスタンスがポッドと同じリージョンの AWS 上にあり、Snowflake インスタンスで[内部ステージ保護が有効になっている](https://docs.snowflake.com/en/user-guide/network-policies#protecting-internal-stages-on-aws "AWS での内部ステージ保護に関する Snowflake ドキュメントへのリンク")場合、S3 コネクタと Snowflake コネクタの両方に適用されます。

#### IP アドレスと VPCE ID

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 16%;">
                    <col style="width: 14%;">
                    <col style="width: 14%;">
                    <col style="width: 16%;">
                    <col style="width: 20%;">
                    </colgroup><tbody>
                        <tr>
                            <th colspan="2">場所</th>
                            <td><b>Hyperforce 地域</b>
                            </td>
                            <td style="font-weight: bold;">ポッド (<b>ポッド名</b>)</td>
                            <td><b>IP アドレスと範囲 /VPCE ID </b>
                            </td>
                        </tr>
                        <tr>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="6">アジア太平洋</td>
                            <td>
                                <p>オーストラリア</p>
                            </td>
                            <td>
                                <p>ap-southeast-2</p>
                            </td>
                            <td>
                                <p>prod-apsoutheast-a</p>
                            </td>
                            <td>
                                <p>141.163.192.0/23<br><br>vpce-071ca855ea8cc1154</p>
                            </td>
                        </tr>
                        <tr>
                            <td>インド</td>
                            <td>ap-south-2</td>
                            <td>prod-in-a</td>
                            <td>
                                <p>141.163.216.0/24</p>
                                <p>vpce-02e14aeeeccOa2eef</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>インドネシア</p>
                            </td>
                            <td>
                                <p>ap-southeast-3</p>
                            </td>
                            <td>
                                <p>prod-apsoutheast-c</p>
                            </td>
                            <td>
                                <p>141.163.212.0/24<br><br>vpce-05825e2ebed977018</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>日本</p>
                            </td>
                            <td>
                                <p>ap-northeast-1</p>
                            </td>
                            <td>
                                <p>prod-apnortheast-a</p>
                            </td>
                            <td>
                                <p>141.163.208.0/23<br><br>vpce-045516807606e4738</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>シンガポール</p>
                            </td>
                            <td>
                                <p>ap-southeast-1</p>
                            </td>
                            <td>
                                <p>prod-apsoutheast-b</p>
                            </td>
                            <td>
                                <p>141.163.196.0/23<br><br>vpce-0c47ba2622417575b</p>
                            </td>
                        </tr>
                        <tr>
                            <td>韓国</td>
                            <td>ap-northeast-2</td>
                            <td>prod-kr-a</td>
                            <td>
                                <p>141.163.200.0/23</p>
                                <p>vpce-053ebbbe86f5411ca</p>
                            </td>
                        </tr>
                        <tr>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;">カナダ</td>
                            <td>
                                <p>ケベック</p>
                            </td>
                            <td>
                                <p>ca-central-1</p>
                            </td>
                            <td>
                                <p>prod-ca-a</p>
                            </td>
                            <td>
                                <p>155.226.152.0/23<br><br>vpce-0fd4bd6f2f928fcf7</p>
                            </td>
                        </tr>
                        <tr>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">ヨーロッパ</td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">ドイツ</td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">eu-central-1</td>
                            <td>
                                <p>dub01 (DUB01)</p>
                            </td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">145.224.208.0/23<br><br>vpce-091ff41bc3686e6e8</td>
                        </tr>
                        <tr>
                            <td>
                                <p>eu-west-1a (EW1A)</p>
                            </td>
                        </tr>
                        <tr>
                            <td>スイス</td>
                            <td>eu-central-2</td>
                            <td>prod-ch-a</td>
                            <td>
                                <p>145.224.198.0/24</p>
                                <p>vpce-0fbf9d552ffbb6be2</p>
                            </td>
                        </tr>
                        <tr>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="1">UK</td>
                            <td>
                                <p>eu-west-2</p>
                            </td>
                            <td>
                                <p>prod-uk-a</p>
                            </td>
                            <td>
                                <p>145.224.200.0/23<br><br>vpce-0101caa470966f49d</p>
                            </td>
                        </tr>
                        <tr>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">米国 - 西部</td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">オレゴン</td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">us-west-2</td>
                            <td>
                                <p>10ax (10AX)</p>
                            </td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">155.226.128.0/21<br><br>vpce-090a7c76e361d5013</td>
                        </tr>
                        <tr>
                            <td>
                                <p>10ay (10AY)</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>10az (10AZ)</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>uw2b (UW2B)</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>prod-uswest-c</p>
                            </td>
                        </tr>
                        <tr>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">米国 - 東部</td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">バージニア</td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">us-east-1</td>
                            <td>
                                <p>prod-useast-a</p>
                            </td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">155.226.144.0/22<br><br>vpce-0ea40e596e16259d1</td>
                        </tr>
                        <tr>
                            <td>
                                <p>prod-useast-b</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>us-east-1 (useast-1)</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>prod-useast-c</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## Tableau Cloud への Tableau Bridge 接続

オンプレミス データと Tableau Cloud 間の接続を円滑にするため、Tableau Bridge は一般的なポート 443 を使用して、Tableau Cloud へのアウトバウンド リクエストを行います。詳細については、「Tableau Bridge のインストール」トピックの[「ネットワーク アクセス」](https://help.tableau.com/current/online/ja-jp/to_bridge_install.htm#network-access)セクションを参照してください。

## 関連項目

- [データの管理](https://help.tableau.com/current/online/ja-jp/to_publish.htm)
- [パブリッシュされたデータ ソースのベスト プラクティス](https://help.tableau.com/current/pro/online/mac/ja-jp/help.htm#publish_datasources_about.htm) (Tableau ヘルプ)
- [抽出の更新に失敗した場合に所有者に通知する](https://help.tableau.com/current/online/ja-jp/to_refresh_enable_emails.htm)
- [Tableau Cloud で接続を編集する](https://help.tableau.com/current/online/ja-jp/to_connections_modify.htm)