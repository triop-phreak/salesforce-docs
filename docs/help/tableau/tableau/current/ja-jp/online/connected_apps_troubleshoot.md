---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c74dd04521d19607b0b49945eb1412e73aebd219e8df30eeb7efb6ea37804ff3
title: 接続済みアプリをトラブルシューティングする - 直接信頼
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/connected_apps_troubleshoot.md
canonical_url: https://help.tableau.com/current/online/ja-jp/connected_apps_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c35b4dcef8ec21b627e25a2e772a853d1e060a27c27e9273bce4a077244ba3a9
description: Troubleshoot direct-trust connected apps when embedded content or REST API authorization fails.
products:
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# 接続済みアプリをトラブルシューティングする - 直接信頼

埋め込みコンテンツがカスタム アプリケーションに表示されない場合、または Tableau REST API 認証が失敗した場合は、ブラウザーの開発者ツールを使用して、埋め込みコンテンツの表示に使用される Tableau 接続済みアプリ (直接信頼) と関連している可能性のあるエラー コードを調べて、特定することができます。

**注:**セッション トークンを有効にするためには、外部アプリケーションと外部アプリケーションをホストするサーバーの時計が協定世界時 (UTC) に設定されている必要があります。いずれかの時計が異なる規格を使用している場合、接続済みアプリは信頼されません。

次の表を参照して、エラー コードの説明と可能な解決策を確認してください。

<table style="width: 90%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                        <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                        <col class="TableStyle-Basic-Border-Column-Column1">
                        <col class="TableStyle-Basic-Border-Column-Column1">
                        <col class="TableStyle-Basic-Border-Column-Column1">
                        </colgroup><tbody>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">エラー コード</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">概要</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">説明</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">可能な解決策または説明</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">SYSTEM_USER_NOT_FOUND</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau ユーザーが見つかりませんでした</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                    この問題を解決するには、JWT の '<code>sub</code>' (サブジェクト) クレーム値が、認証済みの Tableau Cloud ユーザーのユーザー名 (メール アドレス) であることを確認します。この値は大文字と小文字が区別されます。
                                </td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">16</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">LOGIN_FAILED</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ログインできませんでした</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">このエラーは通常、JWT の次のクレームの問題のいずれかが原因で発生します。<ul><li>'<code>exp</code>' (有効期限) が既定の最大有効期間を超えています。この問題を解決するには、有効な JWT に必要な<a href="https://help.tableau.com/current/online/ja-jp/connected_apps.htm#jwt" target="_blank">登録済みのクレーム</a>を確認し、正しい値が 10 分を超えないようにします。</li><li>'<code>sub</code>' (サブジェクト) が、不明なユーザーを呼び出しています。この問題を解決するには、'<code>sub</code>' (サブジェクト) 値が、認証済みの Tableau Cloud ユーザーのユーザー名 (メール アドレス) であることを確認します。</li></ul></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">67</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">FEATURE_NOT_ENABLED</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">オンデマンド アクセスがサポートされていません</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">オンデマンド アクセスは、ライセンス認証されている Tableau Cloud サイトを介してのみ利用できます。</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">126</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">CONNECTED_APP_NOT_FOUND</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">接続されたアプリが見つかりませんでした</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">この問題を解決するには、接続されたアプリが有効になっていて、正しいクライアント ID (接続アプリ ID とも呼ばれます) が JWT で参照されていることを確認します。</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">127</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">CONNECTED_APP_SECRET_NOT_FOUND</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">接続されたアプリのシークレットが見つかりませんでした</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">この問題を解決するには、接続されたアプリの正しいシークレット ID とシークレット値が JWT で参照されていることを確認します。</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">128</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">CONNECTED_APP_SECRET_LIMIT_EXCEEDED</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">シークレットの上限に達しました</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">接続されたアプリには、最大 2 つのシークレットが許可されます。このエラーは、3 番目のシークレットを作成しようとしたときに発生する可能性があります。<p>この問題を解決するには、新しいシークレットを作成する前に、接続されたアプリからシークレットを削除します。</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">133</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">INVALID_CONNECTED_APP_DOMAIN_SAFELIST</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ドメイン許可リストに 1 つまたは複数の無効な文字が含まれています</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">このエラーは、ドメイン許可リストに 1 つまたは複数の無効な文字が含まれている場合に発生する可能性があります。</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10083</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BAD_JWT</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT ヘッダーに問題が含まれています</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">'<code>kid</code>' (シークレット ID) または '<code>clientId</code>' (発行元) のクレームが JWT ヘッダーにありません。この問題を解決するには、この情報が含まれていることを確認します。</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10084</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT_PARSE_ERROR</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT に問題が含まれています</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">この問題を解決するには、次を確認します。<ul><li>この JWT で参照される '<code>aud</code>' (オーディエンス) 値が "tableau" 値を使用していることを確認します。この値は大文字と小文字が区別されます。</li><li>'<code>aud</code>' (オーディエンス) と '<code>sub</code>' (サブジェクト) は JWT に含まれています。</li><li>IssueTime を確認するか、あるいは、接続済みアプリをホストしているマシンと Tableau Cloud との間で時刻の不一致がないことを確認します。</li></ul></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10085</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">COULD_NOT_FETCH_JWT_KEYS</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT がキーを見つけることができませんでした</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">シークレットを見つけることができませんでした。<p>この問題を解決するには、JWT ヘッダーで正しい「kid」 (シークレット ID) が使用されていることを確認します。</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10089</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">CONNECTED_APP_NOT_FOUND</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">接続されたアプリが見つかりませんでした</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">この問題を解決するには、発行元が、正しい接続済みアプリ ID (クライアント ID とも呼ばれます) を呼び出していることを確認します。</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10090</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">CONNECTED_APP_DISABLED</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">接続されたアプリが無効になっています</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">信頼の確認に使用する接続されたアプリが無効になっています。この問題を解決するには、接続されたアプリを有効にします。</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10091</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JTI_ALREADY_USED</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">一意の JWT が必要です</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">JWT はすでに認証プロセスで使用されています。この問題を解決するには、新しい JWT を生成する必要があります。</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10092</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">NOT_IN_DOMAIN_ALLOW_LIST</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">埋め込みコンテンツのドメインが指定されていません</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">この問題を解決するには、設定 <code>unrestrictedEmbedding</code> が <code>true</code> に設定されていること、または <code>domainAllowlist</code> パラメーターに、Tableau REST API の「<a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_site.htm#embedding_settings_for_site" target="_blank">サイトの埋め込み設定の更新</a>」メソッドを使用して Tableau コンテンツを埋め込むドメインが含まれていることを確認してください。</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10094</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">MISSING_REQUIRED_JTI</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT ID がありません</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">この問題を解決するには、'<code>jti</code>' (JWT ID) が JWT に含まれていることを確認します。</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10096</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT_EXPIRATION_EXCEEDS_CONFIGURED_EXPIRATION_PERIOD</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">有効期限の問題</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                    '<code>exp</code>' (有効期限) が既定の最大有効期間を超えています。この問題を解決するには、有効な JWT に必要な<a href="https://help.tableau.com/current/online/ja-jp/connected_apps_eas.htm#jwt" target="_blank">登録済みのクレーム</a>を確認し、正しい値が 10 分を超えないようにします。
                                </td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10097</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">SCOPES_MALFORMED</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">スコープ クレームに関する問題</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">このエラーは、'<code>scp</code>' (スコープ) クレームが JWT にないか、リスト型として渡されていない場合に発生する可能性があります。この問題を解決するには、'<code>scp</code>' が JWT に含まれ、リスト型として渡されていることを確認します。JWT に関するトラブルシューティングのヘルプについては、auth0 サイトの「<a href="https://jwt.io/" target="_blank">デバッガー</a>」を参照してください。</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10098</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT_UNSIGNED_OR_ENCRYPTED</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT が署名されていないか、暗号化されています</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Tableau は、署名されていない JWT または暗号化された JWT をサポートしていません。</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10099</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">SCOPES_MISSING_IN_JWT</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">スコープのクレームがありません</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">必要な '<code>scp</code>' (スコープ) のクレームが JWT にありません。この問題を解決するには、'<code>scp</code>' が JWT に含まれていることを確認します。JWT に関するトラブルシューティングのヘルプについては、auth0 サイトの「<a href="https://jwt.io/" target="_blank">デバッガー</a>」を参照してください。</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10100</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JTI_PERSISTENCE_FAILED</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">予期しない JWT ID エラー</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">予期しない '<code>jti</code>' (JWT&nbsp;ID) エラーが発生しました。この問題を解決するには、新しい '<code>jti</code>' で新しい JWT を生成する必要があります。</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10101</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EPHEMERAL_USER_LOGIN_FAILED_SITE_NOT_UBP_ENABLED</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">オンデマンド アクセスがサポートされていません</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">このサイトには、オンデマンド アクセスを有効にするために必要な埋め込み分析の使用ベースのライセンスが設定されていません。詳細については、<a href="https://help.tableau.com/current/online/ja-jp/license_product_keys.htm#embedded-analytics" class="xref">ライセンス モデルを理解する</a>を参照してください。</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10102</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EPHEMERAL_USER_NOT_SUPPORTED</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">iframe-auth 属性が有効になっている場合、オンデマンド アクセスはサポートされません</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">iframe-auth 属性が有効になっている場合、このエラーが発生する可能性があります。この問題を解決するには、Tableau 埋め込み API バージョン 3.6 以降が使用されていることを確認してください。</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10103</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT_MAX_SIZE_EXCEEDED</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT が最大サイズを超えています</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">このエラーは、JWT のサイズが 8000 バイトを超えている場合に発生します。この問題を解決するには、必要なクレームのみが <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span> に渡されていることを確認してください。</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10105</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ORIGIN_HEADER_NOT_A_VALID_URI</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">無効なオリジン ヘッダー</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">このエラーは、1) URL がドメイン許可リストに指定されている、および 2) オリジン ヘッダーに有効な URL が含まれていないことが原因で発生する可能性があります。</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10106</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ORIGIN_HEADER_NOT_SET</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">オリジン ヘッダーがありません</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">このエラーは、1) URL がドメイン許可リストで指定されている、および 2) オリジン ヘッダーが設定されていないことが原因で発生する可能性があります。</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10113</td>
                                <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">EPHEMERAL_USER_LOGIN_FAILED_SITE_NOT_ENTITLED_FOR_ODA_ACCESS</td>
                                <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">オンデマンド アクセスがサポートされていません</td>
                                <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">このサイトは埋め込み分析の使用量ベースのモデルでライセンスされていないか、オンデマンド アクセスに必要な容量ベースの Viewer ブロックが Cloud+ または Tableau+ のエディションで有効になっていません。詳細については、<a href="https://help.tableau.com/current/online/ja-jp/license_product_keys.htm#UsageBased" class="xref">使用量ベースのライセンス モデル</a>または<a href="https://help.tableau.com/current/online/ja-jp/license_product_keys.htm#capacity" class="xref">容量ベースのライセンス モデル</a>を参照してください。</td>
                            </tr>
                        </tbody>
                    </table>