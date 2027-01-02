---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 02ab06f5f926ef94ca708af41800797a1d5d5338992dc4a312889bb51cc73285
title: 必要なアドレス、プロキシ、ポート
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/desktopdeploy/desktop_deploy_proxy.md
canonical_url: https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_proxy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8de684697df3674dc166762c6261a92067bf8bd5947839de6c084a2e3be1da99
description: Reference of required internet addresses, proxies, and ports for Tableau Desktop.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Public
---
[メイン コンテンツに進む](#main-content)

# 必要なアドレス、プロキシ、ポート

Tableau は共通ポート (80 および 443) を使用してインターネット要求を行います。ほとんどの場合、Tableau Desktop または Tableau Prep Builder がインストールされているコンピューター、および、そのコンピューターを稼動させているネットワークは、必要なアクセスを許可するよう既に設定されています。

Tableau バージョン 2023.1 以降、Tableau Desktop、Tableau Server、 Tableau Prep Builder などの Tableau 製品は、IPv6 環境でのデプロイに対応しています。

## インターネット アドレスの要件

Tableau がインターネットに直接アクセスできない場合、Tableau がインストールされている、ネットワーク ファイアウォール内 (ある場合) のコンピューターのプロキシ サーバーによって、次の表に記載されているドメインが許可されていることを確認します。

<table style="width: 100%;" class="simple-table">
                    <colgroup>
                        <col style="width: 206px;">
                        <col>
                    </colgroup>
                    <tbody>
                        <tr>
                            <th>製品/コンポーネント</th>
                            <th>インターネット アクセス要件</th>
                        </tr>
                        <tr>
                            <td>ワークブックとデータ ソースを <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> にパブリッシュするには</td>
                            <td>
                                <ul>
                                    <li><code>*online.tableau.com</code>
                                    </li>
                                    <li><code>sso.online.tableau.com</code>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau Cloud<br>ブラウザー アクセス</td>
                            <td>
                                <ul>
                                    <li><code> *.tableau.com</code>
                                    </li>
                                    <li><code> *online.tableau.com</code>
                                    </li>
                                    <li><code>mapsconfig.tableau.com</code>
                                    </li>
                                    <li><code>api.mapbox.com</code>
                                    </li>
                                    <li><code> *.cloudfront.net</code> (アマゾン ウェブ サービスの CDN)</li>
                                    <li>(オプション) <code>*.nr-data.net</code> および <code>*.newrelic.com</code> (New Relic のアプリ モニタリング)</li>
                                </ul>
                                <p><b>注:</b>2024 年 8 月から 2025 年 3 月にかけて、Tableau Cloud サイトは Salesforce の <a href="https://help.salesforce.com/s/articleView?id=000388902&amp;type=1" target="_blank">Hyperforce</a> に移行しました。移行の伴い、<code>*.akamai</code> CDN のサポートが終了しました。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>次の URL のログイン画面:</p>
                                <ul>
                                    <li>login.salesforce.com</li>
                                    <li>test.salesforce.com</li>
                                    <li>&lt;yourInstance&gt;.salesforce.com</li>
                                    <li>カスタマイズされたログインページのない <i>[私のドメイン] URL</i> (例: norns.my.salesforce.com)</li>
                                </ul>
                            </td>
                            <td>
                                <p>これらのドメインは、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> から Tableau Cloud への SSO 時など、ログイン画面の適切なフレームでコンテンツを配信するために使用されます。<a href="https://help.salesforce.com/s/articleView?id=xcloud.setup_domains.htm&amp;type=5" alt="Salesforce required domains">これらのドメインを許可し</a>ない場合、カスタマイズされていないログイン ページの右側にページ読み込みエラーが表示される可能性があります。</p>
                                <ul>
                                    <li>*.sfdcstatic.com</li>
                                    <li>secure.eloqua.com</li>
                                    <li>*.google.com</li>
                                    <li>*.doubleclick.net</li>
                                    <li>www.facebook.com</li>
                                    <li>*.google-analytics.com</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>マップ</td>
                            <td>Tableau 2019.2 以降:<ul><li><code>mapsconfig.tableau.com</code></li><li><code>api.mapbox.com</code></li></ul><p>Tableau 2019.1 以前:</p><ul><li><code>maps.tableausoftware.com</code></li></ul><p><b>注</b>: Tableau 9.1 以降、Tableau マップはポート 443 で SSL 接続を使用します。</p></td>
                        </tr>
                        <tr>
                            <td>New Relic の Web 分析プラットフォームのアプリ モニタリング</td>
                            <td>
                                <ul>
                                    <li><code>*.nr-data.net</code>
                                    </li>
                                    <li><code>*.newrelic.com</code>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>ライセンス発行と証明書の検証</td>
                            <td>プロダクト キーの有効化、製品の登録、Tableau Cloud へのサインイン時に使用します。<ul><li><p>atr.licensing.tableau.com:443</p></li><li><p>licensing.tableau.com:443</p></li><li><p>register.tableau.com:443</p></li><li><p>o.ss2.us</p></li><li><p>s.ss2.us</p></li><li><p>crt.rootca1.amazontrust.com</p></li><li><p>crt.sca1b.amazontrust.com</p></li><li><p>crt.sca0a.amazontrust.com</p></li><li><p>crt.sca1a.amazontrust.com</p></li><li><p>crt.sca2a.amazontrust.com</p></li><li><p>crt.sca3a.amazontrust.com</p></li><li><p>crt.sca4a.amazontrust.com</p></li><li><p>*.digicert.com</p></li><li><p>ocsp.*.amazontrust.com</p></li><li><p>crl.*.amazontrust.com</p></li><li><p>crt.rootg2.amazontrust.com</p></li></ul><p>上記のドメインへのリクエストは、ポート 80 またはポート 443 で行われることがあります。ポート 80 は、証明書の検証 (失効、証明書チェーンなど) に使用されます。ポート 443 は SSL 接続に使用されます。</p><p><code> ocsp.*.amazontrust.com</code> および <code>crl.*.amazontrust.com</code> ドメインへのリクエストは、証明書失効に関する情報であるため、Amazon によって管理されます。詳細については、「<a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-certificate.html" target="_blank">ACM certificate characteristics</a>」を参照してください。Tableau を実行しているコンピューターの証明書信頼ストアに Amazon ルート証明書をインストールすることをお勧めします。Amazon ルート証明書をダウンロードしてインストールする方法については、Amazon Trust Services Web サイトの<a href="https://www.amazontrust.com/repository/#cas" target="_blank">「認証局」</a>を参照してください。</p></td>
                        </tr>
                        <tr>
                            <td>クラッシュ ログ</td>
                            <td>
                                <ul>
                                    <li><code>report-issue.tableau.com</code>
                                    </li>
                                    <li>
                                        <p><code>crash-artifacts-747369.s3.amazonaws.com</code>
                                        </p>
                                    </li>
                                    <li>
                                        <p><code>s3-us-west-2-w.amazonaws.com</code>
                                        </p>
                                    </li>
                                    <li>
                                        <p><code>s3-w-a.us-west-2.amazonaws.com</code>
                                        </p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau Prep Builder のアクティブ化と実行</td>
                            <td>安全な Web プロキシが構成されている Tableau Prep Builder をアクティブ化して実行するには:<ul><li><p><b>Windows</b>: ローカル エリア ネットワーク (LAN) の設定で、<span class="uicontrol">[Bypass proxy server for local addresses (ローカル アドレスにはプロキシ サーバーを使用しない)]</span> を選択します。</p></li><li><p><b>MacOS</b>: <span class="uicontrol">[プロキシ]</span> タブで、IP アドレス <code>127.0.0.1</code> を除外されたローカル ホストのリストに追加します。詳細については、「MacOS ユーザー ガイド」の<a href="https://support.apple.com/guide/mac-help/enter-proxy-server-settings-on-mac-mchlp2591/mac" target="_blank">「プロキシ設定のバイパス」</a>を参照してください。</p></li></ul></td>
                        </tr>
                        <tr>
                            <td>登録</td>
                            <td>
                                <p>Tableau Prep Builder を登録する必要があります。</p>
                                <ul>
                                    <li><code>register.tableau.com:443</code>
                                    </li>
                                    <li><code>tableau.com:443</code>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>[詳しく学ぶ] ペイン (オプション)</td>
                            <td>
                                <ul>
                                    <li><code>https://www.tableau.com</code>
                                    </li>
                                    <li><code>www.google-analytics.com</code>
                                    </li>
                                    <li><code>js-agent.newrelic.com</code>
                                    </li>
                                    <li><code>img.en25.com</code>
                                    </li>
                                    <li><code>galleryapi.tableau.com</code>
                                    </li>
                                </ul>
                                <p>この Web サイトへのアクセス権がない場合は、[詳しく学ぶ] ペインはホーム ページに正しく表示されません。アクセスが切断された場合は、ペイン上のリンクが切れます。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>製品の更新</td>
                            <td><code>https://downloads.tableau.com</code>
                                <p>[ヘルプ] メニューで [製品の自動更新を有効にする] を選択していると、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> は起動中に downloads.tableau.com に接続します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau 認証を使用した Salesforce MFA</td>
                            <td>
                                <ul>
                                    <li><code>*.salesforce.com</code>
                                    </li>
                                    <li><code>id.tableau.com</code>
                                    </li>
                                    <li><code>identity.idp.tableau.com</code>
                                    </li>
                                </ul>
                                <p>サイトで Tableau 認証 (<span class="uicontrol">Tableau with MFA</span>) を使用した多要素認証 (MFA) が有効になっていて、クライアントが他の必要なサービスにアクセスすることを防ぐプロキシが環境で使用されている場合。「<a href="https://help.tableau.com/current/online/ja-jp/to_keep_data_fresh.htm#safelist" target="_blank">データ プロバイダー認可用 Tableau Cloud IP アドレス</a>」を参照してください。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> Public Edition</td>
                            <td><code>public.tableau.com: 443</code>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau Exchange</td>
                            <td>
                                <p>Tableau Exchange からアクセラレーターとダッシュボードの拡張機能のリストを表示するために必要です。</p>
                                <ul>
                                    <li><code>exchange.tableau.com</code>
                                    </li>
                                    <li><code>extensiongallery.tableau.com</code>
                                    </li>
                                </ul>
                                <p>アクセラレーターのデータ マッパーを使用するために必要です。</p>
                                <ul>
                                    <li><code>data-mapper.tableau.com</code>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau Bridge</td>
                            <td>「<a href="https://help.tableau.com/current/online/ja-jp/to_bridge_security.htm#optional-forward-proxy-filtering">オプションのフォワード プロキシ フィルタリング</a>」を参照してください。</td>
                        </tr>
                        <tr>
                            <td>Tableau の拡張機能</td>
                            <td>
                                <p>サンドボックス化されたダッシュボードの拡張機能を使用するために必要です。</p>
                                <p><code>extensions.tableauusercontent.com: 443</code>
                                </p>
                                <p>Tableau が作成した拡張機能を使用するために必要です。</p>
                                <p><code>tableau-extensions.tableauusercontent.com: 443</code>
                                </p>
                                <p>Tableau の信頼できるパートナーが作成した拡張機能を使用するために必要です。</p>
                                <p><code>partner-extensions.tableauusercontent.com: 443</code>
                                </p>
                                <p>詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/dashboard_extensions_server.htm" target="_blank">Tableau Server でダッシュボードと Viz の拡張機能を管理する</a>」を参照してください。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## プロキシ環境のサポート

Tableau Prep Builder は、サーバーの前に認証リバース プロキシがあるサーバーには接続できません。すべての認証は、Tableau Server または Tableau Cloud を介して行われる必要があります。また、Tableau Prep Builder は、認証を必要とするフォワード プロキシをサポートしていません。IT チームと協力して、認証を必要としないプロキシを介して Tableau Server または Tableau Cloud にアクセスできるようにしてください。Tableau Server のプロキシの構成については、「[Tableau Server プロキシの構成](https://help.tableau.com/current/server/ja-jp/proxy.htm)」を参照してください。[](https://help.tableau.com/current/server/ja-jp/proxy.htm)

## マップ

マップ ドメインまたはポートがブロックされている場合は、代わりにオフライン マップを使用できます。詳細については、Tableau ヘルプの[「バックグラウンド マップの選択」](https://help.tableau.com/current/pro/desktop/ja-jp/help.htm#maps_mapsources.htm)を参照してください。

## クラッシュ ログ

予期しない事態が発生すると、Tableau Desktop は突然終了する場合があります。クラッシュが発生すると、Tableau エンジニアリング チームが問題をデバッグするために役立つ詳細な情報を得るために、追加のログ ファイルとダンプ ファイルが生成されます。ユーザーは、次回 Tableau Desktop を開いたとき、ログ ファイルとダンプ ファイルを自動的にアップロードできるオプションを選べるようになります。

ただし、データがプライバシー規制の対象となる組織では、ログ ファイルとダンプ ファイルのアップロードをユーザーに許可しない場合があります。このような場合は、クラッシュ アップロード プロンプトの表示を無効化することができます。ユーザーのクラッシュ アップロード プロンプトを無効にする方法については、[インストール後のインストール設定の変更](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_setting_changes.htm)を参照してください。

## インターネット アクセスのテスト

ファイアウォールとプロキシ設定が正しく構成されているかどうか、およびコンピューターに Tableau で必要なインターネット アクセスがあるかどうかをテストするには、Tableau Desktop がインストールされているコンピューターで次のリンクを試してください。

- [Tableau マップ サーバー Json](https://mapsconfig.tableau.com/v1/config.json)
- [Mapbox Json](https://api.mapbox.com/)

構成が機能している場合、これらのリンクにアクセスすると json ファイルをダウンロードするように求められます。ただし、ダウンロードを求めるメッセージが表示されない場合や、ユーザーの認証資格情報を手動で認証したというだけでテストに合格した場合、ネットワーク設定を変更するか、オフラインで作業する必要があります。

## オフラインでの作業 (Tableau Desktop)

場合によっては、管理者または IT 管理者が Web プロキシまたはファイアウォール構成設定を変更できず、Tableau が必要とするサイトへのアクセスを許可できない場合、ユーザーは Tableau をオフラインで使用できます。オフラインで Tableau を使用するときは、オフライン プロセスを使用して製品のライセンス認証を実行する必要があり、ユーザーはそれらを必要とする視覚化にオフライン マップを使用します。

- Tableau をオフラインでアクティブ化する方法ついては、「[製品をオフラインでアクティブ化する](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_activate_license.htm#offline)」を参照してください。
- オフライン マップの使用については、Tableau ヘルプの「[バックグラウンド マップの選択](https://help.tableau.com/current/pro/desktop/ja-jp/help.htm#maps_mapsources.htm)」を参照してください。