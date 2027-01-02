---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f5b474ed3962a3b9743ea5d34c7fd4dba790b0b42f136f7b1542787af78f51f8
title: Tableau Server での Azure AD IdP を使用した SAML の構成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/saml_config_azure_server.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/saml_config_azure_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c29a5930413f2f9b897e4e9650670c4cd5cf9e0bd90163f4dc2ccebfa3fea241
description: Configure Azure AD as a SAML identity provider for Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server での Azure AD IdP を使用した SAML の構成

Azure AD を SAML アイデンティティ プロバイダー (IdP) として構成し、サポートされているシングル サインオン (SSO) アプリケーションに Tableau Server を追加できます。Azure AD を SAML および Tableau Server と統合する場合、ユーザーは標準的なネットワーク認証資格情報を使用して Tableau Server にサインインできます。

## 始める前に: 前提条件

Tableau Server および SAML を Azure AD で構成する前に、お使いの環境には以下が必要です。

- SHA-2 (256 または 512 ビット) 暗号化を使用して暗号化され、以下のセクションに記載された追加要件を満たす SSL 証明書。
    
    - [SSL 証明書要件](https://help.tableau.com/current/server-linux/ja-jp/ssl_config.htm#cert-req)
    - SAML [証明書およびアイデンティティ プロバイダー (IdP) の要件](https://help.tableau.com/current/server-linux/ja-jp/saml_requ.htm#Certific)
- ユーザーが既定のドメインではないドメインからサインインしている場合は、[外部 ID ストアを使用した展開におけるユーザー管理](https://help.tableau.com/current/server-linux/ja-jp/users_manage_ad.htm#multiple_domain)と[SAML 要件](https://help.tableau.com/current/server-linux/ja-jp/saml_requ.htm#multiple_domain) を参照して、ドメイン属性値が設定および定義されていることを確認し、後でサインインの問題が発生しないようにします。

## ステップ 1: Azure AD への SSL 接続を確認する

Azure AD には SSL 接続が必要です。まだこのようにしていない場合は、上記の要件を満たす証明書を使用し、[Tableau Server との双方向の外部 HTTP トラフィック用に SSL を構成する](https://help.tableau.com/current/server-linux/ja-jp/ssl_config.htm)のステップを完了してください。

または、SSL がリバース プロキシまたはロード バランサーで終端されるように Tableau Server が構成されている場合 (一般には SSL オフロードと呼ばれます)、外部 SSL を構成する必要はありません。

組織で Azure AD アプリ プロキシを使用している場合は、以下のセクション[「Azure AD アプリ プロキシ」](#AzureAppProxy)を参照してください。

## ステップ 2: Tableau Server 上で SAML を構成する

XML ファイルの Tableau Server メタデータをダウンロードし、[サーバー全体の SAML の構成](https://help.tableau.com/current/server-linux/ja-jp/config_saml.htm)のステップを完了してください。その時点でここに戻り、次のセクションを続行します。

## ステップ 3: Azure AD クレーム ルールを構成する

マッピングでは大文字と小文字が区別され、スペルが完全に同じになっている必要があります。入力した内容はダブルチェックしてください。次の表に、一般的な属性とクレーム マッピングを示します。Azure AD の具体的な設定を使用してその属性を検証する必要があります。

<table class="simple-table">
                    <colgroup><col>
                    
                    <col>
                    
                    </colgroup><tbody>
                        <tr>
                            <th>LDAP 属性</th>
                            <th>出力するクレーム タイプ</th>
                        </tr>
                        <tr>
                            <td>onpremisessamaccountname</td>
                            <td>username</td>
                        </tr>
                        <tr>
                            <td>Given-Name</td>
                            <td>
                                <p>firstName</p>
                                <p><b>注:</b> これはオプションです。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Surname</td>
                            <td>
                                <p>lastName</p>
                                <p><b>注:</b> これはオプションです。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>netbiosname</td>
                            <td>
                                <p>domain</p>
                                <p><b>注:</b> これは、ユーザーが既定のドメインではないドメインからサインインしている場合にのみ必要です。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

一部の組織では、Azure AD を SAML IdP として使用し、Active Directory を Tableau Server のアイデンティティ ストアとして使用しています。この場合、通常、`username` は sAMAccountName の名前です。Azure AD 内の sAMAccountName 属性を識別して、`username` 属性にマップする方法については、マイクロソフトのドキュメントを参照してください。

## ステップ 4: Azure AD メタデータを Tableau Server に提供する

1. TSM の Web UI に戻り、\[構成\] > \[ユーザー ID とアクセス\] > \[認証方法\] タブに移動します。
2. SAML 設定画面のステップ 4 で、Azure AD からエクスポートした XML ファイルの場所を入力し、\[アップロード\] を選択します。
    
    ![](/tableau/current/ja-jp/server-linux/ja-jp/Img/saml_config_upload_idp_metadata_linux.png)
3. [サーバー全体の SAML の構成](https://help.tableau.com/current/server-linux/ja-jp/config_saml.htm)で指定されている残りの手順 (アサーションのマッチングとクライアント タイプ アクセスの指定) を完了します。変更を保存して適用します。
4. SAML を構成するのが今回が初めてではない場合、次のステップを実行してください。
    
    1. Tableau Server を停止し、TSM CLI を開いて、次のコマンドを実行します。
        
        `tsm configuration set -k wgserver.saml.sha256 -v true`
        
        `tsm authentication saml configure -a -1`
    2. 変更を適用します。
        
        `tsm pending-changes apply`
        
        保留中の変更にサーバーの再起動が必要な場合は、`pending-changes apply` コマンドの実行時に、再起動が行われることを知らせるメッセージが表示されます。このメッセージはサーバーが停止していても表示されますが、その場合には再起動は行われません。`--ignore-prompt` オプションを使用してメッセージが表示されないようにできますが、そのようにしても再起動に関する動作が変わることはありません。変更に再起動が必要ない場合は、メッセージなしで変更が適用されます。詳細については、[tsm pending-changes apply](https://help.tableau.com/current/server-linux/ja-jp/cli_pending-changes.htm#pending-changes-apply)を参照してください。

## Azure AD アプリ プロキシ

Tableau Server の手前で Azure AD アプリ プロキシを実行していて、SAML が有効になっている場合は、Azure AD アプリ プロキシに追加の設定が必要です。

Tableau Server は、SAML が有効になっている場合にのみ、1 つの URL からトラフィックを受け入れることができます。ただし、既定では、Azure AD アプリ プロキシは外部 URL と内部 URL を設定します。

これらの値の両方をカスタム ドメイン内の同じ URL に設定する必要があります。詳細については、Microsoft のドキュメント[「Azure AD アプリケーション プロキシでカスタム ドメインを構成する」](https://docs.microsoft.com/ja-jp/azure/active-directory/manage-apps/application-proxy-configure-custom-domain)を参照してください。

## トラブルシューティング

**Azure AD アプリ プロキシ**

場合によっては、ビューへのリンクは内部でレンダリングされますが、トラフィックが Azure AD アプリ プロキシを通過する場合は外部でのレンダリングに失敗します。この問題は、URL にナンバー記号 (#) があり、ユーザーがブラウザーでリンクにアクセスしている場合に発生します。Tableau Mobile アプリは、ポンド記号がある URL にアクセスできます。

**ユーザー セッションのタイムアウトが無視されています**

Tableau Server が SAML 用に構成されている場合、IdP の最大認証期間が Tableau の最大認証期間より大きい値に設定されているため、ユーザーがサインインするときにエラーが発生する可能性があります。この問題を解決するには、tsm configuration set のオプション `wgserver.saml.forceauthn` を使用することにより、Tableau が認証要求をリダイレクトするたびに、ユーザーの IdP セッションがまだアクティブであってもユーザーを再認証するよう IdP に要求することができます。

たとえば、Azure AD 設定 `maxInactiveTime` が Tableau　Server　の設定 `maxAuthenticationAge` よりも大きい場合、Tableau は認証要求を IdP にリダイレクトし、IdP はその後、ユーザーがすでに認証されているというアサーションを Tableau に送信します。しかし、ユーザーは Tableau Server の `maxAuthenticationAge` の範囲外で認証されているため、Tableau はユーザー認証を拒否します。このような場合は、次のいずれかを実行します。

- `wgserver.saml.forceauthn` オプションを有効にして、Tableau が認証要求をリダイレクトするたびにユーザーを再認証するよう IdP に要求します。詳細については、[wgserver.saml.forceauthn](https://help.tableau.com/current/server-linux/ja-jp/cli_configuration-set_tsm.htm#wgserver-saml-forceauthn)を参照してください。
- Tableau Server の `maxAuthenticationAge` の設定値を大きくします。詳細については、[tsm authentication](https://help.tableau.com/current/server-linux/ja-jp/cli_authentication_tsm.htm#tsm-authentication-saml-configure)タイプの “a, --max-auth-age <max-auth-age>” を参照してください。

**AppID の不一致**

vizportal.log ファイルを確認すると、_「対象のオーディエンスが受信者と一致しません_」というエラーが表示される場合があります。

この問題を解決するには、appID が送信された ID と一致していることを確認してください。Azure は、使用中のアプリでアプリケーション ID を使用するときに、appID に "SPN" を自動的に追加します。Tableau SAML 設定で、アプリケーション ID に "SPN:" プレフィックスを追加して値を変更することができます。

例: SPN:myazureappid1234