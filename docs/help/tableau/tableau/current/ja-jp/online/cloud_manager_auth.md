---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6ac90d17e2a90e7c1c20106845b476c4c5d505bee319be91931f373169f33129
title: Tableau Cloud Manager 認証
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/cloud_manager_auth.md
canonical_url: https://help.tableau.com/current/online/ja-jp/cloud_manager_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 155e6e33287da09e79d79c930cd3db4b561341e2eb1e87119f6f317779d1f243
description: Configure authentication types and MFA for cloud administrators signing in to Tableau Cloud Manager.
---
[メイン コンテンツに進む](#main-content)

# Tableau Cloud Manager 認証

認証とは、TCM Cloud 管理者が Tableau Cloud Manager (TCM) にサインインする方法、および初回サインイン後にアクセスする方法のオプションを指します。認証では、ユーザーの ID を検証します。

TCM は、複数のタイプの認証をサポートしています。これらは、**\[設定\]** ページで設定できます。このトピックで説明されている構成ステップは TCM に限定されるものであり、サイト管理者は別途サイト認証の構成を行う必要があります。

## サポートしている認証タイプ

Tableau Cloud Manager (TCM) は、次のタイプの認証をサポートしています。

- **SSO:** TCM で外部認証を有効にすると、外部の認証資格情報を使用してサインインするユーザーと、Tableau の認証資格情報を使用してサインインするユーザーを選択できます。TCM は MFA を使用した Tableau と外部のプロバイダーを組み合わせることができますが、各ユーザーはどちらかのタイプを使用するように設定する必要があります。ユーザー認証のオプションは \[ユーザー\] ページで設定できます。詳細については、[Tableau Cloud Manager でのユーザーの管理](https://help.tableau.com/current/online/ja-jp/cloud_manager_users.htm)を参照してください。
    
    - **Google:** 組織で Google アプリケーションを使用している場合、TCM で Google アカウントを使用することで、OpenID Connect (OIDC) による、MFA を使用したシングル サインオン (SSO) を有効にできます。Google 認証を有効にすると、ユーザーは Google のサインイン ページに誘導され、Google に保存されているユーザーの認証資格情報を入力するように求められます。
    - **OpenID Connect (OIDC):** 汎用 OIDC を使用して SSO を有効にすることができます。これを行うには、MFA を提供するサードパーティの ID プロバイダー (IdP) を使用し、IdP との信頼関係を構築するようにサイトを構成します。OIDC を有効にすると、ユーザーは IdP のサインイン ページに直接リダイレクトされ、そこで IdP に既に保存されている SSO 認証資格情報を入力します。**注:** TCM の OIDC 認証を有効にするには、Tableau Cloud とは別のセットアップとアプリの統合が必要です。
    - **Salesforce:** 組織で Salesforce を使用している場合、TCM で Salesforce アカウントを使用することで、OpenID Connect (OIDC) による、MFA を使用したシングル サインオン (SSO) を有効にできます。Salesforce 認証を有効にすると、ユーザーは Salesforce サインイン ページに誘導され、認証資格情報を入力するように求められます。この情報は、Salesforce で保存および管理されます。
    - **セキュリティ アサーション マークアップ言語 (SAML):** 別の方法として、SAML を使用して SSO を有効にすることもできます。これを行うには、MFA を提供するサードパーティの ID プロバイダー (IdP) を使用し、IdP との信頼関係を構築するようにサイトを構成します。SAML を有効にすると、ユーザーは IdP のサインイン ページに直接リダイレクトされ、そこで IdP に既に保存されている SSO 認証資格情報を入力します。**注:** TCM の SAML 認証を有効にするには、Tableau Cloud とは別のセットアップとアプリの統合が必要です。
- **MFA を使用した Tableau:** これは、組み込みの既定の認証タイプです。ユーザーの ID を認証するために、ユーザーは Tableau ID (TCM に保存されているユーザー名とパスワード) と、オーセンティケーター アプリやセキュリティ キーなどの MFA 検証方法を提供する必要があります。サポートしている MFA 方式の詳細については、[多要素認証 と Tableau Cloud](https://help.tableau.com/current/online/ja-jp/to_security_mfa.htm)を参照してください。

> [!IMPORTANT]
> 
> **重要:** 上記の認証要件に加えて、**MFA を使用した Tableau** の認証用に設定されている専用の Cloud 管理者アカウントを使用することをお勧めします。問題が発生した場合でも、**MFA を使用した Tableau** の専用アカウントがあれば、必ず TCM にアクセスできます。

## 認証要件

設定する認証タイプに関わらず、TCM にアクセスする際は多要素認証 (MFA) が既定かつ必須の認証方式です。MFA により、ユーザーは第一の認証資格情報に加えて追加の検証方法を提示することとなり、サインインのセキュリティが大幅に強化され、組織のデータが保護されます。

### MFA の実装

多要素認証 (MFA) は、複数のステップからなるサインイン プロセスであり、ユーザーがアカウントにアクセスするには、パスワードだけでなく他の認証情報も入力する必要があります。MFA は次の 2 つのうち、いずれかの方法で行うことができます。

- **シングル サインオン (SSO) と MFA (推奨される方式):** MFA 要件を満たすには、Google、OIDC、Saleasforce、または SAML の ID プロバイダー (IdP) を使用した MFA を有効にします。
- **MFA を使用した Tableau (代替の方式):** SSO IdP と直接連携していない場合は、1) Tableau に保存されている、MFA を使用した Tableau の認証資格情報と 2) 追加の認証方式の組み合わせを有効にすることで、Cloud 管理者は TCM にアクセスできるようになります。また、緊急時限定のバックアップ検証方式として、リカバリ コードを設定しておくことをお勧めします。詳細については、[多要素認証 と Tableau Cloud](https://help.tableau.com/current/online/ja-jp/to_security_mfa.htm)を参照してください。

### ステップ 1: Tableau Cloud Manager 認証を設定する

Tableau Cloud Manager (TCM) で認証を設定するには、次の手順に従います。

1. Tableau Cloud Manager に Cloud 管理者としてサインインします。
2. \[設定\] ページへ移動します。
3. \[認証タイプ\] で \[追加の認証方法を有効にする\] を選択します。
4. ドロップダウン メニューから、希望する認証タイプを選択します。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/tcm_auth_type.png)
5. \[変更を保存\] をクリックします。

### ステップ 2: Cloud 管理者に認証を割り当てる

TCM 認証を設定すると、\[ユーザー\] ページで Cloud 管理者に認証方法を割り当てることができます。その他のユーザーの詳細を変更する方法については、[Tableau Cloud Manager でのユーザーの管理](https://help.tableau.com/current/online/ja-jp/cloud_manager_users.htm)を参照してください。

認証を割り当てるには、次の手順に従います。

1. Tableau Cloud Manager に Cloud 管理者としてサインインします。
2. \[ユーザー\] ページに移動し、変更するユーザーを選択します。
    
    **注:** 一度に最大 50 人のユーザーを選択できます。50 人を超えるユーザーを変更するには、必要な変更を含む CSV ファイルをインポートします。ユーザーを一括変更する方法の詳細については、[ユーザーの一括インポート](https://help.tableau.com/current/online/ja-jp/cloud_manager_users.htm#bulk-import-users)を参照してください。
3. \[アクション\]、\[サイト メンバーシップ\] の順に選択します。
4. \[Tableau Cloud Manager 認証\] ドロップダウン メニューから認証方法を選択します。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/tcm_auth_admin.png)
    
    **注:** Tableau with MFA 以外の認証タイプが TCM 認証用に構成されている場合、TCM が新しい Tableau Cloud 管理者を追加するときは、既定以外の認証タイプを使用する既定が有効になります。これは、上図の \[サイト メンバーシップ\] ダイアログの \[Tableau Cloud Manager の認証\] ドロップダウンからいつでも変更できます。
5. \[保存\] をクリックします。

## MFA を使用した Tableau の管理

TCM Cloud 管理者は、MFA を使用した Tableau の検証方法を TCM で管理できるほか、テナント内の各サイトにおける他の Cloud 管理者やユーザーの MFA を使用した Tableau の検証方法ををリセットすることもできます。

### 検証方法の管理

\[マイ アカウント設定\] ページで、Tableau の多要素認証 (MFA) の検証方法を管理できます。\[MFA 検証方式の管理\] リンクをクリックすると、リカバリ コードの追加など、その他の検証方法を追加または削除できます。

**重要:** テナントからロックアウトされないようにするため、\[リカバリ コード\] オプションを登録することを強くお勧めします。リカバリ コードは緊急時にのみ使用する必要があります。

1. Tableau Cloud Manager に Cloud 管理者としてサインインします。
2. ページの右上で、プロファイルをクリックし、\[マイ アカウント設定\] を選択します。
3. \[アカウント\] で、\[MFA 検証方法の管理\] をクリックします。

![曲線の矢印は検証方法のリストを指しています。](/tableau/current/ja-jp/online/ja-jp/Img/mfa_manage_methods_tcm.png)

### 検証方法のリセット

Cloud 管理者は、テナント上の全サイトのユーザーに対する責任を負います。管理機能の一環として、テナント上の他の Cloud 管理者、サイト管理者、サイト ユーザーの MFA 検証方法をリセットできます。

ユーザーがテナントまたはサイトからロックアウトされている場合は、MFA を使用した Tableau の検証方法をリセットして、サイトまたはテナントへのアクセスを有効にします。次の表を確認して、次のステップを決定します。

<table style="width: 100%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">自分のロール</td>
                            <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">ターゲット ユーザー</td>
                            <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">ターゲット メンバーシップ</td>
                            <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">MFA をリセットできるか?</td>
                            <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">理由または次のステップ</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">TCM Cloud 管理者</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">TCM Cloud 管理者</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">同じテナント</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">はい</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">[TCM <span class="uicontrol">ユーザー]</span> ページから検証方法をリセットします。詳細については、以下の「<a href="#reset-mfa-users" class="xref">テナント上のユーザーの検証方法をリセットする</a>」を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">異なるテナント</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">いいえ</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">セキュリティ上の理由から、Cloud 管理者はマルチテナント ユーザーの検証方法をリセットすることはできません。詳細については、「<a href="#reset-mfa-multi-tenant-users" class="xref">複数のテナントのユーザーの検証方法のリセットについて</a>」を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">サイト管理者またはサイト ユーザー</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">単一または複数のサイト、同じテナント</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">はい</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>[TCM <span class="uicontrol">ユーザー]</span> ページから検証方法をリセットします。詳細については、以下の「<a href="#reset-mfa-users" class="xref">テナント上のユーザーの検証方法をリセットする</a>」を参照してください。</p>
                                <p><b>注:</b> Cloud 管理者でもあるサイトレベル ユーザーの検証方法をリセットする場合、このプロセスにより、そのユーザーが所属するサイトと TCM に対する MFA を使用した Tableau の検証方法がリセットされます。</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">複数のサイト、異なるテナント</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">いいえ</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">セキュリティ上の理由から、Cloud 管理者はマルチテナント ユーザーの検証方法をリセットすることはできません。詳細については、「<a href="#reset-mfa-multi-tenant-users" class="xref">複数のテナントのユーザーの検証方法のリセットについて</a>」を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">テナント上の TCM Cloud 管理者のみ</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">自分</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">単一のテナント</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">いいえ</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Tableau サポートに連絡してください。Tableau サポートに連絡する際は、ナレッジ記事「<a href="https://help.salesforce.com/s/articleView?id=000393090&amp;type=1" target="_blank">Salesforce ヘルプでケースを作成する方法</a>」で説明されている手順に従ってください。</td>
                        </tr>
                    </tbody>
                </table>

#### テナント上のユーザーの検証方法をリセットする

TCM の \[ユーザー\] ページから、MFA を使用した Tableau の検証方法をリセットすることで、Cloud 管理者、サイト管理者、またはサイト ユーザーが TCM やテナント上のサイトへのアクセスを回復できるようになります。

1. Tableau Cloud Manager に Cloud 管理者としてサインインします。
2. \[ユーザー\] ページに移動し、TCM またはサイトへのアクセスを回復する必要があるユーザーを選択します。
3. \[アクション\] メニューから \[Reset MFA Verifiers (MFA 検証のリセット)\] を選択します。
4. \[Reset MFA Verifiers (MFA 検証のリセット)\] ダイアログ ボックスで、\[Reset MFA Verifiers (MFA 検証のリセット)\] ボタンをクリックします。
    
    **注:**
    
    - 検証方法をリセットするオプションは、次の_いずれかの条件_に該当する場合のみに使用可能であることに留意してください。
        
        - ユーザーが、同じ TCM テナントの 1 つまたは複数のサイトに属している。
        - Cloud 管理者が、1 つの TCM テナントのみに属している。
    - Cloud 管理者でもあるサイトレベル ユーザーの検証方法をリセットする場合、このプロセスにより、そのユーザーが所属するサイトと TCM の、MFA を使用した Tableau の検証方法がリセットされます。

#### 複数のテナントのユーザーの検証方法のリセットについて

セキュリティのベスト プラクティスとして、複数のテナントに属する管理者、または複数のテナントにまたがるサイトに属するユーザーについては、Tableau サポートに連絡し、MFA を使用した Tableau の検証方法をリセットする必要があります。

Tableau サポートに連絡する際は、ナレッジ記事「[Salesforce ヘルプでケースを作成する方法](https://help.salesforce.com/s/articleView?id=000393090&type=1)」で説明されている手順に従ってください。

## Tableau Cloud サイトの認証を設定する

サイト認証は、サイト管理者のみがサイト レベルで直接設定できます。Cloud 管理者である場合は、認証設定を変更するには、サイト管理者の権限も必要です。

サイト認証を変更するには、次の手順に従います。

1. Tableau Cloud Manager に Cloud 管理者としてサインインします。
2. \[サイト\] ページに移動します。
3. 変更するサイトの横の省略アイコン (**...**) をクリックします。
4. \[アクション\] メニューで \[認証タイプ\] を選択し、サイトの認証設定にリダイレクトします。サイト管理者としてサイト認証を構成する方法の詳細については、「[認証](https://help.tableau.com/current/online/ja-jp/security_auth.htm)」を参照してください。

サイト管理者でない場合は、必要なロールの割り当て方法に関するダイアログが表示されます。サイト認証の構成を進めるには、サイト管理者 Explorer またはサイト管理者 Creator のロールを持つサイト管理者である必要があります。

![](/tableau/current/ja-jp/online/ja-jp/Img/tcm_auth_site_permission.png)

### サイト ユーザーにユーザー認証を割り当てる

Cloud 管理者は、サイト認証を直接設定することはできません。ただし、サイトで複数の認証方法が設定されている場合は、Tableau Cloud Manager の \[ユーザー\] ページで、サイトに対するユーザーの認証を変更できます。詳細については、[ユーザーのサイト メンバーシップの管理](https://help.tableau.com/current/online/ja-jp/cloud_manager_users.htm#manage-site-membership)を参照してください。