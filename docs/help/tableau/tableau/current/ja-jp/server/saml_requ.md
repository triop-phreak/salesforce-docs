---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 51b767a23527f762f2a9eae0ccad2e8ca42e2ab75646362d7a1911481316a24c
title: SAML 要件
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/saml_requ.md
canonical_url: https://help.tableau.com/current/server/ja-jp/saml_requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e8bcec713002fe53ba97470cbb1bfb536ed8a164063c1a2d97a456baadf152f1
description: Review the SAML requirements for Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# SAML 要件

Tableau Server で SAML を構成する前に、使用している環境が要件を満たしていることを確認してください。

**重要:** SAML 構成は、IdP と Tableau Server の両方で、大文字と小文字が区別されます。たとえば、IdP と Tableau Server で構成された URL は完全に一致する必要があります。

## 証明書およびアイデンティティ プロバイダー (IdP) の要件

SAML 向けに Tableau Server を構成するには、次が必要です。

- **証明書ファイル。**.crt 拡張子が付いた PEM 暗号化 x509 証明書ファイル。このファイルは IdP ではなく Tableau Server によって使用されます。SSL 証明書を持っている場合、ある状況では同じ証明書を SAML で使用できます。詳細については、この記事の後の部分の[SAML での SSL 証明書およびキー ファイルの使用](#Cert_Name)を参照してください。
    
    Tableau Server では、IdP に送信される要求に署名するために証明書キー ペアが必要です。これにより、署名された要求をスプーフィングすることが難しくなるため、中間者攻撃の脅威が軽減されます。さらに、Tableau Server は、信頼できる IdP から受信した AuthNResponse を検証します。Tableau Server は、IdP によって生成された署名を使用して AuthNResponse を検証します。IdP 証明書のメタデータは、最初の SAML 構成プロセスの一部として Tableau Server に提供されます。
    
    署名付き要求は、すべての IdP に必ずしも必要ではありません。既定では、Tableau Server には署名付きの要求が必要です。IdP を使用した通信伝送の安全性をさらに高めるために、この構成をお勧めします。署名付き要求を無効にする必要があるかどうかを理解するために、IdP チームと共同作業してください。署名付き要求を無効にするには、[samlSettings エンティティ](https://help.tableau.com/current/server/ja-jp/entity_saml.htm)を参照してください。
- **署名アルゴリズム**証明書には、SHA-256 などの安全な署名アルゴリズムを使用する必要があります。SHA-1 署名ハッシュを使用する証明書を使用して Tableau Server に SAML を構成しようとすると、Tableau Server は証明書を拒否します。tsm [wgserver.saml.blocklisted\_digest\_algorithms](https://help.tableau.com/current/server/ja-jp/cli_configuration-set_tsm.htm#wgserver5) 構成キーを設定することにより、安全性の低い SHA-1 ハッシュを受け入れるように Tableau Server を構成できます。
- **RSA キーと ECDSA 曲線のサイズ**Tableau Server 証明書の RSA キー強度は 2048 である必要があり、IdP 証明書は RSA キー強度が 2048 であるか ECDSA 曲線サイズが 256 である必要があります。
    
    それぞれの構成キー [wgserver.saml.min\_allowed.rsa\_key\_size](https://help.tableau.com/current/server/ja-jp/cli_configuration-set_tsm.htm#wgserver4) および [wgserver.saml.min\_allowed.elliptic\_curve\_size](https://help.tableau.com/current/server/ja-jp/cli_configuration-set_tsm.htm#wgserver2) を設定することにより、安全性の低いサイズを受け入れるように Tableau Server を構成できます。
- **証明書キー ファイル。**拡張子 .key が付いた、RSA または DSA 秘密キー ファイル。RSA キーは PKCS#1 または PKCS#8 形式にする必要があります。
    
    パスワードの保護要件は次のとおりです。
    
    - PKCS#1 RSA キー ファイルはパスワードで保護することができません。
    - パスワードで保護されているキー ファイルを使用するには、RSA PKCS#8 ファイルで SAML を構成する必要があります。**注:** NULL のパスワードを含む PKCS#8 ファイルはサポートされていません。
    - サイト固有の SAML 展開では、パスワードで保護されたキー ファイルはサポートされていません。
    
    **サポートの概要**
    
      
    | キー ファイル形式 | サーバー全体の SAML サポート | サイト レベルの SAML サポート |
    | --- | --- | --- |
    | PKCS＃8 RSA | あり | なし |
    | PKCS＃8 (なし/null のパスワード) | なし | なし |
    | PKCS＃1 RSA | あり | あり |
    | PKCS＃1 RSA (パスワード) | なし | なし |
    | PKCS＃1 DSA (パスワード) | なし | なし |
- **IdP は、安全な署名アルゴリズムを使用して SAML アサーションに署名する必要があります。**既定では、Tableau Server は SHA-1 アルゴリズムを使用して署名された SAML アサーションを拒否します。tsm [wgserver.saml.blocklisted\_digest\_algorithms](https://help.tableau.com/current/server/ja-jp/cli_configuration-set_tsm.htm#wgserver5) 構成キーを設定することにより、安全性の低い SHA-1 ハッシュを使用して署名されたアサーションを受け入れるように Tableau Server を構成できます。
- **SAML 2.0 以降をサポートする IdP アカウント。**外部アイデンティティ プロバイダーでのアカウントが必要です。いくつかの例として PingFederate、SiteMinder、および Open AM があります。
- **XML メタデータのインポート/エクスポートをサポートする IdP プロバイダー。**手動で作成したメタデータ ファイルでも動作する可能性はありますが、Tableau テクニカル サポートでは、手動でのファイル生成やそれらのトラブルシューティングをサポートできません。

- **ユーザー名:** 必須。IdP 構成には "username" 属性またはクレームが含まれている必要があり、Tableau Server 上の対応する SAML 構成の属性も "username" に設定されている必要があります。

### SSL オフロード

組織が認証要求を Tableau Server に送信する前にプロキシ サーバーで IdP より SSL 接続を終了する場合は、プロキシ構成を行う必要がある場合があります。このシナリオでは、SSL はプロキシ サーバーで "オフロード" されています。つまり https 要求がプロキシ サーバーで終了し、http 経由で Tableau Server に転送されます。

Tableau Server は、IdP から返される SAML 応答メッセージを検証します。SSL はプロキシでオフロードされるため、Tableau Server は受信したプロトコルで検証されます (http)。しかし、IdP 応答は https により書式設定されるため、プロキシ サーバーに `https` に設定された X-Forwarded-Proto ヘッダーが含まれていない限り検証は失敗します。[リバース プロキシ サーバーやロード バランサーと連携させるための Tableau Server の設定](https://help.tableau.com/current/server/ja-jp/proxy.htm#Configur)を参照してください。

### SAML での SSL 証明書およびキー ファイルの使用

SSL で PEM エンコードされた x509 証明書ファイルを使用している場合、同じファイルを SAML で使用できます。SSL では証明書ファイルはトラフィックを暗号化するために使われます。SAML では証明書は認証のために使われます。

上記の[証明書およびアイデンティティ プロバイダー (IdP) の要件](#Certific)に記載されている要件に加え、SSL と SAML の両方で同じ証明書を使用するために、その証明書が SAML で機能するように以下の条件を満たす必要もあります。

- 証明書には Tableau Server に適用する証明書のみが含まれ、他の証明書やキーが含まれていないことを確認します。
    
    これを実行するには、証明書ファイルのバックアップ コピーを作成してから、テキスト エディターでコピーを開いてそのコンテンツを確認します。

## ユーザー管理要件

SAML を有効化すると、ユーザー認証が Tableau の外部で IdP を使用して実行されます。ただし、ユーザー管理はアイデンティティ ストア (外部アイデンティティ ストア (Active Directory または LDAP) または Tableau Server のローカル アイデンティティ ストア) によって実行されます。Tableau Server でのユーザー管理の計画の詳細については、[アイデンティティ ストア](https://help.tableau.com/current/server/ja-jp/plan_identity_store.htm)を参照してください。

セットアップ時にアイデンティティ ストアを構成する場合は、SAML の使用方法を反映するオプションを選択する必要があります。サイト固有の SAML を使用するには、個々のサイトを構成する前にサーバー全体の SAML を構成する必要があることに注意してください。

- **サイト固有の SAML の場合:** Tableau Server 上に複数のサイトがあり、特定の IdP または IdP アプリケーション用に各サイトをセットアップする場合 (または、SAML を使用しないように一部のサイトを構成する場合) は、ローカル アイデンティティ ストアを使用してユーザーを管理するように Tableau Server を構成します。サイト固有の SAML に関しては、Tableau Server では認証を IdP に依存しているため、パスワードは使用しません。
- **サーバー全体の SAML の場合:** 単一の IdP を使用するサーバー全体の SAML を構成する場合は、ローカル アイデンティティ ストアまたは外部アイデンティティ ストアを使用するように Tableau Server を構成できます。Active Directory (AD) を使用する場合は、\[自動ログオンを有効にする\] (Microsoft SSPI)オプション を無効にする必要があります。
- **サーバー全体の SAML 認証およびサイト固有の SAML 認証の場合:**
    
    - **ローカル アイデンティティ ストアを使用する場合は**、メール アドレス形式のユーザ名を使用することが重要です。完全なメール アドレスを使用すると、メール プレフィックスが同じであるが、異なるメール ドメインを使用しているユーザーが 2 人いる場合でも、Tableau Server におけるユーザー名の一意性を保証するのに役立ちます。アイデンティティの一意性を保証するには、両方のシステムで完全なメール アドレス形式を使用するか、Tableau Server をバージョン 2022.1.x 以降にアップグレードして、[アイデンティティ移行](https://help.tableau.com/current/server/ja-jp/identity_migration.htm)バックグラウンド ジョブを実行します。
    - **マルチサイト環境では**、すべてのユーザーがサイト レベルで構成された SAML IdP を使用して認証を行います。このシナリオでは、複数のサイトに属するユーザー用に、サーバー全体の既定の SAML IdP を指定します。このシナリオを構成するには、Tableau Server をローカル アイデンティティ ストアで構成する必要があります。
    - **SAML ユーザー名属性を照合するときにドメインを無視します**。Tableau Server バージョン 2021.4.21、2022.1.17、2022.3.9、2023.1.5 以降では、ID プロバイダー (IdP) のユーザー名と Tableau Server のユーザー アカウントを照合するときに、ユーザー名属性のドメイン部分を無視するように Tableau Server を構成できます。たとえば、IdP のユーザー名属性は `alice@example.com` となる可能性があり、これは、Tableau Server の `alice` という名前のユーザーと一致します。ユーザー名属性のプレフィックス部分に一致するが、ユーザー名属性のドメイン部分には一致しないユーザーを Tableau Server ですでに定義していれば、ユーザー名属性のドメイン部分を無視すると役立つ場合があります。
        
        **重要:** ドメイン名を無視する際は、細心の注意を払ってください。特に、IdP で作成した構成済みドメイン全体で、ユーザー名が一意であることを確認してください。ドメイン名を無視するように Tableau Server を構成すると、意図しないユーザー サインインが発生する可能性があります。複数のドメイン (例: `example.com` と `tableau.com`) に対して IdP が構成されている場合について考えてみてください。名が同じであるが、ユーザー アカウントが異なる (例: `alice@tableau.com` と `alice@example.com`) 2 人のユーザーが組織にいる場合、マッピングの不一致が発生する可能性があります。
        
        IdP からのユーザー名属性のドメイン名を無視するように Tableau Server を構成するには、`wgserver.ignore_domain_in_username_for_matching` を `true` に設定します。詳細については、「[wgserver.ignore\_domain\_in\_username\_for\_matching](https://help.tableau.com/current/server/ja-jp/cli_configuration-set_tsm.htm#ignore_domain)」を参照してください。
        
        **注:**
        
        - このコマンドは、`legacy-identity-mode` になっている Tableau Server 展開か、[アイデンティティの移行](https://help.tableau.com/current/server/ja-jp/identity_migration.htm)を通じて更新されていない (アイデンティティ サービスを使用しない) Tableau Server 展開のみで機能します。
        - ユーザー名属性のドメイン名を無視するように tsm コマンドを変更する場合は、Tableau Server 内のすべてのユーザー名にドメイン名が必要です。

**注:**[REST API](https://onlinehelp.tableau.com/current/api/rest_api/en-us/help.htm) および [tabcmd](http://onlinehelp.tableau.com/current/server/ja-jp/tabcmd.htm) では、SAML シングル サインオン (SSO) はサポートされていません。サインインするには、サーバーで作成されたユーザーの名前とパスワードを指定する必要があります。ユーザーは、Tableau Server の構成方法に応じてローカル アイデンティティ ストアまたは外部アイデンティティ ストアによって管理できます。REST API または tabcmd 呼び出しで、サインインしているユーザーのパーミッションを取得します。

## SAML 互換性についての注意事項と要件

- **ユーザー名の一致:** Tableau Server に保存されているユーザー名が、SAML アサーションの IdP によって送信される構成済みのユーザー名属性と一致する必要があります。既定では、Tableau Server は、そのユーザーの情報を含む "username" という属性が着信アサーションに含まれていることを想定しています。たとえば、Jane Smith のユーザー名が jsmith として PingFederate に保存されている場合、Tableau Server でも jsmith として保存されている必要があります。
    
    **認証中に SAML を構成する場合**
    
    最初の Tableau Server のセットアップ時に SAML を構成する場合、使用する予定のアカウントが IdP に存在することを確認してからセットアップを実行してください。Tableau Server のセットアップ時に、サーバー管理者のアカウントを作成します。
    
    **複数のドメインを実行している場合**
    
    Active Directory または LDAP による外部アイデンティティ ストアを使用しており、複数のドメインが存在する (ユーザーが複数のドメインに所属しているか、Tableau Server のインストールに複数のドメインが含まれている) 場合は、SAML アサーションのユーザーに対して、IdP でユーザー名属性とドメイン属性の_両方_を送信する必要があります。これらのユーザー名属性とドメイン属性はどちらも、Tableau Server に保存されているユーザー名とドメインと完全に一致する必要があります。次のいずれか _1 つ_を実行します。
    
    - ユーザー名フィールドに `domain\username` を設定する
    - 定義域フィールドに定義域を設定し、ユーザー名フィールドにユーザー名を設定する
    
    定義域属性を設定するときは、完全修飾ドメイン名 (FQDN) または短縮名を使用できます。
    
    定義域が指定されていない場合は、既定の定義域と見なされます。
    
    詳細については、[複数ドメインのサポート](https://help.tableau.com/current/server/ja-jp/users_manage_ad.htm#multiple_domains)と、[サーバー全体の SAML の構成](https://help.tableau.com/current/server/ja-jp/config_saml.htm)の**「TSM CLI の使用」**タブにある「アサーションの一致」セクションを参照してください。
- **署名アルゴリズム**: Tableau Server は、SHA256 署名アルゴリズムを使用します。
- **シングル ログ アウト (SLO)**: Tableau Server は、サーバー全体の SAML とサイト固有の SAML の両方で、サービス プロバイダー (SP) が開始する SLO と、アイデンティティ プロバイダー (IdP) が開始する SLO の両方をサポートしています。
    
    SLO が期待どおりに機能することを確認するには、SAML HTTP-POST バインディングが必要です。詳細については、以下の[「HTTP-POST Binding」](#binding)を参照してください。SLO のトラブルシューティング サポートについては、ナレッジ記事[「IDP-Initiated Single Logout Not Behaving as Expected (IDP が開始したシングル ログアウトが期待どおり動作しない)」](https://help.salesforce.com/s/issue?id=a02Ka00000mmzqj)を参照してください。
- **外部認証タイプ**: Tableau Server は外部認証タイプの同時利用をサポートしています。
- **相互 SSL** : Tableau Server は相互 SSL (双方向 SSL) と SAML の併用をサポートしていません。相互 SSL を使用する場合は IdP で構成できます。
- **アサーション エンコーディング**: アサーションは UTF-8 でエンコードされている必要があります。
- **暗号化と SAML アサーション**:
    
    - **サーバー全体の SAML**: Tableau Server がサーバー全体の SAML 用に構成されている場合、Tableau Server は IdP からの暗号化されたアサーションをサポートします。暗号化アサーションは、サーバー全体の SAML の初期構成の一部としてアップロードする証明書によって有効になります。SAML の要求と応答は、HTTP または HTTPS 経由で送信できます。
    - **サイト固有の SAML**: Tableau Server がサイト固有の SAML 用に構成されている場合、Tableau Server は IdP からの暗号化されたアサーションをサポートしません。ただし、IdP との通信のセキュリティを確保するために、すべての SAML の要求と応答は HTTPS 経由で送信されます。HTTP の要求と応答はサポートされていません。
- **tabcmd ユーザー用の Tableau Server 内のユーザー ID:** 上記の[ユーザー管理要件](#saml_user_mgmt)のセクションで説明されているとおり、tabcmd を使用するには、サーバーで定義されているユーザーとしてサインインする必要があります。**tabcmd** では SAML アカウントを使用できません。
- **Tableau Desktop での SAML SSO の使用**: 既定では、Tableau Desktop では SP で開始された SAML 認証ができます。
    
    IdP でこの機能がサポートされていない場合、以下のコマンドを使用して Tableau Desktop 向けの SAML サインインを無効にできます。
    
    `tsm authentication saml configure --desktop-access disable`
    
    詳細については、[tsm authentication saml <commands>](https://help.tableau.com/current/server/ja-jp/cli_authentication_tsm.htm#TSMsaml)を参照してください。
- **分散インストール**: TSM バージョンの Tableau Server (2018.2 以降) では、クライアント ファイル サービスによってマルチノード クラスタ内のファイルが共有されます。クラスタの最初のノードで SAML を構成した後、証明書とキー ファイルはクライアント ファイル サービスによって他のノードに配布されます。
- **ログイン URL**:ユーザーがサインインできるように、次の URL に POST 要求を送信する SAML ログイン エンドポイントを IdP に構成する必要があります。
    
    `https://<tableauserver>/wg/saml/SSO/index.html`。
- **ログアウト URL:** ユーザーが SAML を使用してサインインした後にサインアウト (シングル ログアウト、SLO) できるように、POST 要求を次の URL に送信する SAML ログアウト エンドポイントを使用して IdP を構成する必要があります。
    
    `https://<tableauserver>/wg/saml/SingleLogout/index.html`。
    
    **注:** Tableau Server では、サーバー全体の SAML とサイト固有の SAML の両方で、サービス プロバイダー (SP) が開始する SLO とアイデンティティ プロバイダー (IdP) が開始する SLO の両方がサポートされています。
- **ログアウト後のリダイレクト先 URL:** 既定では、ユーザーが Tableau Server からサインアウトすると、サインイン ページが表示されます。 
    
    サインアウト後に別のページを表示するには、`tsm authentication saml configure` コマンドで `-su` または `--signout-url` オプションを使用します。
    
    - 絶対 URL を指定するには、次の例のように `http://` または `https://` で始まる完全修飾 URL を使用します。
        
        `tsm authentication saml configure -su https://example.com`
    - Tableau Server ホストの相対 URL を指定するには、/ (スラッシュ) で始まるページを使用します。
        
        `tsm authentication saml configure -su /ourlogoutpage.html`
- **Active Directory Federation Service (AD FS)**: SAML を使用して Tableau 認証用の追加属性を返すよう AD FS を構成する必要があります。Name ID および username 属性は、いずれも次の同じ AD 属性にマッピングできます。SAM-Account-Name。
    
    構成の詳細については、[Tableau Server での AD FS を使用した SAML の構成](https://help.tableau.com/current/server/ja-jp/saml_config_adfs_server.htm)を参照してください。
- **AuthNContextClassRef**: AuthNContextClassRef はオプションの SAML 属性であり、IdP によって開始されるフローで特定の認証の "コンテキスト" を検証します。この属性のコンマ区切り値は TSM を使用して設定できます。この属性が設定されると、Tableau Server は、リストされている値の少なくとも 1 つが SAML 応答に含まれていることを検証します。SAML 応答に構成済みの値のいずれかが含まれていない場合、ユーザーが IdP によって正常に認証された場合でも、認証は拒否されます。
    
    このオプションの属性を空白のままにすると、既定の動作になります。SAML 応答が認証に成功すると、ユーザーに Tableau Server 内のセッションが付与されます。
    
    この値はサーバー全体の SAML でのみ評価されます。サイト SAML が構成されている場合、`AuthNContextClassRef` 属性は無視されます。
    
    - TSM Web インターフェイスでこの値を設定するには、[サーバー全体の SAML の構成](https://help.tableau.com/current/server/ja-jp/config_saml.htm)を参照してください。
    - この値を [tsm configuration set](https://help.tableau.com/current/server/ja-jp/cli_configuration_tsm.htm#TSMSet) を使用して設定するには、`wgserver.saml.authcontexts` キーを使用して、値のコンマ区切りリストを設定します。
    - JSON 構成ファイルを使用してこの値を設定するには、[samlSettings エンティティ](https://help.tableau.com/current/server/ja-jp/entity_saml.htm)を参照してください。

## Tableau クライアント アプリケーションでの SAML SSO の使用

Tableau Server ユーザーが SAML 認証資格情報を持っている場合、Tableau Desktop または Tableau Mobile アプリからサーバーにサインインできます。完全な互換性を実現するため、サーバーと同一バージョンの Tableau クライアント アプリケーションを使用することをお勧めします。サイト固有の SAML を使用して接続するには、ユーザーがバージョン 10.0 以降の Tableau クライアント アプリケーションを実行している必要があります。

Tableau Desktop または Tableau Mobile から Tableau Server への接続には、サービス プロバイダー (SP) によって開始された接続が使用されます。

### 認証されたユーザーを Tableau クライアントに再びリダイレクトする

ユーザーが Tableau Server にサインインすると (SP 開始ワークフローを使用)、Tableau Server は SAML 要求 (`AuthnRequest`) を IdP に送信します。これには Tableau アプリケーションの **RelayState** 値が含まれます。ユーザーが Tableau Desktop や Tableau Mobile などの Tableau クライアントから Tableau Server にサインインしている場合は、ユーザーを特定の Tableau リソースに誘導するために、IdP の SAML 応答内で RelayState 値を Tableau に返すことが重要です。

ユーザーが IdP から直接 Tableau Server にサインインするプロセスを開始すると (IdP 開始ワークフローを使用)、IdP は SAML 応答に **RelayState** 値を含めて、ユーザーを特定のTableau リソースに誘導できます。たとえば、RelayState の値を `/#/site/[site-url]/views/[view-name]/[workbook-tab-name]` に設定できます。

これらのシナリオで RelayState 値が適切に返されない場合、サインイン元のアプリケーションにリダイレクトするのではなく、ユーザーは Web ブラウザーで Tableau Server のホームページに移動します。

ID プロバイダーおよび社内 IT チームと協力し、この値が IdP の SAML 要求の一部として含まれること、またその後に IdP と Tableau Server の間に存在する任意のネットワーク アプライアンス (プロキシやロード バランサーなど) により保持されることを確認してください。

## XML データの要件

SAML 構成の一環として、Tableau Server と IdP 間で XML メタデータを交換します。この XML メタデータは、ユーザーが Tableau Server のサインイン プロセスを開始する場合に、ユーザーの認証情報を検証するのに使用します。

Tableau Server と IdP はそれぞれ独自のメタデータを生成します。各セットのメタデータには、以下のリストに記載される情報を含める必要があります。いずれかのセットで情報が不足している場合、SAML の構成時またはサインインの試行時にエラーが発生する可能性があります。

### HTTP-POST

サーバー全体の SAML の場合、Tableau Server は SAML 通信において HTTP POST 要求のみをサポートしています。IdP によってエクスポートされる SAML メタデータ XML ドキュメントでは、`Binding` 属性が HTTP-POST に設定されている必要があります。

**注:**

- Tableau Server は、シングル ログアウト (SLO) の HTTP-REDIRECT バインディングをサポートしていません。より具体的には、HTTP-REDIRECT バインディングは、SP が開始する SLO (ユーザーが Tableau Server から直接 \[サインアウト\] をクリックした場合) または IdP が開始する SLO (ユーザーが ID プロバイダーからログアウトした場合) をサポートしていません。一部の ID プロバイダーは、SLO 要求に HTTP-REDIRECT バインディングを使用する場合があります。SLO に HTTP-REDIRECT を使用すると、HTTP-REDIRECT 経由で送信されたログアウト要求を Tableau Server が適切に処理しないため、ログアウトが失敗します。IdP がすべての SAML 通信に HTTP-POST バインディングを使用するよう構成されていることを確認してください。
- サイト固有の SAML は、HTTP-Redirect バインディングをサポートしています。詳細については、「[サイト固有の SAML の構成](https://help.tableau.com/current/server/ja-jp/saml_site_specific.htm)」を参照してください。

- `Binding` 属性を `HTTP-POST` に設定する場合、Tableau Server および IdP がそれぞれエクスポートする SAML メタデータには以下の要素を含める必要があります。
    
    - 正常に認証された後、IdP がリダイレクトする宛先の URL を指定する要素。これは、アイデンティティ プロバイダー メタデータでなくサービス プロバイダー メタデータで必要です。
        
        `<md:AssertionConsumerService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://<tableau-server>/wg/saml/SSO/index.html index="0" isDefault="true"/>`
        
        サイトの SAML では、`Location` エンドポイントは `/samlservice/public/sp/metadata?alias=<site alias>` です。
    - ログアウトのエンドポイント要素は Tableau Server メタデータに含まれ、IdP が Tableau Server のログアウト エンドポイントに使用する URL を指定します。この要素が IdP メタデータに含まれていない場合、Tableau Server は IdP を使用してログアウト エンドポイントをネゴシエートできず、SAML ログアウト機能は Tableau Server で使用できません。
        
        `<md:SingleLogoutService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://SERVER-NAME:9031/idp/slo"`
    - IdP からのメタデータ XML に SingleSignOnService 要素が含まれていることを確認します。これは、次の例のようにバインドを `HTTP-POST` に設定する要素です。
        
        `<md:SingleSignOnService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://SERVER-NAME:9031/idp/SSO.saml2"/>`
    - この要素は IdP メタデータに含まれる必要があり、Tableau Server が IdP のログアウト エンドポイントに使用する URL を指定します。
        
        `<md:SingleLogoutService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://SERVER-NAME:9031/idp/slo"/>`

### _username_ という名前の属性

IdP を構成して、`username` 属性を含むアサーションを `saml:AttributeStatement` 要素で返すようにする必要があります。アサーションの属性タイプは `xs:string` にする必要があります (`xs:any` と入力_しない_でください)。

次の例のようになります。

<saml:Assertion _assertion-element-attributes_\>
  <saml:Issuer>_issuer-information_</saml:Issuer>
  <Signature xmlns="http://www.w3.org/2000/09/xmldsig#">
    ...
  </Signature>
  <saml:Subject>
    ...
  </saml:Subject>
  <saml:Conditions _condition-attributes_ >
    ...
  </saml:Conditions>
  <saml:AuthnStatement _authn-statement-attributes_ >
    ...
  </saml:AuthnStatement>

  <saml:AttributeStatement>
    <saml:Attribute Name="username" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:basic">
    <saml:AttributeValue xmlns:xs="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:type="xs:string">
          **_user-name_**
    </saml:AttributeValue>
    </saml:Attribute>
  </saml:AttributeStatement>
</saml:Assertion>

既定で Tableau Server は Idp から返される AuthNResponse の `username` 属性を読み取ります。ただし、一部の IdP は、ユーザーを識別することを目的とした別の属性を返す場合があります。

`username` 値を渡す SAML 属性を変更するには、次の TSM コマンドを実行します。

`tsm authentication saml map-assertions --user-name <USER-NAME>`。

[tsm authentication](https://help.tableau.com/current/server/ja-jp/cli_authentication_tsm.htm#tsm) を参照してください。

### SAML アサーションを使用した動的グループ メンバーシップ

Tableau Server 2024.2 以降、SAML (またはサイト SAML) を設定して機能が (サーバー全体またはサイト レベルで) 有効になっている場合、ID プロバイダー (IdP) から送信される SAML XML 応答に含まれるカスタム クレームによって、グループ メンバーシップを動的に制御できます。

設定すると、ユーザー認証中に、IdP は 2 つのカスタム グループ メンバーシップの要求を含む SAML アサーションを送信します。2 つのカスタム クレームは、ユーザーをアサートするためのグループ (`https://tableau.com/groups`) とグループ名 (たとえば、「Group1」と「Group2」) です。Tableau はアサーションを検証し、グループと、そのグループにパーミッションが依存するコンテンツへのアクセスを有効にします。

詳細については、[アサーションを使用した動的グループ メンバーシップ](https://help.tableau.com/current/server/ja-jp/groups_create_local.htm#assertions)を参照してください。

**SAML XML 応答の例**

<saml2p:Response
  xmlns:saml2p="urn:oasis:names:tc:SAML:2.0:protocol"
    .....
    .....
  <saml2:Assertion
    .....
    .....
    xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion"
    <saml2:AttributeStatement
  		xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion">
  		<saml2:Attribute
    		Name="https://tableau.com/groups"
			NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified">
  			<saml2:AttributeValue
				xmlns:xs="http://www.w3.org/2001/XMLSchema"
				xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
				xsi:type="xs:string">Group1
			</saml2:AttributeValue>
			<saml2:AttributeValue
				xmlns:xs="http://www.w3.org/2001/XMLSchema"
				xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
				xsi:type="xs:string">Group2
			</saml2:AttributeValue>
    	<saml2:Attribute>
    </saml2:AttributeStatement>
  </saml2:Assertion>
</saml2p:Response>

### SAML アサーションのユーザー属性

Tableau Server 2026.2 以降、この機能の設定を構成して有効にすると、サインイン時に、ID プロバイダー (IdP) が送信した SAML XML 応答からユーザー属性アサーションを Tableau Server に渡すことができます。これらのユーザー属性を Tableau のユーザー属性関数 (`USERATTRIBUTE()`、`USERATTRIBUTEINCLUDES()`) とともに使用して、コンテンツを動的に制御したりカスタマイズしたりできます。Tableau はアサーションを検証し、コンテンツへのアクセスを有効にします。

詳細については、「」または「[ユーザー属性を使用したデータ アクセスのカスタマイズと制御](https://help.tableau.com/current/server/ja-jp/config_saml.htm#user_attributes)」を参照してください。

**SAML XML 応答の例**

<saml2p:Response
  xmlns:saml2p="urn:oasis:names:tc:SAML:2.0:protocol"
    .....
    .....
  <saml2:Assertion
    .....
    .....
    xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion"
    <saml2:AttributeStatement
  		xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion">
  		<saml2:Attribute
    		Name="Region"
			NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified">
  			<saml2:AttributeValue
				xmlns:xs="http://www.w3.org/2001/XMLSchema"
				xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
				xsi:type="xs:string">South
			</saml2:AttributeValue>
			<saml2:AttributeValue
				xmlns:xs="http://www.w3.org/2001/XMLSchema"
				xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
				xsi:type="xs:string">South West
			</saml2:AttributeValue>
    	<saml2:Attribute>
    </saml2:AttributeStatement>
  </saml2:Assertion>
</saml2p:Response>