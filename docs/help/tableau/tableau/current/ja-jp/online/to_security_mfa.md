---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3317b6a30d84fc76b6656de4095351147385335770a5860153cb1101614a02c9
title: 多要素認証 と Tableau Cloud
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/to_security_mfa.md
canonical_url: https://help.tableau.com/current/online/ja-jp/to_security_mfa.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 215d7f0f72a20d72cdb0d20609ac39aadcde8450fd060b7bef448bfb7909b45d
description: Configure multi-factor authentication (MFA) for Tableau Cloud.
---
[メイン コンテンツに進む](#main-content)

# 多要素認証 と Tableau Cloud

[より広範な Salesforce エコシステムの一環として](https://help.salesforce.com/apex/HTViewSolution?urlname=Salesforce-Multi-Factor-Authentication-FAQ)、サイト所有者であるお客様には、お客様とお客様のユーザーのために、アカウントをセキュリティで保護するしくみを設定していただく必要があります。アカウントをセキュリティで保護する方法は、お客様の組織で利用できるテクノロジーによって異なります。MFA 認証は、2022 年 2 月 1 日以降 Tableau Cloud の必須要件になりました。MFA は、サインイン セキュリティを強化し、セキュリティの脅威から組織とそのデータを保護する効果的なツールです。詳細については、Salesforce ヘルプの「[Salesforce 多要素認証に関する FAQ](https://help.salesforce.com/apex/HTViewSolution?urlname=Salesforce-Multi-Factor-Authentication-FAQ)」 を参照してください。

多要素認証 (MFA) の要件は、シングル サインオン (SSO) を提供する ID プロバイダー (IdP) を使用することでを満たすことができます。IdP と直接連携しない場合は、多要素認証を備えた Tableau の機能により、Tableau 認証で MFA を有効にできます。

**重要:** 多要素認証を備えた Tableau を使用する場合は、このトピック全体、とくに「[ロックアウトされた後にサイトへのアクセスを回復](#mfa_lockedout)」を確認してください。

## ユーザー アカウントと多要素認証

多要素認証 (MFA) はセキュアなアカウント認証方式であり、ユーザーは本人であることを証明するために、Tableau Cloud にサインインするときに 2 つ以上の情報 (認証要素) を提示する必要があります。最初の要素は、ユーザーが知る固有の情報であるユーザー名とパスワードです。別の要素は、オーセンティケーター アプリ、セキュリティ キー、組み込みのオーセンティケーターなど、ユーザーが所有する検証手段です。

ユーザーが Tableau Cloud にサインインするときに複数の認証要素を要求することで、フィッシング攻撃やアカウントの乗っ取りなどの一般的な脅威が成功しにくくなります。MFA は、サインイン セキュリティを強化し、セキュリティの脅威から組織とそのデータを保護する効果的なツールです。

> **推奨方式 - SSO で MFA を使用:** 現在組織で SSO IdP を使用して MFA によるセキュリティ強化を実施している場合は、引き続きこれを使用します。そうでない場合は、MFA 要件を満たすために、SSO を使用するようにサイトを構成し、SSO IdP で MFA を有効にしてください。サイトのユーザーを Google、Salesforce、SAML プロバイダーなどで認証するように構成することが可能です。
> 
> **代替方式 - Tableau で MFA を使用:** SSO IdP と直接連携していない場合、または TableauID を使用している場合は、Tableau 認証で MFA を有効にすることで MFA 要件を満たすことができます。この機能により、サイトへの認証を成功させる前に、検証手段を使用する手順を追加することが可能になります。
> 
> 多要素認証を備えた Tableau は、次の検証方法をサポートします。
> 
> - Salesforce オーセンティケーター アプリ
> - サードパーティーの時間ベースのワンタイム パスコード (TOTP) を生成するオーセンティケーター アプリ (Goolge Authenticator、Microsoft Authenticator、Authy など)
> - Yubico YubiKey や Google Titan セキュリティ キー などの WebAuthn または U2F をサポートするセキュリティ キー
> - Touch ID、Face ID、Windows Hello などのビルトイン認証システム
> - リカバリ コード (バックアップとしてのみ)
> 
> **重要:** Tableau Desktop、Tableau Prep Builder、Tableau Bridge、および Tableau Content Migration Tool から Tableau Cloud への認証を行う場合、WebAuthn または U2F をサポートするセキュリティ キーやと組み込みのオーセンティケーターは使用できません。これらの検証方法のいずれかが登録されている場合、お客様 (およびお客様のユーザー) は、Tableau Cloud の \[アカウント設定\] ページから追加の検証方法を登録できます。
> 
> サポートしている検証方法を比較し、使用要件を確認するには、Salesforce ヘルプのトピック「[多要素認証の検証方法](https://help.salesforce.com/articleView?id=sf.mfa_supported_verification_methods.htm)」を参照してください。

## Tableau 認証での MFA の有効化

組織が SSO IdP と直接連携していない場合は、既定の多要素認証を備えた Tableau で MFA 要件を満たすことができます。詳細については、[多要素認証と Tableau Cloud について](https://help.tableau.com/current/online/ja-jp/security_auth.htm#mfa_requirement)を参照してください。

多要素認証を備えた Tableau を必要とするようにサイトをまだ更新していない場合は、次の手順に従って多要素認証を有効にします。YouTube のビデオ「[Multi-Factor Authentication Enforcement | Tableau Cloud](https://www.youtube.com/watch?v=U8909ayNKjI)」で、このプロセスの概要を確認することもできます。

1. サイト管理者の認証資格情報を使用して Tableau Cloud にサインインし、\[ユーザー\] ページに移動します。
2. 一覧表示されている最初のユーザーの横で、次の手順を実行します。
    
    1. \[アクション\] メニューをクリックし、\[認証\] を選択してから、\[多要素認証を備えた Tableau\] を選択します。
        
        ![多要素認証の有無にかかわらずユーザーを認証するためのオプションを含むダイアログ ボックス。](/tableau/current/ja-jp/online/ja-jp/Img/mfa_option_new_sites.png)
    2. 変更を保存するには、\[更新\] をクリックします。
3. 一覧表示されているユーザー (サイト管理者を含む) ごとにステップ 2 を繰り返します。

ユーザーが Tableau のユーザー名とパスワードを使って Tableau Cloud にサインインすると、サポートされている検証方法を選択するように促されます。検証方法を登録および管理するためのユーザー プロセスの詳細については、「[多要素認証の登録](https://help.tableau.com/current/online/ja-jp/to_signin.htm#mfa_register_user)」を参照してください。

Tableau Bridge、tabcmd 2.0、Tableau REST API の MFA サインイン エクスペリエンスの概要については、YouTube のビデオ「[Multi-Factor Authentication: Post Enforcement | Tableau Cloud](https://www.youtube.com/watch?v=8qMMEQZgMLM)」を参照してください。

### サイト管理者アカウントに対する MFA のベスト プラクティス

ユーザーに対して MFA を使用した Tableau を有効にする場合、サイト管理者アカウントについては次のベストプラクティスに従うことををお勧めします。

- **最低 2 つの検証方法を登録:** 各サイト管理者のアカウントに対して、少なくとも 2 つの検証方法を登録し、サイトからロックアウトされるリスクを軽減します。たとえば、第一の検証方法を登録した後、\[リカバリ コード\] オプションを追加して、バックアップとして一連のリカバリ コードを生成することをお勧めします。
- **ユーザーと MFA を管理するサイト管理者アカウントを少なくとも 1 つ指定:** ユーザーと MFA の設定を管理する権限を、少なくとも 1 つのサイト管理者レベルのアカウント (サイト管理者 Creator またはサイト管理者 Explorer) に設定します。この冗長性により、別の管理者がサイトからロックアウトされても、管理アクセスの遅れを防ぐことができます。

### 検証方法の管理

ユーザーは、自分の \[マイ アカウント設定\] ページで検証方法を管理できます。\[MFA 検証方式の管理\] リンクをクリックすると、リカバリ コードの追加など、その他の検証方法を追加または削除できます。

![曲線の矢印は検証方法のリストを指しています。](/tableau/current/ja-jp/online/ja-jp/Img/mfa_manage_methods.png)

### リカバリ コードについて - 緊急時のみ

ロックアウトが発生するリスクを軽減するため、ユーザーは MFA に登録した後、バックアップとしてリカバリ コード オプションを追加することをお勧めします。通常の MFA 検証方法にアクセスできない場合は、緊急時にのみ使用するリカバリ コードを用いて、Tableau Cloud にサインインできます。\[リカバリ コード\] オプションを追加すると、Tableau Cloud へのサインインに使用できる 10 個の使い捨てコードのリストが生成されます。

**重要:** 

- \[リカバリ コード\] オプションを追加した後はコードの一覧にアクセスできなくなるため、緊急時に使用できるように、これらのコードをすぐにコピーして安全な場所に保管しておいてください。
- リカバリ コードは主要な検証方法として使用されることを目的としていないため、**バックアップ**でのみ使用するようにしてください。リカバリ コードは、通常の MFA 検証方法にアクセスできない場合にのみ、緊急用として使用してください。

### ロックアウトされた後にサイトへのアクセスを回復

**重要:** サイトからロックアウトされないように、\[リカバリ コード\] オプションを登録することを強くお勧めします。リカバリ コードは緊急時にのみ使用する必要があります。

通常の検証方法をすべて失ってしまった場合は、MFA 検証方法をリセットして、サイトへのアクセスを回復する必要があります。MFA 検証方法をリセットするプロセスは、ロールのタイプと、1 つ以上のサイトに属しているかどうかによって異なります。次の表を確認して、次のステップを決定します。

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
                            <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">ターゲット サイトのメンバーシップ</td>
                            <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">MFA をリセットできるか?</td>
                            <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">理由または次のステップ</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td rowspan="3" class="TableStyle-Basic-Border-BodyE-Column1-Body1">サイト管理者</td>
                            <td rowspan="3" class="TableStyle-Basic-Border-BodyE-Column1-Body1">サイト管理者またはサイト ユーザー</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">単一のサイト</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">はい</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">[ユーザー]</span> ページから検証方法をリセットします。詳細については、後述の「<a href="#reset_verifiers" class="xref">検証方法のリセット</a>」を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">複数のサイト、同じテナント</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">いいえ</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">サイト管理者は、マルチサイト ユーザーの MFA 検証方法をリセットできません。マルチサイト ユーザーの検証方法をリセットできるのは、TCM Cloud 管理者のみです。詳しくは、「<a href="https://help.tableau.com/current/online/ja-jp/cloud_manager_auth.htm#reset_mfa" class="xref">検証方法のリセット</a>」をご覧ください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">複数のサイト、異なるテナント</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">いいえ</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">セキュリティ上の理由から、サイト管理者または TCM Cloud 管理者は、複数のテナントのユーザーの検証方法をリセットすることはできません。詳細については、以下の「<a href="#reset_verifiers_multi_tenant" class="xref">複数のテナントのユーザーの検証方法のリセットについて</a>」を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">サイト上のサイト管理者のみ</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">自分</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">単一のサイト</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">いいえ</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Tableau アカウント マネージャーにお問い合わせください。詳細については、以下の「<a href="#reset_verifiers_only_admin" class="xref">唯一のサイト管理者としてサイトへのアクセスを回復する</a>」を参照してください。</td>
                        </tr>
                    </tbody>
                </table>

#### 検証方法のリセット

サイトへのアクセスを有効にするには、Tableau Cloud の \[ユーザー\] ページから Tableau での MFA 検証方法をリセットします。

**重要:** セキュリティ上の理由から、サイト管理者がリセットできるのは、単一のサイトに属するユーザーの MFA 検証方法のみです。ただし、サイト管理者かつ Cloud 管理者である場合は、Tableau Cloud Manager (TCM) を使用して、複数のサイトのユーザーの[検証方法をリセット](https://help.tableau.com/current/online/ja-jp/cloud_manager_auth.htm#reset_mfa)できます。いずれかの要件を満たしていない場合は、Tableau サポートに連絡して、ユーザーの MFA 検証方法をリセットするためのサポート ケースを提出してください。詳細については、ナレッジ記事の「[Salesforce ヘルプでケースを作成する方法](https://help.salesforce.com/s/articleView?id=000393090&type=1)」を参照してください。

1. サイト管理者として Tableau Cloud にサインインします。
2. \[ユーザー\] ページに移動し、サイトへのアクセスを回復する必要があるユーザーを選択します。
3. \[アクション\] メニューをクリックし、\[MFA 検証のリセット\] を選択します。
4. ユーザー プロフィール ページで、\[設定\] タブをクリックし、\[Reset MFA Verifiers (MFA 検証者のリセット)\] ボタンをクリックします。  
    **注:** \[Reset MFA Verifiers (MFA 検証のリセット)\] ボタンを表示するには、ユーザーの認証方法を \[多要素認証を備えた Tableau\] に設定する必要があります。
5. MFA 検証方法をリセットしたら、ユーザーに連絡し、「[多要素認証の登録](https://help.tableau.com/current/online/ja-jp/to_signin.htm#mfa_register_user)」で説明されている手順に従って MFA に登録し直すように依頼します。

**注:** 複数のサイトのユーザーまたは Tableau Cloud Manager (TCM) ユーザーの 検証方法をリセットするには、「[検証方法のリセット](https://help.tableau.com/current/online/ja-jp/cloud_manager_auth.htm#reset_mfa)」の Cloud 管理者のロールを参照してください。

#### 唯一のサイト管理者としてサイトへのアクセスを回復する

ユーザーが唯一のサイト管理者であり、かつ Tableau 通常使用している MFA 検証方法をすべて失ってしまった場合は、Tableau アカウント管理者に連絡する必要があります。

Tableau Cloud へのアクセスを回復するには、Tableau で自分のアイデンティティを手動で確認してから、検証方法をリセットする必要があります。アカウントのリカバリ プロセスをスムーズに行うために、次の点に注意してください。

- Tableau は、([Tableau.com](http://tableau.com/ja-jp/) 上の) TableauID プロファイルの情報を使用して、申請者が誰であるかを検証する場合があります。そのため、電話番号などのプロファイル情報は、最新の状態に保つことが重要です。TableauID プロファイルの編集の詳細については、Tableau コミュニティ サイトの「[Tableau Community で名前、タイトル、電子メールアドレスを変更する](https://community.tableau.com/s/changing-contact-information)」を参照してください。
- プレミアム サポートを利用していて、週末にサポートが必要な場合は、Tableau サポート ケースを提出できます。詳細については、ナレッジ記事「[Web フォームからのケースの送信](https://kb.tableau.com/articles/HowTo/submitting-a-case-from-the-webform?lang=ja-jp)」を参照してください。

詳細については、ナレッジ 記事「[多要素認証を使用する Tableau ID の認証のリセット](https://kb.tableau.com/articles/issue/reset-authenticator-for-tableau-id-with-multifactor-authentication?lang=ja-jp)」を参照してください。

#### 複数のテナントのユーザーの検証方法のリセットについて

セキュリティのベスト プラクティスとして、Tableau サポートに連絡して、複数のテナントのサイトに属するユーザーに対する Tableau での MFA 検証方法をリセットする必要があります。

Tableau サポートに連絡する際は、ナレッジ記事「[Salesforce ヘルプでケースを作成する方法](https://help.salesforce.com/s/articleView?id=000393090&type=1)」で説明されている手順に従ってください。