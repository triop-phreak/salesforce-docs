---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d6bf88fc149540afb8e00f4f887ee95da7c8d792d8f66b7b8daec7f950579401
title: サイトで Tableau の AI を有効にする
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/setup_tabAI_site_setting.md
canonical_url: https://help.tableau.com/current/online/ja-jp/setup_tabAI_site_setting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 244e5351eaaf5c64ba8462f230196a4810ad28d3a9d5b814a0b85c1d23d8e34f
description: Turn on AI in Tableau for your Tableau Cloud site.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Tableau Cloud サイトで AI を有効にする

> [!WARNING]
> 
> 2025 年 10 月 14 日以降、「Data Cloud」は「Data 360」というブランド名に変わりました。この変更の途上では、アプリケーションやドキュメントに「Data Cloud」と表示されることがあります。名前は新しいですが、機能と内容は変更されていません。

Tableau の AI は、信頼できる生成 AI 機能を Tableau プラットフォーム全体にもたらします。Tableau の AI は、Tableau Prep フローでデータをクリーニングするステップを提案したり、Tableau Prep フローや Viz の構築時に計算を作成したり、データを探索するためのインサイトに富んだ質問を推奨したり、主要なメトリクスを要約したり、データセットから直接、説得力のあるビジュアライゼーションを作成したり、ダッシュボードでインサイトを探索して収集するのを支援したりすることで、データ分析を強化できます。

Tableau の AI は生成 AI を搭載しており、[Einstein Trust Layer](https://help.tableau.com/current/tableau/ja-jp/tableau_gai_einstein_trust_layer.htm) とセキュリティ コントロールを継承しています。Tableau の AI の詳細については、「[Tableau の AI](https://help.tableau.com/current/tableau/ja-jp/about_tableau_gai.htm)」を参照してください。Einstein 生成 AI に関する一般的な情報については、Salesforce ヘルプの [「Einstein 生成 AI について」](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5)を参照してください。

このトピックには、4 つの異なるシナリオの手順が含まれています。それぞれのシナリオで、Tableau Cloud で使用する AI の設定に必要な手順を説明します。どのような手順を実施するかは、何をしようとしているかによって異なります。

- **AI を無料で試す**: Tableau Cloud の既存のお客様で、Tableau+ をお持ちでない方は、Tableau Agent の一部の機能を 60 日間トライアルでご利用いただけます。詳細については、[既存のサイトで Tableau Agent を試す](#Try-AI-Discover)を参照してください。
- **トライアルのお客様:** トライアル版で Tableau の AI を試す場合は、このトピックの後半の手順[Tableau Cloud の新しいサイト トライアルで Tableau AI を有効にする](#GenAI_trial)に進んでください。
- **Tableau Pulse のお客様:** Tableau Cloud 管理者は、Tableau Pulse の「Q&A に聞く」でインサイト サマリーとより優れたセマンティック マッチを有効にすることができます。詳細については、[「Tableau Pulse における Tableau の AI」](https://help.tableau.com/current/online/ja-jp/pulse_set_up.htm#tableau-ai-in-tableau-pulse)を参照してください。
- **Tableau Cloud+ および Tableau+ のお客様:** Tableau Cloud+ および Tableau+ のお客様は、Pulse の Tableau Agent を設定できるほか、他の生成 AI や Tableau Agent の機能も設定できます。これらの機能には Salesforce で追加の設定手順が必要です。[Tableau Cloud サイトを AI 用に設定する](#GenAI_config_SF_Tab)を参照してください。

**他のアプリケーションでの Tableau Agent へのアクセス**

- **Tableau Desktop** (バージョン 2025.1 以降): Tableau Cloud+ または Tableau+ で AI が有効になっている Tableau Cloud サイトにサインインしているユーザーは、Tableau Agent にアクセスして、ダッシュボード (バージョン 2026.2.4 以降) で Tableau Agent の設定を構成できるようになります。詳細については、Tableau Desktop および Web 作成ヘルプの[「Tableau Agent でビューを構築し、データを探索する」](https://help.tableau.com/current/pro/desktop/ja-jp/desktop_einstein.htm)を参照してください。
- **Tableau Prep** (バージョン 2025.2 以降): Tableau Cloud+ または Tableau+ で AI を有効にして Tableau Cloud サイトにサインインしているユーザーは、Tableau Prep Builder や Tableau Cloud で Tableau Agent にアクセスして、Tableau Prep の Web 作成でデータのクリーニングと変換を行えるようになります。この機能の詳細については、Tableau Prep ヘルプの「[Tableau Agent を使用して Tableau Prep フローを構築する](https://help.tableau.com/current/prep/ja-jp/prep_einstein.htm)」を参照してください。
- **Tableau Server** (バージョン 2025.3 以降): AI が有効になっている Tableau Server に接続する場合は、Tableau Agent を使用してください。Tableau Server で Tableau Agent を使用する方法については、「[Tableau Server サイトで AI を有効にする](https://help.tableau.com/current/server/ja-jp/sites_gai_server.htm)」を参照してください。

## Tableau Cloud で AI を有効にするための前提条件

**注**: Government Cloud ユーザーは、Tableau の AI を利用することはできません。

Tableau Cloud のお客様には、サイトで生成 AI を設定するためのオプションがいくつかあります。必要な手順は、アクセスできる機能と使用したい機能によって異なります。

- インサイト サマリーや「Q&A に聞く」のより優れたセマンティック マッチなどの Tableau Pulse 機能は、Tableau Cloud サイト設定で有効にする必要がありますが、Salesforce 組織にログインする必要はありません。
- Tableau Pulse の Tableau Agent は、Tableau Cloud サイト設定でオンにする必要があり、Salesforce 組織への接続も必要です。詳細については、「[Tableau Cloud サイトを AI 用に設定する](#GenAI_config_SF_Tab)」と「[Tableau Pulse における Tableau の AI](https://help.tableau.com/current/online/ja-jp/pulse_set_up.htm#tableau-ai)」を参照してください。
- Tableau Cloud Web 作成、Tableau Prep、Tableau Catalog などの他の機能で生成 AI を 使用するには、Tableau Cloud+ または Tableau+ が必要であり、Tableau と Salesforce の両方で設定を行う必要があります。手順については、[Tableau Cloud サイトを AI 用に設定する](#GenAI_config_SF_Tab)を参照してください。これらの機能のために Tableau の AI を有効にするには、以下が必要です。
    
    - Tableau Cloud+ または Tableau+ を使用した Tableau Cloud サイト。詳細については、[「About Tableau Cloud+ Edition」](https://help.tableau.com/current/online/en-us/to_tab_cloud_plus_features.htm)または[「About Tableau+」](https://help.tableau.com/current/online/ja-jp/to_tab_plus_features.htm)を参照してください。
    - Einstein 生成 AI が設定されている Salesforce 組織。Tableau Cloud+ または Tableau+ を購入すると、Salesforce 組織をお持ちでない場合は Salesforce 組織がプロビジョニングされますが、Einstein 生成 AI 用に設定する必要があります。以下の手順に従ってください。
    - Data Cloud インスタンス。Tableau Cloud+ を購入すると、Data Cloud インスタンスをまだお持ちでない場合は Data Cloud インスタンスが提供されます。
    - Tableau と Salesforce の適切なパーミッションと認証資格情報。これらについては以下で説明します。
    
    詳しい手順については、以下の[Tableau Cloud サイトを AI 用に設定する](#GenAI_config_SF_Tab)を参照してください。

### Tableau と Salesforce を接続するためのパーミッションと認証資格情報

Salesforce 組織を Tableau サイトに接続するには、次の役割とパーミッションがあるユーザー認証資格情報が必要です。

- **Tableau**: _Tableau Cloud サイト管理者 (Explorer または Creator)_ の役割。このサイト ロールの設定とそのパーミッションの詳細については、「[ユーザーのサイト ロールの設定](https://help.tableau.com/current/online/ja-jp/users_site_roles.htm)」を参照してください。
- **Salesforce**: _「アプリケーションのカスタマイズ」プロファイル_のパーミッションこの権限の詳細については、Salesforce ヘルプの「[「アプリケーションのカスタマイズ」プロファイル権限で付与されるプロファイル権限](https://help.salesforce.com/s/articleView?id=000386451&type=1)」を参照してください。
    
    Salesforce 組織に接続しようとしたときに「API\_CURRENTLY\_DISABLED: API is disabled for this User」というエラーが表示される場合は、\[システム\] > \[システム権限\] でユーザー プロファイルを確認し、\[API の有効化\] チェックボックスがオンになっていることを確認します。

**注**: Salesforce 組織が Tableau Cloud+ または Tableau+ のお客様向けにプロビジョニングされる際、作成される管理者ユーザーには、あらかじめ \[アプリケーションのカスタマイズ\] 権限が割り当てられている必要があります。この権限の詳細については、Salesforce ヘルプの「[カスタム権限](https://help.salesforce.com/s/articleView?id=sf.custom_perms_overview.htm&type=5)」と「[カスタム設定の権限の付与](https://help.salesforce.com/s/articleView?id=sf.cs_grant_permission.htm&type=5)」を参照してください。

## Tableau Cloud サイトを AI 用に設定する

Tableau で生成 AI を最大限に活用するには、Salesforce と Tableau Cloud サイトの両方で設定を変更する必要があります。これは複数のステップから成るプロセスです。次の手順でその実行方法を説明します。これらのオプションは Tableau+ のお客様がご利用いただけます。

設定は、主に 2 つの部分からなります。1 つは Einstein 生成 AI を Salesforce で設定することであり、もう一つは Einstein 生成 AI を Tableau Cloud サイトで設定することです。

**注**: Tableau+ を使用した Salesforce のインスタンスが既にある場合は、Salesforce 管理者の協力を得て Salesforce 組織を適切に設定する必要があります。Salesforce 管理者が Salesforce org の設定を完了したら、必要なパーミッションのある Salesforce ユーザーの認証資格情報を Tableau 管理者に提供してもらいます。その後、Tableau 管理者はこれらの認証資格情報を使用して、Tableau とその Salesforce 組織の AI への接続を有効にすることができます。

以下に手順の概要と、その後で手順の詳細を示します。

- Salesforce で Einstein 生成 AI を設定する。
    
    [ステップ 1: Salesforce 組織を有効化する](#GenAI_activate_SForg)。
    
    [ステップ 2: Data Cloud アーキテクト ユーザーを設定する](#setup_dc_permissions)。
    
    [ステップ 3: Data Cloud を有効化する](#GenAI_enable_DC)。
    
    [ステップ 4: Salesforce 組織を設定する](#configure_SF_org)。

- [Tableau の AI を設定する](#GenAI_config_Tab)

### Salesforce で Einstein 生成 AI を設定する

Salesforce 組織に Einstein 生成 AI を設定するには、次の手順を実行します。

#### ステップ 1: Salesforce 組織を有効化する

購入が完了すると、Salesforce 組織をまだお持ちでない場合は、Salesforce から新しい Salesforce 組織を有効化するための招待状がメールで送信されます。有効化すると、Salesforce 組織がプロビジョニングされ、Salesforce 組織ユーザーの作成が完了します。

**注**: 既存の Salesforce 組織を指定した場合は、Salesforce 管理者と協力して Data Cloud と Einstein 生成 AI を有効にします。組織が Data Cloud One Companion として構成されている場合は、接続先のホーム組織で「生成 AI の設定」手順を実行する必要があります。詳細については、Salesforce ヘルプの「[Data Cloud One](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one.htm&type=5)」を参照してください。

#### ステップ 2: Data Cloud アーキテクト ユーザーを設定する

Data Cloud を有効にするには、\[Data Cloud アーキテクト\] パーミッション セットが必要です。設定メニューに \[Data Cloud の設定\] が表示されていない場合は、このセクションの手順を実施します。それ以外の場合は、次のセクションに進み、Data Cloud を有効にします。

Data Cloud パーミッション セットの詳細については、Salesforce ヘルプの「[Data 360 標準権限セット](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)」を参照してください。

![Salesforce の設定メニュー。](/tableau/current/ja-jp/online/ja-jp/Img/tab_gai_data_cloud_setup2.png)

##### \[Data Cloud アーキテクト\] パーミッション セットをユーザーに追加する

1. 右上隅にある \[設定\] アイコン ![Salesforce 設定ギア アイコン](/tableau/current/ja-jp/online/ja-jp/Img/tab_gai_sf_setup_icon_19x20.png) を選択します。
2. ドロップダウン メニューから \[設定\] を選択します。
    
    ![Salesforce 設定メニューのオプション。](/tableau/current/ja-jp/online/ja-jp/Img/tab_gai_data_cloud_setup3.png)
3. クイック検索ボックスに「ユーザー」と入力し、検索結果から**「ユーザー」**を選択します。
    
    ![ユーザー設定メニュー](/tableau/current/ja-jp/online/ja-jp/Img/tab_gai_sf_setup_users.png)
4. \[ユーザー\] ページで、Data Cloud パーミッションを付与するユーザーを選択します。\[ユーザーの氏名\]、\[エイリアス\]、または \[ユーザー名\] をクリックし、そのユーザーのプロファイルを開いて編集します。
    
    ![Salesforce の管理者ユーザー一覧ページ。](/tableau/current/ja-jp/online/ja-jp/Img/tab_gai_sf_setup_user_list.png)
5. ユーザーに割り当てられたパーミッション セットを表示するには、\[ユーザープロファイル\] ページで \[パーミッション セットの割り当て\] にカーソルを当てて、\[割り当ての編集\] を選択します。\[Data Cloud アーキテクト\] または \[Data Cloud マーケティング管理者\] パーミッション セットがすでにそのユーザーに割り当てられている場合は、最初の 5 つのパーミッション セットに表示されます。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/tab_gai_sf_setup_user_permissions.png)
6. \[パーミッション セット\] ページで、\[利用可能なパーミッション セット\] から \[Data Cloud アーキテクト\] パーミッションを選択し、\[追加\] の矢印を選択して \[有効なパーミッション セット\] に追加します。\[保存\] を選択します。
    
    ![Salesforce のパーミッション セット ページ。](/tableau/current/ja-jp/online/ja-jp/Img/tab_gai_sf_setup_add_permissions.png)

これで、\[設定\] メニューに \[Data Cloud 設定\] が表示されます。

![Data Cloud 設定メニューのオプションが強調表示された Salesforce 設定メニュー](/tableau/current/ja-jp/online/ja-jp/Img/tab_gai_data_cloud_setup.png)

#### ステップ 3: Data Cloud を有効化する

プロビジョニングされた Salesforce 組織で Data Cloud を有効にします。Data Cloud を有効にするには、ユーザーに \[Data Cloud アーキテクト\] パーミッション セットが割り当てられている必要があります。Salesforce で Data Cloud を設定する方法の詳細については、Salesforce ヘルプの[「Data 360 の設定と有効化」](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5)を参照してください。

1. Salesforce で Salesforce 組織にログインします。
2. 右上隅にある \[設定\] アイコン ![Salesforce 設定ギア アイコン](/tableau/current/ja-jp/online/ja-jp/Img/tab_gai_sf_setup_icon.png) を選択します。
3. ドロップダウン メニューから \[Data Cloud 設定\] を選択します。このオプションが表示されない場合は、ユーザーに Data Cloud パーミッションが設定されていない可能性があります。その場合は、「[ステップ 2: Data Cloud アーキテクト ユーザーを設定する](#setup_dc_permissions)」の手順に従います。
    
    ![Data Cloud 設定メニューのオプションが強調表示された Salesforce 設定メニュー](/tableau/current/ja-jp/online/ja-jp/Img/tab_gai_data_cloud_setup.png)
4. \[Data Cloud 設定\] ページで、右下隅にある \[始める\] を選択して、組織の Data Cloud のプロビジョニングを開始します。これには数分かかる場合があります。
    
    ![Salesforce 組織の Data Cloud 設定ページ。](/tableau/current/ja-jp/online/ja-jp/Img/tab_gai_sf_setup_datacloud.png)

プロセスは自動的に実行されます。完了すると、ページは以下のようになります。

![初期設定が完了すると、「Data Cloud へようこそ」画面が表示されます。](/tableau/current/ja-jp/online/ja-jp/Img/tab_gai_sf_setup_datacloud2.png)

#### ステップ 4: Salesforce 組織を設定する

Einstein 生成 AI を有効にするように Salesforce 組織を設定します。Einstein Trust Layer をオンにし、データ マスキングを設定し、Einstein 生成 AI のデータ収集と保存をオンにするには、事前に Data Cloud の設定が完了している必要があります。

次の操作を実行する必要があります。

- Einstein 生成 AI をオンにして、Einstein と Data Cloud を同期し、生成 AI 機能を使用します。
- Einstein Trust を設定し、個人識別情報 (PII) のデータ マスキングを設定します。
- (オプション) Einstein のデータ収集と保存をオンにして、Einstein 生成 AI の監査およびフィードバック データを Data Cloud に保存できるようにします。

詳細については Salesforce ヘルプの[「Einstein 生成 AI の設定」](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5)を参照してください。

##### Einstein をオンにする

1. Salesforce 組織で、まだ \[設定\] ページが表示されていない場合は、ページの右上隅にある \[設定\]![Salesforce 設定ギア アイコン](/tableau/current/ja-jp/online/ja-jp/Img/tab_gai_sf_setup_icon.png) アイコンを選択します。次に、ドロップダウン メニューから \[設定\] を選択します。
2. \[設定\] のクイック検索ボックスに「Einstein 設定」と入力し、検索結果から \[Einstein 設定\] を選択します。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/tab_gai_sf_setup_einstein.png)
3. \[Einstein をオンにする\] を有効にします。

![Einstein 生成 AI、Trust、監査を有効にするオプションを含む Einstein 設定ダイアログ](/tableau/current/ja-jp/online/ja-jp/Img/tab_gai_sf_einstein_setup.png)

##### Einstein Trust Layer を設定する

Einstein Trust Layer は、プロンプト内の機密情報を大規模言語モデル (LLM) に送信する前に識別してマスキングします。Einstein Trust Layer はデータ マスキングを使用して、個人を識別可能な情報 (PII) などの機密データが外部 LLM に公開されないようにします。このステップを完了すると、生成 AI への信頼を築き、エンドユーザー エクスペリエンスに統合されるデータ プライバシー制御をパーソナライズできます。

**注**: Einstein Trust Layer をオンにしてデータ マスキングを設定する前に、Data Cloud の設定が完了している必要があります。

1. \[Einstein 設定\] ページの \[Einstein Trust Layer 設定の構成\] セクションで、\[Einstein Trust Layer に移動\] を選択します。
2. \[Einstein Trust Layer\] ページで、\[大規模言語モデルのデータ マスキング\] をオンにし、組織の PII マスキング オプションを設定します。
    
    ![Einstin Trust Layer と PII マスキング設定ページ。](/tableau/current/ja-jp/online/ja-jp/Img/tab_gai_sf_setup_trust_pii.png)
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/tab_gai_sf_setup_trust_pii_2.png "Einstin Trust Layer PII マスキング設定。")

##### Einstein 生成 AI のデータ収集と保存をオンにする

Salesforce 組織での生成 AI の使用状況を追跡し、AI の使用が組織のセキュリティ、プライバシー、規則、AI ガバナンスのポリシーに準拠していることを確認します。この機能は Data Cloud クレジットを消費する可能性があります。詳細については、「[Tableau の AI の使用量](https://help.tableau.com/current/tableau/ja-jp/tableau_gai_usage.htm)」を参照してください。

**注**: Einstein 生成 AI のデータ収集と保存を有効にする前に、Data Cloud の設定が完了している必要があります。

1. \[設定\] のクイック検索ボックスに「Einstein Audit」と入力し、検索結果から \[Einstein の監査、分析、モニタリングの設定\] を選択します。
    
    ![\[Salesforce 組織の設定\] のクイック検索ボックスで、Einstein フィードバック ページを検索します。](Img/tab_gai_sf_setup_feedback.png)
2. \[Einstein の監査、分析、モニタリングの設定\] ページで、\[監査とフィードバック\] をオンにします。Einstein 生成 AI の監査データが Data Cloud で利用できるようになるまでには数時間かかる場合があります。
    
    ![Salesforce 組織の \[Einstein フィードバック\] ページ。](Img/tab_gai_sf_setup_feedback2.png)

### Tableau の AI を設定する

以下の手順に従って、Tableau Cloud の特定の機能に対して生成 AI 機能を有効化します。一部の機能については、単一のユーザー グループに対して有効にするか、サイト上のすべてのユーザーに対して有効にするかを選択できます。詳細については、「[グループ内のユーザーに対して Tableau の AI を有効にする](#AI_user_groups)」を参照してください。

**注:**この機能は、Einstein Trust Layer 上に構築された生成 AI を使用します。ユーザー体験にシームレスに統合されたデータとプライバシーの制御により、データは安全かつセキュアに保たれます。詳細については、[「Einstein Trust Layer」](https://help.tableau.com/current/tableau/ja-jp/tableau_gai_einstein_trust_layer.htm)を参照してください。

1. 管理者として Tableau Cloud にサインインします。
2. 生成 AI 機能を有効にするサイトで、\[設定\] を選択します。
3. (オプション) \[機能別の AI 設定\] セクションで、\[アクション\]![\[アクション\] メニュー。](Img/tab_gai_site_setting_actions_menu_24x13.png) メニューを選択し、\[Tableau Pulse: 主要なメトリクスのインサイトを要約する\] と \[Tableau Pulse: 質問する際に、どの言語でもインサイトの意味的な一致を高める\] の横にある \[オンにする\] を選択します。これらの機能には Salesforce 組織は必要ありません。
4. Salesforce 組織にログインします。
    
    - \[Salesforce へ接続\] を選択します。
    - \[ログイン | Salesforce\] ページで、Salesforce 組織の Salesforce ユーザーの認証資格情報を入力します。
        
        - Salesforce ユーザーの ID には \[「アプリケーションのカスタマイズ」プロファイル\] 権限を割り当てる必要があります。詳細については、Salesforce ヘルプの「[「アプリケーションのカスタマイズ」プロファイル権限で付与されるプロファイル権限](https://help.salesforce.com/s/articleView?id=000386451&type=1)」を参照してください。
        - Salesforce 組織で Einstein 生成 AI がオンになっている必要があります。
        
        ![ユーザー名とパスワードのフィールドと青い \[ログイン\] ボタンがある Salesforce ログイン ページ。](Img/tab_gai_site_login_sf.png)
    - \[アクセスの許可\] ページで、\[許可\] を選択します。
    - Salesforce 組織に正常に接続した後、必要に応じて、接続を編集、テスト、削除することもできます。
        
        ![\[接続\] セクションが表示されている、Tableau の AI サイト設定。](Img/tab_gai_site_setting_agent_cloud_connect.png)
5. Tableau のオンにする AI 機能ごとに、\[アクション\] ![\[アクション\] メニュー](Img/tab_gai_site_setting_actions_menu.png) メニューを選択してから、\[オンにする\] を選択します。以下の機能から選択できます。
    
    - Pulse の Tableau Agent: 会話型分析でより深いインサイトを明らかにします: ユーザーは、Pulse の Tableau Agent を使用して複数のメトリクスを調べられるようになります。Pulse の Tableau Agent は統計アルゴリズムを使用して、グループ化されたメトリクスを調べ、関連性、関心度、調査価値の高いインサイトを明らかにします。この機能の詳細については、[「Pulse の Tableau Agent をオンにする」](https://help.tableau.com/current/online/ja-jp/pulse_set_up.htm#turn-on-enhanced-qa-discover-in-tableau)を参照してください。
        
        **注:** Pulse では「拡張 Q&A (詳しく学ぶ)」の名称が「Tableau Agent」に変更されました。機能は同じままです。変更されたのは名前だけです。
    - 作成での Tableau Agent: 対話形式の UI を使用して、Viz を作成したり、タスクを実行したりします: Tableau Cloud Web 作成および Tableau Desktop (バージョン 2025.1 以降) において、ユーザーが Tableau Agent の支援を受けて Viz を作成したり、計算を作成して理解したりできるようになります。Tableau Agent の詳細については、[「Tableau Agent でデータを探索する」](https://help.tableau.com/current/online/ja-jp/web_author_einstein.htm)を参照してください。
    - ダッシュボードの Tableau Agent: ダッシュボードの概要とインサイトを提供し、ユーザーが自然言語を使用してデータに関する質問を行えるようにします: ダッシュボードの利用者は、ダッシュボードに関する概要やインサイトをすばやく取得したり、参照元データに対してクエリを実行してデータに関する質問をしたりできるようになります。ダッシュボードの作成者は、これらの機能へのアクセスを制御するだけでなく、含めるワークシートやインサイトを設定することもできます。詳細については、[「ダッシュボードの Tableau Agent」](https://help.tableau.com/current/pro/desktop/ja-jp/dashboard_narratives_overview.htm)を参照してください。
        
        **注**: ダッシュボードでの Tableau Agent を使用するには、ユーザーは Tableau Agent を使用するすべてのワークブックで \[AI へのアクセス\] および \[フル データ クエリ\] のパーミッション機能を持っている必要があります。\[フル データ クエリ\] のパーミッションにより、エージェントが機能するために必要な参照元データへのアクセスが確保されます。管理者は、ユーザーが Tableau Agent で直接アクセス パーミッションを要求できるようにオプションを設定することもできます。詳細については、[ユーザーがダッシュボードの Tableau Agent にアクセスするためのパーミッションを要求できるようにする](#request_permissions)および[「パーミッション」](https://help.tableau.com/current/online/ja-jp/permissions.htm#DashboardAgent)を参照してください。
    - Tableau Prep の Tableau Agent: データをクリーニングして変換するステップを提案します: ユーザーは、Tableau Agent を利用してデータのクリーニング、計算フィールドの作成、フローの作成を行えるようになります。この機能は、Tableau Cloud の Tableau Prep Web 作成および Tableau Prep Builder (バージョン 2025.2 以降) で使用できます。Tableau Prep の Tableau Agent の詳細については、[「Tableau Agent で Tableau Prep フローを作成する」](https://help.tableau.com/current/prep/ja-jp/prep_einstein.htm)を参照してください。
    - Tableau Catalog の Tableau Agent: アセットの説明を下書きします: ユーザーがデータ ソース、ワークブック、テーブルの説明を自動的に生成できるようになります。Tableau Catalog の生成 AI に関する詳細については、[「Web コンテンツの管理」](https://help.tableau.com/current/pro/desktop/ja-jp/qs_content_page.htm)を参照してください。
    - Tableau Knowledge: ビジネス知識を管理および最適化して AI エージェントの精度を向上させます: Tableau Knowledge を使用して、接続されたナレッジ グラフを作成します。このグラフでは、信頼できる Tableau Cloud コンテンツ (ワークブック、データ ソース、シート) と、組織のコンテキストおよびビジネス設定を組み合わせます。詳細については、「Tableau Knowledge について」を参照してください。
        
        ![利用可能な AI 機能のリストが表示されている Tableau の AI サイト設定セクション。](/tableau/current/ja-jp/online/ja-jp/Img/tab_gai_site_setting_agent_264.1.png)

#### グループ内のユーザーに対して Tableau の AI を有効にする

Tableau の AI 機能は、単一のユーザー グループに対して有効にすることも、サイト上のすべてのユーザーに対して有効にすることもできます。現在、このオプションは、Pulse の Tableau Agent (一部の機能)、作成での Tableau Agent、Tableau Prep の Tableau Agent の各機能で利用できます。Tableau のこれらの AI 機能のユーザー グループを作成する方法については、「[グループを作成してユーザーを追加する](https://help.tableau.com/current/online/ja-jp/to_add_users_groups.htm)」を参照してください。

1. \[Tableau の AI\] で、グループ アクセスを設定する機能の \[アクション\]![\[アクション\] メニュー。](Img/tab_gai_site_setting_actions_menu_24x13.png) メニューを選択します。
2. 機能がオンになっていない場合は、\[オンにする\] を選択します。
3. \[アクション\] ![\[アクション\] メニュー。](Img/tab_gai_site_setting_actions_menu_24x13.png) メニューをもう一度選択し、\[ユーザー グループの選択\] を選択します。
    
    ![\[アクション\] メニューの \[Select User Group (ユーザー グループの選択)\]。](Img/tab_gai_site_setting_actions_group_menu.png)
4. \[Select User Group (ユーザー グループの選択)\] ダイアログで、単一のユーザー グループを選択してから、\[適用\] をクリックします。このユーザー グループのユーザーのみが、選択した機能領域の Tableau Agent にアクセスできるようになります。他のすべてのユーザーは Tableau Agent アイコンをクリックできるかもしれませんが、パーミッション エラーが表示されます。
    
    ![\[Select User Group (ユーザー グループの選択)\] ダイアログ。](Img/tab_gai_site_setting_select_user_groups.png)
5. ページの上部にある \[保存\] をクリックして、サイトの設定を保存します。

#### ユーザーがダッシュボードの Tableau Agent にアクセスするためのパーミッションを要求できるようにする

ダッシュボードの Tableau Agent を使用するには、ユーザーにワークブックで \[AI へのアクセス\] と \[フル データ クエリ\] の両方のパーミッションが付与されている必要があります。これらのパーミッションを持たずに Tableau Agent を開くユーザーが、ダッシュボード ビューから直接パーミッションを要求できるようにすることができます。有効にすると、ユーザーがダッシュボードで Tableau Agent を開いたときに \[アクセスを要求\] オプションが表示されます。アクセス要求のメールは、必要なパーミッションを付与できるコンテンツ所有者またはプロジェクト所有者に送信されます。

1. Tableau Cloud サイトにサイト管理者としてサインインします。
2. ナビゲーション ペインで \[設定\] をクリックします。
3. \[全般\] タブで、\[AI 機能へのアクセスを要求\] セクションまでスクロールします。
4. \[ユーザーが AI へのアクセスおよびフル データ クエリのパーミッションをリクエストできるようにする\] チェック ボックスを選択します。
    
    ![\[AI 機能へのアクセスを要求\] オプションを有効にするための \[サイト設定\] ダイアログ。](Img/tab_gai_dashboard_site_settings_request_access.png)
5. \[設定\] ページの上部または下部にある \[保存\] をクリックします。

## Tableau Cloud の新しいサイト トライアルで Tableau AI を有効にする

Tableau Cloud の無料トライアルにサインアップすると、新しい Tableau サイトで Tableau の AI をテストできます。トライアルを開始するには、[登録フォームを記入する](https://www.tableau.com/ja-jp/products/trial)か、営業担当にご連絡ください。サインアップすると、新しい Tableau Cloud サイトにアクセスできるようになります。

トライアル ユーザーの場合、ほとんどの設定が自動的に行われます。トライアルではリクエストは無料ですが、1 時間あたりに実行できるリクエストの数に制限が適用される場合があります。

Tableau Cloud の新しいサイトのトライアルには、Tableau の次の AI 機能が含まれています。

- Pulse の Tableau Agent。Tableau Pulse のインサイト サマリーと、質問時の Tableau Pulse のセマンティック マッチングには Tableau+ は必要ないため、これらの機能を有効にするためにトライアル サイトは必要ありません。
- Tableau Agent の機能は、Web 作成、Tableau Desktop (バージョン 2025.1 以降)、Tableau Prep Builder (バージョン 2025.2 以降) で利用できます。
- ダッシュボードの Tableau Agent。

トライアル版を使用する場合、次の機能とオプションは使用できません。

- Tableau Catalog の Tableau Agent
- Tableau Knowledge
- カスタマイズされたデータ ラベル
- Data Cloud の監査証跡

> [!TIP]
> 
> **ヒント:** 既存の Tableau サイトにすべての Tableau AI 機能のトライアルを追加することはできません。ただし、既存のサイトで Pulse の Tableau Agent を試すことができます。詳細については、[既存のサイトで Tableau Agent を試す](#Try-AI-Discover)を参照してください。

Tableau の AI の使用を開始するには、次の手順を実行します。

1. Tableau Cloud サイトにサイト管理者としてサインインします。
2. \[設定\] を選択します。
3. \[Tableau の AI\] セクションの \[機能別の AI 設定\] で、\[アクション\]![\[アクション\] メニュー](Img/tab_gai_site_setting_actions_menu.png) メニューを選択してから、\[オンにする\] を選択します。
    
    **注**: 一部の機能については、単一のユーザー グループに対して有効にするか、サイト上のすべてのユーザーに対して有効にするかを選択できます。詳細については、「[グループ内のユーザーに対して Tableau の AI を有効にする](#AI_user_groups)」を参照してください。
    
    ![Tableau の AI サイト設定ページでは、トライアル サイトの AI 機能をオンにできます。](/tableau/current/ja-jp/online/ja-jp/Img/tab_gai_admin_trials_264.1.png)
4. 以下の機能から選択できます。
    
    - Tableau Pulse インサイト サマリー: ユーザーがフォローしているメトリクスの主要なインサイトを要約します: ユーザーにパーソナライズされたインサイトのサマリーが表示され、メトリクスの重要な変化の概要を簡単に把握できるようになります。Tableau Pulse の生成 AI に関する詳細については、「[Tableau Pulse における Tableau の AI](https://help.tableau.com/current/online/ja-jp/pulse_set_up.htm#tableau-ai-in-tableau-pulse)」を参照してください。
    - Tableau Pulse セマンティック マッチング: 「Q&A に聞く」を使用したときに、あらゆる言語でインサイトのマッチが向上します: ユーザーが「Q&A に聞く」を使用して、単一のメトリクスを任意の言語で探索したときに、最適なセマンティック結果が得られるようになります。この機能の詳細については、「[Tableau で「Q&A に聞く」のセマンティック マッチを向上させる設定をオンにする](https://help.tableau.com/current/online/ja-jp/pulse_set_up.htm#turn-on-better-semantic-matches-for-ask-qa-in-tableau)」を参照してください。
    - Pulse の Tableau Agent: 会話型分析でより深いインサイトを明らかにします: ユーザーは、Pulse の Tableau Agent を使用して複数のメトリクスを調べ、関連性があるインサイト、興味深いインサイト、調査する価値のあるインサイトを明らかにできるようになります。この機能の詳細については、[「Pulse の Tableau Agent をオンにする」](https://help.tableau.com/current/online/ja-jp/pulse_set_up.htm#turn-on-enhanced-qa-discover-in-tableau)を参照してください。
    - 作成での Tableau Agent: 対話形式の UI を使用して、Viz を作成したり、タスクを実行したりします: ユーザーが Tableau Agent の支援を受けて、Viz を作成したり、計算を作成して理解したりできるようになります。Tableau Cloud Web 作成における Tableau Agent の詳細については、[「Tableau Agent でデータを探索する」](https://help.tableau.com/current/online/ja-jp/web_author_einstein.htm)を参照してください。
    - ダッシュボードの Tableau Agent: ダッシュボードの概要とインサイトを提供し、ユーザーが自然言語を使用してデータに関する質問を行えるようにします: ダッシュボードの利用者は、ダッシュボードに関する概要やインサイトをすばやく取得したり、参照元データに対してクエリを実行してデータに関する質問をしたりできるようになります。ダッシュボードの作成者は、これらの機能へのアクセスを制御するだけでなく、含めるワークシートやインサイトを設定することもできます。詳細については、[「ダッシュボードの Tableau Agent」](https://help.tableau.com/current/pro/desktop/ja-jp/dashboard_narratives_overview.htm)を参照してください。この機能を有効にするには、まずオプトインする必要があります。
        
        **注**: ダッシュボードでの Tableau Agent を使用するには、ユーザーは Tableau Agent を使用するすべてのワークブックで \[AI へのアクセス\] および \[フル データ クエリ\] のパーミッション機能を持っている必要があります。\[フル データ クエリ\] のパーミッションにより、エージェントが機能するために必要な参照元データへのアクセスが確保されます。詳細については、[「パーミッション」](https://help.tableau.com/current/online/ja-jp/permissions.htm#DashboardAgent)を参照してください。
    - Tableau Prep の Tableau Agent: データをクリーニングして変換するステップを提案します: ユーザーは、Tableau Agent を使用してデータのクリーニング、計算フィールドの作成、フローの作成を行えるようになります。この機能は、Tableau Cloud の Tableau Prep Web 作成および Tableau Prep Builder (バージョン 2025.2 以降) で使用できます。Tableau Prep の Tableau Agent の詳細については、[「Tableau Agent で Tableau Prep フローを作成する」](https://help.tableau.com/current/prep/ja-jp/prep_einstein.htm)を参照してください。
5. Tableau ワークブック、ダッシュボード、または Tableau Prep フローに移動し、Tableau エージェントの ![Tableau Agent のアイコン。](/tableau/current/ja-jp/online/ja-jp/Img/tab_gai_desktop_agent_icon.png) アイコンを選択して Tableau Agent ペインを開き、リクエストを入力します。Tableau Prep Builder でアイコンを表示するには、ユーザーは Tableau の AI をオンにして Cloud サイトにサインインする必要があります。

**重要**: トライアル版の期限が切れた後に本番サイトで Tableau の AI を使用するには、Tableau Cloud+ または Tableau+ を購入し、Einstein 生成 AI が設定されている Salesforce 組織に接続し、このトピックで説明されている上記の設定ステップを完了する必要があります。

## 既存のサイトで Tableau Agent を試す

既存の Tableau サイトで \[AI を試す\] サイト設定を使用すると、Pulse の Tableau Agent を試すことができます。この無料トライアルは 60 日間であり、Pulse の Tableau Agent のみに限定されています。詳細については、[「Pulse の Tableau Agent を試す」](https://help.tableau.com/current/online/en-us/tableau_gai_trial.htm)を参照してください。Pulse の Tableau Agent は、以前は拡張 Q&A (ディスカバー) と呼ばれていました。

> [!TIP]
> 
> **ヒント:** 「既存の Tableau サイトで AI を試す」では、Web オーサリングまたはダッシュボード用の Tableau Agent へのアクセスは提供されません。Tableau のその他の AI 機能を試すには、Tableau Cloud の新しいサイトのトライアル版にサインアップする必要があります。詳細については、[Tableau Cloud の新しいサイト トライアルで Tableau AI を有効にする](#GenAI_trial)を参照してください。

Tableau+ をお持ちでないものの、既存の Tableau Cloud サイトがある場合は、\[AI を試す\] サイト設定を使用して Tableau Agent を試すことができます。

次の Tableau の AI 機能を試すことができます。

- Pulse の Tableau Agent
- Tableau Prep の Tableau Agent (バージョン 2026.3.1 以降)

この無料トライアルは 60 日間であり、Tableau Agent のこれらの機能のみに限定されています。Pulse の Tableau Agent は、以前は拡張 Q&A (ディスカバー) と呼ばれていました。詳細については、[「Pulse の Tableau Agent を試す」](https://help.tableau.com/current/online/ja-jp/tableau_gai_trial.htm)を参照してください。Tableau Prep の Tableau Agent の詳細については、[「Prep の Tableau Agent を無料で試す」](https://help.tableau.com/current/prep/ja-jp/prep_einstein.htm#try-tableau-agent-in-prep-for-free)を参照してください。

### トライアルを開始する

**注**: トライアルを開始する前に、Tableau Pulse がサイトですでに設定されていることを確認してください。Tableau Pulse をオンにする方法については、[「Tableau Pulse 用にサイトをセットアップする」](https://help.tableau.com/current/online/ja-jp/pulse_set_up.htm)を参照してください。

トライアルを開始した後は、一時停止することはできません。トライアルを開始すると、サイトで Pulse の Tableau Agent と Tableau Prep の Tableau Agent が自動的に有効になります。トライアルを開始すると、個々の機能はオフにできます。ただし、トライアルは 60 日間の全期間にわたって引き続き実行されます。

1. Tableau Cloud のナビゲーション ペインで \[設定\] を選択します。
2. \[Tableau の AI\] の \[AI を試す\] で、\[無料トライアルを開始\] を選択します。
3. 設定ページの上部で \[保存\] を選択します。
    
    ![無料で AI を試すための \[Tableau の AI\] サイト設定。](Img/tab_gai_admin_try_AI.png "tab_gai_admin")

トライアルには、これ以上の設定は必要ありません。Tableau の AI は Salesforce の Einstein 生成 AI を搭載していますが、トライアル期間中は Tableau サイトを Salesforce に接続する必要はありません。トライアル版は共有の Salesforce 組織に自動的に接続されます。

### トライアルを特定のユーザーに制限する

既定では、Tableau Pulse および Tableau Prep の Tableau Agent は、サイト上のすべてのユーザーが利用できます。Tableau Prep の Tableau Agent をテストできるユーザーを限定したい場合は、特定のユーザー グループにアクセス権を制限します。

1. Tableau Cloud のナビゲーション ペインで \[設定\] を選択します。
2. \[Tableau の AI\] の \[機能別の AI 設定\] で、対象の機能の \[アクション\] (...) メニューを選択します。
3. \[ユーザー アクセス\] を選択します。
4. アクセスを制限するユーザー グループを選択してから、\[適用\] を選択します。
    
    ![\[Select User Group (ユーザー グループの選択)\] ダイアログ。](Img/tab_gai_site_setting_select_user_groups.png)
5. 設定ページの上部で **\[保存\]** を選択します。