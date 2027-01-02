---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: abbef2d55de84f7084b90b72f6486f87743dc4f5e367b953549a8dd5ec9ae199
title: AppConfig を使用した Tableau Mobile のカスタマイズ
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/mobile/mobile-admin/admin_mobile_ace.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/ja-jp/admin_mobile_ace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b3cf94a116a5a4e76204b8264fb2930238242eff984e172aa90219c028de8726
description: モバイル デバイス管理 (MDM) またはモバイル アプリケーション管理 (MAM) を使用する場合、アプリ構成のキーと値のペアで Tableau Mobile をカスタマイズできます。これらのキーと値のペアは、MDM で展開する Tableau Mobile アプリと、MAM を使用する Tableau Mobile for Blackberry アプリおよび Tableau Mobile for Intune アプリでサポートしています。MAM を使用する Tableau Mobile for Workspace ONE アプリではサポートしていません。
---
[メイン コンテンツに進む](#main-content)

# AppConfig を使用した Tableau Mobile のカスタマイズ

モバイル デバイス管理 (MDM) またはモバイル アプリケーション管理 (MAM) を使用する場合、アプリ構成のキーと値のペアで Tableau Mobile をカスタマイズできます。これらのキーと値のペアは、MDM で展開する Tableau Mobile アプリと、MAM を使用する Tableau Mobile for Blackberry アプリおよび Tableau Mobile for Intune アプリでサポートしています。MAM を使用する Tableau Mobile for Workspace ONE アプリではサポートしていません。

MDM または MAM システムに固有の情報については、以下のベンダーのヘルプを参照してください。

- [BlackBerry UEM のヘルプ](https://docs.blackberry.com/ja/endpoint-management/blackberry-uem/12_16/administration/blackberry-dynamics/vvq1471962941016)
- [Microsoft Intune のヘルプ](https://docs.microsoft.com/en-us/mem/intune/apps/app-configuration-policies-overview)
- [MobileIron のヘルプ](http://mi.extendedhelp.mobileiron.com/53/all/en/desktop/App_Configuration.htm) (「Configuring an iOS managed app」まで下にスクロールしてください。)
- [Workspace ONE のヘルプ](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Web_Admin_Guide/GUID-AWT-APPLICATIONCONFIGURATIONSFORBROWSER.html)
- [Citrix Endpoint Management のヘルプ](https://docs.citrix.com/ja-jp/citrix-endpoint-management/policies/app-configuration-policy.html) (旧称 XenMobile)

## AppConfig キー

**注**: Android プラットフォーム上でアプリ構成のキーと値のペアを使用するには、Android Enterprise が必要です。

<table class="table--plain">
                    <colgroup><col style="width: 30%;" class="TableStyle-Basic-Border-Column-Column1">
                    <col style="width: 30%;" class="TableStyle-Basic-Border-Column-Column1">
                    <col style="width: 40%;" class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><thead>
                        <tr class="TableStyle-Basic-Border-Head-Header1">
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">キー</th>
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">値の例</th>
                            <th class="TableStyle-Basic-Border-HeadD-Column1-Header1">説明</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">AppServiceHosts</span>
                                <br>(文字列)</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>
                                </p><code>https://tableau.example.com</code>,<p><code>https://tableau.example-sales.com</code></p><p>&nbsp;</p><p><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span></p><p><code>https://pod.online.tableau.com/#/site/sitename/</code></p></td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">サインイン時にユーザーが選択するためのサーバーのリストを表示します。サーバーはコンマで区切ります。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">AppServiceHostLabels</span>
                                <br>(文字列)</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>Website Metrics,</code>
                                <p><code>Sales Analytics</code>
                                </p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">AppServiceHosts エントリの表示名を指定します。名前をコンマで区切ります。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">CustomHostsTitle</span>
                                <br>(文字列)</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>My Company's Tableau Servers</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">サインイン時に表示する既定のサーバーのリストにタイトルを設定します。この値を指定しない場合は、「Custom Servers」と表示されます。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">DisableAppUsageUploads</span>
                                <br>(ブール値)</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>True</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">アプリの使用状況データとクラッシュ ログが Tableau に送信されないようにします。Tableau による使用状況データの収集と処理方法の詳細については、<a href="https://www.tableau.com/ja-jp/product-usage-data" target="_blank">「Tableau 製品の使用状況データ」</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">DisableCopyPaste</span>
                                <br>(ブール値)</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>True</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ユーザーが Tableau Mobile からコンテンツをコピーしたり、外部のコンテンツを Tableau Mobile に貼り付けたりすることができないようにします。また、ユーザーがコンテンツを共有するために、データをダウンロードしたり、リンクをコピーしたりすることができないようにします。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">DisableDataDownload</span>
                                <br>(ブール値)</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>True</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">モバイル デバイス上でアクセスしたワークブックで、ツールヒントの [データの表示] オプションを無効化し、さらに [ダウンロード] メニューのすべてのオプション ([イメージ]、[データ]、[クロス集計]、[PDF]) も無効化します。<blockquote><p>[!TIP]</p><p><b>ヒント:</b> モバイル<i>および</i>デスクトップ デバイスに適用されるダウンロード パーミッションを設定するには、<a href="https://help.tableau.com/current/server/ja-jp/permissions.htm" target="_blank">標準の Tableau 管理オプション</a>を使用します。</p></blockquote></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">DisablePasswordAutofill</span>
                                <br>(ブール値)</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>True</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">パスワード オートフィル機能の設定が iOS デバイス上で有効になっていても、オートフィル機能を使用できないようにします。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">DisableSystemAccessWhenLocked</span>
                                <br>(ブール値)</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>True</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">デバイスがロックされているときに iOS アプリがファイル システムおよびキーチェーンにアクセスしないようにします。システム アクセスが無効になっている場合、モバイル ウィジェットは Tableau データと同期できなくなります。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">HideServerNameField</span>
                                <br>(ブール値)</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>True</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ユーザーがサインイン時にサーバー名を入力するのを防ぎます。<p>Tableau Mobile は、このキーの以前の名前 "RestrictServers" もサポートしています。</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol"><a name="override-browser"></a>OverrideDeviceBrowser </span>
                                <br>(文字列)</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>Safari</code> (iOS のみ)、<code>OS Default</code> (iOS または Android の既定値を使用)、<code>Edge</code></td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="#require-device-browser">RequireSignInWithDeviceBrowser</a> を「真」に設定すると、認証に使用するブラウザーが変更されます。詳細については、「<a href="https://help.tableau.com/current/mobile/mobile-admin/ja-jp/admin_mobile_sso.htm#override-browser" class="xref">認証に使用される既定のブラウザーを上書きする</a>」を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">RemoveTableauOnlineButton</span>
                                <br>(ブール値)</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>True</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">サインイン オプションから [Tableau Cloud] ボタンを削除します。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">必須アプリロック</span>
                                <br>(ブール値)</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>True</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">アプリロックを実施しますが、これにはユーザーがバイオメトリクスまたはパスコードを使用してアプリを開く必要があります。<blockquote><p>[!TIP]</p><p><b>ヒント:</b>Server バージョン 2019.4 以降では、サイト設定を使用してアプリロックを適用することもできます。<a href="https://help.tableau.com/current/mobile/mobile-admin/ja-jp/admin_mobile_sso.htm#app_lock" class="xref">アプリ ロックを有効にしてセキュリティを強化する</a>を参照してください。サイト設定が有効になっているか、RequireAppLock が true に設定されている場合は、アプリロックが適用されます。</p></blockquote></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><span class="uicontrol"><a name="require-device-browser"></a>RequireSignInWithDeviceBrowser</span>
                                <br>(ブール値)</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>True</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">デバイスのブラウザー (Safari、Chrome) を Tableau Mobile の認証に使用できるようにします。OpenID Connect/Google と相互 SSL の認証方法で必要です。詳細については、<a href="https://help.tableau.com/current/mobile/mobile-admin/ja-jp/admin_mobile_sso.htm#device-browser" class="xref">デバイスのブラウザーを使用した認証</a>を参照してください。<p>ユーザー設定の [Sign in with Device Browser (デバイスのブラウザーでサインイン)] より優先されます。</p></td>
                        </tr>
                    </tbody>
                </table>

## XML プロパティ リストの構造例

MobileIron、Citrix エンドポイント管理、Microsoft Intune では、XML プロパティ リスト (.plist) ファイルを使用して AppConfig の値を設定します。Tableau Mobile でサポートするいくつかのキーと値のペアの使用した、XML 構造の例を以下に示します。この例をコピーして組織向けにカスタマイズできます。

<?xml version="1.0" encoding="UTF-8"?>
			<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
			<plist version="1.0">
			<dict>
			<key>AppServiceHosts</key><string>tableau.example.com,tableau.example-sales.com</string>
			<key>AppServiceHostLabels</key><string>Website Metrics,Sales Analytics</string>
			<key>RemoveTableauOnlineButton</key><true/>
			<key>RestrictServers</key><false/>
			</dict>
		</plist>