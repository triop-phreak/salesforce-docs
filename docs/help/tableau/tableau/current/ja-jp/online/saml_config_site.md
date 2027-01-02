---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7f659de061e04fe071ebcb324ba5fc9e9fd67cd60e41b9554f2a008b9d79124e
title: サイトでの SAML 認証の有効化
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/saml_config_site.md
canonical_url: https://help.tableau.com/current/online/ja-jp/saml_config_site.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7a4f6dd178c2aef208cb0e55cbaba6bfb1f88cab78caa3bcca3563acc8c1ba9c
description: Enable SAML authentication on a Tableau Cloud site or TCM.
---
[メイン コンテンツに進む](#main-content)

# サイトまたは TCM での SAML 認証の有効化

このトピックでは、サイトまたは Tableau Cloud Manager (TCM) で SAML を有効にして、シングル サインオン (SSO) ユーザーを選択する方法について説明します。また、SAML から既定の Tableau 認証に切り替える手順も提供しています。SAML を有効化する前に、[認証タイプの変更による Tableau Bridge への影響](https://help.tableau.com/current/online/ja-jp/saml_online_requ.htm#bridge-consequences)を含め[Tableau Cloud の SAML 要件](https://help.tableau.com/current/online/ja-jp/saml_online_requ.htm)を見直すことをお勧めします。

**注:** TCM の SAML 認証を有効にするには、Tableau Cloud とは別のセットアップとアプリの統合が必要です。

このトピックでは、[認証](https://help.tableau.com/current/online/ja-jp/security_auth.htm)および[「SAML 認証のしくみ」](https://help.tableau.com/current/online/ja-jp/saml.htm)の情報を理解していることを前提としています。

## IdP 固有の構成情報

このトピックの後のセクションのステップでは、IdP のドキュメントと一緒に使用して Tableau Cloud サイトまたは TCM 用に SAML を構成する基本的な手順を提供します。次の IdPs に対して IdP-specific 構成ステップを実行できます。

- [Microsoft Entra ID を使用した SAML の設定](https://help.tableau.com/current/online/ja-jp/saml_config_azure_ad.htm)
- [AD FS を使用した SAML の構成](https://help.tableau.com/current/online/ja-jp/saml_config_adfs.htm)
- [OneLogin を使用した SAML の構成](https://help.tableau.com/current/online/ja-jp/saml_config_onelogin.htm)
- [PingOne を使用した SAML の構成](https://help.tableau.com/current/online/ja-jp/saml_config_pingone.htm)
- [Okta を使用した SAML の構成](https://help.tableau.com/current/online/ja-jp/saml_config_okta.htm)
- [Salesforce を使用した SAML の構成](https://help.tableau.com/current/online/ja-jp/saml_config_salesforce.htm)

## SAML の有効化

**Tableau Cloud の場合**

1. サイト管理者として Tableau Cloud サイトにサインインし、\[サイト\] > \[認証\] を選択します。
2. \[認証\] タブで \[新しい設定\] ボタンをクリックし、\[認証\] ドロップダウンから \[SAML\] を選択して、設定の名前を入力します。
    
    ![Tableau Cloud サイトの認証設定ページ - \[新しい構成\] のスクリーンショット](Img/saml_config_site3.png)
    
    **注:** 2025 年 1 月 (Tableau 2024.3) より前に作成された構成の名前は変更できません。

**TCM の場合**

あるいは、TCM で次の操作を行います。

1. Cloud 管理者として TCM にサインインし、\[設定\]、\[認証\] の順に選択します。
2. \[その他の認証方式を有効化する\] のチェックボックスを選択し、\[認証\] のドロップダウンから \[SAML\] を選択します。
3. \[設定 (必須)\] のドロップダウン矢印をクリックします。

## SAML 構成手順

このセクションでは、Tableau Cloud または TCM の設定ページの \[認証\] タブで表示されている設定手順について説明します。

**注:** このプロセスを完了するには、IdP が提供するドキュメンテーションも必要です。SAML 接続用のサービス プロバイダーの構成や定義、またはアプリケーションの追加に関するトピックをご覧ください。

ステップ 1: IdP からメタデータをエクスポート

IdP にアクセスして IdP アカウントにサインインし、IdP のドキュメントに記載されている手順に従って IdP のメタデータをダウンロードします。IdP のメタデータにより Tableau Cloud または TCM を有効にし、IdP に接続します。

ステップ 1 の IdP のドキュメントでは、メタデータをサービス プロバイダーに提供する方法も示しています。そのドキュメントでは、SAML メタデータ ファイルをダウンロードするように指示しているか、XML コードが表示されています。XML コードが表示される場合は、コードをコピーして新しいテキスト ファイルに貼り付け、ファイルに .xml 拡張子を付けて保存します。

ステップ2: Tableau にメタデータをアップロード

Tableau Cloud の場合、Tableau Cloud の \[新しい設定\] ページで、IdP からダウンロードしたか、提供された XML から手動で構成したメタデータ (.xml) ファイルをインポートします。

TCM の場合、TCM の \[認証\] ページで、IdP からダウンロードしたか、提供された XML から手動で構成したメタデータ (.xml) ファイルをインポートします。

**注:** 

- IdP メタデータをアップロードすると、\[IdP エンティティ ID\] フィールドと \[IdP SSO サービス URL\] フィールドはいずれも自動的に入力されます。
- 設定を編集する場合は、Tableau が正しい IdP エンティティ ID と SSO サービス URL を使用できるように、メタデータ ファイルをアップロードする必要があります。
- 新しいメタデータ ファイルをアップロードする必要がある場合は、\[IdP メタデータをクリア\] ボタンを使用できます。

ステップ3: 属性をマッピング

属性は、認証、認可、およびユーザーに関する他の情報を含みます。

**注:** Tableau Cloud または TCM では、SAML 応答に **NameID** 属性を含める必要があります。Tableau でユーザー名をマッピングするときは、他の属性を使用できますが、応答メッセージには **NameID** 属性を含める必要があります。

- ユーザー名: (必須) ユーザーのユーザー名 (メール アドレス) を格納する属性の名称を入力します。
- **メールアドレス:** (オプション) ユーザーがユーザー名とは異なるメール アドレスで通知を受信できるようにするために、認証プロセス中に IdP が使用するメール アドレスを含む属性の名前を入力します。メール アドレス属性は通知目的にのみ使用され、サインインには使用されません。
- **表示名:** (オプションであるが推奨) 名と姓に別の属性を使用している IdP もあれば、フル ネームを 1 つの属性に保存する IdP もあります。
    
    IdP が名前を保存する方法に対応するボタンを選択します。たとえば、IdP が名と姓を 1 つの属性で組み合わせている場合は、\[表示名\] を選択して、属性名を入力します。
    
    ![Tableau Cloud のサイト SAML を設定するステップ 3 のスクリーン ショット - 属性のマッピング](/tableau/current/ja-jp/online/ja-jp/Img/saml_config_site_match_assertions.png)

ステップ4: 埋め込みビューの既定を選択

**注:** Tableau Cloud にのみ適用されます。

ユーザーが埋め込みビューにサインインする方法を選択します。IdP のサインイン フォームを表示する個別のポップアップ画面を開く、またはインライン フレーム (iframe) を使用するオプションがあります。

**重要:** iframe は_クリックジャック_攻撃にぜい弱な場合があるため、すべての IdP で iframe からのサインインがサポートされているわけではありません。クリックジャックでは、攻撃者はユーザーにコンテンツをクリックさせたり、入力させようとします。攻撃者は、無関係のページ上の透明なレイヤーに攻撃するページを表示させ、これを行います。Tableau Cloud では、攻撃者はユーザーの認証資格情報を取得したり認証されたユーザーを取得して設定を変更したりする可能性があります。詳細については、Open Web Application Security Project の Web サイト上の[「クリックジャック」](https://www.owasp.org/index.php/Clickjacking)を参照してください。

IdP が iframe からのサインインをサポートしていない場合、\[個別のポップアップ ウィンドウでの認証\] を選択します。

ステップ 4: Tableau メタデータを取得する (TCM)

TCM と IdP との間に SAML 接続を作成するには、2 つのサービスとの間に必要なメタデータを交換する必要があります。TCM からメタデータを取得するには、次の方法のいずれかを選択します。正しいオプションを確認するには、IdP の SAML 構成ドキュメントを参照してください。

- \[メタデータのエクスポート\] ボタンを選択して、Tableau Cloud SAML エンティティ ID、Assertion Consumer Service (ACS) URL、および X.509 証明書を含む XML ファイルをダウンロードします。
- IdP が必要な情報を別の方法で求めている場合、\[証明書のダウンロード\] を選択します。たとえば、Tableau Cloud エンティティ ID、ACS URL、および X.509 証明書を別の場所で入力する場合です。

ステップ 5: Tableau メタデータを取得する (Tableau Cloud)

Tableau Cloud と IdP との間に SAML 接続を作成するには、2 つのサービスとの間に必要なメタデータを交換する必要があります。Tableau Cloud からメタデータを取得するには、次の方法のいずれかを選択します。正しいオプションを確認するには、IdP の SAML 構成ドキュメントを参照してください。

- \[メタデータのエクスポート\] ボタンを選択して、Tableau Cloud SAML エンティティ ID、Assertion Consumer Service (ACS) URL、および X.509 証明書を含む XML ファイルをダウンロードします。
- IdP が必要な情報を別の方法で求めている場合、\[証明書のダウンロード\] を選択します。たとえば、Tableau Cloud エンティティ ID、ACS URL、および X.509 証明書を別の場所で入力する場合です。
    
    ![Tableau Cloud からメタデータをエクスポートまたはコピーするためのガイドライン。](/tableau/current/ja-jp/online/ja-jp/Img/saml_site_auth_step1_online.png)

ステップ 5: IdP を設定する (TCM)

ステップ 5 では、IdP のドキュメントに記載されている指示に従って、TCM メタデータを送信します。

ステップ 6: IdP を設定する (Tableau Cloud)

ステップ 6 では、IdP のドキュメントに記載されている指示に従って、Tableau Cloud メタデータを送信します。

ステップ 6: 設定のテストと SAML のトラブルシューティング (TCM)

ロックアウトされないように、SAML 設定をテストすることをお勧めします。設定をテストすると、ユーザーの認証タイプを SAML に変更する前に、SAML が正しく設定されていることを確認できます。設定を正常にテストするには、すでに IdP でプロビジョニングされ、SAML 認証タイプが設定済みの Tableau Cloud または TCM に追加されている、サインインできるユーザーが少なくとも 1 人いることを確認してください。

TCM に正常にサインインできない場合は、\[認証\] ページで提案されているトラブルシューティング手順から始めてください。それらの手順を実行しても問題が解決しない場合は、[SAML のトラブルシューティング](https://help.tableau.com/current/online/ja-jp/saml_trouble.htm)を参照してください。

ステップ 7: 設定のテストと SAML のトラブルシューティング (Tableau)

ロックアウトされないように、SAML 設定をテストすることをお勧めします。設定をテストすると、ユーザーの認証タイプを SAML に変更する前に、SAML が正しく設定されていることを確認できます。設定を正常にテストするには、すでに IdP でプロビジョニングされ、SAML 認証タイプが設定済みの Tableau Cloud または TCM に追加されている、サインインできるユーザーが少なくとも 1 人いることを確認してください。

Tableau Cloud に正常にサインインできない場合は、\[新しい設定\] ページで提案されているトラブルシューティング手順から始めてください。それらの手順を実行しても問題が解決しない場合は、[SAML のトラブルシューティング](https://help.tableau.com/current/online/ja-jp/saml_trouble.htm)を参照してください。

ユーザーの管理

既存の Tableau Cloud または TCM のユーザーを選択するか、シングル サインオンを承認する新しいユーザーを追加します。

ユーザーを追加またはインポートするとき、その認証タイプも指定します。ユーザーの認証タイプは、ユーザ―の追加後にいつでも \[ユーザー\] ページで変更できます。

詳細については、次のいずれかを参照してください。

- Tableau Cloud のトピック[サイトへのユーザーの追加](https://help.tableau.com/current/online/ja-jp/sites_addusers.htm)または[ユーザーのインポート](https://help.tableau.com/current/online/ja-jp/users_import.htm)
- TCM のトピック[Tableau Cloud Manager でのユーザーの管理](https://help.tableau.com/current/online/ja-jp/cloud_manager_users.htm)

埋め込みビュー用の既定の認証タイプ

**注:** Tableau Cloud にのみ適用されます。

- ユーザーが認証タイプを選択する
    
    このオプションを選択すると、ポップアップ ウィンドウのみがサポートされます。このポップアップ ウィンドウでは、ビューが埋め込まれている場所に 2 つのサインイン オプションが表示されます。1 つはシングル サインオン (SSO) 認証を使用するサインイン ボタンで、もう 1 つは代わりに Tableau の認証資格情報を使用するリンクです。
    
    **ヒント:** このオプションでは、ユーザーはどちらの方法を選択するかを知っている必要があります。通知の一部として、シングル サインオン サイトに追加した後でユーザーに送信し、さまざまなサインイン シナリオで使用する認証タイプを知らせます。たとえば、埋め込みビュー、Tableau Desktop、Tableau Bridge、Tableau Mobile などがあります。
- Tableau で MFA を使用
    
    このオプションでは、サイトで SAML が有効になっている場合でも、ユーザーは多要素認証 (MFA) で Tableau 認証資格情報を使用してサインインする必要があります。MFA を使用して Tableau にサインインするには、Tableau Cloud にサインインするたびに ID を確認するための検証方法をユーザーが設定する必要があります。詳細については、[多要素認証 と Tableau Cloud](https://help.tableau.com/current/online/ja-jp/to_security_mfa.htm)を参照してください。
- 認証設定のリスト
    
    特定の設定オプションを選択した際、ユーザーが埋め込みビューにサインインする方法は、上記のステップ 6 で指定した設定に対して行った設定によって決定されます。

## Tableau 認証の使用

サイトまたはテナントが SAML 用に構成されている場合は、設定を変更して、一部またはすべてのユーザーに対して Tableau 認証資格情報を使用してサインインするように要求することができます。

- アイデンティティ プロバイダーによるの認証処理が必要なくなった場合、またはすべてのユーザーに対して Tableau 認証資格情報を使用してサインインするように要求する場合は、サイトまたはテナントのレベルで認証タイプを変更できます。以下の[サイトの認証タイプの変更](#auth_type_site) セクションを参照してください。
- 一部のユーザーに対しては SAML を有効にしたままにし、その他のユーザーに対しては Tableau の使用を要求する場合は、ユーザー レベルで認証タイプを変更できます。詳細については、[ユーザーの認証タイプの設定](https://help.tableau.com/current/online/ja-jp/users_set_auth_type.htm)を参照してください。

### サイトの認証タイプの変更

**Tableau Cloud の場合**

2025 年 1 月 (Tableau 2024.3) 以降、サイトで複数の認証タイプと認証方法を有効にできるようになりました。サイトで利用可能な認証を変更するには、認証構成を有効または無効にします。

1. Tableau Cloud サイトにサイト管理者としてサインインします。
2. \[設定\]、\[認証\] の順に選択します。
3. サイトの認証設定を無効または有効にするには、\[アクション\] メニューをクリックして \[無効にする\] または \[有効にする\] を選択します。

SAML 設定を無効にしてもメタデータと IdP 情報は保存されるため、もう一度有効にする場合でも、IdP との SAML 接続を設定し直す必要はありません。

**TCM の場合**

1. Cloud 管理者として TCM にサインインします。
2. \[設定\]、\[認証\] の順に選択します。
3. \[追加の認証方法を有効にする\] チェック ボックスの選択を外します。

## SAML 証明書の更新

Tableau サイトのメタデータに使用する証明書は Tableau から提供され、構成を変更できません。の SAML 証明書を更新するには、IdP に新しい証明書をアップロードし、メタデータを Tableau Cloud と交換し直す必要があります。

**Tableau Cloud の場合**

1. サイト管理者としてサイトにサインインし、\[設定\]、\[認証\] の順に選択します。
2. \[認証の種類\] で、更新したい SAML 設定に移動し、\[アクション\] メニューをクリックして \[編集\] を選択します。
3. 新しいタブまたは新しいウィンドウを開き、IdP アカウントにサインインします。
4. IdP のドキュメントに記載されている手順に従って、新しい SAML 証明書をアップロードします。
5. 新しい XML メタデータ ファイルをダウンロードして、Tableau Cloud に提供します。
6. Tableau Cloud の \[設定の編集\] ページに戻り、ステップ 2 で、IdP からダウンロードしたメタデータ ファイルをアップロードします。
7. ページを下にスクロールして、\[保存して続行\] ボタンをクリックします。

**TCM の場合**

1. Cloud 管理者として TCM にサインインし、\[設定\]、\[認証\] の順に選択します。
2. \[認証\] ドロップダウンから、\[SAML\]、\[構成 (必須)\] の順に選択します。
3. 新しいタブまたは新しいウィンドウを開き、IdP アカウントにサインインします。
4. IdP のドキュメントに記載されている手順に従って、新しい SAML 証明書をアップロードします。
5. 新しい XML メタデータ ファイルをダウンロードして、TCM に提供します。
6. TCM の \[認証\] ページに戻り、ステップ 2 で、IdP からダウンロードしたメタデータ ファイルをアップロードします。
7. ページを下にスクロールして、\[保存して続行\] ボタンをクリックします。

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

セキュリティ上の理由から、ユーザー属性が認証ワークフローで検証されるのは、サイト管理者によってユーザー属性の設定が有効にされている場合のみです。

1. Tableau Cloud にサインインし、\[設定\] > \[認証\] の順にクリックします。
2. \[認証ワークフローでのユーザー アクセスの制御\] 見出しの下で、\[認証ワークフローでユーザー属性の取得を有効にする\] チェックボックスを選択します。

サイト設定の詳細については、「[認証ワークフローでのユーザー アクセスの制御](https://help.tableau.com/current/online/ja-jp/sites_add.htm#user-attributes)」を参照してください。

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

![](/tableau/current/ja-jp/online/ja-jp/Img/uaf_calc_view.png)

作成者は、埋め込まれたワークブックに「South (南部)」地域に関連付けられたデータのみを表示するために、フィルターを作成してカスタマイズし、「South (南部)」地域が「True」のときに値を表示することができます。関数が「False」値を返し、フィルターが「True」値のみを表示するようにカスタマイズされているため、フィルターを適用すると、ワークブックは想定どおり空白になります。

![](/tableau/current/ja-jp/online/ja-jp/Img/uaf_filter_view.png)

### ステップ 4: コンテンツを確認する

コンテンツを確認して検証します。

**例**

[ステップ 3: コンテンツ作成者が属性関数を含めていることを確認する](#step_include_uaf)の例を完結させます。Fred Suzuki のユーザー コンテキストが「South (南部)」地域であるため、ビューの「Sales (売上)」データが「Fred Suzuki」にカスタマイズされていることがわかります。

![](/tableau/current/ja-jp/online/ja-jp/Img/uaf_embedded_view_south.png)

ワークブックに示されている地域のマネージャーには、担当地域に関連付けられた値が表示されるはずです。たとえば、「West (西部)」地域の Sawdie Pawthorne には、その地域固有のデータが表示されます。

![](/tableau/current/ja-jp/online/ja-jp/Img/uaf_embedded_view_west.png)

ワークブックに地域が記載されていないマネージャーには、空のワークブックが表示されます。

### 既知の問題と制限事項

ユーザー属性関数を使用する際に考慮すべき、いくつかの既知の問題と制限があります。

#### Tableau REST API を使用した空白の画像

Tableau REST API 要求で[プレビュー画像のクエリ](https://help.tableau.com/current/api/rest_api/ja-jp/REST/rest_api_ref_workbooks_and_views.htm#query_view_with_preview)、[ワークブック画像のクエリ](https://help.tableau.com/current/api/rest_api/ja-jp/REST/rest_api_ref_workbooks_and_views.htm#query_workbook_preview_image)、および[カスタム ビュー画像の取得](https://help.tableau.com/current/api/rest_api/ja-jp/REST/rest_api_ref_workbooks_and_views.htm#get_custom_view_image)を行うと、空白の画像が生成されます。

#### 制限事項

- パブリッシュされたデータ ソース (.pds) のユーザー属性関数はサポートされていません。
- Tableau Bridge ワークフローのユーザー属性関数はサポートされていません。

## 関連項目

[接続されているクライアントからサイトにアクセス](https://help.tableau.com/current/online/ja-jp/to_connected_clients.htm)