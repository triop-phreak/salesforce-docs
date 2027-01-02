---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7b2b061b2b32f62e4fe3541583383b4889b33d9c0201cdf48daf9767e95210f9
title: Tableau Viz Lightning Web コンポーネントの SAML の構成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/saml_config_LWC.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/saml_config_LWC.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ec795ef03a4c27c71fd5cbe7f8f894a28be3e6d3ef7e0656b6cbb9a4040b6dc7
description: Configure SAML for the Tableau Viz Lightning Web Component on Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# Tableau Viz Lightning Web コンポーネントの SAML の構成

Tableau には、Salesforce Lightning ページ内に Tableau ビジュアライゼーションを埋め込むための Lightning Web コンポーネント (LWC) があります。

このトピックでは、Salesforce Lightning ページで Tableau の埋め込みビジュアライゼーションの SSO エクスペリエンスを有効にする方法を説明します。Tableau Viz LWC シナリオの SSO には SAML 構成が必要です。Tableau 認証に使用する SAML IdP は、Salesforce インスタンスで使用する Salesforce IdP または同じ IdP のいずれかである必要があります。

このシナリオでは、Salesforce 管理者が Tableau Viz LWC を Lightning ページにドラッグ & ドロップして、ビジュアライゼーションを埋め込むことができます。埋め込みビューへの URL を入力すると、管理者が Tableau Server で閲覧できるビューがダッシュボードに表示されます。

Tableau Server で Tableau Viz LWC 用にシングル サインオン (SSO) が構成されている場合、ユーザー エクスペリエンスはシームレスになります。ユーザーが Salesforce にサインインした後、Tableau の埋め込みビューは、Tableau Server へのそれ以上の認証が行われることなく機能します。

SSO が構成されていない場合、Tableau Server からの埋め込みビジュアライゼーションを表示するには、ユーザーは Tableau Server でもう一度認証を行う必要があります。

## 要件

- Tableau 認証に使用する SAML IdP は、Salesforce インスタンスで使用する Salesforce IdP または同じ IdP のいずれかである必要があります。[Tableau Server で Salesforce IdP を使用した SAML を構成する](https://help.tableau.com/current/server-linux/ja-jp/saml_config_salesforce_server.htm)を参照してください。
- SAML が Tableau Server 上で構成されている必要があります。[サーバー全体の SAML の構成](https://help.tableau.com/current/server-linux/ja-jp/config_saml.htm)またはは[サイト固有の SAML の構成](https://help.tableau.com/current/server-linux/ja-jp/saml_site_specific.htm)を参照してください。
- SAML を Salesforce 用に構成する必要があります。
- Tableau Viz Lightning Web コンポーネントをインストールします。「[Tableau ビューを Salesforce に埋め込む](https://help.tableau.com/current/pro/desktop/ja-jp/embed_ex_lwc.htm)」を参照してください。

## 認証ワークフローの構成

Tableau の埋め込みビューを使用して Lightning にアクセスするユーザーのサインイン エクスペリエンスを最適化するには、追加の構成が必要になる場合があります。

シームレスな認証を行うことができるユーザー エクスペリエンスを重要視する場合は、いくつかの追加の構成を行う必要があります。このコンテキストでは、“シームレス” とは、Tableau Viz LWC SSO が有効になっている Salesforce Lightning ページにアクセスするユーザーが、Tableau の埋め込みビューを表示するためのアクションを実行する必要がないことを意味します。シームレスなシナリオでは、ユーザーが Salesforce にログインすると、Tableau の埋め込みビューは追加のユーザー アクションなしで表示されます。このシナリオは、_フレーム内認証_によって有効になります。

シームレスなユーザー エクスペリエンスを実現するには、Tableau Server と IdP でフレーム内認証を有効にする必要があります。以下のセクションでは、フレーム内認証の構成方法について説明します。

一方、Lightning ページを操作するユーザーが、Tableau の埋め込みビューを表示するために \[サインイン\] ボタンをクリックしなければならないシナリオがあります。このシナリオでは、ユーザーが Tableau の埋め込みビューを表示するためにアクションをもう 1 つ実行する必要があり、「ポップアップ認証」と呼ばれます。

フレーム内認証を有効にしていない場合、ポップアップ認証が既定のユーザー エクスペリエンスになります。

## Tableau Server でフレーム内認証を有効にする

Tableau Server でフレーム内認証を有効にする前に、Tableau Server で SAML を構成し、有効にしておく必要があります。

次の TSM コマンドを実行してフレーム内認証を有効にします。

`tsm configuration set -k wgserver.saml.iframed_idp.enabled -v true`

`tsm pending-changes apply`

**注**: Tableau Server では、クリックジャック攻撃防止機能が既定で有効になっています。フレーム内認証を有効にすると、フレーム内認証のセッションでクリックジャック攻撃防止機能が一時的に無効になります。クリックジャック攻撃防止機能を無効にするリスクを評価する必要があります。「[クリックジャック保護](https://help.tableau.com/current/server-linux/ja-jp/clickjack_protection.htm)」を参照してください。

### Tableau Server のバージョン

最高のユーザー エクスペリエンスを実現するために、Tableau Server の最新のメンテナンス リリースを実行してください。

最新のメンテナンス リリースを実行していないときに、ユーザーが Chrome ブラウザーを実行して Salesforce Lightning にアクセスしている場合は、Tableau の KB 記事[「Chrome を 80 以降に更新すると、埋め込みビューの読み込みに失敗する」](https://kb.tableau.com/articles/issue/embedded-views-fail-to-load-after-updating-to-chrome-80?lang=ja-jp)を参照してください。

## SAML IdP を使用してフレーム内認証を有効にする

前述のように、Salesforce Mobile で認証をシームレスに行うためのユーザ エクスペリエンスには、IdP でフレーム内認証がサポートされている必要があります。この機能は、IdP では “iframe 埋め込み” または “iframe 保護“ とも呼ばれています。

### Salesforce の承認リストのドメイン

場合によっては、IdP ではドメイン別のフレーム内認証のみを有効にできます。このような場合は、フレーム内認証を有効にするときに、次の Salesforce ワイルドカードのドメインを設定します。

`*.force`

`*.visualforce`

### Salesforce IdP

Salesforce IdP では既定でフレーム内認証がサポートされています。Salesforce 構成でフレーム内認証を有効にしたり、構成したりする必要はありません。ただし、上記の説明に従って Tableau Server で TSM コマンドを実行する必要があります。

### Okta IdP

Okta ヘルプ センターのトピック[一般的なカスタマイズのオプション](https://help.okta.com/en/prod/Content/Topics/Settings/settings-customization-general.htm)で_「Okta を iframe に埋め込む_」を参照してください。

### Ping IdP

Ping サポートのトピック[Ping Federate で "X-Frame-Options=SAMEORIGIN" ヘッダーを無効にする方法](https://support.pingidentity.com/s/article/How-to-Disable-the-X-Frame-Options-SAMEORIGIN-Header-in-PingFederate)を参照してください。

### OneLogin IdP

One Login ナレッジ ベース記事[アカウント所有者のアカウント設定](https://onelogin.service-now.com/kb_view_customer.do?sysparm_article=KB0010304#:~:text=Framing%20protection%20allows%20granular%20customization,a%20user%20agent%20can%20access.)の_「フレーム保護」_を参照してください。

### ADFS と EntraID IdP

Microsoft では、すべてのフレーム内認証がブロックされており、有効にすることはできません。代わりに、Microsoft では 2 番目のウィンドウでのポップアップ認証のみがサポートされます。その結果、いくつかのブラウザーでポップアップ動作がブロックされることがあり、その場合はユーザーが `force.com` および `visualforce.com` サイトのポップアップを受け入れる必要があります。

## Salesforce Mobile アプリ

ユーザーが主に Salesforce Mobile アプリで Lightning を操作する場合は、次のシナリオに注意する必要があります。

- Salesforce Mobile アプリでは、Tableau の埋め込みビューが表示されるように SSO/SAML を構成する必要があります。
- Salesforce Mobile アプリにはフレーム内認証が必要です。ポップアップ認証は機能しません。代わりに、Salesforce Mobile アプリのユーザーには Tableau のサインイン ボタンが表示されますが、Tableau にサインインすることはできません。
- ADFS および Azure AD IdP は Mobile アプリに対応していません。
- Mobile アプリでは、OAuth トークンを使用して SSO を有効にします。OAuth トークンによりユーザーが更新およびログアウトされるため、ユーザーは再度ログインしなければならないことがあります。詳細については、Tableau の KB 記事[「Salesforce Mobile アプリ上の Tableau Viz Lightning Web コンポーネントによりサインインが求められる」](https://kb.tableau.com/articles/Issue/tableau-viz-lightning-web-component-salesforce-mobile-app-sso?lang=ja-jp)を参照してください。
- SSO の動作は、Salesforce Mobile アプリ (iOS 対 Android) のバージョンと IdP によって異なります。<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><th>IdP</th><th>Mobile OS</th><th>SSO の動作</th></tr><tr><td rowspan="2">Salesforce IdP</td><td>Android</td><td rowspan="2">SSO は最初は機能しますが、ユーザーはしばらくしてからサインインする必要があります。</td></tr><tr><td>iOS</td></tr><tr><td rowspan="2">外部 IdP</td><td>Android</td><td>SSO が機能しません。ユーザーは手動でサインインする必要があります。(ユーザーが Tableau の埋め込みビューにアクセスできるように SSO を構成する必要があります)。</td></tr><tr><td>iOS</td><td>SSO は最初は機能しますが、ユーザーはしばらくしてからサインインする必要があります。</td></tr></tbody></table>