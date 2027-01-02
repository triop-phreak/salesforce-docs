---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6fad807834b7156999d61e970caf4bc10a36cc0f1343f1802679b60a9edb2ace
title: OAuth 2.0 信頼を使用して接続済みアプリを設定する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/connected_apps_eas.md
canonical_url: https://help.tableau.com/current/online/ja-jp/connected_apps_eas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bceeb4e2a9864ae3eba42798bd484f5d222432a0c23318bc04df7a01fa71705d
description: Configure connected apps with OAuth 2.0 trust by registering an external authorization server.
---
[メイン コンテンツに進む](#main-content)

# OAuth 2.0 信頼を使用して接続済みアプリを設定する

Tableau Cloud サイト管理者は、1 つまたは複数の外部認証サーバー (EAS) を登録し、OAuth 2.0 標準プロトコルを使用して Tableau Cloud サイトと EAS の間に信頼関係を確立できます。

**重要:**

- このトピックの一部の手順では、サード パーティーのソフトウェアとサービスを使用して構成する必要があります。Tableau Cloud で EAS 機能を有効にする手順については最善を尽くして検証していますが、サードパーティのソフトウェアとサービスが変更されたり、ユーザーの組織の方針が異なる場合があります。問題が発生した場合、正式な構成の詳細情報とサポートについては、サードパーティーのドキュメントを参照してください。
- セッション トークンを有効にするためには、外部アプリケーションと外部アプリケーションをホストするサーバーの時計が協定世界時 (UTC) に設定されている必要があります。いずれかの時計が異なる規格を使用している場合、接続済みアプリは信頼されません。

## Tableau 接続済みアプリが OAuth 2.0 信頼と連携するしくみ

Tableau Cloud サイトと外部アプリケーション間の信頼関係は、JSON Web Token (JWT) 標準の認証トークンを通じて確立および検証されます。

埋め込まれた Tableau コンテンツが外部アプリケーションに読み込まれるときは、認証コードフローの OAuth フローが使用されます。ユーザーが IdP に正常にサインインすると、Tableau Cloud に自動的にサインインします。以下に説明するステップに従って、EAS を 自分のTableau Cloudサイトに登録します。

### 接続済みアプリの主要コンポーネント

接続済みアプリの次のコンポーネントは、外部アプリケーションの JWT と連携して、ユーザーを認証し、埋め込みコンテンツを表示します。

- **外部認証サーバー (EAS):** ユーザーと外部アプリケーション間のインターフェイスとして機能するサーバー (通常は IdP)。サーバーは、保護された Tableau コンテンツへのユーザー アクセスを認証および承認します。
- **発行者 URL:** EAS インスタンスを一意に識別する URL。

### 接続済みアプリのワークフロー

#### 埋め込みのワークフロー

次の図は、外部認証サーバー (EAS)、外部アプリケーション (Web サーバーと Web ページ)、Tableau 接続済みアプリ間の認証のしくみを示しています。

![](/tableau/current/ja-jp/online/ja-jp/Img/connectedapp_how_EAS.png)

1. **ユーザーが Web ページにアクセスします:** ユーザーが Web ページに埋め込まれたコンテンツにアクセスすると、Web ページが外部アプリケーションに GET 要求を送信します。
2. **外部アプリケーションがリクエストを EAS にリダイレクトします:** 外部アプリケーションが、外部認証サーバー (EAS) にリダイレクトする Web ページを使用して応答します。
3. **ユーザーが EAS で認証します:** ユーザーが EAS を使用して認証および承認を行います。
4. **EAS が認証コードを使用して Web ページに応答します:** EAS が認証コードを使用してページに応答し、Web ページにリダイレクトします。
5. **EAS が認証コードを JWT に変換します:** Web ページが EAS を呼び出して認証コードを JWT に変換し、それを埋め込みコンテンツの URL に挿入します。
6. **Web ページが Tableau にコンテンツを要求します:** Web ページが iFrame を読み込み、Tableau に GET リクエストを送信します。
7. **Tableau がトークンを検証します:** Tableau が署名を使用して URL 内の JWT を検証し、コンテンツの要求に応答し、JWT で定義された埋め込みスコープを考慮します。

## 接続済みアプリを作成する

### ステップ 1: 始める前に

EAS を自分の Tableau Cloud サイトに登録するには、EAS がすでに構成されている必要があります。さらに、EAS は、以下の表にリストされている登録済みのクレームとヘッダーを含む有効な JSON Web Token (JWT) を送信する必要があります。

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">クレーム</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">名前</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">説明または必要な値</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>kid</code>"</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">キー ID</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">必須 (ヘッダー内)アイデンティティ プロバイダーからの一意のキー識別子</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>iss</code>"</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">発行者</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">必須 (ヘッダー内またはクレームとして)信頼できる接続済みアプリとその署名キーを識別する一意の発行元 URI (https)</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>alg</code>"</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">アルゴリズム</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">必須 (ヘッダー内)JWT 署名アルゴリズム。サポートしているアルゴリズム名の一覧は、javadoc.io ドキュメントの<a href="https://www.javadoc.io/doc/com.nimbusds/nimbus-jose-jwt/2.21/com/nimbusds/jose/JWSAlgorithm.html" target="_blank">「Class JWSAlgorithm」</a>ページにあります。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>sub</code>"</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">件名</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">認証された <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span> ユーザーのユーザー名 (メール アドレス)</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>aud</code>"</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">オーディエンス</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>値は "<code>tableau</code><code>:&lt;site_luid&gt;</code>" である必要があります。</p>
                                <div>
                                    <p>サイト LUID を取得するには、Tableau REST API の<a href="https://help.tableau.com/current/api/rest_api/ja-jp/REST/rest_api_ref.htm#sign_in">サイン イン</a> メソッドを使用するか、以下の手順に従ってサイト ID をコピーします。<b>注:</b> サイト ID をコピーする前に、<a href="#step2">ここで</a>説明する手順を使用して EAS を登録する必要があります。<br></p>
                                    <ol>
                                        <li value="1">[<span class="uicontrol">設定</span>] &gt; [<span class="uicontrol">接続済みアプリ</span>] を選択し、[<span class="uicontrol">外部認証サーバー</span>] 接続済みアプリを選択します。</li>
                                        <li value="2">
                                            <p>[<span class="uicontrol">サイト ID をコピー</span>] ボタンをクリックします。</p>
                                            <p>
                                                <img src="https://help.tableau.com/current/online/ja-jp/Img/connectedapp_eas_button_luid.png" alt="外部認可サーバーの詳細と、サイト ID をコピーするためのボタン。">
                                            </p>
                                        </li>
                                    </ol>
                                </div>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>exp</code>"</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">有効期限</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>
                                    JWT の有効期限が切れないようにする必要があります。JWT の有効期限 (UTC) は、最大有効期間 (10分) 内である必要があります。
                                </p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>jti</code>"</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT ID</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">JWT ID クレームは、JWT に一意の識別子を提供し、大文字と小文字を区別します。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>scp</code>"</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">スコープ</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p><i>埋め込みのワークフロー</i>の場合、サポートされる値は次のとおりです。</p>
                                <p>"<code>tableau:views:embed</code>"<br>"<code>tableau:views:embed_authoring</code> " <br>"<code>tableau:metrics:embed</code>" (2023 年 10 月 (Tableau 2023.3) で廃止)<br>"<code>tableau:ask_data:embed</code>"(2024 年 2 月に廃止 (Tableau 2024.1))</p>
                                <p><b>注:</b>
                                </p>
                                <ul>
                                    <li>値はリスト型として渡す必要があります。</li>
                                    <li><code>tableau:views:embed</code> の場合、この範囲は、<span class="mc-variable Variables.ProductName variable">Tableau Cloud</span> で既に構成されているユーザーのパーミッションを考慮し、元のビューで使用可能な場合は、ユーザーが埋め込みビューのツールを操作できるようにします。</li>
                                    <li>埋め込みコードでは、ツールバー パラメーターを除外することをお勧めします。詳細については、以下の<a href="#known_issues" class="xref">既知の問題 (埋め込みのワークフローのみ)</a>を参照してください。</li>
                                </ul>
                                <p><i>REST API 承認ワークフロー</i>の場合は、「<a href="https://help.tableau.com/current/online/ja-jp/connected_apps_scopes.htm#scopes" class="xref">JWT 認可をサポートする REST API メソッド</a>」を参照してください。</p>
                                <p><i>認証に REST API を使用するメタデータ API ワークフロー</i>の場合、サポートしているスコープは <code>tableau:content:read</code> のみです。</p>
                                <p><i>認証に REST API 使用する VizQL データ サービス ワークフロー</i>の場合、サポートされるスコープは <code>tableau:viz_data_service:read</code> のみです。</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>https://tableau.com/oda</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">オンデマンド アクセス - クレーム (機能を有効化)</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><i>埋め込みのワークフロー</i>のみ。<p>値は "<code>true</code>" にして、1 つまたは複数の Tableau Cloud グループを指定する必要があります (次の行を参照)。詳細については、埋め込み分析や容量ベースの Viewer ブロックのライセンスなどの前提条件を含め、Tableau 埋め込み API v3 ヘルプの<a href="https://help.tableau.com/current/api/embedding_api/en-us/docs/embedding_api_user_attributes.html#on-demand-access-for-users" target="_blank">「データ アクセスのカスタマイズと制御」</a>のページを参照してください。</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2"><code>https://tableau.com/groups</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">オンデマンド アクセス - クレーム (グループ名を指定)</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><i>埋め込みのワークフロー</i>のみ。<p>値は、Tableau Cloud の 1 つまたは複数のグループの名前に一致する必要があります。詳細については、埋め込み分析や容量ベースの Viewer ブロックのライセンスなどの前提条件を含め、Tableau 埋め込み API v3 ヘルプの<a href="https://help.tableau.com/current/api/embedding_api/en-us/docs/embedding_api_user_attributes.html#on-demand-access-for-users" target="_blank">「データ アクセスのカスタマイズと制御」</a>のページを参照してください。</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">動的グループ メンバーシップ</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><i>埋め込みのワークフロー</i>のみ。<p>値は、Tableau Cloud の 1 つまたは複数のグループの名前に一致する必要があります。詳細については、<a href="https://help.tableau.com/current/online/ja-jp/to_add_users_groups.htm#assertions" class="xref">アサーションを使用した動的グループ メンバーシップ</a>を参照してください。</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(ユーザー属性)</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(ユーザー属性値)</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                <p><i>埋め込みのワークフロー</i>のみ。</p>
                                <p>
                                    JWT に ユーザー属性を含めることができます。埋め込みコンテンツでユーザー属性関数が使用されると、Tableau は認証されたユーザーのコンテキストをチェックし、ランタイムに表示できるデータを決定します。</p>
                                <p><b>注:</b>
                                </p>
                                <ul>
                                    <li>
                                        <p>ワークフローに影響を与える可能性のある<i>既知の問題</i><i>と制約</i>については、<a href="https://help.tableau.com/current/api/embedding_api/ja-jp/docs/embedding_api_user_attributes.html#known-issues" target="_blank">Tableau 埋め込み API v3</a> のヘルプを確認してください。</p>
                                    </li>
                                    <li>ユーザー属性を機能させるためには、1) <span class="uicontrol">[Control User Access in Authentication Workflows (認証ワークフローのユーザー アクセス制御)]</span> の設定を有効にする必要があり、2) コンテンツ作成者は<a href="https://help.tableau.com/current/pro/desktop/ja-jp/functions_functions_user.htm#user_attributes" target="_blank">ユーザー属性関数</a>を作成する必要があります。</li>
                                    <li>ユーザー属性は、大文字と小文字を区別します。</li>
                                </ul>
                            </td>
                        </tr>
                    </tbody>
                </table>

**注:** 上記の JWT クレームは、インターネット技術標準化委員会 (IETF) によって配布されたドキュメントの[「Registered Claim Names」](https://datatracker.ietf.org/doc/html/rfc7519#section-4.1)セクションに文書化されています。

### ステップ 2: EAS を Tableau Cloud に登録する

EAS を Tableau Cloud に登録することにより、EAS と自分の Tableau Cloud サイトの間に信頼関係を確立します。これは、ユーザーが外部アプリケーションに埋め込まれた Tableau コンテンツにアクセスすると、IdP で認証するようにリダイレクトされることを意味します。EAS は認証トークンを生成して、検証のために Tableau Cloud に渡します。信頼関係が検証されると、埋め込まれたコンテンツへのアクセスがユーザーに許可されます。

**注:** 一部の EAS では、アプリケーションが Tableau コンテンツにアクセスするためにユーザーの承認を求める同意ダイアログを表示するオプションがサポートされています。ユーザーに最高のエクスペリエンスを提供するには、ユーザーに代わって外部アプリケーションの要求に自動的に同意するように EAS を構成することをお勧めします。

1. サイト管理者として、Tableau Cloud にサインインします。
2. 左側のペインから、\[設定\] > \[接続済みアプリ\] の順に選択します。
3. \[New Connected App (新しい接続済みアプリ)\] ボタンのドロップダウン矢印をクリックして、\[OAuth 2.0 Trust (OAuth 2.0 信頼)\] を選択します。
4. \[Create Connected App (接続済みアプリの作成)\] ダイアログ ボックスで、次の手順を行います。  
    1. \[名前\] テキスト ボックスに、接続済みアプリ名を入力します。
    2. \[Issuer URL (発行元 URL)\] テキスト ボックスに、EAS の発行元 URL を貼り付けます。
    3. \[接続済みアプリを有効にする\] を選択します。セキュリティ上の理由から、接続済みアプリは作成時に既定で無効に設定されています。
    4. 完了したら、\[作成\] ボタンをクリックします。
    ![名前、URL、およびアプリを有効にするためのチェックボックスのフィールドを備えた、接続済みアプリを作成するためのフォーム。](/tableau/current/ja-jp/online/ja-jp/Img/connectedapp_create_eas.png)
5. 接続済みアプリを作成したら、接続済みアプリのサイト ID をコピーします。サイト ID は、上記のステップ 1 で説明した JWT の "aud" (オーディエンス) クレームに使用されます。
    
    ![外部認可サーバーの詳細と、サイト ID をコピーするためのボタン。](/tableau/current/ja-jp/online/ja-jp/Img/connectedapp_eas_button_luid.png)

### ステップ 3: 次のステップ

#### 埋め込みのワークフローの場合

EAS を使用するように自分の Tableau Cloud サイトを構成した後、外部アプリケーションに埋め込みコードを追加する必要があります。手順 1 で説明したように、EAS によって生成された有効な JWT が、外部アプリケーションが呼び出す Web コンポーネントに含まれていることを確認してください。

Tableau コンテンツの埋め込みの詳細については、以下を参照してください。

- [Tableau 埋め込み API v3](https://help.tableau.com/current/api/embedding_api/ja-jp/index.html) を使用して Tableau コンテンツを埋め込みます。
- 属性ベースのアクセス制御 (ABAC)、オンデマンド アクセス、動的グループ メンバーシップのユーザー属性については、Tableau 埋め込み API v3 の「[データ アクセスのカスタマイズと制御](https://help.tableau.com/current/api/embedding_api/ja-jp/docs/embedding_api_user_attributes.html)」を参照してください。
- メトリクスの埋め込みについては、Tableau ヘルプの「[Web ページへのメトリクスの埋め込み」](https://help.tableau.com/current/pro/desktop/ja-jp/embed_metrics.htm)トピックを参照してください。( 2023 年 10 月 (Tableau 2023.3) で、Tableau はメトリクスを埋め込む機能を廃止しました。)

**注:** 埋め込みコンテンツにアクセスするユーザーを正常に認証するには、ブラウザーがサードパーティーの Cookie を許可するように設定されている必要があります。

##### 埋め込み用のドメイン許可リストを使用してコンテンツを埋め込むことができる場所を制御する

2023 年 6 月 (Tableau 2023.2) より、Tableau REST API の「サイトの埋め込み設定の更新」メソッドを使用して、Tableau コンテンツを制限なしで埋め込むか、または特定のドメインに制限して埋め込むかを制御できるようになります。

既定では、埋め込み用のサイト設定 `unrestrictedEmbedding` は `true` に設定されており、制限なしで埋め込むことができます。または、この設定を `false` に設定し、`allowList` パラメーターを使用して、外部アプリケーションの Tableau コンテンツを埋め込むドメインを指定することができます。

詳細については、次のいずれかまたは両方を参照してください。

- Tableau REST API ヘルプの「[サイトの埋め込み設定の更新](https://help.tableau.com/current/api/rest_api/ja-jp/REST/rest_api_ref_site.htm#update_embedding_settings_for_site)」
- Tableau 埋め込み API v3 ヘルプの「[埋め込みに関する Tableau サイトの設定](https://help.tableau.com/current/api/embedding_api/en-us/docs/embedding_api_site.html#about-tableau-site-settings-for-embedding)」

#### REST API 認証ワークフローの場合

JWT を構成したら、認証アクセスのために、有効な JWT を REST API サインイン要求に追加する必要があります。詳細については、「[接続済みアプリのアクセス スコープ](https://help.tableau.com/current/online/ja-jp/connected_apps_scopes.htm)」を参照してください。

#### メタデータ API ワークフローの場合

JWT を構成したら、有効な JWT を REST API サインイン要求に追加する必要があります。詳細については、「[接続済みアプリのアクセス スコープ](https://help.tableau.com/current/online/ja-jp/connected_apps_scopes.htm)」を参照してください。

#### SCIM ワークフローの外部トークンの場合

JWT を構成したら、SAML 認証を構成し、SCIM 機能を有効にする必要があります。詳細については、「[OAuth 2.0 信頼を使用して接続済みアプリを設定する](#scim)」を参照してください。

### 既知の問題 (埋め込みのワークフローのみ)

接続済みアプリの使用にはいくつかの既知の問題がありますが、これらは今後のリリースで対処される予定です。

- **ツールバー機能:** 埋め込みコンテンツにツールバーのパラメーターが定義されている場合、すべてのツールバー機能が動作するとは限りません。この問題を回避するには、次の例のようにツールバーのパラメーターを非表示にすることをお勧めします。
    
    <tableau-viz id='tab-viz' src='https://online.tableau.com/t/<your\_site>/...'
    	toolbar='hidden'>
    </tableau-viz>

- **パブリッシュされたデータ ソース:** データベースの認証資格情報の入力を求める \[ユーザーにメッセージを表示\] が設定されているパブリッシュされたデータ ソースは表示されません。この問題を回避するには、可能であれば、データ ソースの所有者がデータベースの認証資格情報を埋め込むことをお勧めします。

### トラブルシューティング

埋め込まれたコンテンツが外部アプリケーションに表示されない場合、または Tableau REST API 認証に失敗した場合は、ブラウザーのデベロッパー ツールを使用して、自分の Tableau Cloud サイトで有効になっている EAS 機能に関連する可能性のあるエラー コードを検査および特定できます。

次の表を参照して、エラー コードの説明と可能な解決策を確認してください。

<table style="width: 90%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">エラー コード</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">概要</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">説明</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">可能な解決策または説明</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">SYSTEM_USER_NOT_FOUND</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau ユーザーが見つかりませんでした</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">この問題を解決するには、JWT の '<code>sub</code>' (サブジェクト) クレーム値が、認証済みの Tableau Cloud ユーザーのユーザー名 (メール アドレス) であることを確認します。この値は大文字と小文字が区別されます。<br></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">16</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">LOGIN_FAILED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ログインできませんでした</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">このエラーは通常、JWT の次のクレームの問題のいずれかが原因で発生します。<ul><li>'<code>exp</code>' (有効期限) が既定の最大有効期間を超えています。この問題を解決するには、有効な JWT に必要な<a href="https://help.tableau.com/current/online/ja-jp/connected_apps_eas.htm#jwt" target="_blank">登録済みのクレーム</a>を確認し、正しい値が 10 分を超えないようにします。</li><li>'<code>sub</code>' (サブジェクト) が、不明なユーザーを呼び出しています。この問題を解決するには、'<code>sub</code>' (サブジェクト) 値が、認証済みの Tableau Cloud ユーザーのユーザー名 (メール アドレス) であることを確認します。</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">67</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">FEATURE_NOT_ENABLED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">オンデマンド アクセスがサポートされていません</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">オンデマンド アクセスは、ライセンス認証されている Tableau Cloud サイトを介してのみ利用できます。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">142</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EXTERNAL_AUTHORIZATION_SERVER_NOT_FOUND</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EAS が見つかりません</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">この問題を解決するには、正しい発行元が呼び出されていることを確認します。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">143</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EXTERNAL_AUTHORIZATION_SERVER_LIMIT_EXCEEDED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EAS 制限を超えました</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">サイトは、登録済みの外部認証サーバー (EAS) の最大許容数 (1) に達しました。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">144</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">INVALID_ISSUER_URL</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">発行元の URL が無効です</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">発行元の URL が無効であるか、'<code>iss</code>' (発行元) 属性が JWT にありません。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">149</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EAS_INVALID_JWKS_URI</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWKS URI がありません</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">JWKS URI が IdP メタデータに存在しないか、JWKS URI が Tableau で構成されていません。この問題を解決するには、有効な JWKS URI を構成します。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">150</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EAS_RETRIEVE_JWK_SOURCE_FAILED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">キーソースの取得に失敗しました</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">この問題を解決するには、 JWKS URI が正しく構成されていることを確認します。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">151</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EAS_RETRIEVE_METADATA_FAILED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">issuerUrl からメタデータを取得できませんでした</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">この問題を解決するには、 JWKS URI が正しく構成されていることを確認します。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10081</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">COULD_NOT_RETRIEVE_IDP_METADATA</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EAS メタデータ エンドポイントがありません</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">この問題を解決するには、EAS が正しく構成されており、正しい発行元が呼び出されていることを確認します。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10082</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AUTHORIZATION_SERVER_ISSUER_NOT_SPECIFIED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">発行元がありません</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">この問題を解決するには、正しい発行元が呼び出されていることを確認します。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10083</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BAD_JWT</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT ヘッダーに問題が含まれています</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">'<code>kid</code>' (シークレット ID) または '<code>clientId</code>' (発行元) のクレームが JWT ヘッダーにありません。この問題を解決するには、この情報が含まれていることを確認します。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10084</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT_PARSE_ERROR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT に問題が含まれています</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">この問題を解決するには、次を確認します。<ul><li>この JWT で参照される '<code>aud</code>' (オーディエンス) 値が "tableau" 値を使用していることを確認します。この値は大文字と小文字が区別されます。</li><li>'<code>aud</code>' (オーディエンス) と '<code>sub</code>' (サブジェクト) は JWT に含まれています。</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10085</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">COULD_NOT_FETCH_JWT_KEYS</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT がキーを見つけることができませんでした</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">シークレットを見つけることができませんでした。<p>この問題を解決するには、正しい発行元が呼び出されていることを確認します。</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10087</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BLOCKLISTED_JWS_ALGORITHM_USED_TO_SIGN</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT 署名アルゴリズムの問題</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">この問題を解決するには、署名アルゴリズムを削除します。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10088</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">RSA_KEY_SIZE_INVALID</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT 署名要件の問題</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">この問題を解決するには、EAS または IdP を使用して、JWT が 2048 ビットの RSA キー サイズで署名されていることを確認します。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10091</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JTI_ALREADY_USED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">一意の JWT が必要です</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">JWT はすでに認証プロセスで使用されています。この問題を解決するには、EAS または IdP が新しい JWT を生成する必要があります。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10092</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">NOT_IN_DOMAIN_ALLOW_LIST</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">埋め込みコンテンツのドメインが指定されていません</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">この問題を解決するには、設定 <code>unrestrictedEmbedding</code> が <code>true</code> に設定されていること、または <code>domainAllowlist</code> パラメーターに、Tableau REST API の「<a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_site.htm#embedding_settings_for_site" target="_blank">サイトの埋め込み設定の更新</a>」メソッドを使用して Tableau コンテンツを埋め込むドメインが含まれていることを確認してください。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10094</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">MISSING_REQUIRED_JTI</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT ID がありません</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">この問題を解決するには、'<code>jti</code>' (JWT ID) が JWT に含まれていることを確認します。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10095</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EXTERNAL_AUTHZ_SERVER_DISABLED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EAS が無効です</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">サイトに登録されている EAS の接続済みアプリが無効になっています。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10096</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT_EXPIRATION_EXCEEDS_CONFIGURED_EXPIRATION_PERIOD</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">'<code>exp</code>' (有効期限) が既定の最大有効期間を超えています。この問題を解決するには、有効な JWT に必要な<a href="https://help.tableau.com/current/online/ja-jp/connected_apps_eas.htm#jwt" target="_blank">登録済みのクレーム</a>を確認し、正しい値が 10 分を超えないようにします。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10097</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">SCOPES_MALFORMED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">スコープ クレームに関する問題</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">このエラーは、'<code>scp</code>' (スコープ) クレームが JWT にないか、リスト型として渡されていない場合に発生する可能性があります。この問題を解決するには、'<code>scp</code>' が JWT に含まれ、リスト型として渡されていることを確認します。JWT に関するトラブルシューティングのヘルプについては、auth0 サイトの「<a href="https://jwt.io/" target="_blank">デバッガー</a>」を参照してください。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10098</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT_UNSIGNED_OR_ENCRYPTED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT が署名されていないか、暗号化されています</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Tableau は、署名されていない JWT または暗号化された JWT をサポートしていません。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10099</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">SCOPES_MISSING_IN_JWT</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">スコープのクレームがありません</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">JWT に必要な '<code>scp</code>' (スコープ) クレームがありません。この問題を解決するには、'<code>scp</code>' が JWT に含まれていることを確認します。JWT に関するトラブルシューティングのヘルプについては、auth0 サイトの「<a href="https://jwt.io/" target="_blank">デバッガー</a>」を参照してください。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10100</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JTI_PERSISTENCE_FAILED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">予期しない JWT ID エラー</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">'<code>jti</code>' (JWT ID) で予期しないエラーが発生しました。この問題を解決するには、新しい '<code>jti</code>' で新しい JWT を生成する必要があります。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10101</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EPHEMERAL_USER_LOGIN_FAILED_SITE_NOT_UBP_ENABLED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">オンデマンド アクセスがサポートされていません</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">このサイトには、オンデマンド アクセスを有効にするために必要な埋め込み分析の使用ベースのライセンスが設定されていません。詳細については、<a href="https://help.tableau.com/current/online/ja-jp/license_product_keys.htm#embedded-analytics" class="xref">ライセンス モデルを理解する</a>を参照してください。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10102</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EPHEMERAL_USER_NOT_SUPPORTED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">iframe-auth 属性が有効になっている場合、オンデマンド アクセスはサポートされません</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">iframe-auth 属性が有効になっている場合、このエラーが発生する可能性があります。この問題を解決するには、Tableau 埋め込み API バージョン 3.6 以降が使用されていることを確認してください。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10103</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT_MAX_SIZE_EXCEEDED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT が最大サイズを超えています</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">JWT サイズが 8000 バイトを超えている場合、このエラーが発生する可能性があります。この問題を解決するには、必要なクレームのみが <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span> に渡されていることを確認してください。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10113</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">EPHEMERAL_USER_LOGIN_FAILED_SITE_NOT_ENTITLED_FOR_ODA_ACCESS</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">オンデマンド アクセスがサポートされていません</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">このサイトは埋め込み分析の使用量ベースのモデルでライセンスされていないか、オンデマンド アクセスに必要な容量ベースの Viewer ブロックが Cloud+ または Tableau+ のエディションで有効になっていません。詳細については、「<a href="https://help.tableau.com/current/online/ja-jp/license_product_keys.htm#UsageBased" class="xref">使用量ベースのライセンス モデル</a>」または「<a href="https://help.tableau.com/current/online/ja-jp/license_product_keys.htm#capacity" class="xref">容量ベースのライセンス モデル</a>」を参照してください。</td></tr></tbody></table>