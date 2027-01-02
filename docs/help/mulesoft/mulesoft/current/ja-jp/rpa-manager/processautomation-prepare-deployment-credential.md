---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9694f0646746db7bdd6c4bbc843dbab0b26b0072a60485865255536fe2de375f
title: ログイン情報の管理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-manager/processautomation-prepare-deployment-credential.md
canonical_url: https://docs.mulesoft.com/jp/rpa-manager/processautomation-prepare-deployment-credential
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ef7f45956870a0a0338e2d02674045b2f7f9398c37d03d7184ce50acb3c9f19f
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
# ログイン情報の管理

このトピックは ​[Anypoint Platform インテグレーション](https://docs.mulesoft.com/rpa-home/anypoint-migration-overview)​の影響を受けます。

ログイン情報には、外部アプリケーションや Web サービスにログインするためのデータが保存されます。ボットは、ログイン情報を使用して、プロセスの実行中にアプリケーションにログインできます。パスワードは暗号化されます。アフィリエイトユーザーのみがログイン情報を表示、編集、使用できます。

次の種別のログイン情報を作成できます。

- **AWS ログイン情報**
    
    Amazon Web Services にアクセスして、RPA Builder の ​[Document Processing with AWS](https://docs.mulesoft.com/rpa-builder/latest/toolbox-aws-document-processing)​ アクションステップで使用します。
- **接続アプリケーションのログイン情報**
    
    MuleSoft Intelligent Document Processing (IDP) にアクセスするには、RPA Builder の ​[MuleSoft IDP](https://docs.mulesoft.com/rpa-builder/latest/toolbox-mulesoft-idp)​ アクションステップを使用します。
- **Google API Service Account Credentials (Google API サービスアカウントのログイン情報)**
    
    Google API にアクセスするには、​[Google Drive operation](https://docs.mulesoft.com/rpa-builder/latest/toolbox-google-drive-operations)​ アクションステップを使用します。
- **OAuth ログイン情報**
    
    Microsoft Outlook および Gmail のメールアプリケーションにアクセスするには、RPA Builder の ​[Mail Session (OAuth)](https://docs.mulesoft.com/rpa-builder/latest/toolbox-mail-operations-mail-session-oauth)​ アクションステップを使用します。
- **User Account Credentials (ユーザーアカウントのログイン情報)**
    
    その他のすべての種類のアプリケーションにアクセスします。

ログイン情報にはわかりやすい名前を付けて、適切なコンテキストでのみ使用してください。たとえば、​`Nina`​ という名前の従業員が ​`Letters`​ と ​`Numbers`​ という 2 つのアプリケーションのアカウントを持っているとします。この場合は、2 つのログイン情報 (​`nina_account_letters`​ と ​`nina_account_numbers`​) を作成するか、または名前に両方のアプリケーションを入れた 1 つのログイン情報 (​`nina_accounts_letters_numbers`​) を作成します。

アフィリエイトプロセスチームメンバーは、グローバルログイン情報を自動化のアクティビティパラメーターにリンクできます。

- [テスト設定のリンク可能なアクティビティパラメーター](https://docs.mulesoft.com/jp/rpa-manager/processautomation-deploy#test-configuration-link-globals)
- [本番設定のリンク可能なアクティビティパラメーター](https://docs.mulesoft.com/jp/rpa-manager/processautomation-deploy#production-configuration-link-globals)

ログイン情報を編集または削除すると、そのログイン情報を使用するすべての設定に影響します。

ログイン情報を変更または削除する前に、使用状況を確認してください。

## [](#始める前に)始める前に

- 組織のアクセス管理の管理者に必要な権限を割り当ててもらうよう依頼してください。
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">アクション</th>
<th class="tableblock halign-left valign-top">RPA Permission (RPA 権限)</th>
<th class="tableblock halign-left valign-top">非推奨の RPA 権限</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[プロセスの自動化]</strong>​ モジュールを開く。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Automations Designer (RPA 自動化デザイナー)、RPA Automations Contributor (RPA 自動化コントリビュータ)、RPA Automations Manager (RPA 自動化マネージャー)、RPA Administrator (RPA 管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Process Automation Open (プロセス自動化のオープン)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">テストフェーズで使用するグローバル変数とログイン情報を作成および変更します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Automations Contributor (RPA 自動化コントリビュータ)、RPA Automations Manager (RPA 自動化マネージャー)、RPA Administrator (RPA 管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global Variables Create for Test phase (テストフェーズでのグローバル変数の作成)、Global Variables Edit for Test phase (テストフェーズでのグローバル変数の編集)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">本番フェーズで使用するグローバル変数とログイン情報を作成および変更します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Automations Contributor (RPA 自動化コントリビュータ)、RPA Automations Manager (RPA 自動化マネージャー)、RPA Administrator (RPA 管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global Variables Create for Production phase (本番フェーズでのグローバル変数の作成)、Global Variables Edit for Production phase (本番フェーズでのグローバル変数の編集)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">グローバル変数とログイン情報を削除します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Automations Manager (RPA 自動化マネージャー)、RPA Administrator (RPA 管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Global Variables Delete (グローバル変数の削除)</p></td>
</tr>
</tbody>
</table>
- Amazon Web Services (AWS) アカウントへのアクセス権を持っていて、RPA Builder の ​[Document Processing with AWS](https://docs.mulesoft.com/rpa-builder/latest/toolbox-aws-document-processing)​ アクションステップの AWS ログイン情報を作成する場合は、 [AWS CLI の基本設定を定義します](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-quickstart.html)​。
- Microsoft Azure アカウントへのアクセス権を持っていて、RPA Builder の ​[Mail Session (Outlook with OAuth)](https://docs.mulesoft.com/rpa-builder/latest/toolbox-mail-operations-mail-session-oauth)​ アクションステップの OAuth ログイン情報を作成する場合は、次の手順を実行します。
    
    1. [Outlook のアプリケーションを作成します。](https://learn.microsoft.com/en-us/azure/active-directory/develop/quickstart-register-app)
    2. [OAuth を使用して EWS アプリケーションを認証します。](https://learn.microsoft.com/en-us/exchange/client-developer/exchange-web-services/how-to-authenticate-an-ews-application-by-using-oauth)
    3. [OAuth を使用して IMAP、POP、または SMTP 接続を認証します。](https://learn.microsoft.com/en-us/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth)
- Google API サービスアカウントのログイン情報を自動入力するには、Google Cloud コンソールの管理者からログイン情報 JSON ファイルを入手します。
    
    Google Cloud コンソールにアクセスできる場合は、 [「サービスアカウントのログイン情報を作成する」](https://developers.google.com/workspace/guides/create-credentials#create_credentials_for_a_service_account)​の手順に従って、Google Cloud サービスアカウントのログイン情報を入手します。
- RPA Builder を使用して ​[OAuth ログイン情報の更新トークンを生成](https://docs.mulesoft.com/rpa-builder/latest/toolbox-variable-handling-credentials-for-oauth#generating-an-oauth-refresh-token)​する場合は、​`「Builder Usage (Builder の使用)」`​権限を割り当ててもらうようにシステム管理者に要求します。

## [](#ログイン情報を作成する)ログイン情報を作成する

プロセスの実行時にボットが外部アプリケーションにログインするためのログイン情報を作成します。

ログイン情報を作成する手順は、次のとおりです。

1. **\[プロセスの自動化\]**​ モジュールの ​**\[ログイン情報プール\]**​ ビューを開きます。
2. **\[作成\]**​ をクリックします。
3. ​**\[新規ログイン情報を作成\]**​ フォームに入力します。
    
    - ​**ユーザーアフィリエーション**
        
        ログイン情報を表示、編集、使用できるユーザーを選択します。ログイン情報を表示、編集、使用できるように、自分自身を追加してください。
    - **ユーザーグループアフィリエーション**
        
        メンバーがログイン情報を表示、編集、使用できるユーザーグループを選択します。
        
        Anypoint アカウントを使用して RPA Manager にログインすると、ユーザーグループがチームに置き換えられます。
    - **フェーズアフィリエーション**
        
        ログイン情報をデプロイできるフェーズ。ログイン情報を作成または変更する場合は、権限によってユーザーが選択できるフェーズが決定されます。
        
        - **テスト**
            
            ログイン情報をテストフェーズにデプロイできます。
        - **本番**
            
            ログイン情報を本番フェーズにデプロイできます。
    - **種別**
        
        ログイン情報が使用できる場所を決定するグローバルログイン情報の種別。RPA Builder で定義されている元の値には、型が定義されています。次のいずれかの種別を選択します。
        
        - **AWS ログイン情報**
            
            このログイン情報は、Amazon Web Services にアクセスするために使用します。クライアント ID、クライアントシークレット、リージョンを入力します。セッショントークンは任意です。
        - **接続アプリケーションのログイン情報**
            
            このログイン情報を RPA Builder のアクションステップで使用して、MuleSoft Intelligent Document Processing (IDP) にアクセスします。
            
            - **クライアント ID**
                
                IDP を呼び出すために設定された接続アプリケーションのクライアント ID。
            - **クライアントシークレット**
                
                IDP を呼び出すために設定された接続アプリケーションのクライアントシークレット。
        - **Google API Service Account Credentials (Google API サービスアカウントのログイン情報)**
            
            このログイン情報を ​[Google Drive operation](https://docs.mulesoft.com/rpa-builder/latest/toolbox-google-drive-operations)​ アクションステップで使用して、Google API にアクセスします。
            
            **\[JSON から自動入力\]**​ をクリックして、Google Cloud コンソールの管理者から提供されたログイン情報 JSON ファイルから認証データをインポートします。JSON ファイルには、すべてのプロパティが含まれている必要があります。
        - **OAuth ログイン情報**
            
            このログイン情報を使用して、Microsoft Outlook または Google Gmail のメールアプリケーションにアクセスします。
            
            <table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content"><strong>OAuth ログイン情報</strong>​の現在のバージョンでは、​<strong>OAuth 認証エンドポイント</strong>​と ​<strong>OAuth トークンエンドポイント</strong>​が ​<strong>OAuth ホスト</strong>​の代わりになります。プロセスでアクティビティパラメーターが交換されているかを確認し、新しい認証情報を作成してリンクします。</td></tr></tbody></table>
            
            - **OAuth ホスト**
                
                ログイン情報の取得に使用されるホストアドレス。Outlook サービスのデフォルトアドレスは ​`[https://login.microsoftonline.com/common/oauth2/v2.0/](https://login.microsoftonline.com/common/oauth2/v2.0/)`​ です。顧客がセルフホストサービスを使用している場合には、このアドレスが変わる場合もあります。
            - **OAuth 認証エンドポイント**
                
                OAuth 認証エンドポイントの URL。選択したプロバイダーにより、デフォルト値は以下のようになります。
                
                - **Outlook**​: `https://login.microsoftonline.com/common/oauth2/v2.0/authorize`
                - **Google**​: `https://accounts.google.com/o/oauth2/v2/auth`
            - **OAuth トークンエンドポイント**
                
                OAuth 更新トークンプロセスの URL。選択したプロバイダーにより、デフォルト値は以下のようになります。
                
                - **Outlook**​: `https://login.microsoftonline.com/common/oauth2/v2.0/token`
                - **Google**​: `https://www.googleapis.com/oauth2/v4/token`
            - **クライアント ID**
                
                OAuth Host で認証するには、自分のスペースで Azure アプリケーションを定義します。この Azure アプリケーションには OAuth Host スペース全体で一意の ID が割り当てられており、ユーザーはこの ID を使用して、この Azure アプリケーションへのアクセス権を自分のアカウントに付与したり、アクセス権を取り消したりできます。
                
                この Azure アプリケーションを Outlook 用に作成する方法については、 [「クイックスタート: Register an application with the Microsoft identity platform (Microsoft ID プラットフォームでのアプリケーションの登録)」](https://learn.microsoft.com/en-us/azure/active-directory/develop/quickstart-register-app)​を参照してください。
            - **クライアントシークレット**
                
                このシークレットにより、RPA Manager は OAuth Host ホストに対して、登録されている Azure アプリケーションの代理としてユーザーアカウントにアクセスする権限を持っていることを証明できます。このシークレットがなければ認証はできません。
            - **リダイレクト URI**
                
                ユーザーが認証試行を完了した後に OAuth ホストがリダイレクトされる URI。このリダイレクト URI は Azure アプリケーションに登録されている必要があります。OAuth Host は、入力されたリダイレクト URI が登録されている URI のいずれかと一致した場合にのみ認証を許可します。
            - **スコープ**
                
                スコープは、自分のアカウントに付与する Azure アプリケーションに対する権限を定義します。付与するスコープを空白スペースで区切って指定します (例: `offline_access [https://outlook.office.com/IMAP.AccessAsUser.All](https://outlook.office.com/IMAP.AccessAsUser.All))`​。
                
                スコープ項目を空白にすると、RPA Manager はデフォルトで次のスコープを付与します。
                
                - `offline_access`
                    
                    (​**必須**​) 更新トークンによるアクセスを有効化します。更新トークンにより、毎回のユーザーインタラクションを省略して、メールサービスに繰り返しログインできます。
                - `[https://outlook.office.com/IMAP.AccessAsUser.All](https://outlook.office.com/IMAP.AccessAsUser.All)`
                    
                    (IMAP を使用する場合は​**必須**​) Outlook IMAP サーバーからメールを読み取ったり、移動したりできます。
                - `[https://outlook.office.com/POP.AccessAsUser.All](https://outlook.office.com/POP.AccessAsUser.All)`
                    
                    (POP3 を使用する場合は​**必須**​) Outlook POP3 サーバーからメールを読み取ることができます。
                - `[https://outlook.office.com/SMTP.Send](https://outlook.office.com/SMTP.Send)`
                    
                    (SMTP を使用する場合は​**必須**​) Outlook SMTP サーバーからメールを送信できます。
                - `openid email`
                    
                    RPA Manager が Azure アプリケーションにログインするためのメールアカウントを自動的に検出できるようにします。このスコープを省略した場合は、RPA Builder でメールアカウントを指定する必要があります。
            - **メールアドレス**
                
                Outlook にアクセスするためのメールアドレスを指定します。
            - **更新トークン**
                
                認証プロパティで生成される更新トークンを指定します。
                
                [RPA Builder で OAuth 更新トークンを生成する](https://docs.mulesoft.com/rpa-builder/latest/toolbox-variable-handling-credentials-for-oauth#generating-an-oauth-refresh-token)​方法について確認してください。
        - **ユーザーアカウントログイン情報**
            
            このログイン情報は、他のすべての種別のアプリケーションにアクセスするために使用します。ユーザー名とパスワードを入力します。
4. **\[OK\]**​ をクリックします。

## [](#ログイン情報を使用状況を確認する)ログイン情報を使用状況を確認する

ログイン情報を編集する前に、その使用状況を確認して、不注意による副次的影響を回避します。ログイン情報の使用状況を確認できるのは、そのログイン情報の​[アフィリエイトユーザー](#form-create-credential-useraffiliation)​に属している場合のみです。

ログイン情報を使用状況を確認する手順は、次のとおりです。

1. **\[プロセスの自動化\]**​ モジュールの ​**\[ログイン情報プール\]**​ ビューを開きます。
2. 確認するログイン情報の行で ​**\[使用状況\]**​ (​![双眼鏡の記号](/mulesoft/current/ja-jp/rpa-manager/_images/usage-icon.png)​) をクリックします。

テーブルのあるウィンドウには、ログイン情報を使用している設定が表示されます。

## [](#ログイン情報を編集する)ログイン情報を編集する

ログイン情報を編集してデータを変更します。ログイン情報の種別は変更できません。ログイン情報を編集できるのは、そのログイン情報の​[アフィリエイトユーザー](#form-create-credential-useraffiliation)​に属している場合のみです。

不注意による副次的影響を回避するために、まずログイン情報の使用状況を確認します。

1. **\[プロセスの自動化\]**​ モジュールの ​**\[ログイン情報プール\]**​ ビューを開きます。
2. 編集するログイン情報の行で ​**\[編集\]**​ (​![紙とペンの記号](/mulesoft/current/ja-jp/rpa-manager/_images/edit-icon.png)​) をクリックします。
3. **\[ログイン情報を編集\]**​ フォームのデータを変更します。
    
    プロパティの説明については、​[**「ログイン情報を作成する」**](#form-create-credential)​を参照してください。
4. **\[保存\]**​ をクリックします。

ログイン情報は、使用されている場所であればどこでも変更できます。

## [](#ログイン情報を削除する)ログイン情報を削除する

不要になったログイン情報を削除します。設定でリンクされているログイン情報を削除することはできません。ログイン情報を削除できるのは、そのログイン情報の​[アフィリエイトユーザー](#form-create-credential-useraffiliation)​に属している場合のみです。

ログイン情報を削除する手順は、次のとおりです。

1. **\[プロセスの自動化\]**​ モジュールの ​**\[ログイン情報プール\]**​ ビューを開きます。
2. 削除するログイン情報の行で ​**\[削除\]**​ (​![ごみ箱の記号](/mulesoft/current/ja-jp/rpa-manager/_images/delete-icon.png)​) をクリックします。
3. 削除を確定します。

## [](#関連情報)関連情報

- [RPA Builder: アクティビティパラメーター](https://docs.mulesoft.com/rpa-builder/latest/toolbox-variable-handling-activity-parameters)
- [テスト設定のリンク可能なアクティビティパラメーター](https://docs.mulesoft.com/jp/rpa-manager/processautomation-deploy#test-configuration-link-globals)
- [本番設定のリンク可能なアクティビティパラメーター](https://docs.mulesoft.com/jp/rpa-manager/processautomation-deploy#production-configuration-link-globals)
- [呼び出し可能な設定のリンク可能なアクティビティパラメーター](https://docs.mulesoft.com/jp/rpa-manager/processautomation-deploy#invocable-configuration-link-globals)
- [ユーザーロールと権限](https://docs.mulesoft.com/rpa-home/automation-userrolesandpermissions)
- [ユーザーグループの設定](https://docs.mulesoft.com/jp/rpa-manager/usermanagement-assemble)