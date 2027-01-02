---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 54d86682c35c200436266fcaaddb21c531fc3f021e853123f2d6459664add66a
title: サーバー全体の SAML の構成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/config_saml.md
canonical_url: https://help.tableau.com/current/server/ja-jp/config_saml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ff1d87cdb5d0e155b750c8144a83280fad0101b5e90805c10b63de15434632e2
description: Configure server-wide SAML so all SSO users authenticate through one SAML identity provider.
---
[メイン コンテンツに進む](#main-content)

# サーバー全体の SAML の構成

サーバー全体の SAML の構成は、Tableau Server のすべてのシングル サインオン (SSO) ユーザーに対し、単一の SAML アイデンティティ プロバイダー (IdP) を使用して認証するように設定する場合、またはマルチサイト環境でサイト固有の SAML を構成する最初のステップとして実行します。

サーバー全体の SAML を構成しており、サイトを構成する準備が整っている場合は、[サイト固有の SAML の構成](https://help.tableau.com/current/server/ja-jp/saml_site_specific.htm)を参照してください。

SAML 構成手順では次を前提にしています。

- [SAML](https://help.tableau.com/current/server/ja-jp/saml.htm)トピックで説明されているとおり、Tableau Server で SAML 認証を構成する際のオプションを熟知している。
- お使いの環境が [SAML 要件](https://help.tableau.com/current/server/ja-jp/saml_requ.htm)を満たすことを確認し、それらの要件で説明されている SAML 証明書ファイルを取得してある。

## はじめる前に

災害復旧計画の一環として、証明書と IdP ファイルのバックアップを Tableau Server 外部の安全な場所に保管することをお勧めします。Tableau Server にアップロードする SAML アセット ファイルは、クライアント ファイル サービスによって他のノードに格納および配布されます。ただし、これらのファイルは復元可能な形式では格納されません。[Tableau Server クライアント ファイル サービス](https://help.tableau.com/current/server/ja-jp/server_process_cfs.htm)を参照してください。

**注:** SSL に同じ 証明書ファイルを使用する場合は、代わりに既存の証明書の場所を使用して SAML を構成することも、ファイルをダウンロードして後でこの手順を実行する場合に IdP メタデータ ファイルをディレクトリに追加しておくこともできます。詳細については、SAML 要件の[SAML での SSL 証明書およびキー ファイルの使用](https://help.tableau.com/current/server/ja-jp/saml_requ.htm#Cert_Name)を参照してください。

クラスタ内で Tableau Server を実行している場合は、SAML の有効化時に、SAML 証明書、キー、およびメタデータ ファイルがノードに自動的に配布されます。

この手順では、SAML 証明書を TSM にアップロードして、証明書がサーバー構成で適切に保存および配布されるようにする必要があります。SAML ファイルには、この手順で TSM Web インターフェイスを実行しているローカル コンピューターのブラウザーからアクセスできる必要があります。

前のセクションで推奨されているように SAML ファイルを収集して Tableau Server に保存した場合は、ファイルをコピーした Tableau Server コンピューターから TSM Web インターフェイスを実行します。

別のコンピューターから TSM Web インターフェイスを実行している場合は、続行する前にすべての SAML ファイルをローカルにコピーする必要があります。以下の手順に従ってローカル コンピューター上のファイルを参照し、TSM にアップロードします。

1. ブラウザーで TSM を開きます。
    
    https://<tsm-computer-name>:8850詳細については、[Tableau サービス マネージャーの Web UI へのサインイン](https://help.tableau.com/current/server/ja-jp/sign_in_tsm.htm)を参照してください。
2. \[構成\] タブで \[ユーザー ID とアクセス\] を選択してから \[認証方法\] タブを選択します。
    
    ![Tableau サービス マネージャーのユーザー認証設定](/tableau/current/ja-jp/server/ja-jp/Img/tsm-ui-user-auth.png "画像")
3. \[認証方法\] で、\[SAML\] を選択します。
4. SAML セクションが表示されるので、以下の設定を入力して GUI のステップ 1 を完了します (まだチェック ボックスをオンにしてサーバーで SAML を有効にしないでください)。
    
    - Tableau Server リターン URL - Tableau Server のユーザーがアクセスされる http://tableau\_server などの URL です。
        
        https://localhost または末尾にスラッシュがある URL (http://tableau\_server/ など) の使用はサポートされていません。
    - SAML エンティティ ID — Tableau Server のインストールを IdP に対して一意に識別するエンティティ ID。
        
        ここで Tableau Server URL を再度入力できます。サイト固有の SAML を後ほど有効にする場合、この URL は各サイトの固有の ID のベースとしても役立ちます。
    - SAML 証明書とキー ファイル — \[ファイルの選択\] をクリックして、各ファイルをアップロードします。
        
        PKCS#8 パスフレーズで保護されたキー ファイルを使用している場合、TSM CLI を使用してパスフレーズを入力する必要があります。
        
        `tsm configuration set -k wgserver.saml.key.passphrase -v <passphrase>`
        
        GUI のステップ 1 で必要な情報を入力後、GUI のステップ 2 の \[XML メタデータ ファイルのダウンロード\] ボタンが使用できるようになります。
5. GUI のステップ 1 の上にある \[サーバーの SAML 認証を有効化\] チェック ボックスを選択します。
6. 残りの SAML 設定を完了します。
    
    1. ステップ 2 および 3 では、メタデータを Tableau Server と IdP の間で交換します(IdP のドキュメントをチェックする必要がある場合があります)。
        
        \[XML メタデータ ファイルをダウンロード\] を選択して、ファイルの場所を指定します。
        
        SAML を AD FS で構成している場合は、「Tableau Server での AD FS を使用した SAML の構成」の[ステップ 3: Tableau Server からのサインイン要求を承認するための AD FS の設定](https://help.tableau.com/current/server/ja-jp/saml_config_adfs_server.htm#step3-config-adfs)に戻ります。
        
        その他の IdP の場合は、IdP アカウントに進み Tableau Server をそのアプリケーションに追加し (サービス プロバイダーとして)、適宜 Tableau メタデータを入力します。
        
        IdP の Web サイトまたはドキュメントに記載の指示に従って IdP のメタデータをダウンロードします。.xml ファイルを、SAML 証明書およびキー ファイルと同じ場所に保存します。例:
        
        `C:\Program Files\Tableau\Tableau Server\SAML\idp-metadata.xml`
    2. TSM Web UI に戻ります。GUI のステップ 4 では、IdP メタデータ ファイルへのパスを入力し、次に \[ファイルの選択\] をクリックします。
        
        ![SAML IDP メタデータをアップロードする TSM UI のエリアをハイライトしているスクリーンショット](/tableau/current/ja-jp/server/ja-jp/Img/saml_config_upload_idp_metadata.png)
    3. ステップ 5: IdP によって渡されるアサーション名と一致するように、Tableau Server 構成でアサーション値を変更することが必要になる場合があります。
        
        アサーション名は、IdP の SAML 構成で確認できます。異なるアサーション名が IdP から渡される場合は、同じアサーション値を使用するように Tableau Server を更新する必要があります。
        
        **ヒント:** “アサーション” は主要な SAML コンポーネントであり、アサーション マッピングのコンセプトは最初は扱いにくい場合があります。これを表データ コンテキストにすると便利な場合があります。そこでは、アサーション (属性) 名を表の列ヘッダーと同じにします。その列に表示される値の例ではなく、“ヘッダー” 名を入力します。
    4. ステップ 6 では、ユーザーがシングル サインオンできる Tableau アプリケーションを選択します。
        
        **注**: Tableau Mobile アプリのバージョン 19.225.1731 以上を実行するデバイスでは、モバイル アクセスを無効化するオプションは無視されます。当該バージョンを実行するデバイスで SAML を無効にするには、Tableau Server でクライアント ログイン オプションとしての SAML を無効にする必要があります。
    5. SAML サインアウト リダイレクト用に、IdP がシングル ログアウト (SLO) に対応している場合は、サインアウト後にユーザーをリダイレクトするページを、Tableau Server リターン URL に入力したパスからの相対パスとして入力します。
    6. (オプション) 手順 7 では、以下を実行します。
        
        - `AuthNContextClassRef` 属性にコンマ区切りの値を追加します。この属性の使用方法の詳細については、[SAML 互換性についての注意事項と要件](https://help.tableau.com/current/server/ja-jp/saml_requ.htm#compatibility)を参照してください。
        - ユーザー名の一部として定義域を送信しない場合は、定義域属性を指定します (例: `domain\username`)。詳細については、「[複数のドメインを実行している場合](https://help.tableau.com/current/server/ja-jp/saml_requ.htm#multiple_domains)」を参照してください。
    7. (オプション) ステップ 8 で、\[Enable capture of user attributes during SAML authentication\] チェックボックスをオンにします。ユーザー属性の詳細については、[ユーザー属性を使用したデータ アクセスのカスタマイズと制御](#user_attributes)を参照してください。
        
        ![](/tableau/current/ja-jp/server/ja-jp/Img/tsm_ui_saml_user_attributes.png)
7. 構成情報を入力したら、\[保留中の変更を保存\] をクリックします。
8. ページ上部の \[変更を保留中\] をクリックします。
    
    ![保留中の変更があることを示す Tableau Server Manager ツールバー。](/tableau/current/ja-jp/server/ja-jp/Img/tsm-ui-pending-changes-btn.png)
9. \[変更を適用して再起動\] をクリックします。

### はじめる前に

開始する前に、以下を行ってください。

- IdP の Web サイトまたはアプリケーションから移動し、IdP のメタデータ XML ファイルをエクスポートします。
    
    IdP からの XML メタデータに SingleSignOnService 要素が含まれていることを確認します。これは、次の例のようにバインドを `HTTP-POST` に設定する要素です。
    
    `<md:SingleSignOnService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://SERVER-NAME:9031/idp/SSO.saml2"/>`

- 証明書ファイルを収集し、Tableau Server 上に配置します。
    
    Tableau Server フォルダーに SAML という名前の新しいフォルダーを作成し、そのフォルダーに SAML 証明書ファイルのコピーを保存します。例は次のとおりです。
    
    `C:\Program Files\Tableau\Tableau Server\SAML`
    
    Tableau Server を実行するユーザー アカウントには、このフォルダーへのアクセスに必要なパーミッションが与えられているため、この場所を使用することが推奨されます。

### ステップ 1:リターン URL、SAML エンティティ ID を構成し、証明書ファイルとキー ファイルを指定する

1. コマンド プロンプト シェルを開き、サーバーの SAML 設定を構成します (プレースホルダー値を環境パスとファイル名で置き換えます)。
    
    `tsm authentication saml configure --idp-entity-id https://tableau-server --idp-metadata "C:\Program Files\Tableau\Tableau Server\SAML\<metadata-file.xml>" --idp-return-url https://tableau-server --cert-file "C:\Program Files\Tableau\Tableau Server\SAML\<file.crt>" --key-file "C:\Program Files\Tableau\Tableau Server\SAML\<file.key>"`
    
    詳細については、「`[tsm authentication saml configure](https://help.tableau.com/current/server/ja-jp/cli_authentication_tsm.htm#tsm-auth-saml-config)`」を参照してください。
2. パスフレーズで保護されている PKCS#8 キーを使用している場合は、パスフレーズを以下の通りに入力してください。
    
    `tsm configuration set -k wgserver.saml.key.passphrase -v <passphrase>`
3. SAML がまだ Tableau Server 上で有効でない場合、たとえば、初回設定時や、それを無効にしている場合は、ここで SAML を有効にします。
    
    `tsm authentication saml enable`
4. 変更を適用します。
    
    `tsm pending-changes apply`
    
    保留中の変更にサーバーの再起動が必要な場合は、`pending-changes apply` コマンドの実行時に、再起動が行われることを知らせるメッセージが表示されます。このメッセージはサーバーが停止していても表示されますが、その場合には再起動は行われません。`--ignore-prompt` オプションを使用してメッセージが表示されないようにできますが、そのようにしても再起動に関する動作が変わることはありません。変更に再起動が必要ない場合は、メッセージなしで変更が適用されます。詳細については、[tsm pending-changes apply](https://help.tableau.com/current/server/ja-jp/cli_pending-changes.htm#pending-changes-apply)を参照してください。

### ステップ 2:Tableau Server メタデータを生成し IdP を構成する

1. 次のコマンドを実行して Tableau Server のために必要な XML メタデータ ファイルを生成します。
    
    `tsm authentication saml export-metadata -f <file-name.xml>`
    
    ファイル名を指定するか、`-f` パラメーターを省略して、`samlmetadata.xml` という名前の既定のファイルを作成することができます。
2. IdP の Web サイトまたはアプリケーション上
    
    - Tableau Server をサービス プロバイダーとして追加します。
        
        これを行う方法については、IdP のドキュメントを参照してください。Tableau Server をサービス プロバイダーとして構成するプロセスの一環として、`export-metadata` コマンドで生成した Tableau Server メタデータ ファイルをインポートします。
    - IdP がユーザー検証のためにユーザー名を属性要素として使用することを確認します。

### ステップ3: アサーションを一致させる

Tableau Server 構成でアサーション値を変更し、IdP により渡されるアサーション名と一致させる必要がある場合があります。

アサーション名は、IdP の SAML 構成で確認できます。異なるアサーション名が IdP から渡される場合は、同じアサーション値を使用するように Tableau Server を更新する必要があります。

**ヒント:** “アサーション” は主要な SAML コンポーネントであり、アサーション マッピングのコンセプトは最初は扱いにくい場合があります。これを表データ コンテキストにすると便利な場合があります。そこでは、アサーション (属性) 名を表の列ヘッダーと同じにします。その列に表示される値の例ではなく、“ヘッダー” 名を入力します。

次の表は、既定のアサーション値と、その値を保存する構成キーを示しています。

<table style="width: 100%;" class="simple-table">
                            <colgroup><col style="width: 33%;">
                            <col style="width: 33%;">
                            <col style="width: 34%;">
                            </colgroup><tbody>
                                <tr>
                                    <th>アサーション</th>
                                    <th>既定値</th>
                                    <th>キー</th>
                                </tr>
                                <tr>
                                    <td>ユーザー名</td>
                                    <td><code>username</code>
                                    </td>
                                    <td><code>wgserver.saml.idpattribute.username</code>
                                    </td>
                                </tr>
                                <tr>
                                    <td>表示名</td>
                                    <td><code>displayName</code>
                                    </td>
                                    <td>
                                        <p>Tableau はこの属性タイプをサポートしていません。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>メール</td>
                                    <td><code>email</code>
                                    </td>
                                    <td>
                                        <p>Tableau はこの属性タイプをサポートしていません。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>ドメイン</td>
                                    <td>(既定ではマッピングされない)</td>
                                    <td><code>wgserver.saml.idpattribute.domain</code>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

指定した値を変更するには、適切なキーと値のペアを使用し、`tsm configuration set` コマンドを実行します。

たとえば、`username` アサーションを `name` という値に変更するには、次のコマンドを実行します。

`tsm configuration set -k wgserver.saml.idpattribute.username -v name`

`tsm pending-changes apply`

または、`[tsm authentication saml map-assertions](https://help.tableau.com/current/server/ja-jp/cli_authentication_tsm.htm#TSMmap_assertions)` コマンドを使用して、指定された値を変更します。

たとえば、ドメイン アサーションを `domain` という値に設定するには、その値を「example.myco.com」として指定し、次のコマンドを実行します。

`tsm authentication saml map-assertions --domain example.myco.com`

`tsm pending-changes apply`

### オプション: SAML を使用したクライアントのタイプの無効化

既定では、Tableau Desktop と Tableau Mobile アプリの両方で SAML 認証を使用できます。

IdP でこの機能がサポートされていない場合、以下のコマンドを使用して Tableau クライアント向けの SAML サインインを無効にできます。

`tsm authentication saml configure --desktop-access disable`

`tsm authentication saml configure --mobile-access disable`

**注**: Tableau Mobile アプリのバージョン 19.225.1731 以上を実行するデバイスでは、`--mobile-access disable` オプションは無視されます。当該バージョンを実行するデバイスで SAML を無効にするには、Tableau Server でクライアント ログイン オプションとしての SAML を無効にする必要があります。

`tsm pending-changes apply`

### オプション: AuthNContextClassRef 値を追加します。

`AuthNContextClassRef` 属性にコンマ区切りの値を追加します。この属性の使用方法の詳細については、[SAML 互換性についての注意事項と要件](https://help.tableau.com/current/server/ja-jp/saml_requ.htm#compatibility)を参照してください。

この属性を設定するには、次のコマンドを実行します。

`tsm configuration set -k wgserver.saml.authcontexts -v <value>`

`tsm pending-changes apply`

## 構成のテスト

1. Web ブラウザーで新しいページまたはタブを開き、Tableau Server の URL を入力します。
    
    ![空白の Web ブラウザ ウィンドウのアドレス バーに「http://tableau\_server」と表示されています。](/tableau/current/ja-jp/server/ja-jp/Img/saml_browser.png)
    
    ブラウザーによって IdP のサインイン フォームにリダイレクトされます。
2. シングル サインオンのユーザー名とパスワードを入力します。
    
    ![ユーザー名とパスワードのフィールドを含む SAML ログイン ダイアログ。](/tableau/current/ja-jp/server/ja-jp/Img/saml_idp_signon.png)
    
    IdP で認証資格情報が検証され、リダイレクトされて Tableau Server のスタート ページに戻ります。

## ユーザー属性を使用したデータ アクセスのカスタマイズと制御

ユーザー属性は、組織で定義されるユーザー メタデータです。ユーザー属性を使用して、一般的な属性ベースのアクセス制御 (ABAC) 許可モデルでアクセスを判定することができます。ユーザー属性には、職務、部門メンバーシップ、管理レベルなど、ユーザー プロフィールのあらゆる側面が該当します。また、ユーザー属性は、ユーザーがサインインしている場所や言語設定など、ランタイム ユーザー コンテキストに関連付けられている場合もあります。

ユーザー属性をワークフローに含めることで、データ アクセスとパーソナライゼーションを通じてユーザー エクスペリエンスを制御したりカスタマイズしたりできます。

- **データ アクセス**: ユーザー属性を使用して、データ セキュリティ ポリシーを適用できます。これにより、ユーザーが表示できるのは閲覧が許可された情報のみになります。
- **パーソナライゼーション**: 場所や役割などのユーザー属性を渡すことで、コンテンツをカスタマイズして、アクセスするユーザーに関連する情報のみを表示し、ユーザーが必要な情報を見つけやすくすることができます。

**ユーザー属性を渡すステップの概要**

ワークフローでユーザー属性を有効にするプロセスの手順は、次のとおりです。

1. ユーザー属性設定を有効にする
2. アサーションにユーザー属性を含める
3. コンテンツ作成者がユーザー属性関数と関連フィルターを含めていることを確認する
4. コンテンツを確認する

### ステップ 1: ユーザー属性設定を有効にする

セキュリティ上の理由から、ユーザー属性が認証ワークフローで検証されるのは、サーバー管理者によってユーザー属性の設定が有効にされている場合のみです。

1. ブラウザーで TSM を開きます。
    
    https://<tsm-computer-name>:8850詳細については、「[Tableau サービス マネージャーの Web UI へのサインイン](https://help.tableau.com/current/server/ja-jp/sign_in_tsm.htm)」を参照してください。
2. \[構成\] タブで、\[ユーザー ID とアクセス\] > \[認証方法\] の順に選択します。
3. \[認証方法\] で、ドロップダウン メニューから \[SAML\] を選択します。
4. **ステップ 8**で、\[Enable capture of user attributes during SAML authentication (SAML 認証中にユーザー属性のキャプチャを有効にする)\] チェックボックスをオンにします。
5. 終了したら、次を実行します。
    
    1. \[保留中の変更を保存\] をクリックします。
    2. ページの上部にある\[保留中の変更\] ボタンをクリックします。
    3. \[変更を適用して再起動\] をクリックします。

### ステップ 2: アサーションにユーザー属性を含める

アサーションにユーザー属性が含まれていることを確認します。

**注:** SAML 応答の属性には、`scope` 属性または `scp` 属性を除き、4096 文字の制限が適用されます。応答の属性 (ユーザー属性を含む) がこの制限を超える場合、Tableau は属性を削除し、代わりに `ExtraAttributesRemoved` 属性を渡します。その後、コンテンツ作成者は `ExtraAttributesRemoved` 属性を使用して計算を作成し、この属性が検出された場合のユーザーに対するコンテンツの表示方法を決定できます。

**例**

南部地域のマネージャーである Fred Suzuki という従業員がいるとします。あなたは、Fred がレポートをレビューするときに、南部地域のデータのみが表示されるようにしたいと考えています。このようなシナリオでは、以下の例のように、SAML 応答に Region ユーザー属性を含めることができます。

<saml:Assertion xmlns:saml="urn:oasis:names:tc:SAML:2.0:assertion"
	<saml;Issuer">https://myidp.okta.com/saml</saml:Issuer">
   <saml;Subject">
	  <saml:NameId Format="urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress"fsuzuki@example.com</saml:NameID">
   <saml:AttributeStatement xmlns:saml="urn:oasis:names:tc:SAML:2.0:assertion">
  		<saml:Attribute Name="Region" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified">
  			<saml:AttributeValue">South</saml:AttributeValue">
    	</saml:Attribute">
   </saml:AttributeStatement">
</saml:Assertion">

### ステップ 3: コンテンツ作成者が属性関数を含めていることを確認する

コンテンツ作成者がユーザー属性関数と関連フィルターを含めていて、コンテンツに表示できるデータの制御が可能になっていることを確認します。ユーザー属性アサーションが Tableau に確実に渡されるようにするには、コンテンツに次のユーザー属性関数のいずれかが含まれている必要があります。

- `USERATTRIBUTE('attribute_name')`
- `USERATTRIBUTEINCLUDES('attribute_name', 'expected_value')`

コンテンツ作成者が使用する関数は、ユーザー属性が単一の値を返すと想定されるのか、複数の値を返すと想定されるのかによって異なります。これらの関数の詳細とそれぞれの例については、Tableau ヘルプの「[ユーザー関数](https://help.tableau.com/current/pro/desktop/ja-jp/functions_functions_user.htm#user_attributes)」を参照してください。

**注:**

- Tableau Desktop や Tableau Cloud で作成する場合、これらの関数を使用したコンテンツのプレビューは利用できません。関数は、NULL または FALSE を返します。ユーザー関数が想定どおりに動作するようにするために、作成者には、コンテンツを公開した後、関数を確認することをお勧めします。
- コンテンツ作成者は、コンテンツが想定どおりにレンダリングされるようにするために、1) この属性をチェックして、2) メッセージの表示など、属性によるコンテンツの処理方法 (処理する場合) を決定する `ExtraAttributesRemoved` を使った計算を含めることを検討してもよいでしょう。SAML XML の属性が 4096 文字を超える場合、Tableau は、`ExtraAttributesRemoved` 属性のみを追加し、他のすべての属性 (`scp` または `scope` を除く) を削除します。これは、最適なパフォーマンスを確保するとともに、ストレージの制限を考慮するためです。

**例**

上記の「[ステップ 2: アサーションにユーザー属性を含める](#step_pass_user_attribute)」で紹介した例を続けます。「Region」ユーザー属性アサーションをワークブックに渡すには、作成者は `USERATTRIBUTEINCLUDES` を含めることができます。たとえば、`USERATTRIBUTEINCLUDES('Region', [Region])` では、‘Region’ はユーザー属性であり、\[Region\] はデータの列です。作成者は新しい計算を使用して、「Manager (マネージャー)」データと「Sales (売上)」データを含む表を作成できます。計算が追加されると、ワークブックは想定どおり「False」値を返します。

![](/tableau/current/ja-jp/server/ja-jp/Img/uaf_calc_view.png)

作成者は、埋め込まれたワークブックに「South (南部)」地域に関連付けられたデータのみを表示するために、フィルターを作成してカスタマイズし、「South (南部)」地域が「True」のときに値を表示することができます。関数が「False」値を返し、フィルターが「True」値のみを表示するようにカスタマイズされているため、フィルターを適用すると、ワークブックは想定どおり空白になります。

![](/tableau/current/ja-jp/server/ja-jp/Img/uaf_filter_view.png)

### ステップ 4: コンテンツを確認する

コンテンツを確認して検証します。

**例**

[ステップ 3: コンテンツ作成者が属性関数を含めていることを確認する](#step_include_uaf)の例を完結させます。Fred Suzuki のユーザー コンテキストが「South (南部)」地域であるため、ビューの「Sales (売上)」データが「Fred Suzuki」にカスタマイズされていることがわかります。

![](/tableau/current/ja-jp/server/ja-jp/Img/uaf_embedded_view_south.png)

ワークブックに示されている地域のマネージャーには、担当地域に関連付けられた値が表示されるはずです。たとえば、「West (西部)」地域の Sawdie Pawthorne には、その地域固有のデータが表示されます。

![](/tableau/current/ja-jp/server/ja-jp/Img/uaf_embedded_view_west.png)

ワークブックに地域が記載されていないマネージャーには、空のワークブックが表示されます。

### 既知の問題と制限事項

ユーザー属性関数を使用する際に考慮すべき、いくつかの既知の問題と制限があります。