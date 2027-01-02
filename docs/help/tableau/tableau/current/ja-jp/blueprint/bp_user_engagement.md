---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 45eee6353604297609e618d325b9e9b846920946be00998de7cf0d2c7c2be4b9
title: Tableau のユーザーエンゲージメント
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/blueprint/bp_user_engagement.md
canonical_url: https://help.tableau.com/current/blueprint/ja-jp/bp_user_engagement.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e628e29768b7de53ce6117f1be23a710b3ba19f4f0f76930bd7eaa68a6ec47f
description: Blueprint guidance on measuring direct and indirect user engagement such as logins and subscriptions.
---
[メイン コンテンツに進む](#main-content)

# Tableau のユーザーエンゲージメント

> [!TIP]
> 
> このコンテンツは、Tableau Blueprint の一部です。Tableau Blueprint は、組織がデータの活用方法を拡大および改善して、影響力を強化できるよう支援する成熟したフレームワークです。使用を開始する前に、まず[評価](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment)を受けてください。

エンゲージメントは、直接的および間接的なユーザー行動の指標です。直接的なエンゲージメントには、ダッシュボードの表示と操作、データソースへの接続、Web 作成が含まれます。また、間接的なエンゲージメントには、ユーザーに送信されるサブスクリプションとアラートが含まれます。Tableau Server の導入では、[Tableau Server Insights](https://github.com/tableau/community-tableau-server-insights) で[カスタム ビューを作成](https://help.tableau.com/current/server/ja-jp/adminview_postgres.htm)するために、Tableau Server リポジトリを使用します。Tableau Cloud サイト管理者は、[管理者インサイト](https://help.tableau.com/current/online/ja-jp/adminview_insights.htm)という名称の整備されたデータソースにアクセスできます。

### ログインの頻度

ユーザーは何回ログインしたか? (毎月) — ユーザーエンゲージメントを評価するには、まずログイン回数、1 回ログインし戻ってこなかったユーザー数、ログインしたことのないユーザー数を数値化します。たとえば 12 ユーザーが 1 回ログインして戻ってこなかったのなら、その理由を突き止めてください。Tableau Server インサイトおよび Tableau Cloud 管理者インサイトの両方で TS Events を使用します。

![ログイン頻度が表示された棒グラフ。ほとんどのユーザーは 1 回ログインしています。](/tableau/current/ja-jp/blueprint/ja-jp/Img/bp_user_engagement.png)

### 最終ログインからの日数

コンテンツの使用は習慣的になってきているか? (毎月) — 最終ログインからの日数を数値化すると、ユーザーが Tableau を使用しているかどうかがよくわかる指標になります。たとえば、0 ～ 49 日前に Tableau にログインしたユーザーが 4,065 人いる場合、Tableau の利用度は高いと言えます。この指標は、部門やチーム内のエンゲージメントを見るために人事データと結合すると、特に役立つようになります。Tableau Server インサイトおよび Tableau Cloud 管理者インサイトの両方で TS Users を使用します。

![時間の経過に伴うログイン頻度を視覚的に表した棒グラフ。最初の 50 日間に集中していることが顕著です。](/tableau/current/ja-jp/blueprint/ja-jp/Img/bp_user_engagement_1.png)

### サブスクリプションとアラート

サブスクリプションおよびアラートがユーザーに送信されているか? (毎月) — Tableau では、直接的なアクティビティ (パブリッシュ、表示、操作) と、間接的なアクティビティ (サブスクリプションとアラート) を考察することが大切です。ユーザーが直接コンテンツの操作を行っていなくても、サブスクリプションおよびアラートによってメールを受信している可能性があり、その数を確認する場合は、サスクリプション送信イベントおよびデータドリブンアラート送信イベントでフィルターします。Tableau Server インサイトおよび Tableau Cloud 管理者インサイトの両方で TS Events を使用します。

![サブスクリプションとサブスクライブされているアラートの数をユーザーのリストで表示する横棒グラフ。](/tableau/current/ja-jp/blueprint/ja-jp/Img/bp_user_engagement_3.png)

### コミュニティのエンゲージメント

ユーザーは必要なサポートを得られているのか? 組織内の Tableau コミュニティのユーザーエンゲージメントデータを定量化すると、よくある質問や全体的な導入面の問題を明瞭化させるのに役立ちます。この例では、内部コミュニティでの Data Doctor プログラムの効果を測定します。

よく使われる指標には、一定期間中の Data Doctor の予約数、質問してくる社員によるリピート利用率などがあり、これらは量的なベースラインを提供すると同時に、ユーザーが抱えている問題点に関する情報を提供します。その他の指標としては、Data Doctor チームや Tableau Champions チームの拡大、Tableau Days への参加者数などがあります。

![コミュニティ参加指標](/tableau/current/ja-jp/blueprint/ja-jp/Img/bp_community_engagement_metrics.jpg)