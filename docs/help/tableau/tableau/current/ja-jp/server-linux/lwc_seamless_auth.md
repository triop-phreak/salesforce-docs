---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7c1257364b9309db1ae1b2c61e85fdded80486d7e418394fd3aa8f1215f3ccb6
title: Tableau Lightning Web コンポーネントとトークン認証によるシングル サインオン (SSO) の設定
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/lwc_seamless_auth.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/lwc_seamless_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f49272479321d8c496ca9559f1558171c6a2f2b5f50d1cc54cb7bdd6848f2cf1
description: Configure Tableau Lightning web components and SSO with token authentication.
products:
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# Tableau Lightning Web コンポーネントとトークン認証によるシングル サインオン (SSO) の設定

Tableau Lightning Web コンポーネント (LWC) を使用すると、Salesforce の顧客は、Tableau ビューと Tableau Pulse メトリクスを Salesforce Lightning ページにドラッグ アンド ドロップできます。

- Tableau ビュー コンポーネントを使用すると、Tableau Cloud または Tableau Server から埋め込みビューを追加できます。
- Tableau Pulse コンポーネントを使用すると、Tableau Cloud から Tableau Pulse 埋め込みメトリクスを追加できます。

Tableau LWC のシームレスな認証を使用すると、サインインせずに、接続済みアプリの信頼できるトークンを使用して Tableau コンテンツを表示できます。シームレスな認証は、Tableau ビュー LWC ではオプションですが、Tableau Pulse LWC では必須です。

> [!IMPORTANT]
> 
> **重要**:  
> • [Salesforce コンソール](https://help.salesforce.com/s/articleView?id=sf.console2_about.htm&type=5) アプリは Tableau Lightning Web コンポーネントの使用をサポートしていません。  
> • ケース レコード ページでは、Chatter メールでの Tableau Lightning Web コンポーネントの使用をサポートしていません。

## 信頼できる URL を追加する

Lightning ページに追加する Tableau ビューまたは Pulse URL は、信頼できる URL として追加する必要があります。

1. Salesforce アプリで、右上隅にある歯車を選択し、\[設定\] を選択します。
2. 左側のナビゲーション ペインで、\[Quick Find (クイック検索)\] 検索バーに「Trusted URLs (信頼できる URL)」と入力します。
3. \[Trusted URLs (信頼できる URL)\] 設定ページを選択します。
4. \[New Trusted URL (新しい信頼できる URL)\] を選択します。
5. 設定ページの指示に従って、\[API 名\] と \[URL\] を入力します。**注**: URL は https:// で始まる必要があります。
6. \[CSP Context (CSP コンテキスト)\] では、\[すべて\]を選択します。
7. \[CSP Directives (CSP ディレクティブ)\] では、すべてのボックスをオンにします。
8. \[保存\] を選択します。

## Tableau LWC のシームレス認証を有効にする

Tableau View および Tableau Pulse LWC は、設定なしで Lightning App Builder で使用できます。ただし、Tableau Pulse LWC が機能するにはトークン認証が必要です。

### Salesforce 設定を構成する

次の手順は、Salesforce 管理者が 1 回だけ完了する必要があります。

1. Salesforce アプリで、右上隅にある歯車を選択し、\[設定\] を選択します。
2. 左側のナビゲーション ペインで、\[Quick Find (クイック検索)\] 検索バーに「Tableau」と入力します。
3. \[Tableau Embedding (Tableau 埋め込み)\] 設定ページを選択します。
4. \[トークンベースのシングル サインオン認証を有効にする\] のチェックボックスを選択してください。
    
    **注**: Tableau Pulse LWC を設定するには、このボックスをオンにする必要があります。Tableau View LWC の場合、トークン認証を設定せず、代わりにコンポーネントの読み込み時に手動でサインインすることを選択できます。  
      
    Tableau View LWC をモバイルで使用するには、トークンベースの認証をオンにし、シームレスな認証を設定する必要があります。
5. \[Select Tableau User Identity field (Tableau ユーザー アイデンティティ フィールドの選択)\] では、組織レベルのユーザー フィールドを設定して、Tableau でユーザーを認証できるようにします。Tableau ユーザー名に対応する Salesforce ユーザー フィールドを選択する必要があります。ドロップダウンには現在のユーザーのフィールド値が表示され、値が定義されていない場合は Null が表示されます。Tableau ユーザー名と一致するユーザー フィールドがない場合は、空のフィールド (フェデレーション ID やカスタム フィールドなど) を選択します。次に、空のフィールドにユーザーの Tableau ユーザー名を入力します。
    
    **注**: Tableau ユーザー アイデンティティ フィールドの設定はすべてのユーザーに適用され、個別に設定する必要はありません。
6. 変更内容を保存します。
7. Tableau 管理者の場合は、次のセクションで Tableau 設定を構成する間、Salesforce 設定の \[Tableau Embedding (Tableau 埋め込み)\] タブを開いたままにしておきます。管理者ではない場合は、発行 URL と JWKS URI を Tableau 管理者と共有します。

> [!TIP]
> 
> **ヒント**: Tableau ユーザー アイデンティティ フィールドの設定はすべてのユーザーに適用され、個別に設定する必要はありません。

### Tableau 設定を構成する

1 つのタブで、Salesforce 組織の \[Tableau Embedding (Tableau 埋め込み)\] 設定ページを開きます。別のタブで、Tableau サイトに移動し、次の手順に従って接続済みアプリを設定します。

Tableau Server の場合は、以下の手順を実行します。

1. Tableau Server 管理者として、Tableau サービス マネージャー (TSM) の Web インターフェイスにサインインします。
2. \[ユーザー ID とアクセス\] に移動し、\[認可サーバー\] タブを選択します。
3. \[埋め込みコンテンツの OAuth アクセスを有効にする\] チェックボックスをオンにします。
4. \[発行者 URL\] と \[JWKS URI\] を入力します。これらは、Salesforce 組織の \[Tableau 埋め込み\] 設定ページにあります。Salesforce 組織の設定ページにある \[コピー\] ボタンを使用して、発行者 URL の値をコピーし、それを TSM Web インターフェイスに貼り付けます。JWKS URI の値に対してもこのプロセスを繰り返します。

**注**: TSM Web インターフェイスでは JWKS URI フィールドはオプションとしてマークされていますが、この値は Tableau LWC のシームレスな認証を使用するために必要です。シームレスな認証を成功させるには、Tableau Server が JWKS URI に到達できる必要があります。

6. \[保留中の変更を保存\] を選択します。
7. ページの右上隅にある \[保留中の変更\] を選択し、\[変更を適用して再起動\] を選択して、Tableau Server を停止してから再起動します。

詳細については、[「EAS を Tableau Server に登録する」](https://help.tableau.com/current/server/ja-jp/connected_apps_eas.htm#step-2-register-your-eas-with--tableau-server)を参照してください。

Tableau Cloud の場合は、以下の手順を実行します。

1. Tableau の \[設定\] ページを開き、\[接続済みアプリ\] タブを選択します。
2. \[新しい接続済みアプリ\] のドロップダウンから \[OAuth 2.0 信頼\] を選択します。
3. \[接続済みアプリの作成\] ダイアログで、\[発行者 URL\] と \[JWKS URI\] を入力します。これらの URL と URI は、Salesforce 組織の \[Tableau ビュー埋め込み\] 設定ページにあります。Salesforce 組織の設定ページにある \[コピー\] ボタンを使用して、発行元 URL の値をコピーし、それを Tableau 設定ページに貼り付けます。JWKS URI の値に対してもこのプロセスを繰り返します。

> [!IMPORTANT]
> 
> **重要:** \[接続アプリの作成\] ダイアログでは、JWKS URI フィールドがオプションとして示されていますが、この値は Tableau LWC のシームレスな認証を使用するために必要です。

5. \[接続済みアプリを有効にする\] のチェックボックスをオンにします。
6. \[作成\] を選択します。

**注:** 接続済みアプリには、外部認証サーバーという名前が付けられます。

詳細については、[「EAS を Tableau Cloud に登録する」](https://help.tableau.com/current/online/ja-jp/connected_apps_eas.htm?_gl=1*1rfpjn7*_ga*NDAxMzE5Mi4xNjg5ODczMzE5*_ga_8YLN0SNXVS*TmVlZHMgR1RNIENvbmZpZ3VyYXRpb24uMi4xLjE2ODk4ODkwMDAuMC4wLjA.#step-2-register-your-eas-with--tableau-cloud)を参照してください。

このサイトのホスト マッピングを作成する場合は、\[接続済みアプリ\] タブを開いたままにしておきます。このページの URL と \[サイト ID のコピー\] ボタンを使用して、次のセクションのホスト マッピング フィールドに値を入力できます。

## ユーザー属性の取得を許可する (Tableau Cloud のみ)

Tableau LWC で[ユーザー属性関数](https://help.tableau.com/current/online/ja-jp/lwc_uaf.htm)を活用する場合は、認証ワークフローのアクセスを有効にする必要があります。

1. Tableau の \[設定\] ページを開き、\[認証\] タブを選択します。
2. \[Control User Access in Authentication Workflows (認証ワークフローのユーザー アクセス制御)\] セクションに移動します。
3. \[Enable capture of user attributes in authentication workflows (認証ワークフローでユーザー属性の取得を有効にする)\] チェックボックスをオンにします。

## ホスト マッピングを設定または編集する

Tableau LWC を設定する際は、ホスト マッピングとサイト ID の仕組み、および認証オプションが構成にどのように影響するかを理解することが重要です。

ホスト マッピングはオプションですが、ユーザーがコンポーネント パネルにサイト ID を入力する必要がないため、初めてのユーザーにとっては便利な機能です。これは、特定の Tableau サイトを対応するサイト ID にマッピングするものです。これにより、既存のホスト マッピングがあるサイトからビューを埋め込むときに、サイト ID を手動で入力する必要がなくなります。ホスト マッピングとサイト ID の両方が指定されている場合は、ホスト マッピングが優先されます。

認証:

- **Tableau Server 全体の認証**では、サイト ID を自動的に追加しないでください。
- **Tableau サイト全体の認証**では、適切なアクセスを確保するためにサイト ID を追加する必要があります。

ホスト マッピングを作成または編集するには、次の手順に従います。

### 新しいホスト マッピングを作成する

1. Salesforce アプリで、右上隅にある歯車を選択し、\[設定\] を選択します。
2. 左側のナビゲーション ペインで、\[Quick Find (クイック検索)\] 検索バーに「Tableau」と入力します。
3. \[Tableau Embedding (Tableau 埋め込み)\] 設定ページを選択します。
4. \[Tableau Host Mapping (Tableau ホスト マッピング)\] セクションで、\[Create New (新規作成)\] を選択します。
5. ホスト マッピングの詳細を入力します。
    
    1. **Tableau サイトの URL**: マッピングする Tableau サイトの URL を入力します。既定のサイトを使用するオンプレミス インストールでない限り、URL にはサイト名が含まれている必要があります。
        
        Tableau サイトの URL は、次のいずれかの形式である必要があります。
        
        - `https://<CloudPOD>.online.tableau.com/#/site/SITENAME/`
        - `https://<CloudPOD>.online.tableau.com/#/site/SITENAME/Home`
        - `https://<CloudPOD>.online.tableau.com/#/site/SITESAML/connectedApplications`
    2. **Tableau サイト ID**: マップする Tableau サイトのサイト ID を入力します。\[接続済みアプリ\] 設定ページまたは \[共有\] ダイアログで \[サイト ID のコピー\] ボタンを使用できます。
    3. **Tableau サイト ホスト タイプ**: Tableau Cloud、Tableau Server (サイトレベルの EAS)、Tableau Server (サーバー全体の EAS) のいずれかを選択します。
    
    **注**: このサイトのホスト マッピングを作成する場合は、\[接続済みアプリ\] タブを開いたままにしておきます。このページの URL と \[サイト ID のコピー\] ボタンを使用して、次のセクションのホスト マッピング フィールドに値を入力できます。
6. \[保存\] を選択します。または、保存せずに \[Tableau Embedding (Tableau 埋め込み)\] 設定ページに戻る場合は、\[キャンセル\] を選択します。

### ホスト マッピングを編集する

**注**: バージョン 254.10 より前のホスト マッピングを保存している場合は、Tableau ホストのタイプを更新する必要があります。詳細情報と修復手順については、[「保存された Tableau ホスト マッピングのホスト タイプを更新する」](#Update)を参照してください。

既存のマッピングのサイト ID とホスト タイプを更新できます。サイトの URL を変更する必要がある場合は、既存のマッピングを削除し、正しい URL で新しいマッピングを作成します。

1. Salesforce アプリの \[Tableau Embeddings (Tableau 埋め込み)\] 設定ページで、既存のホスト マッピングの横にある \[編集\] を選択します。
2. 必要に応じて、\[Tableau site ID (Tableau サイト ID)\] フィールドまたは \[Tableau site host type (Tableau サイトのホスト タイプ)\] フィールドを編集します。
3. \[保存\] を選択します。または、保存せずに \[Tableau Embedding (Tableau 埋め込み)\] 設定ページに戻る場合は、\[キャンセル\] を選択します。

## ユーザー属性クレーム定義を作成する

Tableau ビューおよび Pulse Lightning Web コンポーネント (LWC) でユーザー属性関数 (UAF) を活用して、Viz を見ているユーザーの属性に基づいて特定のデータを表示できます。詳細については、「[Tableau Lightning Web コンポーネントでユーザー属性関数 (UAF) を活用する](https://help.tableau.com/current/online/ja-jp/lwc_uaf.htm)」を参照してください。

## Lightning アプリケーション ビルダーを使用して Tableau LWC を Lightning ページに追加する

Tableau LWC は、アプリ ページ、ホーム ページ、レコード Lightning ページのみで使用できます。Lightning ページ タイプと Lightning アプリケーション ビルダーの使用の詳細については、Salesforce ヘルプの「Lightning アプリケーション ビルダー」を参照してください。

**注:** \[ケース レコード\] ページでは、Chatter メールでの Tableau Lightning Web コンポーネントの使用をサポートしていません。

Tableau ビューまたは Tableau Pulse LWC を既存の Lightning ページに追加するには、次の手順に従います。

1. 編集する Lightning ページに移動します。
2. 右上にある歯車アイコンを選択します。
3. \[ページの編集\] を選択します。
4. 以下の **\[Add a Tableau LWC to a Lightning page (Tableau LWC を Lightning ページに追加する)\]** セクションに進みます。

Tableau View または Tableau Pulse LWC を新しい Lightning ページに追加するには、次の手順に従います。

1. Salesforce アプリで、右上隅にある歯車を選択し、\[設定\] を選択します。
2. ナビゲーション ペインで、\[Quick Find (クイック検索)\] 検索バーに「Lightning アプリケーション ビルダー」と入力します。
3. \[Lightning アプリケーション ビルダー\] 設定ページを選択します。
4. \[新規\] を選択します。
5. 作成するページ タイプを選択します。Tableau LWC は、アプリ ページ、ホーム ページ、レコード ページで使用できます。
6. \[次へ\] を選択します。
7. 名前を入力して、新しいページのレイアウトを選択し、\[完了\] を選択します。

### Tableau LWC を Lightning ページに追加する

1. ページの左側にあるコンポーネント リストから、Tableau View コンポーネントまたは Tableau Pulse コンポーネントをページにドラッグ アンド ドロップします。
2. IDP を構成します。
    - [Tableau ビュー Lightning Web コンポーネントの構成](https://help.tableau.com/current/online/ja-jp/lwc_tableau_view.htm)
    - [Tableau Pulse Lightning Web コンポーネントの構成](https://help.tableau.com/current/online/ja-jp/lwc_tableau_pulse.htm)

### ページを保存してアクティブ化する

1. Tableau ビューまたは Tableau Pulse LWC の追加と構成が完了したら、\[保存\] を選択します。
2. 新しいページを作成した場合は、ユーザーに表示されるようにページをアクティブ化するよう求められます。\[有効化\] を選択します。
3. \[アクティベーション\] ページの \[Page Settings (ページの設定)\] タブで、名前を入力してアイコンを選択し、表示設定を選択します。
4. (オプション) \[アクティベーション\] ページの \[Lightning エクスペリエンス\] タブで、ページをさまざまな Lightning エクスペリエンス アプリに追加できます。
5. (オプション) \[アクティベーション\] ページの \[Mobile Navigation (モバイル ナビゲーション)\] タブで、ページをモバイル ナビゲーション メニューに追加できます。
6. \[保存\] を選択します。

## 構成可能な Tableau Lightning Web コンポーネント

Tableau Lightning Web コンポーネントが構成可能になり、カスタム Lightning Web コンポーネント内に埋め込んだり、ページ レイアウトをより柔軟に調整したりできるようになりました。

これにより、開発者は Tableau ビジュアライゼーションを、ページ上の独立した配置に限定せずに、Salesforce のより大規模なカスタムビルド エクスペリエンスの一部として組み込むことができます。このコンポーネントは、その他の LWC 内で使用したり、アプリケーション ロジックに基づいて動的にレンダリングしたりできます。

Tableau LWC を構成可能なコンテキストで使用する場合は、シームレスな認証に必要な構成がすべて整っていることを確認してください。構成には次のようなものがあります。

- 接続済みアプリの構成
- 信頼できる URL
- JWT 認証の設定
- ホスト マッピングとユーザー属性関数 (UAF) の構成

構成可能なコンポーネントを使用する際は、標準的な使用と同じ認証およびデータ アクセス パターンに従います。

## 複数の Tableau ビューの埋め込み

すべてのビューが同じサイトからのものである限り、Salesforce Lightning ページに複数の Tableau ビューを埋め込むことができます。Tableau は 1 つのセッションのみをサポートしており、そのセッションはサイトに固有です。最後に許可されたセッションにより、以前のセッションは消去されます。

複数のサイトからの Tableau ビューを埋め込むには、サイト固有の別の Lightning ページを作成する必要があります。

## モバイル向け Tableau LWC シングル サインオン

**注:** Tableau View および Pulse LWC は、iOS 17.2.1 以降で利用できます。

モバイル ユーザーで問題が起こるのを防ぐために、次のベスト プラクティスを検討してください。

- Lightening ページのタイプ: モバイル ユーザーはアプリ ページとレコード ページにアクセスできますが、ホーム ページにはアクセスできません。  
    
    **注:** レコード ページは、特定のタイプのレコードに関連付ける必要があります。
- デスクトップとモバイルの両方のユーザーに同じページを使用する場合は、\[有効化\] を選択して、Lightning ページがデスクトップとモバイルの両方のフォーム ファクターの組織の既定として設定されていることを確認します。
- カスタマイズされたビジュアル体験を提供するために、デスクトップとモバイル用に個別の Lightning ページを作成することを検討してください。Tableau ビュー コンポーネントの高さは固定されており、さまざまな画面サイズに合わせて動的に調整されません。
- スクロール バーをビューに追加するには、Tableau ビュー コンポーネントのプロパティ ペインから \[ツールバーの表示\] を選択します。
- アプリ ページのタイプでは、\[有効化\] を選択して \[Lightning エクスペリエンス\] タブを選択します。ページを LightningBolt リストに追加すると、モバイルでページが見つけやすくなります。
- モバイルでは、iOS は既定でサイト間のトラフィックをブロックします。モバイルの設定を開き、Salesforce 設定を選択して、\[Web サイト間のトラッキングを許可する\] をオンにします。詳細については、[「Web サイト間のトラッキングの有効化」](https://help.salesforce.com/s/articleView?id=sf.branded_apps_cross_site_tracking.htm&type=5)を参照してください。

## トークン認証を使用した Tableau LWC SSO のトラブルシューティング

### 保存された Tableau ホスト マッピングのホスト タイプを更新する

バージョン 254.10 より前のホスト マッピングを保存している場合は、Tableau ホストのタイプを更新する必要があります。

1. \[Tableau 埋め込み\] 設定ページで、保存したホスト マッピングに、Tableau Cloud、Tableau Server (サーバー全体の EAS)、Tableau Server (サイトレベルの EAS) のいずれかの Tableau ホスト タイプが含まれていることを確認します。
2. マッピングに他の Tableau ホスト タイプ (TABLEAU\_CLOUD や TABLEAU\_SERVER など) がある場合は、\[編集\] を選択してホスト マッピングを編集します。
3. \[Tableau ホスト マッピングの編集\] ページで、Tableau サイト ホスト タイプのドロップダウンから適切な設定を選択し、\[保存\] を選択します。
4. 必要に応じて、保存したすべてのマッピングに対して手順 1 ～ 3 を繰り返します。

### Salesforce と Tableau の構成を検証する

1. 発行者 URL と JWKS URI の値が Salesforce 設定と Tableau 設定の両方で一致し、JWKS URI が id/keys で終わっていることを確認します。
    
    - Tableau Cloud の場合は、1 つのタブで \[Salesforce 設定\] の \[Tableau 埋め込み\] ページを開きます。別のタブで、\[Tableau 設定\] の \[接続済みアプリ\] タブを開きます。\[接続済みアプリ\] タブで、\[外部認証サーバー\] を選択し、\[編集\] を選択します。\[発行者 URL\] と \[JWKS URI\] の値が一致し、JWKS URI が id/key で終わっていることを確認します。
    - Tableau Server の場合は、1 つのタブで \[Salesforce 設定\] の \[Tableau 埋め込み\] ページを開きます。次に、Tableau サービス マネージャー (TSM) Web インターフェイスにサインインし、\[ユーザー ID とアクセス\] に移動して、\[認可サーバー\] タブを開きます。
2. ホスト マッピングの確認: ホスト マッピングを保存した場合は、そのマッピングに正しいサイト ID とホスト タイプがあることを確認します。

### JWT トークンを検証する

Tableau ビュー Lightning Web コンポーネントのプロパティ エディターで、\[デバッグ モード\] を選択し、JWT トークンが期待どおりに動作していることを確認します。

1. コンソール ログを開き、トークンをコピーします。
2. [jwt.io](https://jwt.io/) Web サイトに移動し、トークンを \[エンコード済み\] フィールドに貼り付けます。
3. 次のことを確認してください。

- 件名 (「sub」) は Tableau ユーザー名と一致しています。
- Tableau Cloud および Tableau Server (サイトレベルの EAS) の場合、オーディエンス (「aud」) は「tableau: {サイト ID}」です。  
    Tableau Server (サーバー全体の EAS) の場合、オーディエンス (「aud」) は「tableau」です。
- スコープ (「scp」) には、「tableau:views:embed」と「tableau:insights:embed」の両方が含まれます。
- 発行者 (「iss」) EAS サーバーは正確です。

### ページの有効化を確認する

場合によっては、ユーザーが Lightning ページを作成しても、有効化されていない、またはどこにも割り当てられていないため、ユーザーがそれを見つけることができないことがあります。\[有効化\] を選択して、Lightning ページが目的のフォーム ファクターの組織の既定として設定されていることを確認します。

> [!TIP]
> 
> **ヒント:** デバッグするときは、リッチ テキストのコンポーネントをページにドラッグ アンド ドロップすると便利です。ページ タイプと埋め込もうとしているビュー URL の簡単な説明を追加します。これにより、エンド ユーザーが表示しているページが管理者が編集しているページであることを確認できます。

### Tableau ビュー LWC がシームレスな認証なしで動作していることを確認する (Tableau ビュー LWC のみ)

1. Lightning ページの \[Tableau ビュー\] ペインで、\[シングル サインオンの有効化\] のチェックボックスをオフにし、変更を保存します。
2. Tableau Server で、\[サイト ID\] フィールドが空であることを確認します。
3. 別のタブで Tableau にサインインしている場合は、サインアウトします。ビュー URL に移動すると、Tableau サインイン ページにリダイレクトされることを確認します。サインインしないでください。
4. Lightning ページに移動します。Tableau ビュー LWC には \[Tableau にサインイン\] ボタンが表示されます。
5. \[Tableau にサインイン\] を選択し、Tableau の認証資格情報を入力してサインインします。  
    **注:** ビューが読み込まれない場合は、Tableau への認証に広範な問題があることを示しています。

### エラー: LWC コンポーネントのバージョンはサポートされなくなりました (Tableau View LWC のみ)

このエラーを解決するには、次の手順に従ってください。

1. \[コンポーネント\] リストで「Tableau」を検索し、新しい \[Tableau ビュー\] コンポーネントをページにドラッグ アンド ドロップします。
2. 古いコンポーネントの \[Tableau ビュー\] ペインからすべてのプロパティをコピーして、新しいコンポーネントに上書きします。
3. 古いコンポーネントの削除アイコンを選択します。

### エラー: Tableau Pulse LWC を有効にするには、Salesforce 管理者に連絡して Tableau のシームレス認証を設定してください (Tableau Pulse LWC のみ)

このエラーを解決するには、このページの手順に従って、**Tableau LWC のシームレス認証を有効にしてください**。

## 関連項目

[接続済みアプリのトラブルシューティング](https://help.tableau.com/current/online/ja-jp/connected_apps_troubleshoot.htm#)

[EAS を登録して埋め込みコンテンツの SSO を有効にする](https://help.tableau.com/current/server/ja-jp/connected_apps_eas.htm)