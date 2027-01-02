---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f1b22d04fbcd5671bcf7237eda68ffed9e74f4649e34edadbf6d69d6049feecb
title: ユーザー関数
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/functions_functions_user.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/functions_functions_user.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e93e640bffa193fe44a99ce1b26da81b64c5cd93053d016e55618857240d09c9
description: Reference for user functions used to build user filters and row-level security.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# ユーザー関数

この記事では、ユーザー関数と Tableau での用途について紹介します。また、例を使用してユーザー計算を作成する方法を示します。

## ユーザー関数を使う理由

ユーザー関数は、ユーザー フィルターや、Tableau Server または Tableau Cloud にパブリッシュされたビジュアライゼーションに影響を与える行レベルのセキュリティ フィルターの作成に使用できます。これにより、特定のユーザーのみがビジュアライゼーションを表示できるようにします。

たとえば、Tableau Server または Tableau Cloud にパブリッシュされた部門の従業員ごとの売り上げ実績を表示するビジュアライゼーションがある場合、従業員がビジュアライゼーションにアクセスするときに自分の売上数字のみが表示されるようにする必要があります。

この場合は、ISMEMBEROF 関数を使用して、サーバーにサインインしたユーザーのユーザー名がサーバー上の指定されたグループ ("Managers (マネージャー)" グループなど) のメンバーである場合に true を返すフィールドを作成できます。次に、この計算フィールドを使用してビューにフィルターを設定すると、グループに含まれるユーザーのみがデータを表示できるようになります。

この場合の計算は、次のようになります。

ISMEMBEROF('Managers')

注: グループ名またはユーザー名にアルファベット以外の文字が含まれており、関数を使用する場合には、特殊文字に HTML URL エンコードを使用する必要があります。

アンダースコア、かっこ、感嘆符などの一部の特殊文字は、HTML URL エンコードなしでも使用できます。 `_ ( ) !` 他の多くの文字はエンコードする必要があります。

たとえば、関数 `ISMEMBEROF("USERS+")` は、'%2B' が '+' 記号の HTML URL エンコードなので、`ISMEMBEROF("USERS%2B")` と書く必要があります。HTML URL エンコードの詳細については、W3schools Web 開発者サイトの[「HTML URL エンコードの参照 (英語)」](https://www.w3schools.com/tags/ref_urlencode.asp)を参照してください。

### データ アクセスを制御およびカスタマイズするためのユーザー属性関数

Tableau のユーザー関数のうち、ユーザー属性関数と呼ばれる関数のサブセットを使用すると、コンテンツにアクセスしているユーザーに基づいてデータを表示または非表示にすることができます。ユーザー属性関数の機能が動作するためには、認証ワークフローの一部として、Tableau にユーザー属性を渡す必要があります。

作成時の考慮事項:

- ユーザー属性関数は、Tableau Desktop、Tableau Cloud、または Tableau Server で作成されたコンテンツに含めることができます。
- OIDC または SAML シングル サインオン (SSO) ワークフローを介してアクセスされるコンテンツ内のユーザー属性関数は、Tableau Cloud および Tableau Server でサポートされています。
- Tableau Desktop、Tableau Cloud、または Tableau Server で作成する場合、これらの関数を使用したコンテンツのプレビューは利用できません。ユーザー属性関数は、NULL または FALSE 値を返します。ユーザー属性の関数が期待どおりに機能することを確認するため、コンテンツが利用可能になった後にその内容をレビューすることをお勧めします。これらのユーザー関数が含まれるワークフローについては、「[Tableau 埋め込み API v3](https://help.tableau.com/current/api/embedding_api/ja-jp/docs/embedding_api_user_attributes.html)」ヘルプ、Tableau Cloud の [OIDC](https://help.tableau.com/current/online/ja-jp/openid_auth_server_config.htm#user_attributes) または [SAML](https://help.tableau.com/current/online/ja-jp/saml_config_site.htm#user_attributes) のトピック、あるいは Tableau Server の [OIDC](https://help.tableau.com/current/server/en-us/openid_auth_requirements.htm#user_attributes) または [SAML](https://help.tableau.com/current/server/en-us/config_saml.htm#user_attributes) のトピックを参照してください。
- ユーザー属性関数は、Tableau Bridge に依存するワークフローでは使用できません。

#### ワークフロー 1: 埋め込みワークフロー (Tableau 接続済みアプリまたは統合アクセス トークンを使用した JWT)

埋め込みコンテンツのユーザー属性関数 (USERATTRIBUTE および USERATTRIBUTEINCLUDES) は、以下を使用して JSON Web トークン (JWT) で渡されるユーザー属性を介して有効にすることができます。

- Tableau Cloud 上の [Tableau 接続済みアプリ](https://help.tableau.com/current/online/ja-jp/connected_apps.htm)
- Tableau Server 2025.1 以降上の [Tableau 接続済みアプリ](https://help.tableau.com/current/online/ja-jp/connected_apps.htm)
- 2025 年 12 月以降、Tableau Cloud 上の[統合アクセス トークン](https://help.tableau.com/current/api/cloud-manager/ja-jp/docs/unified_access_tokens.html)

ユーザー属性が JWT から渡されると、これらの関数を使用して作成された埋め込みコンテンツで、ユーザーに表示されるデータを制御およびカスタマイズすることができます。

**注:**

- ワークフローに影響を与える可能性のある_既知の問題__と制約_については、[Tableau 埋め込み API v3](https://help.tableau.com/current/api/embedding_api/ja-jp/docs/embedding_api_user_attributes.html#known-issues) のヘルプを確認してください。
- ユーザー属性を機能させるには、次の条件を満たす必要があります。
    
    - Tableau Cloud で、サイト管理者は、1) \[認証ワークフローにおけるユーザー アクセスを制御する\] 設定を有効にして、2) JWT のユーザー属性クレーム値を使用して、接続済みアプリまたは統合アクセス トークンを構成する必要があり、3) コンテンツ作成者は、ユーザー属性関数 (USERATTRIBUTE または USERATTRIBUTEINCLUDES) を作成する必要があります。
    - Tableau Server で、サーバー管理者が 1) Tableau REST API を使用して、[サイトの更新](https://help.tableau.com/current/api/rest_api/ja-jp/REST/rest_api_ref_site.htm#update_site)メソッドによってユーザー属性機能を有効にし、必要に応じて、[features.VizDataServiceClientEnable](https://help.tableau.com/current/server/ja-jp/cli_configuration-set_tsm.htm#uaf) TSM オプションを有効にする、2) JWT のユーザー属性クレーム値を使用して接続済みアプリを構成する、3) コンテンツ作成者が[ユーザー属性関数](https://help.tableau.com/current/pro/desktop/ja-jp/functions_functions_user.htm#user_attributes)を作成する必要があります。
        
        詳細については、Tableau 埋め込み API v3 ヘルプの「[ユーザー属性を使用したデータ アクセスのカスタマイズと制御](https://help.tableau.com/current/api/embedding_api/ja-jp/docs/embedding_api_user_attributes.html)」を参照してください。

#### ワークフロー 2: SAML または OIDC による直接サインインを使用するコンテンツ ワークフロー

上記の埋め込みワークフローに加えて、ユーザー属性関数の機能は、追加の埋め込みワークフローと非埋め込みワークフローにも対応できるようになります。ユーザーが OIDC または SAML SSO を使用してサインインするように構成されている場合、コンテンツ内のユーザー属性関数は、ユーザーがコンテンツにアクセスするためにサインインしたときにキャプチャされる OIDC クレームまたは SAML アサーションで渡されるユーザー属性を介して有効にすることができます。属性がクレームまたはアサーションから渡されると、これらの関数 (USERATTRIBUTE および USERATTRIBUTEINCLUDES) を使用して作成されたコンテンツで、ユーザーに表示されるデータを制御およびカスタマイズできます。

**注:**

- ワークフローに影響を与える可能性のある既知の問題と制限については、Tableau Cloud の[「OIDC」](https://help.tableau.com/current/online/ja-jp/openid_auth_server_config.htm#user_attributes_known_issues)または[「SAML」](https://help.tableau.com/current/online/en-us/saml_config_site.htm#user_attributes_known_issues)のトピック、あるいは Tableau Server の[「OIDC」](https://help.tableau.com/current/server/en-us/openid_auth_requirements.htm#user_attributes)または[「SAML」](https://help.tableau.com/current/server/en-us/config_saml.htm#user_attributes)のトピック (Tableau Server 2026.2 以降) を参照してください。
- ユーザー属性が機能するには、管理者がユーザー属性を OIDC クレームまたは SAML アサーションに含め、コンテンツ作成者がユーザー属性関数 (USERATTRIBUTE または USERATTRIBUTEINCLUDES) を作成する必要があります。

## Tableau で利用可能なユーザー関数

### FULLNAME( )

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>FULLNAME( )</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>文字列</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>
                                <p>現在のユーザーのフル ネームを返します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>FULLNAME( )</pre>
                                <p>サインインしたユーザーのフルネームを返します (「Hamlin Myrer」など)。</p><pre xml:space="preserve">[Manager] = FULLNAME( )</pre>
                                <p>Hamlin Myrer というマネージャーがサインインしている場合、この例では、ビューの [マネージャー] フィールドに「Hamlin Myrer」が含まれているときにのみ TRUE を返します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p>この関数は以下をチェックします。</p>
                                <ul>
                                    <li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> および <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>:&nbsp;サインインしたユーザーのフルネーム</li>
                                    <li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: ユーザーのローカルまたはネットワークのフルネーム</li>
                                </ul>
                                <p><b>ユーザー フィルター</b>
                                </p>
                                <p>フィルターとして使用すると、<code>[Username field] = FULLNAME( )</code> などの計算フィールドにより、サーバーにサインインしているユーザーと関連性のあるデータのみを表示するユーザー フィルターを作成できます。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### ISFULLNAME

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>ISFULLNAME("User Full Name")</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>ブール値</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>
                                <p>現在のユーザーのフル ネームが指定されたフル ネームに一致する場合に <code>TRUE</code> を返し、一致しない場合は <code>FALSE</code> を返します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>ISFULLNAME("Hamlin Myrer")</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p><code>&lt;"User Full Name"&gt;</code> 引数はフィールドではなくリテラル文字列である必要があります。</p>
                                <p>この関数は以下をチェックします。</p>
                                <ul>
                                    <li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> および <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>:&nbsp;サインインしたユーザーのフルネーム</li>
                                    <li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: ユーザーのローカルまたはネットワークのフルネーム</li>
                                </ul>
                            </td>
                        </tr>
                    </tbody>
                </table>

### ISMEMBEROF

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>ISMEMBEROF("Group Name")</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>ブール値または Null</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>
                                <p>現在 Tableau を使用しているユーザーが指定された文字列と一致するグループのメンバーである場合は <code>TRUE</code>、メンバーでない場合は <code>FALSE</code>、サインインしていない場合は <code>NULL</code> を返します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>ISMEMBEROF('Superstars')</pre><pre>ISMEMBEROF('domain.lan\Sales')</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p><code>&lt;"Group Full Name"&gt;</code> 引数はフィールドではなくリテラル文字列である必要があります。</p>
                                <p><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> または <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> にユーザーがサインインしている場合、グループ メンバーシップは Tableau グループによって決定されます。指定された文字列が「全ユーザー」の場合、この関数は TRUE を返します。</p>
                                <p><code>ISMEMBEROF( )</code> 関数は、Active&nbsp;Directory のドメインにも対応しています。Active Directory ドメインは、グループ名を使用して計算内で宣言される必要があります。</p>
                                <p>ユーザーのグループ メンバーシップに変更が加えられた場合、グループ メンバーシップに基づくデータの変更は、新しいセッションを使用してワークブックまたはビューに反映されます。既存のセッションには古いデータが反映されます。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### ISUSERNAME

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>ISUSERNAME("username")</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>ブール値</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>現在のユーザーのユーザー名が、指定された username に一致する場合は <code>TRUE</code> を、一致しない場合は <code>FALSE</code> を返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre xml:space="preserve">ISUSERNAME("hmyrer")</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p><code>&lt;"username"&gt;</code> 引数はフィールドではなくリテラル文字列である必要があります。</p>
                                <p>この関数は以下をチェックします。</p>
                                <ul>
                                    <li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> および <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>:&nbsp;サインインしたユーザーのフルネーム</li>
                                    <li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: ユーザーのローカルまたはネットワークのユーザー名</li>
                                </ul>
                            </td>
                        </tr>
                    </tbody>
                </table>

### USERDOMAIN( )

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>USERDOMAIN(&nbsp;)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>文字列</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>現在のユーザーのドメインを返します。</td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p>この関数は以下をチェックします。</p>
                                <ul>
                                    <li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> および <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>: サインインしているユーザーのユーザー ドメイン</li>
                                    <li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: ユーザーがドメイン上に存在する場合はローカル ドメイン</li>
                                </ul>
                            </td>
                        </tr>
                    </tbody>
                </table>

### USERNAME( )

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>USERNAME( )</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>文字列</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>現在のユーザーのユーザー名を返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre xml:space="preserve">USERNAME( )</pre>
                                <p>サインインしているユーザーのユーザー名 (「hmyrer」など) を返します。</p><pre xml:space="preserve">[Manager] = USERNAME( )</pre>
                                <p>hmyrer というマネージャーがサインインしている場合、この例では、ビューの [マネージャー] フィールドに「hmyrer」が含まれているときにのみ TRUE を返します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p>この関数は以下をチェックします。</p>
                                <ul>
                                    <li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> および <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>:&nbsp;サインインしたユーザーのフルネーム</li>
                                    <li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: ユーザーのローカルまたはネットワークのユーザー名</li>
                                </ul>
                                <p><b>ユーザー フィルター</b>
                                </p>
                                <p>フィルターとして使用すると、<code>[Username field] = USERNAME( )</code> などの計算フィールドにより、サーバーにサインインしているユーザーと関連性のあるデータのみを表示するユーザー フィルターを作成できます。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### USERATTRIBUTE

**注**: この機能を使用する前に、「[データ アクセスを制御およびカスタマイズするためのユーザー属性関数](#user_attributes)」を参照してください。詳細については、ご使用のワークフローに応じて、『埋め込み API v3 ヘルプ』の[「認証と埋め込みビュー」](https://help.tableau.com/current/api/embedding_api/ja-jp/docs/embedding_api_auth.html)、Tableau Cloud の [OIDC](https://help.tableau.com/current/online/ja-jp/openid_auth_server_config.htm#user_attributes) または [SAML](https://help.tableau.com/current/online/ja-jp/saml_config_site.htm#user_attributes) のトピック、または Tableau Server の [OIDC](https://help.tableau.com/current/server/en-us/openid_auth_requirements.htm#user_attributes) または [SAML](https://help.tableau.com/current/server/en-us/config_saml.htm#user_attributes) のトピックを参照してください。

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>USERATTRIBUTE('attribute_name')</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>文字列または Null</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>
                                <p><code>&lt;'attribute_name'&gt;</code> が、Tableau に渡される JWT (接続済みアプリ、UAT、OIDC クレーム経由) または SAML XML 応答の一部である場合、この計算は <code>&lt;'attribute_name'&gt;</code> の最初の値を返します。</p>
                                <p><code>&lt;'attribute_name'&gt;</code> が存在しない場合は Null を返します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td>
                                <p>「地域」が、JWT または SAML 応答に含まれ、Tableau に渡されるユーザー属性であるとします。</p>
                                <p>ワークブックの作成者は、ビジュアライゼーションを設定し、指定された地域に基づいてデータをフィルターすることができます。そのフィルターでは、次の計算を参照できます。</p><pre xml:space="preserve">[Region] = USERATTRIBUTE("Region")</pre>
                                <p>西部地域の User2 が埋め込まれたビジュアライゼーションを表示すると、Tableau は適切な西部地域のデータのみを表示します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td><code>&lt;'attribute_name'&gt;</code> が複数の値を返すと予測される場合は、<code>USERATTRIBUTEINCLUDES</code> 関数を使用することができます。</td>
                        </tr>
                    </tbody>
                </table>

### USERATTRIBUTEINCLUDES

**注**: この機能を使用する前に、「[データ アクセスを制御およびカスタマイズするためのユーザー属性関数](#user_attributes)」を参照してください。詳細については、ご使用のワークフローに応じて、『埋め込み API v3 ヘルプ』の[「認証と埋め込みビュー」](https://help.tableau.com/current/api/embedding_api/ja-jp/docs/embedding_api_auth.html)、Tableau Cloud の [OIDC](https://help.tableau.com/current/online/ja-jp/openid_auth_server_config.htm#user_attributes) または [SAML](https://help.tableau.com/current/online/ja-jp/saml_config_site.htm#user_attributes) のトピック、または Tableau Server の [OIDC](https://help.tableau.com/current/server/en-us/openid_auth_requirements.htm#user_attributes) または [SAML](https://help.tableau.com/current/server/en-us/config_saml.htm#user_attributes) のトピックを参照してください。

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>USERATTRIBUTEINCLUDES('attribute_name', 'expected_value')</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>ブール値</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>
                                <p>次の両方が true の場合に <code>TRUE</code> を返します。</p>
                                <ul>
                                    <li><code>&lt;'attribute_name'&gt;</code> が、Tableau に渡される JWT (接続済みアプリ、UAT、OIDC クレーム経由) または SAML XML 応答の一部である</li>
                                    <li><code>&lt;'attribute_name'&gt;</code> 値のいずれかが <code>&lt;'expected_value'&gt;</code> と等しい</li>
                                </ul>
                                <p>そうでない場合は <code>FALSE</code> を返します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td>
                                <p>「地域」が、JWT または SAML 応答に含まれ、Tableau に渡されるユーザー属性であるとします。</p>
                                <p>ワークブックの作成者は、ビジュアライゼーションを設定し、指定された地域に基づいてデータをフィルターすることができます。そのフィルターでは、次の計算を参照できます。</p><pre xml:space="preserve">USERATTRIBUTEINCLUDES('Region', [Region])</pre>
                                <p>西部地域の User2 が埋め込まれたビジュアライゼーションにアクセスすると、Tableau はユーザー属性 [地域] が [地域] フィールドの値のいずれかと一致するかどうかをチェックします。true である場合、ビジュアライゼーションは適切なデータを表示します。</p>
                                <p>北部地域の User3 が同じビジュアライゼーションにアクセスすると、[地域] フィールドの値と一致するものがないため、データを表示することができません。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## ユーザー計算の作成

ユーザー計算は、Tableau Server または Tableau Cloud で設定したユーザーおよびグループが直接操作します。ユーザー計算を作成して、フィルターとして使用することができます。これにより、関連するデータのみを表示できます。

たとえば、米国の 48 州を対象とする売り上げデータを表示するマップに類似するマップ ビジュアライゼーションがある場合、ユーザー計算を作成して各ユーザーに関連する部分のマップ (地域マネージャーと統括マネージャーに関連するデータなど) のみを表示することができます(統括マネージャーは国全体のデータを表示できますが、地域マネージャーには管理する地域のデータのみが表示されるようにする必要があります)。

統括マネージャーがサインインすると、次のビジュアライゼーションが表示されます。

![米国の塗りつぶされた地図には、地域別の総売上が表示されています。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/userfunctions1.png)

西部地域マネージャーがサインインすると、次のようにその地域の売上のみが表示されます。

![米国西部の色分けされた地図。カリフォルニア州の売上が最も高いことが際立っています。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/userfunctions2.png)

この例に類似したユーザー関数を作成するには、次の手順を行います。

### はじめる前に

この例に沿った手順を行うには、Tableau Server または Tableau Cloud へのアクセス権を所有している必要があります。また、サーバーまたはサイト管理者である必要があります。

### ステップ 1: ユーザーとグループの作成

1. Tableau Server または Tableau Cloud へのサインイン。
2. Tableau Server あるいは Tableau Cloud で、次のユーザーを追加します。
    
    - Sadie Pawthorne
    - Chuck Magee
    - Fred Suzuki
    - Roxanne Rodriguez
    
    詳細については、Tableau Server ヘルプの[「サイトへのユーザーの追加」](http://onlinehelp.tableau.com/current/server/ja-jp/sites_addusers.htm)を参照してください。
3. "**National Managers (統括マネージャー)**" という新規グループを作成します。
    
    詳細については、Tableau Server ヘルプの[「ローカル グループの作成」](http://onlinehelp.tableau.com/current/server/ja-jp/groups_create_local.htm)を参照してください。
4. "National Managers (統括マネージャー)" グループに自分を追加します。
    
    詳細については、Tableau Server ヘルプの[「グループへのユーザーの追加」](http://onlinehelp.tableau.com/current/server/ja-jp/users_add_group.htm)を参照してください。

### ステップ 2: ビジュアライゼーションの作成

1. Tableau Desktop を開き、Tableau に付属の **"Sample - Superstore (サンプル - スーパーストア)"** データ ソースに接続します。
2. ワークスペースの左下隅で、\[データ ソース\] タブをクリックします。
3. \[データ ソース\] ページの左側にある \[接続\] ペインから、"People (人)" シートを結合エリアにドラッグします。
4. 結合アイコンをクリックし、\[左\] を選択します。
    
    ![左結合を作成します。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/user_functions1.gif)
5. 新しいワークシートに移動します。
6. \[**データ**\] ペインの \[ディメンション\] で "State (州)" をダブルクリックします。
    
    マップ ビューが作成されました。
7. **\[データ\]** ペインの \[メジャー\] から、"Sales (売上高)" を \[マーク\] カードの \[色\] にドラッグします。
8. \[列\] シェルフで \[経度\] フィールドを選択し、キーボードの Control (Mac では Command) を押したままコピーします。コピーを \[列\] シェルフにある元データの右側にドラッグします。
    
    ![Tableau で二重軸マップを作成します。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/user_functions2.gif)
9. \[マーク\] カードで、2 番目 (下部) の **\[経度\]** タブをクリックします。
10. **\[データ\]** ペインから "Region (地域)" を \[マーク カード\] の \[色\] にドラッグします。
    
    右側のマップ ビューが新しい色を使用して更新されます。
    
    ![新しいカラー パレットが適用されたマップ ビュー。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/user_functions3.png)
11. \[マーク\] カードで、\[マーク タイプ\] ドロップダウンをクリックし、**\[マップ\]** を選択します。
    
    ![マップが選択されたマーク カード。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/user_functions4.png)
12. \[マーク\] カードの \[不透明度\] で **\[色\]** をクリックし、スライダーを 50% に調整します。
13. \[マーク\] カードで、最初の **\[経度\]** タブをクリックします。
14. \[マーク\] カードで \[色\] \> \[色の編集\] をクリックし、次にカラー パレットのドロップダウン リストから **\[灰色\]** を選択します。
    
    左側のマップ ビューが更新されます。
    
    ![新しいカラー パレットが適用されたマップ ビュー。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/user_functions5.png)
15. \[列\] シェルフの右側にある **\[経度\]** フィールドを右クリックして、\[二重軸\] を選択します。
    
    ![二重軸が選択された列メニュー。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/user_functions7.png)

マップは次のようになります。

![新しい列が適用されたマップ ビュー。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/user_functions6.png)

### ステップ 3: ユーザー計算の作成

1. \[分析\] > \[計算フィールドの作成\] を選択します。
2. 開いた計算エディターで、次の操作を実行します。

- 計算フィールドに "User Filter (ユーザー フィルター)" と名前を付けます。
- 次の式を入力します。
    
    `[Regional Manager] = USERNAME() OR ISMEMBEROF("National Managers")`
    
    この計算では、ユーザーが "Region (People) (地域 (人))" フィールドに含まれているか、または "National Managers (統括マネージャー)" グループに含まれているかを確認します。含まれている場合は、true を返します。
- 終了したら、\[OK\] をクリックします。

新しい計算フィールドが \[データ\] ペインの \[ディメンション\] の下に表示されます。他のフィールドと同様に、このフィールドを 1 つ以上のビジュアライゼーションで使用できます。

### ステップ 4: \[フィルター\] シェルフへのユーザー計算の追加

1. \[データ\] ペインの \[ディメンション\] から、"User Filter (ユーザー フィルター)" を \[フィルター\] シェルフまでドラッグします。
2. 開いた \[フィルター\] ダイアログ ボックスで \[True\] を選択してから、\[OK\] をクリックします。
    
    **注**: Tableau Server または Tableau Cloud にサインインしていない場合は、\[True\] オプションを表示できません。Tableau Desktop で、Tableau Server または Tableau Cloud にサインインして選択します。詳細については、[Tableau Desktop から Tableau Server または Tableau Cloud へのサインイン](https://help.tableau.com/current/pro/desktop/ja-jp/sign_in_server.htm)を参照してください。

### ステップ 5: 計算のテスト

1. Tableau Desktop で、ワークスペースの右下隅にある \[ユーザーとしてフィルター\] ドロップダウンをクリックし、ユーザーを Sadie Pawthorne に変更します。
    
    Sadie は "People (人)" シートの "West (西部)" 地域に割り当てられているため、マップが更新されて "United States (米国)" の "West (西部)" 地域のみが表示されます。
2. \[ユーザーとしてフィルター\] ドロップダウンをもう一度選択し、ユーザーを Roxanne Rodriguez に変更します。
    
    Roxanne は "People (人)" シートの "Central (中央部)" 地域に割り当てられているため、マップが更新されて "United States (米国)" の "Central (中央部)" 地域のみが表示されます。
3. \[ユーザーとしてフィルター\] ドロップダウンを再度選択し、ユーザーを \[Chuck Magee\] に変更します。
    
    Chuck は "People (人)" シートの "East (東部)" 地域に割り当てられているため、マップが更新されて "United States (米国)" の "East (東部)" 地域のみが表示されます。
4. \[ユーザーとしてフィルター\] ドロップダウンをもう一度選択し、ユーザーを Fred Suzuki に変更します。
    
    Fred は "People (人)" シートの "South (南部)" 地域に割り当てられているため、マップが更新されて "United States (米国)" の "South (南部)" 地域のみが表示されます。
5. \[ユーザーとしてフィルター\] ドロップダウンをもう一度選択し、ユーザーを自分に戻します。
    
    自分はサーバーの "National Managers (統括マネージャー)" グループに含まれているため、マップが更新されてすべてのデータが表示されます。

ビューを Tableau Server または Tableau Cloud にパブリッシュすると、動作が保持されます。"National Managers (統括マネージャー)" グループまたは "Sample - Superstore (サンプル - スーパーストア)" データ ソースの "People (人)" シートに記載されていないユーザーには、空白のビジュアライゼーションのみが表示されます。

## 関連項目

[Tableau で使用する関数](https://help.tableau.com/current/pro/desktop/ja-jp/functions.htm)

[Tableau 関数 (カテゴリ別)](https://help.tableau.com/current/pro/desktop/ja-jp/functions_all_categories.htm)

[Tableau 関数 (アルファベット順)](https://help.tableau.com/current/pro/desktop/ja-jp/functions_all_alphabetical.htm)