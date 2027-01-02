---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d7d4a89ad26671b67eb55abdf234e4e4d6cae8173185c7d18d7cc599ab5d681f
title: Tableau ビューを Salesforce に埋め込む
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/embed_ex_lwc.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/embed_ex_lwc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 77d6f67cbddfbf10e08d1d498e5c099a824ea706a95a1e65c89d3ba3233950a8
description: Embed Tableau views into Salesforce Lightning pages with the Tableau View web component.
products:
  - Tableau Server
  - Tableau Public
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Tableau ビューを Salesforce に埋め込む

> [!TIP]
> 
> この Tableau Viz Lightning Web コンポーネントは 2024 年 5 月に Salesforce AppExchange で廃止され、Tableau ネイティブ コンポーネントに置き換えられました。詳細については、「[Tableau Lightning Web コンポーネントとトークン認証によるシングル サインオン (SSO) の構成](https://help.tableau.com/current/online/ja-jp/lwc_seamless_auth.htm)」を参照してください。

ネイティブな Tableau View Lightning Web コンポーネントを使用すると、Tableau ビューを Salesforce Lightning ページに簡単に埋め込むことができます。Lightning ページを編集するには、Tableau Lightning Web コンポーネントを Lightning ページにドラッグ アンド ドロップして、Tableau ビューの URL を指定します。Tableau ビューは、Tableau Server、Tableau Cloud、Tableau Public から埋め込むことができます。Tableau Lightning Web コンポーネントは、すべてのバージョンの Tableau をサポートしています。Tableau Lightning Web コンポーネントを使用すると、Salesforce の管理者と開発者は Tableau ダッシュボードを Salesforce ページにすばやく統合できます。

Tableau Lightning Web コンポーネントのユーザーが Salesforce にアクセスするたびに Tableau にサインインする必要がないように、[Tableau Server と Tableau Cloud へのシングル サインオン (SSO) を設定](https://help.tableau.com/current/online/ja-jp/lwc_seamless_auth.htm)できます。

Tableau Lightning Web コンポーネントには、Lightning ページに埋め込むビューを Lightning のレコード ページに基づいてフィルター処理できるサポートが組み込まれています。Salesforce でどのようにビューを表示するかを構成できるだけでなく、Tableau と Salesforce のフィールドを選択して表示をフィルター処理することもできるようになります。

## 要件とアクセス権限

- Tableau Lightning Web コンポーネントは、Salesforce Lightning Experience で実行するように設計されています。Tableau Viz Lightning Web コンポーネントは、Lightning Communities や Salesforce App などの多くの Salesforce エクスペリエンスとツールでサポートされています。Salesforce Classic および Marketing Cloud は Tableau View Lightning Web コンポーネントをサポートしていません。
- Tableau Lightning Web コンポーネントを構成するには、Salesforce org の管理者権限が必要です。
- Tableau ビューの高度なコンテキスト フィルターは、Lightning Experience のレコード ページでのみ使用できます。

Tableau Lightning Web コンポーネントは、Salesforce Lightning Experience のみをサポートしています。Salesforce Classic に Tableau ビューを埋め込む場合は、別のオプションを使用します。Tableau 用の Salesforce Canvas Adapter を使用するか、Apex コードと Visualforce ページを使用してカスタム ソリューションを作成します。

### シングル サインオン (SSO) を構成する

Tableau Server または Tableau Cloud から Tableau ビューを埋め込む場合は、Salesforce との SSO を設定できます。ユーザーが Salesforce にサインインしたあと、Tableau ビューが埋め込まれたページを開くときに Tableau で認証し直す必要がなくなります。Tableau Lightning Web コンポーネントがサポートしている SSO 方式は SAML のみです。Tableau 認証に使用する SAML IdP は、Salesforce IdP であるか、Salesforce インスタンスに使用しているものと同じ IdP である必要があります。Tableau Server または Tableau Cloud を構成するには、Tableau 管理者のアクセス権限が必要です。

**注**: [Salesforce 認証](https://help.tableau.com/current/online/en-us/security_auth_sfdc.htm)を使用して構成されている Tableau Cloud ユーザーが埋め込みビジュアライゼーションを表示するには、Tableau Cloud でもう一度認証する必要があります。

- Tableau Cloud での SSO の設定の詳細については、「[Salesforce との SAML の設定](https://help.tableau.com/current/online/ja-jp/saml_config_salesforce.htm)」および「[Tableau Viz Lightning Web コンポーネントの SAML の設定](https://help.tableau.com/current/online/ja-jp/saml_config_TOL_LWC.htm)」を参照してください。
- Tableau Server での SSO の設定の詳細については、「[Tableau Viz Lightning Web コンポーネントの SAML の設定](https://help.tableau.com/current/server/ja-jp/saml_config_LWC.htm)」を参照してください。

## Tableau ビューを Lightning ページに追加する

ネイティブ コンポーネントを使用して、Tableau ビューを Lightning Experience ページに追加します。

1. アプリ ランチャー (![アプリ ランチャー](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/salesforce_icon-applauncher-large.jpg "アプリ ランチャー")) で対象のページを検索して選択し、Tableau ビジュアライゼーションを埋め込みます。たとえば \[販売\] を選択します。または、Tableau Lightning Web コンポーネントを埋め込むことができるホーム ページまたはレコード ページがあるその他の任意のアプリを選択します。
2. 設定ギア (![設定ギア](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/salesforce_icon-setup-large.jpg "設定ギア")) をクリックし、\[ページの編集\] を選択します。
3. \[Tableau ビュー\] コンポーネントを \[Lightning コンポーネント\] リストから \[ページ キャンバス\] の上部にドラッグします。
4. \[Viz URL の入力\] テキスト ボックスにビューの URL を入力して、表示する Tableau ビュー を指定します。
5. Tableau Server または Tableau Cloud でビューの URL を検索するには、ツール バーの \[共有\] をクリックし、\[ビューの共有\] ダイアログ ボックスから \[リンクのコピー\] を選択します。Tableau Public の場合は、ブラウザーのアドレス バーからビューの URL をコピーします。
6. Salesforce の \[Tableau ビュー\] コンポーネントでオプションを使用して、ビューの高さや、ビューに Tableau ツールバーやタブを表示するかどうかを指定します。
    
    また、コンポーネントの可視性フィルターを選択して、Tableau Lightning Web コンポーネントを表示するタイミングを制御することもできます。\[コンポーネントの可視性の設定\] オプションの詳細については、Salesforce ヘルプの「[動的 Lightning ページ](https://help.salesforce.com/articleView?id=lightning_page_components_visibility.htm&type=5)」を参照してください。

最適なエクスペリエンスを得るためには、SSO を使用するように Tableau と Salesforce を構成することを推奨します。詳細については、「[シングル サインオン (SSO) を構成する](#Configur)」を参照してください。

![Tableau Viz LWC](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/lwc_tableau_viz_url.png "Tableau Viz LWC")

## ページのコンテキストに基づいてビューをフィルター処理する

Tableau Lightning コンポーネントで Tableau ビジュアライゼーションをフィルター処理する方式は 2 つあります。これらのフィルター処理の方式は Lightning のレコード ページでのみ機能します。Home ページや App ページでは使用できません。レコード ページでは、Tableau ビジュアライゼーションを埋め込むページに応じて自動的にフィルター処理すること _(コンテキスト フィルターリング)_ と、フィルター処理に使用するフィールドを Tableau と Salesforce で指定してより洗練されたビューを作成することができます。

埋め込むページに基づいてビューをフィルター処理するには、レコード ページの ID に対応するフィールドが Tableau ビューに必要です。たとえば、ユーザーのページにそのユーザーだけの売上を表示する売上ビューを埋め込む場合、Tableau ビューにはユーザーのレコード ID を保持するフィールドまたはパラメーターが含められている必要があります。

1. Viz (たとえば \[ユーザー\] や \[商談\] など) を埋め込むレコード ページを Salesforce org で選択します。
2. レコード ページを編集し、表示するデータを含む Tableau ビューの URL を入力してコンポーネントを構成します。Tableau ビジュアライゼーションには、レコード ID (たとえばユーザー ID やアカウント ID など) を保持するフィールドが含まれている必要があります。
3. \[ページに基づいてビジュアライゼーションをフィルター\] を選択し、ページの変更を保存します。
    
    ページのレコード ID が Tableau ビューのフィールドの対応する値と一致すると、Tableau Lightning コンポーネントはそのフィルターを適用します。たとえば、\[アカウント\] ページに Tableau ビューを埋め込み、特定のアカウントをフィルター処理する場合、Tableau ビューには \[アカウント ID\] という名前のフィールドが必要です。Tableau Viz Lightning Web コンポーネントは、ユーザーが Tableau を使用して Salesforce に接続するときにデフォルトのフィールド名を使用します。

## Tableau と Salesforce のフィールドに基づいてフィルター処理する

レコード ページで Tableau ビジュアライゼーションのフィルター処理をより詳細に制御するには、Tableau のフィールドまたはパラメーターを Salesforce の特定のフィールドにマッピングします。埋め込むビューには、Tableau のフィールドまたはパラメーターが含められている必要があります。Salesforce のフィールドは、ビューを埋め込むページの修飾フィールドである必要があります。これら 2 つのフィールドの値が一致すると、Tableau ビジュアライゼーション コンポーネントが自動的に Tableau ビューをフィルター処理します。

この詳細なフィルター処理を適用するには、\[Tableau ビュー\] コンポーネントを記録ページに追加します。たとえば、売上情報に関連する Salesforce データを含む Tableau ビューがある場合、そのビューを商談のレコード ページに追加できます。

1. Salesforce org で \[アプリ ランチャー\] (![アプリ ランチャー](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/salesforce_icon-applauncher-large.jpg "アプリ ランチャー")) をクリックし、\[売上\] を検索して選択します。または、Tableau Lightning コンポーネントの埋め込みが可能なレコード ページがある他のアプリを検索して選択します。たとえば、\[アカウント\] タブをクリックして、\[すべてのアカウント\] リストから「バーリントン・テキスタイル」などのアカウントを選択します。
2. 設定ギア (![設定ギア](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/salesforce_icon-setup-large.jpg "設定ギア")) をクリックし、\[ページの編集\] を選択します。
3. \[Tableau ビュー\] コンポーネントを \[Lightning コンポーネント\] リストの \[カスタム\] 領域から \[ページ キャンバス\] の上部にドラッグします。
4. コンポーネントを構成します。
    
    - 表示する売上データを含む Tableau ビューの URL を入力します。
    - フィルター処理に使用する Tableau フィールドの名前を指定します。Tableau フィールドは、埋め込み先のビュー内にあるフィールドの名前である必要があります。たとえば、ビューに \[ユーザー ID\] のフィールドが含まれています。
    - フィルター処理に使用する Salesforce フィールドの名前を指定します。ページの修飾フィールド名は、ドロップダウン リストから選択できます。たとえば、取引先企業のレコード ページで \[所有者 ID\] を選択します。
        
        これらの 2 つのフィールドの値が一致すると、Tableau ビュー コンポーネントがビューを自動的にフィルター処理します。
        
        **重要**: フィールド名は、データ ソースで定義されているとおりに入力する必要があります。たとえば、データ ソースが英語であるものの、データ ソース フィールドがユーザーのために日本語に翻訳されている場合、ユーザーは元の英語のフィールド名を入力する必要があります。
5. ページの変更を保存します。