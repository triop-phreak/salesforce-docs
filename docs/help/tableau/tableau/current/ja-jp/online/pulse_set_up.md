---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc152befde81c09aabbc619c4e00264d16d42ed158aff4117f636f8b0c310c93
title: Tableau Pulse 用にサイトをセットアップする
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/pulse_set_up.md
canonical_url: https://help.tableau.com/current/online/ja-jp/pulse_set_up.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e7fa7e919151aceabeab86cee2004a96d55202a2e621b1e88eccb4417f2f491
description: Set up your Tableau Cloud site for Tableau Pulse and learn how to control governance for metrics.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Tableau Pulse 用にサイトをセットアップする

Tableau Pulse は、ユーザーにとって重要なメトリクスに関するパーソナライズされたインサイトを、仕事の流れの中で直接提供します。Creator、サイト管理者 Explorer、または Explorer (パブリッシュ可能) のサイト ロールを持つユーザーはメトリクス定義を追加できます。また、すべてのユーザーがメトリクスをフォローしてインサイトを見つけ、データの変更を把握できます。定義、メトリクス、およびそれらの作成方法の詳細については、[Tableau Pulse でメトリクスを作成する](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm)を参照してください。Viewer がメトリクスを操作する方法については、[Tableau Pulse でメトリクスを探索する](https://help.tableau.com/current/online/ja-jp/pulse_explore_metrics.htm)を参照してください。

![Pulse ホーム ページ](/tableau/current/ja-jp/online/ja-jp/Img/pulse_home.png)

メトリクスをフォローしているユーザーは、データに関するインサイトを含むダイジェストをメールまたは Slack で定期的に受け取ります。Tableau Pulse を使用すると、Tableau に定期的にアクセスしないユーザーでも、通常作業している環境から離れることなくデータを理解できます。これらのユーザーがさらに詳しく知りたい場合は、Tableau Cloud 上のメトリクスにアクセスして、ガイド付きのセルフサービスのデータ分析に参加し、さまざまな要因がデータにどのような影響を与えているかを確認できます。

## Tableau Pulse をサイトに展開する

Tableau Pulse を展開するためのサイト設定は、既定でオフになっています。Tableau Pulse を展開するとき、単一のユーザー グループに対して有効にするか、サイト上のすべてのユーザーに対して有効にするかを選択できます。組織全体が Tableau Pulse を利用できるようにする前に、Tableau Pulse のロールアウトを制御して、単一のグループに対して Tableau Pulse 有効にし、ユーザーのサブセットが Tableau Pulse を探索および評価できるようにすることもできます。Tableau Pulse のユーザー グループを作成する方法については、「[グループを作成してユーザーを追加する](https://help.tableau.com/current/online/ja-jp/to_add_users_groups.htm)」を参照してください。

Tableau Pulse を展開するには、サイトの設定ページにアクセスしてください。

1. Tableau Cloud のメイン ナビゲーション メニューから、\[設定\] を選択します。
2. \[Tableau Pulse\] > \[Deployment (展開)\] を選択してから、\[Tableau Pulse をオンにする\] を選択します。
3. Tableau Pulse をすべてのユーザーに対して有効にするか、指定したグループに対して有効にするかを選択します。
4. Tableau Pulse をグループに制限することを選択した場合は、\[グループ\] を選択します。
5. \[保存\] を選択します。

アクセス権のないユーザーが Tableau Pulse URL にアクセスすると、それを通知するメッセージを受け取ります。また、Tableau Pulse をグループに制限すると、検索してフォロワーを追加するときに使用できるのはそのグループだけになります。これは、それらの同じユーザーが別のグループに属している場合でも当てはまります。

### Tableau Pulse の API の利用可能性

Tableau Pulse を指定したグループに制限することは、外部 API レベルではサポートされていません。サイト設定が完全にオフになっている場合、API はユーザーに Tableau Pulse へのアクセスを許可しません。Tableau Pulse のサイト設定がオンになっている場合、埋め込みシナリオなど、API を介して Tableau Pulse が呼び出される状況では、Tableau Pulse が設定で指定されたグループに制限されているかどうかに関係なく、すべてのユーザーが Tableau Pulse にアクセスできます。Tableau Pulse の API の使用に関する詳細については、「[Tableau Pulse の埋め込み](https://help.tableau.com/current/api/embedding_api/ja-jp/docs/embedding_api_pulse.html)」と[Tableau Pulse REST API メソッド](https://help.tableau.com/current/api/rest_api/ja-jp/REST/rest_api_ref_pulse.htm)に関するページを参照してください。

### アクセス権のないユーザーに対して持続するダイジェストを停止する

Tableau Pulse を最初に展開すると、データ ソースをクエリして、メトリクス ダイジェストを送信するサービスは引き続き実行されます。これは、サイト設定がオンかオフかに関係ありません。サイト設定は、Tableau Pulse をナビゲーション メニューに表示するかどうかに加えて、ユーザーが Tableau Pulse ホームページと個々のメトリクス ページにアクセスできるかどうかを制御します。

Tableau Pulse のサービスは引き続き実行されるため、以前にアクセス権があり、メトリクスをフォローしていたユーザーは、それらのメトリクスのダイジェストを受け取ります。これは、それらのユーザーが属していないグループにアクセスを制限したり、Tableau Pulse へのアクセス権があるグループからそれらのユーザーを削除したりした場合でも当てはまります。これらのユーザーがダイジェストで送信されたメトリクスへのリンクを開こうとすると、Tableau Pulse へのアクセス権がないという通知を受け取り、これらのメトリクスのフォローを解除できなくなります。

Tableau Pulse にアクセスできないユーザーがダイジェストを受信しないようにするには、ユーザーがフォローしているメトリクスからそれらのユーザーを削除します。これは、Tableau Pulse をオフにする前か、Tableau Pulse を少数のユーザーに限定する前に行って、これらのユーザーがアクセスできないメトリクスへのリンクを含むダイジェストを受信しないようにします。

## サイトのセットアップ

Tableau 管理者は、ユーザーが Tableau Pulse を最大限に活用できるように支援できます。ユーザーが利用し始める前に、メトリクスに必要なデータがあることを確認し、オプション機能をオンにします。

- ユーザーがメトリクスを作成できるように、サイト上にパブリッシュされたデータ ソースがあることを確認します。メトリクスの具体的なデータ要件の詳細については、[Tableau Pulse 用にデータをセットアップする](https://help.tableau.com/current/online/ja-jp/pulse_data_source_requirements.htm)を参照してください。ユーザーがデータにアクセスできることを確認するには、[Tableau Pulse のガバナンスを理解する](#permissons)を参照してください。
- ユーザーが Slack で Tableau Pulse ダイジェストを受信できるようにするには、Tableau サイトを Slack に接続します。詳細については、「[Tableau と Slack ワークスペースの統合](https://help.tableau.com/current/online/ja-jp/slack_admin.htm)」を参照してください。
- ユーザーにパーソナライズされたインサイト サマリーを表示したい場合は、Tableau の AI をオンにします。詳細については、「[Tableau Pulse における Tableau の AI](#tableau-ai)」を参照してください。

従来のメトリクス機能は、2024 年 2 月に Tableau Cloud で廃止されました。サイト上の従来のメトリクスは Tableau Pulse に引き継がれません。従来のメトリクスがある場合は、データ ソース、メジャー、時間ディメンションをメモし、Tableau Pulse でもう一度作成します。従来のメトリクスの詳細については、[メトリクスの作成とトラブルシューティング (廃止)](https://help.tableau.com/current/online/ja-jp/metrics_create.htm)を参照してください。

## Tableau Pulse のガバナンスを理解する

設定とパーミッションの組み合わせにより、Tableau Pulse とその機能へのアクセス権限を制御します。

- サイト設定により、Tableau Pulse へアクセスできる機能と、生成 AI を使用する機能を表示できる機能を制御します。「[Tableau Pulse をサイトに展開する](#site-setting)」と「[Tableau Pulse における Tableau の AI](#tableau-ai)」を参照してください。
- データ ソースに対するパーミッションとデータ自体への権限付与により、メトリクスの表示機能とメトリクス定義の作成機能を制御します。[メトリクスを表示するためのパーミッション](#permissions-viewing)を参照してください。
- メトリクス定義の設定により、メトリクスの定義と目標を編集または削除できるユーザーを制御します。[メトリクスと目標を編集するためのパーミッション](#permissions-editing)を参照してください。

### サイト ロールが Tableau Pulse のアクセス権に与える影響

Tableau Pulse でメトリクス定義を作成、編集、削除するには、Creator、サイト管理者 Explorer、または Explorer (パブリッシュ可能) のサイト ロールを持っている必要があります。メトリクスの作成と表示、メトリクスのフォローとフォロワーの追加、メトリクスの目標の設定と編集には、サイト ロールによる制限はありません。アクションが許可されてないサイト ロールを持つユーザーは、付与されているパーミッションに関係なく、そのアクションを実行できません。

### メトリクスを表示するためのパーミッション

Tableau Pulse のメトリクスは Tableau Cloud のプロジェクト コンテンツ階層の一部ではなく、コンテンツ ベースのパーミッションによって管理されることもありません。つまり、ユーザーが個々のメトリクスを表示する権限を拒否することはできません。ただし、パブリッシュされたデータ ソースのパーミッションを調整することで、ユーザーがそのデータ ソースに基づいてメトリクスを表示できるかどうかを制御できます。また、ユーザーがメトリクスを表示するときに表示されるデータは、データ ソースに適用されている行レベルのセキュリティを考慮しています。

メトリクスを表示するには、ユーザーは次の権限を持っている必要があります。

- メトリクスが接続されているパブリッシュ済みデータ ソースに対する接続および表示のパーミッションの機能。パーミッションの詳細については、[パーミッションの機能とテンプレート](https://help.tableau.com/current/online/ja-jp/permissions_capabilities.htm)を参照してください。
- メトリクスが接続されているデータ ソース内のデータへのアクセス権。

Tableau Pulse では、データ ソースのデータベースまたはデータ接続へのサインインを求めるメッセージはユーザーに表示されません。代わりに、ユーザーがメトリクスのデータにアクセスするには、次のいずれかに該当する必要があります。

- データ ソースの認証資格情報が埋め込まれている。埋め込まれた認証資格情報の詳細については、[パブリッシュされたデータにアクセスするための認証資格情報を設定する](https://help.tableau.com/current/online/ja-jp/publishing_sharing_authentication.htm)を参照してください。
- ユーザーの認証資格情報は、シングル サインオンを使用してデータ ソースに渡される。
- ユーザーの認証資格情報は、データ ソースに保存されている。詳細については、[データ接続のために保存された認証資格情報の管理](https://help.tableau.com/current/online/ja-jp/manage_stored_credentials.htm)を参照してください。
- データ ソースは、データにアクセスするための認証をユーザーに求めない。

ユーザーが適切なパーミッションを持たないメトリクスを表示しようとすると、そのメトリクスが存在しない、またはそのメトリクスにアクセスするパーミッションがないことを示すメッセージが表示されます。

### メトリクス定義を作成するためのパーミッション

Creator、サイト管理者 Explorer、または Explorer (パブリッシュ可能) のサイト ロールを持つユーザーは、 メトリクス定義を作成できます。ユーザーによる定義の作成を拒否することはできませんが、メトリクスの定義を作成するときに、ユーザーが接続できるデータ ソースを制限することはできます。

データ ソースからメトリクスの定義を作成するには、ユーザーはデータ ソースに対してメトリクスの定義を作成できるパーミッションを持っている必要があります。また、そのデータ ソースに接続されるメトリクスを表示するために必要となるアクセス権も必要です。詳細については、[メトリクスを表示するためのパーミッション](#permissions-viewing)を参照してください。

ユーザーがデータ ソースに基づいてメトリクスを表示できるようにしたいが、そのデータ ソースに基づいてメトリクスを作成できないようにしたい場合は、表示および接続機能を許可し、メトリクスの定義の作成機能を拒否します。

### メトリクスを作成するためのパーミッション

Tableau Pulse でメトリクスを作成できるユーザーを制限する設定はなく、メトリクスの作成に対するサイト ロールの制限もありません。ユーザーが既存のメトリクスをフィルターすると、そのフィルターの組み合わせでメトリクスがまだ存在しない場合は、新しいメトリクスが作成されます。ユーザーは既存のメトリクスを表示できる限り、フィルターを調整して新しいメトリクスを作成できます。

### メトリクスと目標を編集するためのパーミッション

メトリクス定義の設定を調整すると、メトリクス定義を編集または削除できるユーザーと、その定義に基づいてメトリクスの目標を設定、編集、または削除できるユーザーを制御できます。これらの設定では、ユーザーが定義を編集する権限は、サイト ロールで許可されていない場合、付与されないことに注意が必要です。Tableau 管理者は、サイト ロールによってすべてのメトリクス定義と目標を編集する権限が付与されるため、編集者として追加する必要はありません。詳細については、[定義の編集と手動の目標やしきい値の編集を制限する](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#edit-permissions)を参照してください。

## ダイジェストを構成する

ユーザーが Tableau Pulse ダイジェストとオフサイクル アラートを受け取るタイミングと場所を制御できます。

### ユーザーがダイジェストを受信できるチャネルを制限する

ユーザーがメール、Slack、または Microsoft Teams のダイジェストとアラートを受信できるようにするかどうかを選択します。これらの設定は、サイト上のすべてのユーザーに影響を及ぼします。ユーザーは各自の Tableau Pulse の設定でチャネルをオフにすることもできます。

1. Tableau Cloud のメイン ナビゲーション メニューから、\[設定\] を選択します。
2. \[Tableau Pulse\] > \[ダイジェスト\] で、ユーザーがダイジェストを受信できるチャネルを選択します。
3. \[保存\] を選択します。

ユーザーが Slack または Microsoft Teams でダイジェストを受信できるようにするには、Tableau をこれらのアプリケーションに接続する必要があります。詳細については、「[Tableau と Slack ワークスペースの統合](https://help.tableau.com/current/online/ja-jp/slack_admin.htm)」および「[Microsoft 365 用 Tableau アプリのセットアップ](https://help.tableau.com/current/online/ja-jp/teams_set_up.htm)」を参照してください。

### ダイジェストの開始時刻とスケジュールを設定する

Tableau Pulse がダイジェストの生成を開始する時刻を変更することができます。また、週次および月次ダイジェストが生成される曜日と日付を設定することもできます。これらの設定は、データを特定の時刻または日に更新して、Tableau Pulse ダイジェストに最新のデータが含まれるようにする場合に便利です。

1. Tableau Cloud のメイン ナビゲーション メニューから、\[設定\] を選択します。
2. \[Tableau Pulse\] > \[Digest Schedule (ダイジェストのスケジュール)\] を選択してから、\[Digest start time (ダイジェストの開始時刻)\] を選択します。開始時刻は、ダイジェストが送信される時刻ではなく、Tableau Pulse がダイジェストの生成を開始する時刻です。ダイジェストを生成して送信するには、1 時間以上かかる場合があります。
3. 頻度が \[毎週\] と \[毎月\] の場合、Tableau Pulse がこれらのダイジェストを生成する曜日と日付を選択します。
4. \[保存\] を選択します。

## Tableau Pulse における Tableau の AI

Tableau の AI は、Tableau の生成型人工知能テクノロジーです。Tableau Pulse は Tableau の AI を使用して次の機能を提供します。

- フォローしているメトリクスに関する、パーソナライズされたインサイト サマリー
- 「Q&A に聞く」においてあらゆる言語で向上した意味的マッチング
- メトリクスとインサイトのグループを詳細に会話形式で探索するための Pulse の Tableau Agent

これらの機能の設定は既定でオフになっているため、使用するには Tableau Cloud で各設定を個別にオンにする必要があります。

**注**: Tableau Pulse における Tableau の AI 設定は、Tableau Pulse を展開する設定とは無関係です。つまり、Tableau Pulse をオンにしても、Tableau の AI 設定はオンになりません。

Tableau Pulse は、ご利用のサイトのデータを使用して生成 AI をトレーニングしません。Tableau の AI がプロンプトを処理して、インサイト サマリーまたはインサイト ブリーフを生成すると、プロンプトと応答は破棄されます。ご利用のデータは Tableau の外部には保存されず、Tableau の AI が収集する唯一のデータは、ユーザーがインサイト サマリーに関して自発的に送信するフィードバックのみです。Tableau の AI の詳細については、「[Tableau の Einstein 生成 AI](https://help.tableau.com/current/tableau/ja-jp/about_tableau_gai.htm)」を参照してください。

### メトリクスのインサイト サマリーをオンにする

複数のメトリクスをフォローすると、関心のあるメトリクス全体の最新のインサイトをすぐに確認できる概要が Tableau Pulse で表示されます。利用可能な場合、このインサイト サマリーはダイジェストと Tableau Pulse ホーム ページに表示されます。詳細については、「[インサイト サマリーで関心のあるメトリクスをハイライト](https://help.tableau.com/current/online/ja-jp/pulse_insights_platform_insight_types.htm#insight-summaries-highlight-metrics-of-interest)」を参照してください。

Tableau の AI は、ユーザーのサイトで既定でオフになっています。この設定をオンにすると、ユーザーはパーソナライズされたインサイト サマリーを確認することができ、メトリクスの重要な変化の概要を簡単に把握できるようになります。

**注**: この機能では、Salesforce 組織にログインする必要はありません。

1. Tableau Cloud のメイン ナビゲーション メニューで、\[設定\] を選択してから、\[全般\] タブを選択します。
2. Tableau の AI で、\[Tableau Pulse: 主要なメトリクスのインサイトを要約する\] を選択します。
3. \[保存\] を選択します。

**注**: Tableau Pulse における Tableau の AI 設定は、Tableau Pulse を展開する設定とは無関係です。つまり、Tableau Pulse をオンにしても、Tableau の AI 設定はオンになりません。

Tableau Pulse における Tableau の AI 設定をオンにすると、生成 AI が不正確または有害な応答を生成する可能性があることを知らせる通知がユーザーに表示されます。ユーザーは、表示されたインサイト サマリーの品質に関するフィードバックを、\[高く評価\] または \[低く評価\] を選択して残すことができます。

Tableau Pulse の Tableau の AI は、インサイト サマリーの文章を生成するために使用されますが、Tableau の AI はデータ インサイトの特定には関与しておらず、インサイト サマリーの数値が変更されていないことを確認するチェックも行われます。Tableau Pulse が見いだすインサイトは、従来の Tableau viz オーサリングのエクスペリエンスでデータ分析に使用されるのと同じ種類の統計モデリングに基づいています。

### Tableau で「Q&A に聞く」のセマンティック マッチを向上させる設定をオンにする

「Q&A に聞く」は、単一のメトリクスに基づいてインサイトを検出し、追加の質問を提案します。時間の粒度を調整したり、現在のメトリクス ビューにディメンション フィルターを適用したりする質問を入力できます。たとえば、「先週のカリフォルニアでの売上」、「テクノロジーに注目」、「昨日はどうだったか」といった質問を入力できます。詳細については、「[Tableau Pulse で質問してインサイトを発見する](https://help.tableau.com/current/online/ja-jp/pulse_ask_discover_qa.htm)」と「[Q&A で NLP に取り組み、すべての人に力を与える Tableau Pulse](https://www.tableau.com/ja-jp/blog/how-tableau-pulse-approaches-nlp-with-qa)」を参照してください。

「Q&A に聞く」のセマンティック マッチを向上させる設定は、ユーザーのサイトで既定でオフになっています。この設定をオンにすると、任意の言語で「Q&A に聞く」を使用して単一のメトリクスを調べるときに、最適なセマンティック結果が得られます。

この設定をオンにすると、「Q&A に聞く」を使用するときに、あらゆる言語のセマンティック マッチが強化されます。この設定がオンになっていると、質問とインサイトのテキストがセマンティック マッチの計算プロセスの一部として OpenAI に送信されます。OpenAI へのすべての呼び出しは [Einstein Trust Layer](https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_layer.htm&type=5) を経由します。

**注**: この機能では、Salesforce 組織にログインする必要はありません。

1. Tableau Cloud のメイン ナビゲーション メニューで、\[設定\] を選択してから、\[全般\] タブを選択します。
2. Tableau の AI で、\[Tableau Pulse: Gets better semantic matches on insights in any language when asking questions (Tableau Pulse: 質問したときに、「Q&A に聞く」のあらゆる言語で向上したセマンティック マッチを取得する)\] を選択します。
3. \[保存\] を選択します。

**注**: Tableau Pulse における Tableau の AI 設定は、Tableau Pulse を展開する設定とは無関係です。つまり、Tableau Pulse をオンにしても、Tableau の AI 設定はオンになりません。

Tableau Pulse における Tableau の AI 設定をオンにすると、生成 AI が不正確または有害な応答を生成する可能性があることを知らせる通知がユーザーに表示されます。ユーザーは、回答として表示されたインサイトの品質に関するフィードバックを、高評価または低評価を選択して残すことができます。

### Pulse の Tableau Agent を有効化する

Pulse の Tableau Agent は Tableau の AI を使用して、個々のメトリクスの分析にとどまらず、メトリクスのグループ間のつながりを明らかにします。詳細については、「[Tableau Pulse で質問してインサイトを発見する](https://help.tableau.com/current/online/ja-jp/pulse_ask_discover_qa.htm)」を参照してください。Pulse の Tableau Agent は Tableau+ の機能ですが、期間限定で無料で試用することができます。詳細については、[Pulse の Tableau Agent を試す](https://help.tableau.com/current/online/ja-jp/tableau_gai_trial.htm)を参照してください。

**注:** Pulse では「拡張 Q&A (詳しく学ぶ)」の名称が「Tableau Agent」に変更されました。機能は同じままです。変更されたのは名前だけです。

Pulse の Tableau Agent は、ご利用のサイトでは既定で無効になっています。この設定をオンにすると、Tableau Pulse のメトリクスのグループに基づいた会話型の質問および回答エクスペリエンスが有効になります。

**重要:** Pulse の Tableau Agent では、Salesforce 組織を Tableau Cloud に接続する必要があります。接続設定は、Tableau Cloud の \[全般\] 設定の \[Tableau の AI\] セクションの先頭にあります。また、選択した Salesforce 組織に対して Salesforce の Einstein 生成 AI を設定する必要があります。

Tableau Cloud で Tableau Agent in Pulse を利用可能にするには、Salesforce と Tableau Cloud サイトの両方で構成を変更する必要があります。[「AI 用に Tableau Cloud サイトを設定する」](https://help.tableau.com/current/online/ja-jp/setup_tabAI_site_setting.htm#configure-tableau-cloud-sites-for-ai)の複数ステップの手順に従います。

Pulse の Tableau Agent のトライアルでは、Salesforce 組織への専用接続は必要ありません。トライアルを開始する方法については、[Pulse の Tableau Agent のトライアルを開始する](https://help.tableau.com/current/online/ja-jp/tableau_gai_trial.htm#start-trial)を参照してください。

1. ヘルプ トピック「[AI 用に Tableau Cloud サイトを構成する](https://help.tableau.com/current/online/ja-jp/setup_tabAI_site_setting.htm#configure-tableau-cloud-sites-for-ai)」の手順に従います。
2. Tableau Cloud のメイン ナビゲーション メニューで、\[設定\] を選択してから、\[全般\] タブを選択します。
3. \[機能別の AI 設定\] で、\[Pulse の Tableau Agent: 会話型分析でより深いインサイトを明らかにします\] の行を見つけます。
4. \[アクション\] メニューから、\[オンにする\] を選択します。特定のユーザー グループに対してのみ機能を有効にするには、\[ユーザー アクセス\] を選択してから、アクセスを許可するグループを選択します。
5. \[保存\] を選択します。

**注**: Tableau Pulse における Tableau の AI 設定は、Tableau Pulse を展開する設定とは無関係です。つまり、Tableau Pulse をオンにしても、Tableau の AI 設定はオンになりません。

Tableau Pulse における Tableau の AI の設定を有効にすると、生成 AI が不正確または有害な応答を生成する可能性があることを知らせる通知がユーザーに表示されます。

## パーソナライズされたインサイト ランキング設定をオフにする

Tableau サイトでは、パーソナライズされたインサイト ランキング設定が既定でオンになっています。この設定をオンにすると、ユーザーはインサイトに対する賛成または反対のフィードバックを提供できるようになります。そのフィードバックは Tableau Pulse インサイト プラットフォームで使用され、ユーザーに表示するインサイトのタイプをさらにパーソナライズしてランク付けします。この設定は、Tableau Pulse を展開するための設定とは別のものです。

1. Tableau Cloud のメイン ナビゲーション メニューで、\[設定\] を選択してから、\[全般\] を選択します。
2. パーソナライズされたインサイト ランキングで、\[オンにする\] (ユーザーはフィードバックを送信して、受け取るインサイトを改善できます) を選択します。
3. \[保存\] を選択します。

パーソナライズされたインサイト ランキングがオフになっている場合、ユーザーは個々のインサイトに対する賛成または反対のフィードバックを送信できなくなります。

## メトリクスのトラブルシューティング

サイト上のユーザーがメトリクス定義を作成したり、メトリクスを表示したりしてもデータが表示されない場合は、データ ソースに問題がある可能性があります。今日の日付が時系列の現在の期間の始まりである場合 (その月の初日であるなど)、グラフにはその時点しか表示されません。これはデータ ソースの問題ではありません。期間が進むにつれて、時系列に新しいポイントが追加されます。

**ユーザーはメトリクス定義を作成しているが、プレビューにデータがない場合:** Tableau Pulse は、現在の期間の最初から現在までのプレビュー データを表示します。選択したメジャーに最近のデータがない場合、グラフ上にプレビューは表示されません。データ ソースをチェックして、データが更新されていることを確認します。

**ユーザーは以前はデータがあったメトリクスを表示しているが、現在はデータがない場合:**メトリクスで使用されているフィールドがデータ ソース内で削除または変更されていないか確認します。その変更を考慮してメトリクス定義を編集すると、その定義に基づいてすべてのメトリクスに変更が反映されます。詳細については、[メトリクス定義の編集](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#edit)を参照してください。