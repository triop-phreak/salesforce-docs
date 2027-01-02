---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a8d240c1d44fc515f70c1fa36e1727beb2fd679152cf53076bbe179daa758229
title: Tableau Pulse のリリース ノート
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/pulse_intro.md
canonical_url: https://help.tableau.com/current/online/ja-jp/pulse_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ca16efe431e0f1f31b2672acf5fc17349d0adec15b99ab65a5dad8765380983b
description: Release notes for Tableau Pulse.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Tableau Pulse のリリース ノート

Tableau Pulse の最近のリリースにおける新機能について説明しています。Tableau Pulse の一般的な情報については、[Tableau Pulse について](https://help.tableau.com/current/online/ja-jp/pulse_about.htm)を参照してください。このページのリリース ノートは Tableau Pulse に特化したものです。Tableau Cloud の他の機能については、[Tableau Cloud のリリース ノート](https://help.tableau.com/current/online/ja-jp/whatsnew_online.htm)を参照してください。

## リリース ノート

### 2026 年 10 月 23 日の追加

#### Pulse の Tableau Agent にデータ内の任意の日付について質問する (Tableau+ または \[AI を試す\] が必要)

Pulse の Tableau Agent に質問すると、3 日前のデータであっても、3 年前のデータであっても、カスタム カレンダーや比較の必要なしに、データをフィルタリングして質問に答えます。データ ソースに存在する任意の日付と、比較対象となる任意の日付を探索できます。以前は、メトリクス フィルターとして利用可能な累計期間、完了期間、ローリング期間についてのみ質問できました。

Pulse の Tableau Agent は、事前計算されたインサイトを使用して、これらの日付に関する質問に答えます。そのため、他の Tableau Pulse インサイトの基盤となっているものと同じ統計分析に基づいた信頼性の高いインサイトを得ることができます。ただし、Pulse の Tableau Agent がインサイトのメトリクス ソースへリンクするのは、その期間のメトリクスが生成できる場合に限られます。これは、その期間が、利用可能な累計期間、完了期間、ローリング期間のフィルターと一致している場合に可能です。

Pulse で Tableau Agent にアクセスする方法については、「[Pulse の Tableau Agent を使用して質問する](https://help.tableau.com/current/online/ja-jp/pulse_ask_discover_qa.htm#quick-query)」を参照してください。

![8 月および 9 月の市場シェアを 6 月および 7 月 と比較している Pulse の Tableau Agent](/tableau/current/ja-jp/online/ja-jp/Img/pulse_agent_specific_time_period.png)

### 2026 年 10 月 8 日の追加

#### リンクをメトリクスのディメンション要素に追加する

メトリクスの内訳およびインサイトの棒グラフにリンクを追加して、メトリクスの Viewer が詳細情報を取得したり、アクションを実行したりできるようにします。メトリクス定義を作成または編集するときに、これらのチャートに表示されるディメンションへのリンクを \[インサイト\] ステップの一部として追加します。定義するリンクには、ディメンションを変数として含めて、個々のディメンション要素に固有の動的リンクを作成することができます。たとえば、製品テリトリーごとに固有のワークフローがある場合、変数を挿入して、メトリクスの Viewer を各テリトリーの正しいワークフローに誘導できます。詳細については、「[ディメンション リンクを追加する](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#dimension-links)」を参照してください。

チャートのバーにカーソルを合わせると、そのディメンション要素に関連リンクがあるかどうかを確認できます。バーをクリックしてリンクにアクセスします。ディメンション要素にリンクがない場合、バーをクリックすると、そのディメンション要素でフィルタリングされたメトリクスに移動します。ディメンション要素にリンクがある場合、フィルタリングされたメトリクスに移動するオプションがリンクの上に表示されます。

![メニュー カテゴリー ディメンションのバーガー要素における CSAT フィードバックへのリンク](/tableau/current/ja-jp/online/ja-jp/Img/pulse_insight_link.png)

#### Slack でメトリクスの全体像を把握する

メトリクスの調査やコラボレーションを行うために Slack を離れる必要はありません。Slack でメトリクスのリンクを共有すると、そのリンクが展開され、上位のインサイトやアラートを含む完全なメトリクスが表示されるようになっています。メトリクスをクリックすると、詳細と会話履歴が開きます。\[Conversations (会話)\] タブでは、メトリクスのリンクが共有されているすべてのパブリック スレッドが表示されるため、常に最新情報を把握でき、データに関するディスカッションが組織の全員に対して透明になります。詳細については、「[Slack でメトリクスを共有する](https://help.tableau.com/current/online/ja-jp/pulse_explore_metrics.htm#slack-share)」を参照してください。

![Slack で展開されたメトリクス \[Market Share (市場シェア)\]。詳細ペインが開き、フィルター、値、比較、ステータス、アラート、インサイトが表示されています。](Img/pulse_slack_unfurling.png)

### 追加日: 2026 年 8 月 26 日

#### Microsoft Teams でメトリクスのダイジェストとアラートを受信する

Tableau Pulse を使用すると、作業の流れの中でデータをモニタリングできます。メトリクスに関する重要な更新情報を Microsoft Teams で受け取ることができるようになりました。Tableau Pulse ダイジェストとアラートはメッセージに表示されるため、アプリを開いてメトリクスのパフォーマンスを確認する必要はありません。Microsoft Teams 用 Tableau アプリの詳細については、「[Microsoft 365 で Tableau コンテンツにアクセスする](https://help.tableau.com/current/online/ja-jp/teams_explore.htm)」を参照してください。

![3 つの売上メトリクスを含む Microsoft Teams メッセージとして送信された Tableau Pulse ダイジェスト](/tableau/current/ja-jp/online/ja-jp/Img/pulse_teams_digest.png)

Microsoft Teams でダイジェストとアラートを受信するには、Tableau アプリを少なくとも 1 回使用し、少なくとも 1 つのメトリクスをフォローする必要があります。これらのダイジェストは、Tableau Pulse Web サイトで行った環境設定に従って配信されます。ダイジェストを別の頻度で受信する場合、ダイジェストでお気に入りのメトリクスのみを受信する場合、または特定のメトリクスのアラートをオフにする場合は、\[ダイジェストの管理\] を選択して Tableau Pulse Web サイトに移動し、環境設定を更新します。詳細については、「[Tableau Pulse ダイジェストを管理する](https://help.tableau.com/current/online/ja-jp/pulse_explore_metrics.htm#manage-digest)」および「[メトリクスのアラートをオフにする](https://help.tableau.com/current/online/ja-jp/pulse_alerts.htm#turn-off)」を参照してください。

#### タグを使用してメトリクスを整理する

コア定義を設定するときに、メトリクスの定義に最大 10 個のタグを追加できるようになりました。追加方法については、「[コア定義を構成する](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#create)」を参照してください。追加したタグは、定義と、その定義に基づくメトリクスに表示されます。これらのタグを使用すると、メトリクスを並べ替えたり、メトリクスの定義をフィルターしたりできます。

メトリクスを並べ替えるには、Tableau Pulse のホームページの \[フォロー中\] タブで \[並べ替え\] メニューを選択し、\[タグ\] を選択します。

![「Sales Leaders」タグで並べ替えられた Tableau Pulse のホームページのメトリクス](/tableau/current/ja-jp/online/ja-jp/Img/pulse_sort_tags.png)

タグは、Tableau Pulse ホームページの \[メトリクスの参照\] タブにフィルターとしても表示されます。メトリクスの定義をタグでフィルターするには、定義のリストの上にあるタグの 1 つを選択します。

![「Sales Leaders」タグでフィルターされたメトリクスの定義のリスト](/tableau/current/ja-jp/online/ja-jp/Img/pulse_browse_tags.png)

#### Pulse の Tableau Agent に上位または下位のディメンション要素について質問する (Tableau+ または \[AI を試す\] が必要)

どの製品が最も売れているか、どのアカウントで問題が発生しているかを把握したいですか? Pulse の Tableau Agent に、ディメンションの上位または下位の要因、阻害要因、または推進要因について質問してください。そのディメンションで分類できる目標やしきい値がある場合は、目標またはしきい値に対してディメンション要素がどのようなパフォーマンスを示しているかを質問できます。

既定では、数を指定しない場合、Pulse の Tableau Agent は上位または下位 7 つのディメンション要素を報告します。質問で数を指定することで、最大 50 個のディメンション要素について知ることができます。Pulse で Tableau Agent にアクセスする方法については、「[Pulse の Tableau Agent を使用して質問する](https://help.tableau.com/current/online/ja-jp/pulse_ask_discover_qa.htm#quick-query)」を参照してください。

![市場シェア別の上位 20 名の営業担当者を示す棒グラフ](/tableau/current/ja-jp/online/ja-jp/Img/pulse_discover_top_n.png)

#### メール ダイジェストから Pulse で Tableau Agent と会話を開始する (Tableau+ または \[AI を試す\] が必要)

メトリクスのグループ名の横に表示される質問を選択して、メール ダイジェストのメトリクスを調査します。これらの質問を選択すると、Pulse の Tableau Agent が開きます。そのまま会話を続けてそのメトリクスのグループに関する追加のインサイトを明らかにすることができます。これらの質問をメール ダイジェストに表示するには、メトリクスをデータ ソースまたはメトリクスの定義で並べ替える必要があります。

![「こうした変化の背景には何があるのか?」という質問が含まれたメール ダイジェストPulse の Tableau Agent に質問してください。](/tableau/current/ja-jp/online/ja-jp/Img/tableau_email_digest_hook.png)

### 追加日: 2026 年 7 月 2 日

#### ダーク モードでメトリクスを表示

Tableau Pulse で、Tableau Cloud に設定したテーマが使用されるようになりました。Tableau Cloud アカウント設定ページでテーマを設定できます。

1. テーマを設定するには、Tableau Cloud のホーム ページに移動します。Tableau Pulse を表示している場合に Tableau Cloud に戻るには、ヘッダーで Tableau Pulse タイトルの横にある矢印アイコンを選択します。
2. 右上隅にあるプロフィール アイコンを選択します。
3. \[マイ アカウントの設定\] を選択します。
4. \[アクセシビリティ\] の \[テーマ\] で、\[ダーク\] を選択します。
5. \[変更を保存\] を選択します。

![ダーク モードでメトリクスが表示されている Tableau Pulse ホームページ](/tableau/current/ja-jp/online/ja-jp/Img/pulse_dark_mode.png)

#### アップグレードされた Pulse の Tableau Agent (拡張 Q&A) を使用して、より精度の高い回答を得る

Pulse の Tableau Agent (旧称「拡張 Q&A」または「ディスカバー」) は、GPT-5.2 を搭載しています。このアップグレードされた大規模言語モデルにより、Pulse の Tableau Agent は、質問に回答する際に、より複雑なデータを高い精度で処理できます。Pulse の Tableau Agent の詳細については、[Tableau Pulse で質問してインサイトを発見する](https://help.tableau.com/current/online/ja-jp/pulse_ask_discover_qa.htm)を参照してください。

GPT-5.2 モデルが選択された理由は、Pulse の Tableau Agent で信頼性の高い回答を提供するために最適であるからです。このモデルはデータを分析しないことに注意してください。代わりに、メトリクスに関する質問に答えるために Tableau によって行われた統計分析に基づき、事前に計算されたインサイトを活用します。

#### メトリクスの定義を編集したユーザーの確認

新しい \[最終変更ユーザー\] ラベルには、メトリクスの定義を最後に編集したユーザーが表示されます。このラベルは、ホームページの \[メトリクスの参照\] タブ、定義に基づいてメトリクスを一覧表示するページ、およびメトリクスのメタデータ情報に表示されます。

![メトリクス定義リストの \[最終更新日時\] 列](Img/pulse_last_modified_browse.png)

![メトリクスの詳細メタデータの最終変更日](/tableau/current/ja-jp/online/ja-jp/Img/pulse_last_modified_details.png)

### 追加日: 2026 年 6 月 18 日

#### 既存の Tableau サイトで、Tableau Pulse の Tableau Agent (拡張 Q&A) を無料でお試しください。

Tableau サイト管理者は、\[AI を試す\] サイト設定を使用して、Pulse の Tableau Agent (拡張 Q&A) のトライアルを有効化できるようになりました。\[AI を試す\] は、既存の Tableau サイトで AI の機能をテストする唯一の方法です。トライアルは、Salesforce 組織を設定することなく、Tableau Cloud の設定を有効にするだけで簡単に開始できます。トライアルは 60 日間であり、Tableau Pulse の Tableau Agent (拡張 Q&A) へのアクセス権は、特定のユーザー グループに制限したり、サイトのすべてのユーザーが利用できるようにしたりできます。詳細については、[Pulse の Tableau Agent を試す](https://help.tableau.com/current/online/ja-jp/tableau_gai_trial.htm)を参照してください。

#### Pulse の Tableau Agent (拡張 Q&A) へのアクセス制限

Tableau サイト管理者は、Pulse の Tableau Agent (拡張 Q&A) を有効にすると、特定のユーザー グループにアクセスを制限できます。この設定を使用すると、サイトのすべてのユーザーが Tableau Agent in Pulse を利用できるようにする前に、一部のユーザーが Tableau Agent in Pulse を簡単に試せるようになります。サイト設定を調整する方法については、[Pulse の Tableau Agent を有効化する](https://help.tableau.com/current/online/ja-jp/pulse_set_up.htm#tableau-enhancedQA-discover)を参照してください。

**注:** Pulse では「拡張 Q&A (詳しく学ぶ)」の名称が「Tableau Agent」に変更されました。機能は同じままです。変更されたのは名前だけです。今後のリリースで名称が変更される予定です。

### 追加日: 2026 年 6 月 4 日

#### 最新時点のメトリクスを作成して、データのスナップショットを追跡する

メトリクス定義の新しい時間性設定には、\[経時的\] と \[最新時点\] の 2 つのオプションがあります。この時間性の設定により、メトリクス値が期間全体にわたって累積されるか、最新の日付のデータのスナップショットであるかが決まります。コア メトリクスの定義の構成方法については、[メトリクス値の定義](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#Define)を参照してください。

![コア メトリクスの定義の時間性設定](/tableau/current/ja-jp/online/ja-jp/Img/pulse_point_in_time_setting.png)

時間性を最新時点に設定した場合、メトリクス値は期間内の最新の日付のデータの集計値になります。メトリクス チャート上のポイントが 1 日以上を表す場合、グラフ上の各ポイントの値は、そのポイントが表す期間の最新の日付の値になります。この設定は、在庫データなど、期間全体の累積的なメトリクス値が意味をなさないデータに役立ちます。このタイプのメトリクスには、「最新時点」バッジが表示されます。

![メトリクス詳細ページの最新時点バッジ](/tableau/current/ja-jp/online/ja-jp/Img/pulse_point_in_time_badge.png)

経時的が既定の時間性です。経時的な時間性を持つメトリクスの値は期間全体で累積され、非累積メトリクス チャートの各ポイントは、そのポイントが対象とする期間の集計値です。時間性の設定を導入する前は、高度なエディターを使用して最新時点のメトリクスを計算しない限り、すべてのメトリクスの時間性は経時的でした。

### 追加日: 2026 年 4 月 14 日

#### ホーム画面で Pulse メトリクスを監視する

お気に入りの Pulse メトリクスを継続的に監視するには、Tableau ウィジェットをホーム画面に追加します。ウィジェットに Pulse メトリクスを表示するには、メトリクスをお気に入りとして追加し、ウィジェットがデータにアクセスできるようにアプリ設定を調整する必要があります。ウィジェットの設定を構成してメトリクスを選択する方法については、「[ホーム画面にメトリクスを表示するように Tableau ウィジェットを構成する](https://help.tableau.com/current/mobile/mobile-user/ja-jp/tableau_mobile_interact.htm#widget)」を参照してください。

![通話時間と待機時間のメトリクスを表示するウィジェット](/tableau/current/ja-jp/online/ja-jp/Img/pulse_mobile_widget.png)

### 追加日: 2026 年 3 月 26 日

#### ダッシュボードで Pulse メトリクスをフィルタリングする

Pulse オブジェクトを使用すると、ビジュアライゼーションに加えてダッシュボードにもメトリクスを追加できます。ダッシュボードで入力フィルターを選択したときに応答するように Pulse オブジェクトを構成できるようになりました。Pulse オブジェクトがフィルターに応答するためには、そのフィルターは、メトリクス定義が接続されているものと同じデータ ソースのディメンションである必要があり、そのディメンションはメトリクス定義の調整可能なメトリクス フィルターである必要があります。Pulse オブジェクトを構成する方法、およびフィルターが Pulse オブジェクトとどのように連動するかについては、「[メトリクスをダッシュボードに追加する](https://help.tableau.com/current/online/ja-jp/pulse_dashboard.htm#dashboard-object)」を参照してください。

![Pulse ダッシュボードのオブジェクト フィルター オプション](/tableau/current/ja-jp/online/ja-jp/Img/pulse_dashboard_object_filters.png)

#### ダッシュボードのサブスクリプションで Pulse メトリクスを表示し、イメージをエクスポートする

画像を含むダッシュボード サブスクリプションを受け取った場合、またはダッシュボードのイメージをエクスポートした場合に、Pulse メトリクスがダッシュボード イメージに含まれるようになりました。ダッシュボードの PDF および PowerPoint エクスポートでは、Pulse メトリクスはまだサポートされていないことに注意してください。ダッシュボードのサブスクリプションの詳細については、「[ビューまたはワークブックへのサブスクリプションの作成](https://help.tableau.com/current/online/ja-jp/subscribe_user.htm)」を参照してください。

![メール サブスクリプションイメージ内の Pulse 売上メトリクス](/tableau/current/ja-jp/online/ja-jp/Img/pulse_dashboard_subscription.png)

### 追加日: 2026 年 3 月 12 日

#### 合理化されたメールダイジェストでメトリクスの概要を把握します

Tableau Pulse のメールダイジェストのレイアウトが新しくなり、メトリクスをすばやく把握できるようになりました。コンパクトなデザインにより、画面に表示されるメトリクスが増え、主要な情報を確認できます。メール ダイジェストを確実に受信するには、「[Tableau Pulse ダイジェストを管理する](https://help.tableau.com/current/online/ja-jp/pulse_explore_metrics.htm#manage-digest)」を参照してください。

![メールダイジェスト内のメトリクスのコンパクトなリスト](/tableau/current/ja-jp/online/ja-jp/Img/pulse_digest_redesign.png)

#### インライン ビジュアライゼーションで強化された Q&A インサイトを理解する (Tableau+ ライセンス エディションが必要)。

拡張 Q&A によって質問への回答が生成されると、各インサイト ソースの引用情報を含むインサイトの概要が提供されます。そのインサイト概要に、最も重要なインサイトソースからのインライン ビジュアライゼーションが表示されるようになりました。以前は、各引用をクリックしてインサイトのソースを表示する必要がありました。インサイト ソースが複数ある場合でも、引用番号をクリックして、他のインサイト ソースとそのビジュアライゼーションを表示できます。拡張 Q&A の詳細については、「[Pulse の Tableau Agent でメトリクスのグループを探索する](https://help.tableau.com/current/online/ja-jp/pulse_ask_discover_qa.htm#Explore)」を参照してください。

![総収入に関するインサイトに対応したインライン棒グラフ](/tableau/current/ja-jp/online/ja-jp/Img/pulse_inline_viz.png)

### 追加日: 2026 年 2 月 6 日

#### Tableau Pulse ホームページからデータを簡単に調べることができます (Tableau+ ライセンス エディションが必要)

Tableau Pulse ホームページの新しい \[AI でディスカバー\] ボタンを使用すると、拡張 Q&A エクスペリエンスにすばやくアクセスできます。拡張 Q&A は「詳しく学ぶ」とも呼ばれ、AI を活用した会話形式でデータを調査する方法です。自然言語を使用して質問すると、拡張 Q&A がグループ内のメトリクス全体を調べ、インサイトを明らかにします。\[AI で分析\] ボタンをホーム ページに表示するには、メトリクスをデータ ソースまたは定義で並べ替える必要があります。拡張 Q&A の詳細については、「[Pulse の Tableau Agent でメトリクスのグループを探索する](https://help.tableau.com/current/online/ja-jp/pulse_ask_discover_qa.htm#Explore)」を参照してください。

![メトリクスのグループの上にある \[AI で分析\] ボタン](Img/pulse_discover_quick_query.png)

### 追加日: 2026 年 1 月 29 日

#### メトリクスのアラートをオフにする

フォローしているメトリクスが好ましくないしきい値の範囲を超えた場合、または好ましくない傾向が新たに現れた場合に、アラートを受信します。特定のメトリクスに対するアラートを受信したくない場合は、そのメトリクスのアラートをオフにします。アラートをオフにするには、そのメトリクスのアクション (⋮ または ⋯) メニューを選択し、\[アラートをオフにする\] を選択します。

![メトリクスのアラート メニュー オプションをオフにする](/tableau/current/ja-jp/online/ja-jp/Img/pulse_turn_off_alert.png)

アラートをオフにしたメトリクスのリストを表示するには、Tableau Pulse ページの右上隅にあるユーザー アイコンを選択します。\[設定\] を選択して、\[アラート\] タブを選択します。アラートを再度受信する場合は、このリストからメトリクスをクリックして開き、\[アクション\] メニューを選択して \[アラートをオンにする\] を選択します。

![アラートがオフになっているメトリクスのリスト](/tableau/current/ja-jp/online/ja-jp/Img/pulse_alert_preferences.png)

#### 目標やしきい値にカスタム名を付ける

「目標」または「しきい値」の既定のラベルが組織のデータを表していない場合は、カスタム ラベルを入力してメトリクスの閲覧者に表示することができます。データ ソースの目標としきい値、および手動の目標としきい値の両方にカスタム ラベルを設定できます。目標としきい値の設定方法については、「[データ ソースの目標としきい値の設定](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#ds-goal)」と「[Tableau Pulse で手動の目標としきい値を設定する](https://help.tableau.com/current/online/ja-jp/pulse_goals.htm)」を参照してください。

![カスタム目標ラベルのオプション](/tableau/current/ja-jp/online/ja-jp/Img/pulse_custom_goal_label.png)

このカスタム ラベルは、目標またはしきい値の進捗状況インジケーター、メトリクス チャート、およびインサイトに表示されます。たとえば、「目標」というカスタム ラベルが付いた目標は、達成すべき目標額を表します。

![目標額達成インジケーターを示すカスタム ラベル](/tableau/current/ja-jp/online/ja-jp/Img/pulse_custom_goal_progress.png)

#### 拡張 Q&A を使用して、相関関係のあるメトリクスについて学ぶ (Tableau+ ライセンス エディションが必要)

拡張 Q&A でメトリクス間の類似性に関する質問ができるようになりました。拡張 Q&A では、相関の強さと方向性、および相関が正か負かに関するインサイトが提供されます。拡張 Q&A にアクセスするには、メトリクスの \[質問\] ボタンをクリックし、拡張 Q&A の質問を選択します。または、Pulse ホーム ページで、メトリクスのグループに対する「拡張 Q&A (ディスカバー)」の質問の 1 つを選択します。

![相関性のあるメトリクスのインサイトの概要には、COGS と単位あたりの材料価格の関係が示されています](/tableau/current/ja-jp/online/ja-jp/Img/pulse_discover_correlation.png)

拡張 Q&A では、相関候補が特定されたメトリクス定義の相関性のみが検索されます。拡張 Q&A で相関性を説明するには、相関係数が 0.7 以上で、かつその相関性が質問対象の特定の期間内に発生している必要があります。相関候補の設定については、「[インサイトの設定](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#configure-insights)」を参照してください。

### 追加日: 2026 年 1 月 8 日

#### メトリクスが目標達成に向けて順調に進んでいるかどうかを監視する (Tableau+ ライセンス エディションが必要)

目標が設定されているメトリクスの場合、現在の期間の終わりまでにメトリクスが目標を達成する見込みかどうかを確認できるようになりました。メトリクスが順調であるか順調でないかのステータスが目標の進捗状況の横に表示され、チャートの予測線が緑または赤に変わり、このステータスが反映されます。この情報をメトリクスに表示しない場合は、メトリクスの定義で目標達成ペースに関するインサイト タイプをオフにします。詳細については、「[インサイトの設定](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#configure-insights)」を参照してください。

![四半期の目標に向けて順調に進んでいることを示す目標達成ペースに関するインサイト](/tableau/current/ja-jp/online/ja-jp/Img/pulse_pace_to_goal.png)

#### お気に入りのメトリクスを追跡する

監視したい主要なメトリクスがある場合は、星形のアイコンを選択してお気に入りに追加します。メトリクスをお気に入りとして追加するには、そのメトリクスをフォローしている必要があります。

![メトリクス上のお気に入りの星アイコン](/tableau/current/ja-jp/online/ja-jp/Img/pulse_favorite_metric.png)

Tableau Pulse ホームページに表示されるメトリクスをフィルタリングして、お気に入りのみを表示することができます。ダイジェストの設定を調整して、メールや Slack ダイジェストにお気に入りのメトリクスのみを表示することもできます。お気に入りのみを表示するようにダイジェストを設定している場合でも、フォローしているメトリクスのアラートは引き続き届くことに注意してください。ダイジェストの設定に関する詳細については、「[Tableau Pulse ダイジェストを管理する](https://help.tableau.com/current/online/ja-jp/pulse_explore_metrics.htm#manage-digest)」を参照してください。

![すべてまたはお気に入りのメトリクス オプションでフィルター](/tableau/current/ja-jp/online/ja-jp/Img/pulse_favorite_filter.png)

### 追加日: 2025 年 12 月 18 日

#### カスタム カレンダーを検証する

メトリクスの定義の一部としてカスタム カレンダーを設定すると、Tableau Pulse はデータを検証して、正しい形式であることを確認します。カスタム カレンダーがこの検証に合格しない場合は、カレンダーのトラブルシューティングに役立つエラー メッセージが表示されます。表示されるエラーは、Tableau Pulse で発生する最初のエラーです。Tableau Pulse がカスタム カレンダーのフィールドを検証する方法を理解するには、[カスタム カレンダーの要件](https://help.tableau.com/current/online/ja-jp/pulse_data_source_requirements.htm#ds-requirement-calendar)を参照してください。

![すでに使用されている月のカスタム カレンダー エラー メッセージ](/tableau/current/ja-jp/online/ja-jp/Img/pulse_custom_calendar_validation.png)

### 追加日: 2025 年 11 月 20 日

#### メトリクスの重要な変更に関するモバイル通知を受信する

Tableau Mobile は、フォローしているメトリクスに好ましくない変化を検出したときに、アラートをプッシュ通知として送信するようになりました。これらのアラートには、メトリクスが好ましくないしきい値の範囲を超えたときや、不利な傾向が新たに検出されたときの通知が含まれます。アラートをタップすると、データに対するこれらの変化の詳細が表示されます。

![好ましくない傾向に関するモバイル通知](/tableau/current/ja-jp/online/ja-jp/Img/pulse_mobile_push_notification.png)

プッシュ通知を受信するには、デバイスの Tableau アプリの通知をオンにする必要があります。通知がオンになっていれば、Tableau Mobile アプリを閉じていても、これらの通知を受信することができます。Android デバイスを使用している場合、Tableau アプリをインストールすると、これらの通知は既定でオフになります。

##### Android で通知をオンにする

1. Android デバイスで、\[設定\] > \[通知\] > \[アプリ通知\] に移動します。
2. メニューから \[すべてのアプリ\] を選択します。
3. \[Tableau\] を選択します。
4. \[通知カテゴリ\] で \[未使用のカテゴリを表示\] をオンにします。
5. \[その他\] を選択します。
6. Tableau Pulse の切り替えがオンになっていることを確認します。

##### iOS で通知をオンにする

1. iOS デバイスで、\[設定\] > \[通知\] に移動します。
2. \[Tableau\] を選択します。
3. \[通知の許可\] の切り替えがオンになっていることを確認します。

#### 拡張 Q&A から目標としきい値に関するインサイトを取得する (Tableau+ ライセンス エディションが必要)

メトリクスに目標またはしきい値がある場合、拡張 Q&A がコンテキストを把握し、目標またはしきい値に対するデータのパフォーマンスに関するインサイトを提供します。「拡張 Q&A (ディスカバー)」にアクセスするには、メトリクスの \[Ask (聞く)\] ボタンを選択し、「拡張 Q&A (ディスカバー)」の質問を選択します。または、TableauPulse ホーム ページで、メトリクスのグループに対する拡張 Q&A の質問の 1 つを選択します。

![目標達成の可能性に関するインサイト](/tableau/current/ja-jp/online/ja-jp/Img/pulse_discover_goal.png)

#### Tableau Pulse ホームページで目標としきい値を確認する

ホーム ページの \[フォロー中\] タブに表示されるメトリクス カードに、目標としきい値に関する情報が表示されるようになりました。前期と比較した場合や、目標値やしきい値に対して、すべてのメトリクスがどのように推移しているかを一目で把握できます。

![メトリクス カードに表示されている四半期の目標](/tableau/current/ja-jp/online/ja-jp/Img/pulse_home_card_goal.png)

#### メトリクスの接続されたデータ ソースに移動する

メトリクスとメトリクス定義は、接続されたデータ ソースにリンクされ、Tableau Cloud でそのデータ ソースを簡単に開けるようになりました。

- メトリクス定義でコア定義のステップに移動し、データ ソース名を選択します。
    
    ![メトリクス定義に関するデータ ソースへのリンク](/tableau/current/ja-jp/online/ja-jp/Img/pulse_definition_data_source_link.png)
- メトリクスで、情報アイコンを選択してメトリクスのメタデータを表示し、データ ソース名を選択します。
    
    ![メトリクスに関するデータ ソースへのリンク](/tableau/current/ja-jp/online/ja-jp/Img/pulse_metric_data_source_link.png)

### 追加日: 2025 年 11 月 6 日

#### チャートに説明的な凡例を表示する

メトリクスの概要チャートに、チャート上の各要素にラベルを付ける凡例が表示されるようになりました。凡例は、目標やしきい値だけでなく、チャート上のどのデータが完了で、どれがまだ進行中で、どれが予測かを理解するのに役立ちます。

![完了した値と進行中の値、および予測を示すチャートの凡例](/tableau/current/ja-jp/online/ja-jp/Img/pulse_legend.png)

#### 高度な定義でユーザー関数を使用してデータをフィルタリングする

高度なエディターを使用してメトリクス定義を作成するときに、特定のユーザーまたはグループのデータをフィルタリングするユーザー関数を追加できるようになりました。これらの関数は、メトリクス定義が接続されているデータ ソースに行レベルのセキュリティがない場合に便利な代替手段です。ユーザー関数の記述の詳細については、「[ユーザー関数](https://help.tableau.com/current/pro/desktop/ja-jp/functions_functions_user.htm)」を参照してください。

### 追加日: 2025 年 10 月 23 日

#### ユーザーがダイジェストを受信できるチャネルを制御する

Tableau Cloud 管理者は、ユーザーがメールや Slack を介して Tableau Pulse のダイジェストとアラートを受け取る機能をオフにできるようになりました。チャネルがオフになると、Tableau Pulse の設定でユーザーにそのことを通知するメッセージが表示されます。詳細については、「[ダイジェストを構成する](https://help.tableau.com/current/online/ja-jp/pulse_set_up.htm#digest-time)」を参照してください。

![ダイジェスト チャネルのサイト設定](/tableau/current/ja-jp/online/ja-jp/Img/pulse_channel_setting.png)

#### ダイジェストが生成される日を設定する

Tableau Cloud 管理者は、週次および月次ダイジェストが生成される曜日と日付を設定できるようになりました。Tableau Pulse は、これらの日の指定された開始時刻にダイジェストの生成を開始します。詳細については、「[ダイジェストを構成する](https://help.tableau.com/current/online/ja-jp/pulse_set_up.htm#digest-time)」を参照してください。

![ダイジェスト スケジュールのサイト設定](/tableau/current/ja-jp/online/ja-jp/Img/pulse_schedule_setting.png)

### 追加日: 2025 年 10 月 3 日

#### メトリクスの予測を確認する

メトリクスの概要チャートに、残りの期間にメトリクスがどのように推移するかの予測が表示されるようになりました。予測は、Tableau+ ライセンス エディションのサイトで利用でき、時間範囲が期間累計のメトリクスにのみ表示されます。Tableau Pulse で信頼性が低いと見なされた予測は、概要チャートに表示されませんが、\[Ask (聞く)\] ボタンを使用して予測を表示することができます。メトリクスで予測を表示しない場合は、メトリクスの定義で予測インサイト タイプをオフにします。予測インサイト タイプの詳細については、「[Tableau Pulse のインサイト タイプ](https://help.tableau.com/current/online/ja-jp/pulse_insights_platform_insight_types.htm#InsightTypesList)」を参照してください。

![月末のメトリクス予測](/tableau/current/ja-jp/online/ja-jp/Img/pulse_forecast.png)

#### メトリクスの既存の定義を複製する

既存の定義を複製することにより、メトリクスの定義の作成をすばやく開始できます。定義を複製すると、ガバナンス ステップを除いて、元の定義のすべての構成が引き継がれます。複製は、同じデータ ソースから異なるメジャーの定義を設定する必要がある場合に特に便利です。複製された定義を保存するには、1 つまたは複数のメジャー、集計、時間ディメンション、調整可能なメトリクス フィルターを変更して、複製された定義が元の定義と同一にならないようにする必要があります。詳細については、「[メトリクスの定義の複製](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#clone)」を参照してください。

![\[Clone Definition (定義の複製)\] ボタン](Img/pulse_clone_definition.png)

#### 「拡張 Q&A (ディスカバー)」でローリング期間について質問する

過去 7 日間、14 日間、30 日間、60 日間、または 90 日間にデータに何が起こったかを質問できるようになりました。「拡張 Q&A (詳しく学ぶ)」では、メトリクスに適用可能な同じローリング日付ウィンドウ フィルターを使用して、正確な期間を分析する回答が提供されます。「拡張 Q&A (ディスカバー)」にアクセスするには、メトリクスの \[Ask (聞く)\] ボタンを選択し、「拡張 Q&A (ディスカバー)」の質問を選択します。または、Pulse ホーム ページで、メトリクスのグループに対する「拡張 Q&A (ディスカバー)」の質問の 1 つを選択します。「拡張 Q&A (ディスカバー)」には、Tableau+ ライセンス エディションが必要です。

![過去 14 日間に対する「拡張 Q&A (ディスカバー)」の結果](/tableau/current/ja-jp/online/ja-jp/Img/pulse_discover_last_14_days.png)

### 追加日: 2025 年 9 月 11 日

#### データに合わせて動的に調整される日付オフセットを設定する

期間累計の時間範囲をカバーするメトリクスの場合、メトリクスに表示される値は、今日の日付のものです。メトリクスのデータ ソースに今日のデータがない場合、メトリクス値は Null になります。メトリクスに、Null ではなく、過去の日付の値が表示されるようにするには、メトリクスの定義に動的な日付オフセットを設定します。動的オフセットを使用すると、Tableau Pulse は、メトリクスの時系列が、データがある最新の日付で終わるように調整します。詳細については、「[日付オフセットの設定](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#date-offset)」を参照してください。

![動的オフセットの時間設定](/tableau/current/ja-jp/online/ja-jp/Img/pulse_dynamic_offset.png)

#### 「詳しく学ぶ」の読みやすい概要

「拡張 Q&A (ディスカバー)」では、インテリジェントなマークダウン書式を使用して、読みやすいインサイト概要を生成できるようになりました。AI が生成したインサイト概要は、見出し、箇条書き、要約で自動的に構成されるため、インサイトをすばやく見て理解することが容易になります。

**注:** 「詳しく学ぶ」のインサイト概要では、現在、カスタム書式のコントロールがサポートされていません。

![「詳しく学ぶ」のインサイト概要](/tableau/current/ja-jp/online/ja-jp/Img/pulse_discover_formatted_briefs.png)

### 追加日: 2025 年 8 月 28 日

#### より多くの要因を内訳チャートに表示する

さまざまなディメンション要素がメトリクスにどのように寄与しているかについて興味がある場合は、\[さらに表示\] を選択して、より多くの要因を内訳チャートにリストします。内訳チャートには最初に 7 つの要因が表示され、\[さらに表示\] を選択するたびに 7 つの要因が追加され、合計で最大 50 個の要因が表示されます。

![要因をさらに表示するボタン](/tableau/current/ja-jp/online/ja-jp/Img/pulse_show_more.png)

#### メトリクスの時間範囲をローリング タイム ウィンドウに設定する

ローリング ウィンドウには、最新の 7 日間、14 日間、30 日間、60 日間、または 90 日間のデータが表示されます。また、1 年間のデータを月単位で表示するウィンドウを選択することもできます。そのウィンドウは最新の完全な月で終了します。これらのメトリクスの比較期間は、同じローリング ウィンドウに従います。

時間範囲を調整するには、メトリクスの \[フィルター\] オプションを選択します。このフィルターを設定するときに、それらのフィルターを持つメトリクスがまだ存在しない場合は、新しいメトリクスを作成します。フィルタリングされたメトリクスをフォローして、メトリクスを追跡してください。フォロワーは、以前のメトリクスから引き継がれません。

![ローリング タイム ウィンドウのオプション](/tableau/current/ja-jp/online/ja-jp/Img/pulse_rolling_window.gif)

#### メトリクスを探索するときに生成 AI を使用して質問する (Tableau+)

どのメトリクスの場合でも、\[Ask (聞く)\] をクリックすると、セマンティック検索を使用して質問したり、生成 AI を使って深く掘り下げたりすることができます。同じインターフェイスで、「Q&A に聞く」を使用して信頼できるインサイトをすばやく見つけたり、「拡張 Q&A (ディスカバー)」を使用して会話的な LLM ガイド探索を同じコンテキストで行ったりできます。

![生成 AI を使用してメトリクスに関して質問する](/tableau/current/ja-jp/online/ja-jp/Img/pulse_insight_ask_discover.png)

Tableau Pulse のメトリクス詳細ページにある \[上位のインサイトを詳しく学ぶ\] で、\[Ask (聞く)\] ボタンをクリックします。最初の検索バーに質問を入力して、検出されたインサイトに対してセマンティック検索を実行します。検索結果で、スパークル アイコンが付いた質問をクリックして、LLM ガイド探索で拡張 Q&A を使用します。開いた \[詳しく学ぶ\] ページで、フォローしている同じメトリクスまたは関連メトリクスについて補足質問をします。これは、すべて同じ会話的なフローで行えます。

同じデータ ソースを共有しているメトリクスについて質問することができます。LLM からの応答は、利用可能なデータとインサイトの範囲によって異なる場合があります。Tableau+ のみで利用できます。

#### 「拡張 Q&A (ディスカバー)」のエクスペリエンスとインサイトのサマリーで地理的 LLM 要求ルーティングがサポートされるようになる

Tableau Pulse の「拡張 Q&A (ディスカバー)」では、Azure Open AI を使用することで、Einstein GPT Gateway を介した地理的 LLM ルーティングがサポートされるようになりました(Tableau+ または Einstein 1 が必要です)。LLM 要求は、Salesforce 組織に基づいてサポートされている最も近い地域にルーティングされます。これにより、遅延が改善され、データ所在の要件がサポートされます。「詳しく学ぶ」の要求は Salesforce 組織 ID を使用して行われるため、必要な資格を使用すれば、マスキングとルーティングの制御が可能になります。Tableau Pulse のインサイト サマリーは Tableau 管理の組織 ID を使用しており、地理的 LLM クエリもサポートしています。

必要な資格以外で、手動の設定や地域の選択を行う必要はありません。マスキングが有料の資格に関連付けられている場合、マスキングを制御できます。

最も近い地域が使用できない場合、または過負荷の場合、トラフィックは、米国の Azure OpenAI の場所に自動的にフォールバックします。Azure OpenAI リージョンからのフォールバックは、OpenAI に直接ルーティングされるのではなく、常に米国の Azure OpenAI リージョンにルーティングされます。詳細については、「[Einstein 生成 AI プラットフォームでの地理的 LLM 要求ルーティング](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm)」を参照してください。

フォールバック設定を無効にすることはできません。監査ログにアクセスして、フォールバックがいつ発生するかを確認したり、監査ログからフォールバック イベント データを取得したりできるのは、Tableau+ のお客様のみです。

### 追加日: 2025 年 8月 14 日

#### 関連するメトリクスがどのように類似しているか、または類似していないかを、相関メトリクスのインサイトを使用して確認する

相関メトリクスは、「顧客満足度は待ち時間とどのように関連しているか?」などの質問に答えることができる、新しいタイプのインサイトです。Tableau Pulse では、あるメトリクスが、比較候補として選び出した別のメトリクスとどのように似ているか、または似ていないかを表示できるようになりました。

![相関関係を示すメトリクス チャート](/tableau/current/ja-jp/online/ja-jp/Img/pulse_insight_correlated_metric.png)

メトリクス定義を編集するとき、あるメトリクスとの相関性を調べる候補を Tableau Pulse で最大 5 つ選択できます。これらの候補は、そのメトリクスに関連していると考える複数のメトリクス定義であり、類似して変化する、または、ほとんど類似しないで変化すると予想されるメトリクス定義です。

![相関候補を選択するためのオプション](/tableau/current/ja-jp/online/ja-jp/Img/pulse_insight_correlated_metric_candidates.png)

相関メトリクスの設定の詳細については、「[インサイトの設定](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#configure-insights)」を参照してください。

#### Microsoft Teams 向け Tableau アプリで Tableau Pulse のインサイトとアラートを把握する

Tableau アプリでは、さらに多くの Tableau Pulse 機能を利用できるようになりました。

- インサイトのサマリ: Tableau Pulse ホームのインサイト サマリを確認すると、データの重要な変化の概要を把握できます。
- アラート: フォローしているメトリクスに対する好ましくない変化に関するアラートを表示します。
- メトリクスのインサイトを希望の言語で表示: 個々のメトリクスに表示されるインサイトには、Microsoft Teams に設定されている言語が自動的に反映されます。なお、インサイトの概要では、Tableau アプリ用に設定されている言語が使用されます。これは、Microsoft Teams の言語設定とは別の設定です。

![Microsoft Teams アプリ内の Tableau Pulse](/tableau/current/ja-jp/online/ja-jp/Img/pulse_teams_app.png)

Microsoft Teams 用 Tableau アプリの詳細については、「[セットアップ ガイド: Microsoft Teams 用 Tableau アプリ](https://github.com/tableau/tableau-app-msft-teams)」を参照してください。

### 追加日: 2025 年 8月 7 日

#### メトリクスの内訳チャートに目標やしきい値を表示する

メトリクスの \[内訳\] タブで、チャートの詳細を変更して、目標またはしきい値のデータを表示できます。このオプションは、メトリクスの定義にデータ ソースの目標またはしきい値が設定されている場合にのみ表示されます。このオプションをオフにするには、メトリクス定義のインサイト設定で \[目標としきい値の内訳\] インサイトを調整します。インサイトの調整については、「[インサイトの設定](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#configure-insights)」を参照してください。メトリクスの詳細については、「[メトリクスを詳しく調べ、時間の範囲を調整するか、フィルターを適用する](https://help.tableau.com/current/online/ja-jp/pulse_explore_metrics.htm#explore-detail)」を参照してください。

![チャートの詳細オプション](/tableau/current/ja-jp/online/ja-jp/Img/pulse_chart_detail.png)

#### オフサイクルの Slack アラートを受け取る

Slack ダイジェストを受信するようにスケジュールされていない日に Tableau Pulse がアラートを識別したとき、そのアラートを含む Slack メッセージを受け取れるようになりました。Tableau Pulse は、フォローしているメトリクスを 24 時間ごとにチェックし、メトリクスが好ましくないしきい値範囲を超えていないか、またはデータに新たな好ましくない傾向があるかどうかを確認します。Slack ダイジェストを受信した日には、アラートは個別のメッセージとしてではなく、ダイジェストの上部に表示されます。アラートの詳細については、「[Tableau Pulse のアラートを受け取る](https://help.tableau.com/current/online/ja-jp/pulse_alerts.htm)」を参照してください。

![Slack 内の Tableau Pulse アラート](/tableau/current/ja-jp/online/ja-jp/Img/pulse_slack_alert.png)

### 追加日: 2025 年 7月 24 日

#### しきい値のアラートを受け取る

フォローしているメトリクスが好ましくないしきい値の範囲を超えると、メール、Slack、および Tableau Mobile で通知を受け取り、Tableau Pulse サイトにアラートが表示されます。詳細については、「[Tableau Pulse のアラートを受け取る](https://help.tableau.com/current/online/ja-jp/pulse_alerts.htm)」を参照してください。

![しきい値超過アラート](/tableau/current/ja-jp/online/ja-jp/Img/pulse_threshold_crossed_alert.png)

#### 好ましくないしきい値範囲を設定する

メトリクスがしきい値を上回っているべきか下回っているべきかを定義します。データ ソースのしきい値と手動のしきい値の両方に好ましくない範囲を設定できます。メトリクスの集計値が好ましくない範囲に入ると、Tableau Pulse はしきい値アラートを生成します。詳細については、「[データ ソースの目標としきい値の設定](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#ds-goal)」と「[手動の目標またはしきい値を作成する](https://help.tableau.com/current/online/ja-jp/pulse_goals.htm#create-goal)」を参照してください。

![好ましくないしきい値範囲の設定](/tableau/current/ja-jp/online/ja-jp/Img/pulse_threshold_unfavorable_range.png)

#### メトリクス定義の検索と並べ替え

\[メトリクスの参照\] タブで、検索アイコンを選択してメトリクス定義のリストを検索します。\[認定\]、\[メトリクスの定義\]、または \[メトリクス\] の列ヘッダーを選択して、それらの列で並べ替えます。

![メトリクス定義の検索](/tableau/current/ja-jp/online/ja-jp/Img/pulse_search_definitions.png)

### 追加日: 2025 年 7月 10 日

#### クロスメトリクス分析により複数のメトリクスにまたがってインサイトを発見する

「拡張 Q&A (ディスカバー)」では、クロスメトリクス分析がサポートされるようになったので、メトリクスを並べて比較したり、意味のあるパターンを明らかにしたりできます。また、共通の要因をハイライトしたり、傾向が同一方向に動いたとき、または反対方向に動いたときに検出したり、複数のメトリクスで外れ値になっているエンティティにフラグを付けたり、予測範囲を同時に上回っている、または下回っているメトリクスを特定したりできます。これらすべてが単一の自然言語応答で得られます。詳細については、[Tableau Pulse で質問してインサイトを発見する](https://help.tableau.com/current/online/ja-jp/pulse_ask_discover_qa.htm)を参照してください。

### 追加日: 2025 年 6月 5 日

#### オフサイクルのアラート メールで最新情報を入手

Tableau Pulse では、ダイジェストの受信をスケジュールしていない日でも、アラートが特定された際にメールが送信されるようになりました。以前は、アラートはダイジェストの一部としてのみ送信されていました。ダイジェストの頻度が毎週または毎月に設定されている場合、ダイジェストのない日に見つかったアラートに関するメール通知は届きませんでした。アラートの詳細については、「[Tableau Pulse のアラートを受け取る](https://help.tableau.com/current/online/ja-jp/pulse_alerts.htm)」を参照してください。

![Tableau Pulse アラート メール](/tableau/current/ja-jp/online/ja-jp/Img/pulse_alert_email.png)

### 追加日: 2025 年 5月 22 日

#### メトリクスのしきい値のセットアップ

データ ソースまたは手動のしきい値を設定すると、しきい値に対するメトリクスのパフォーマンスを測定できます。データ ソースのしきい値は、メトリクス定義で設定する動的な値です。手動のしきい値は、個々のメトリクスに設定する単一の静的な値です。メトリクスを閲覧するすべてのユーザーにしきい値が表示されます。詳細については、「[データ ソースの目標としきい値の設定](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#ds-goal)」と「[Tableau Pulse で手動の目標としきい値を設定する](https://help.tableau.com/current/online/ja-jp/pulse_goals.htm)」を参照してください。

![メトリクスに設定されたしきい値](/tableau/current/ja-jp/online/ja-jp/Img/pulse_threshold.png)

### 追加日: 2025 年 5月 7 日

#### カスタム カレンダーの設定

標準のグレゴリオ暦が組織のデータに合わない場合は、カスタム カレンダーを設定します。4-5-4 小売カレンダーなどのカレンダーを柔軟に構成できるようになりました。Tableau Pulse は、カスタム カレンダーに基づいて、さまざまな時間範囲と比較期間のメトリクス データを集計します。詳細については、「[カスタム カレンダーの設定](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#custom-calendar)」を参照してください。

![カスタム カレンダーの設定](/tableau/current/ja-jp/online/ja-jp/Img/pulse_custom_calendar.png)

#### 拡張 Q&A (ディスカバー) でディメンション 要素に基づく質問をする

拡張 Q&A (ディスカバー) の自然言語を通じて、ユーザーが自由に好奇心に従ってさまざまな地域、セグメント、期間を探索できるようにします。「詳しく学ぶ」では、ディメンションの値 (地域、製品、セグメント) に基づいてメトリクスをフィルタリングする質問を処理したり、ディメンションの要素 (西部と東部) を比較したりして、意味のあるパターンを発見できるようになりました。

たとえば、「カリフォルニアの売上を表示して」、「APAC と EMEA を比較」とリクエストすると、互換性のあるメトリクスのフルセットまで自動的に探索を広げます。詳細については、「[Tableau Pulse で質問してインサイトを発見する](https://help.tableau.com/current/online/ja-jp/pulse_ask_discover_qa.htm#top)」を参照してください。

![コンテキストの範囲を設定するためのディメンションの要素に関する質問が表示された \[詳しく学ぶ\] ページ](Img/pulse_discover_dimension_question.png)

#### 拡張 Q&A (ディスカバー) で質問を行い、希望の言語で回答を得る

拡張 Q&A (ディスカバー) では、Tableau Cloud がサポートしている言語に合わせて、多言語の質問と回答をサポートするようになりました。質問の候補、フォローアップの質問、インサイトの概要は、サイトの言語設定に合わせて調整されます。「詳しく学ぶ」は、質問時に入力言語を検出し、サイトやデータの言語と異なる場合であっても、その言語で LLM 回答を返します。メトリクス名とフィルターは、明確さと一貫性を保つために、常に元の作成された言語のままになります。詳しくは、「[Pulse の Tableau Agent における質問と回答の多言語対応](https://help.tableau.com/current/online/ja-jp/pulse_ask_discover_qa.htm#Multilin)」を参照してください。

![スペイン語でのインサイトの概要と質問を含む拡張された Q&A 「詳しく学ぶ」ページ](/tableau/current/ja-jp/online/ja-jp/Img/pulse_discover_multilingual.png)

### 追加日: 2025 年 4 月 24 日

#### メトリクス定義を認証する

メトリクスを認証することによって、その定義が信頼され、推奨されていることを他のユーザーに伝えます。認証バッジは、認証された定義に基づくメトリクスに表示されます。このバッジにより、ユーザーはこれらのメトリクスに基づいて、自信を持ってビジネス上の意思決定を行うことができます。

定義の編集または作成の一部である新しいガバナンス ステップで、メトリクス定義を認証します。メトリクス定義の既存のパーミッション設定もガバナンス ステップに移行しました。詳細については、「[ガバナンスの構成](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#configure-governance)」を参照してください。

![認証済み定義の切り替え](/tableau/current/ja-jp/online/ja-jp/Img/pulse_certified_definition.png)

### 追加日: 2025 年 4月 10 日

#### インサイトのサマリーのメトリクスをカスタマイズする

メトリクスをフォローすると、そのメトリクスに関する注目すべき変化が、Tableau Pulse ホームページの上部にあるインサイトのサマリーと、Slack およびメール ダイジェストに表示されます。メトリクスをミュートすることで、これらのサマリーをさらにカスタマイズできるようになりました。メトリクスをミュートすると、その特定のメトリクスに関するインサイトは、メトリクスのフォローを解除しなくてもサマリーから削除されます。詳細については、「[ホームページとダイジェストをカスタマイズする](https://help.tableau.com/current/online/ja-jp/pulse_explore_metrics.htm#Grouping)」を参照してください。

### 追加日: 2025 年 3月 27 日

#### メトリクスのカスタム比較日付を設定する

\[今日\] または \[昨日\] にフィルタリングされたメトリクスの場合、カスタム比較は、前日または 1 年前の同じ日との比較よりも優先されます。この比較オプションを使用すると、毎年同じ日に開催されないイベントのデータを比較できます。詳細については、「[カスタム日次比較の設定](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#custom-daily)」を参照してください。

![カスタム日次比較と基準日の設定](/tableau/current/ja-jp/online/ja-jp/Img/pulse_custom_comparison.png)

#### メトリクス値の小数点以下の桁数を選択する

データを一貫した小数点以下の桁数で書式設定する必要がある場合は、0 から 5 までの正確な数を選択できます。既定では、表示する小数点以下の桁数は Tableau Pulse によって自動的に決定されます。値が大きいほど小数点以下の桁数は少なくなります。詳細については、[メトリクス オプションの定義](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#options)を参照してください。

![小数点以下の桁数を 0 から 5 から選択可能](/tableau/current/ja-jp/online/ja-jp/Img/pulse_decimal_places.png)

追加日: 2025 年 3月 13 日

#### 「拡張 Q&A」 (Tableau+) でさらに多くのインサイトを見つける

「拡張 Q&A (ディスカバー)」を使用すると、ビジネス クリティカルなメトリクスのグループ全体にわたってインサイトを簡単に探索してから、\[Discover (ディスカバー)\] ページでさらに深く掘り下げることができます。Tableau Pulse のメトリクスがデータ ソース、定義、または時間範囲別にグループ化されている場合、「発見」は統計アルゴリズムを使用して、グループ化されたメトリクスを調べ、関連性があるインサイト、興味深いインサイト、調査する価値のあるインサイトを明らかにします。

![インサイト概要、メトリクス ソース、ユーザーが入力した新しい質問が含まれた、Tableau Pulse の \[Discover (発見)\] ページ](Img/pulse_discover_intro.png)

「拡張 Q&A (ディスカバー)」エクスペリエンスは、直感的に理解できる主要なインサイト、関連する Viz、ソース参照、提案された補足質問を提供して、さらに深く掘り下げられるようにします。Tableau の AI が活用されているため、データに関して、自分の言葉で質問して、関連する回答を自然言語で得ることができます。

「拡張 Q&A (ディスカバー)」は、Web とモバイルの両方で Tableau Pulse の Tableau+ プレミアム機能として利用できます。「拡張 Q&A (ディスカバー)」は、Tableau Cloud のサイト設定で有効にする必要があります。また、Salesforce 組織に接続し、その選択した Salesforce 組織に対して Einstein 生成 AI が設定されている必要があります。詳細については、[Tableau Pulse で質問してインサイトを発見する](https://help.tableau.com/current/online/ja-jp/pulse_ask_discover_qa.htm)と[Pulse の Tableau Agent を有効化する](https://help.tableau.com/current/online/ja-jp/pulse_set_up.htm#tableau-enhancedQA-discover)を参照してください。

#### 「Q&A に聞く」においてあらゆる言語で向上した意味的マッチング

この設定をオンにすると、「Q&A に聞く」を使用するときに、あらゆる言語のセマンティック マッチが強化されます。この設定がオンになっていると、質問とインサイトのテキストがセマンティック マッチの一部として OpenAI に送信されます。OpenAI へのすべての呼び出しは [Einstein Trust Layer](https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_layer.htm&type=5) を経由します。詳細については、「[Tableau で「Q&A に聞く」のセマンティック マッチを向上させる設定をオンにする](https://help.tableau.com/current/online/ja-jp/pulse_set_up.htm#tableau-better-semantic-match-ask)」を参照してください。

#### 新たな好ましくない傾向に関するアラートを受け取る

ユーザーがフォローしているメトリクスのデータに関して新たな好ましくない傾向が Tableau Pulse によって検出されると、ユーザーは、その傾向に関するアラートをメールと Slack ダイジェストで受け取ります。Tableau Mobile を使用している場合は、モバイル デバイスでも通知されます。詳細については、「[Tableau Pulse のアラートを受け取る](https://help.tableau.com/current/online/ja-jp/pulse_alerts.htm)」を参照してください。

![新たな好ましくない傾向に関する Tableau Mobile Pulse アラート](/tableau/current/ja-jp/online/ja-jp/Img/pulse_mobile_alert.png)

#### 誰がデータ ソースからメトリクスの定義を作成できるかを制御する

データ ソースには、メトリクスの定義を作成する新しいパーミッション機能があります。この機能により、誰がデータ ソースからメトリクスの定義を作成できるか、および誰がそのデータ ソースを使用するメトリクスを表示できるかを個別に制御できるようになりました。詳細については「、[メトリクス定義を作成するためのパーミッション](https://help.tableau.com/current/online/ja-jp/pulse_set_up.htm#permissions-create-definition)」を参照してください。

![メトリクスの定義を作成するためのデータ ソース パーミッション](/tableau/current/ja-jp/online/ja-jp/Img/pulse_data_source_permission.png)

#### Tableau Pulse がダイジェストの生成を開始するタイミングを調整する

Tableau サイト管理者は、Tableau Pulse がメールと Slack ダイジェストの生成を開始する時刻を設定できます。そのため、データが特定の時刻に更新された場合、ダイジェストには最新のデータが反映されます。詳細については、「[ダイジェストを構成する](https://help.tableau.com/current/online/ja-jp/pulse_set_up.htm#digest-time)」を参照してください。

![ダイジェスト開始時刻のサイト設定](/tableau/current/ja-jp/online/ja-jp/Img/pulse_digest_site_setting.png)

#### データ ソース目標の集計タイプを設定する

Tableau Pulse がデータ ソース目標のデータを集計する方法を選択できるようになりました。メジャーを合計、平均、中央値、最大値、または最小値として集計できます。また、ディメンションをカウントまたはカウント (個別) として集計して、メジャーを作成できます。以前は、すべてのデータ ソース目標が合計として集計されていました。さらに、任意の集計を使用するメトリクスの定義のデータ ソース目標を設定できるようになりました。以前は、メジャーが合計またはカウントとして集計されるメトリクスの定義に対してのみ、データ ソース目標を作成できました。詳細については、「[データ ソースの目標としきい値の設定](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#ds-goal)」を参照してください。

![データ ソース目標の集計セレクター](/tableau/current/ja-jp/online/ja-jp/Img/pulse_ds_goal_aggregation.png)

#### 高度なデータ ソース目標を作成する

高度なエディターを使用すると、使い慣れた Tableau Viz 作成環境でデータ ソース目標を作成できます。高度なエディターを使用して、計算フィールドに基づいて目標を作成できます。詳細については、「[データ ソースの目標としきい値の設定](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#ds-goal)」を参照してください。

![データ ソース目標の高度な目標オプション](/tableau/current/ja-jp/online/ja-jp/Img/pulse_ds_goal_advanced.png)

2025 年 1 月の追加

#### Tableau Pulse のデータ ソース目標

メトリクスの定義を作成または編集するときに、データ ソースのフィールドを使用した目標を設定して、目標値を指定することができます。この目標は、定義に基づいてメトリクスに表示され、メトリクスの時間範囲に基づいて合計されます。詳細については、「[データ ソースの目標としきい値の設定](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#ds-goal)」と「[メトリクス定義のデータ ソース要件](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#ds-requirement-goals)」を参照してください。

#### Tableau Pulse が 14 の言語で利用可能に

Tableau Pulse は、Tableau Cloud でユーザーが設定した言語とロケール、および Tableau Mobile のデバイスに設定された言語を反映するようになりました。Tableau は、英語 (米国)、英語 (英国)、フランス語 (フランス)、フランス語 (カナダ)、ドイツ語、イタリア語、スペイン語、ブラジル ポルトガル語、スウェーデン語、日本語、韓国語、中国語 (繁体字)、中国語 (簡体字)、タイ語をサポートしています。詳細については、「[Tableau Cloud の技術仕様](https://www.tableau.com/ja-jp/products/techspecs)」を参照してください。

#### Tableau Pulse の関連コンテンツへのリンク

メトリクスの定義を作成または編集するときに、関連コンテンツへのリンクを追加できます。これらのリンクは、各メトリクスの \[インサイトの探索\] ページに表示されます。他のユーザーがデータをフォローできるように、関連するダッシュボード、Slack チャネル、またはワークフローへのリンクを含めることを検討してください。詳細については、[コア定義を構成する](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#create)を参照してください。

#### Tableau Pulse のダッシュボード オブジェクトの新しい枠線スタイル

ダッシュボードにメトリクスを埋め込むときに、Tableau Pulse のスタイル オプションを選択して、ダッシュボード オブジェクトを Tableau Pulse の角が丸いメトリクス カードに似たものにすることができます。このスタイル オプションがない場合、ダッシュボード上のメトリクスは、枠線のない他のダッシュボード オブジェクトと似たものになります。詳細については、「[メトリクスをダッシュボードに追加し、ダッシュボードからメトリクスを作成する](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#dashboard-object)」を参照してください。

2024 年 12 月の追加

#### Tableau Pulse で想定外の値のインサイトをオフにする

メトリクスの定義設定 (\[インサイト\] タブ) で、\[Unexpected Values (想定外の値)\] インサイトをオフにして、テキストの説明と予想範囲 (グラフ内の青い網掛けの帯) を非表示にすることができます。詳細については、「[Tableau Pulse のインサイト タイプ](https://help.tableau.com/current/online/ja-jp/pulse_insights_platform_insight_types.htm#InsightTypesList)」を参照してください。

2024 年 11 月の追加

#### Tableau Pulse のパーソナライズされたインサイト ランキングの設定

管理者は、Tableau Pulse を展開する設定とは関係なく、サイト設定で Tableau Pulse のパーソナライズされたインサイト ランキングをオフまたはオンにすることができます。詳細については、「[パーソナライズされたインサイト ランキング設定をオフにする](https://help.tableau.com/current/online/ja-jp/pulse_set_up.htm#PersonalizedInsightRankingSet)」を参照してください。

2024 年 9 月の追加

#### Tableau Pulse の通貨の設定

通貨数値形式を使用するように定義を設定すると、どの国の通貨を使用するかを設定できるようになり、Tableau Pulse ではその通貨記号と数値形式が表示されます。

### 2024 年 8 月の追加

#### Tableau Pulse ダッシュボード オブジェクト

Pulse メトリクス オブジェクトをダッシュボードに追加できるようになりました。このオブジェクトを追加するときに、ワークブックで使用されているのと同じパブリッシュされたデータ ソースに接続するメトリクスを選択できます。詳細については、「[メトリクスをダッシュボードに追加し、ダッシュボードからメトリクスを作成する](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#dashboard-object)」を参照してください。

#### Tableau Pulse のグループ化と並べ替え

メトリクスをグループ化したり、並べ替えたりすることで、Tableau Pulse のホームページとダイジェストをカスタマイズします。メトリクスを最近どのようにフォローしたかに基づいてメトリクスを並べ替えたり、メトリクス定義やデータ ソースを共有しているメトリクスをグループ化したりできるようになりました。詳細については、「[ホームページとダイジェストをカスタマイズする](https://help.tableau.com/current/online/ja-jp/pulse_explore_metrics.htm#Grouping)」を参照してください。

#### Tableau Pluse の目標

Tableau Pulse で目標を作成して、その目標に向けたメトリクスの進捗状況を追跡します。目標が作成されると、その目標に向けた進捗状況が Tableau Pulse ダイジェストと Tableau Pulse ホームページに表示されます。詳細については、「[Tableau Pulse で手動の目標としきい値を設定する](https://help.tableau.com/current/online/ja-jp/pulse_goals.htm)」を参照してください。

#### Tableau Pulse ではインサイトを探索するための「聞く」エクスペリエンスが改善された

メトリクスについてさらに多くの質問をすると、同じメトリクスの定義に基づいたインサイトの提案が得られます。時間の粒度を調整したり、現在のメトリクス ビューにディメンション フィルターを適用したりする質問を入力できるようになりました。たとえば、「先週のカリフォルニアでの売上」、「テクノロジーに注目」、「昨日はどうだったか」といった質問を入力できます。詳細については、「[Q&A で NLP に取り組み、すべての人に力を与える Tableau Pulse](https://www.tableau.com/ja-jp/blog/how-tableau-pulse-approaches-nlp-with-qa)」を参照してください。

#### Tableau Pulse for Salesforce アプリ

Pulse for Salesforce アプリは、Salesforce 組織と Tableau を接続して、Salesforce データに基づいてメトリクスを作成し、これらのメトリクスを Salesforce に表示します。詳細については、「[Pulse for Salesforce アプリを設定する](https://help.tableau.com/current/online/ja-jp/pulse_salesforce.htm)」を参照してください。

2024 年 7 月の追加

#### Tableau Pulse の最小時間粒度

メトリクスの定義で最小時間粒度を設定できるようになりました。そのため、ユーザーがメトリクスを作成するためにフィルタリングするときに、選択できる時間範囲が制限されます。これにより、当該の粒度のデータが存在しないために空のグラフが表示される結果となる時間範囲をユーザーが選択することがなくなります。詳細については、「[メトリクス値の定義](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#Define)」を参照してください。

#### Tableau Pulse の週の開始日はデータ ソースに基づく

メトリクスが接続するデータ ソースの週の開始日が既定 (日曜日) と異なる場合、メトリクスはその開始日を反映します。その日は、週ごとの値を扱うメトリクス グラフとインサイトの週の初日として表示されます。

#### Tableau Pulse ではメトリクスの定義の編集が制限される

メトリクスの定義を編集または削除できるユーザーを制限して、特定のユーザーとグループのみにアクセスを許可することができます。詳細については、[定義の編集と手動の目標やしきい値の編集を制限する](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#edit-permissions)を参照してください。

#### Tableau Pulse のレコードレベルの外れ値インサイト タイプ

新しいインサイト タイプであるレコードレベルの外れ値が利用可能になり、メトリクス値に影響を与えるデータ内の外れ値を簡単に見つけられるようになりました。このインサイト タイプは、一定期間にわたるメトリクスの行レベルの値のコンテキストで、メトリクスの顕著に高い値または低い値を表示します。詳細については、「[Tableau Pulse のインサイト タイプ](https://help.tableau.com/current/online/ja-jp/pulse_insights_platform_insight_types.htm#InsightTypesList)」を参照してください。

#### Tableau Pulse の外れ値インサイトの設定

レコードレベルの外れ値インサイト タイプをオンまたはオフにして、Tableau Pulse がデータ内の極端に高い値または低い値を検索するかどうかを制御します。詳細については、「[インサイトの設定](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#configure-insights)」を参照してください。

2024 年 6 月の追加

#### Tableau Pulse の日付オフセット

メトリクス定義に日付オフセットを追加して、時系列の最終ポイントを「今日」から過去の指定した日数に変更できるようになりました。詳細については、「[メトリクス値の定義](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#Define)」を参照してください。

#### Tableau Pulse の調整可能なメトリクス フィルターの改善

メトリクス定義に定義フィルターが適用されている場合、選択できるメトリクス フィルター オプションには関連する値のみが表示されるようになりました。たとえば、メトリクス定義にデータを特定の地域に限定する定義フィルターが設定されている場合、調整可能なメトリクス フィルターのオプションとして、その地域の都市のみが表示されます。

#### Tableau Pulse のパーソナライズされたインサイト ランキング

どのインサイトが最も価値があるかを Tableau Pulse に知らせることで、インサイト エクスペリエンスを強化することができます。インサイトに関するフィードバック (良い/悪い) は、最初にどのインサイトが表示されるかに影響を及ぼします。

#### Slack 内の Tableau Pulse チャート

Slack で Tableau Pulse のダイジェストを確認するとき、その期間のデータを示すスパークライン チャートが表示されるようになりました。

2024 年 3 月の追加

#### Tableau Pulse ダッシュボードの推奨メトリクスを改善

ダッシュボードの推奨メトリクスを探索すると、より関連のある有益な推奨事項が表示されるようになりました。さらに、データ ソースからの計算フィールドが推奨事項に表示されるようになりました。

#### Tableau Pulse のメトリクス定義で事前集計されたフィールド

定義の作成時にデータ ソースで事前集計されたフィールドを選択し、それをメジャーとして使用できるようになりました。

#### Tableau Pulse のメトリクスに適用されているフィルターを表示

メトリクスの \[Insights Exploration (インサイトの探索)\] ページにアクセスすると、そのメトリクスに適用されている特定のフィルターがチャートの上に表示されるようになりました。

#### Tableau Pulse のナビゲーション オプションの改善

Tableau Pulse スパークル (\[インサイト探索\] ページの左上隅) に、Tableau Cloud ホームページとフォローされたメトリクスにナビゲートするためのドロップダウン オプションが含まれるようになりました。

#### Tableau Pulse インサイトに対するアドホックな質問

ガイド付きのインサイト エクスペリエンスでは、\[質問\] ボタンをクリックして、メトリクスに対して表示されたインサイトに関連する独自の質問を入力できます。意味的に一致した提案を受け取って、インサイトを深めることができます。詳細については、「[Q&A で NLP に取り組み、すべての人に力を与える Tableau Pulse](https://www.tableau.com/ja-jp/blog/how-tableau-pulse-approaches-nlp-with-qa)」を参照してください。

2024 年 2 月の追加

#### Tableau Pulose のメトリクスのフォロー

フィルター値を調整し、同じ定義に基づく異なるメトリクスをフォローします。メトリクスをフォローすると、期間とフィルターの選択が Tableau Pulse ホーム ページとダイジェストに保存されます。詳細については、「[メトリクスをフォローする](https://help.tableau.com/current/online/ja-jp/pulse_explore_metrics.htm#follow)」を参照してください。

#### Tableau Pulse のガイド付きインサイト

Tableau Pulse は、メトリクスに対して検出された各インサイトへの質問を明らかにすることで、データを探索するためのパスを提供します。データに関して提案された質問をクリックすると、参照元のデータについてのインサイトを含む回答が、読みやすいグラフで表示されます。詳細については、「[メトリクスを詳しく調べ、時間の範囲を調整するか、フィルターを適用する](https://help.tableau.com/current/online/ja-jp/pulse_explore_metrics.htm#explore-detail)」を参照してください。

#### Tableau Pulse のインサイト プラットフォーム

インサイト プラットフォームは、メトリクスの推進要因、傾向、寄与要因、外れ値を自動的に検出します。自然言語と視覚的な説明を使用して、重要なインサイトに積極的にフラグを立てて説明します。詳細については、「[Tableau Pulse のインサイト プラットフォームとインサイト タイプ](https://help.tableau.com/current/online/ja-jp/pulse_insights_platform_insight_types.htm)」を参照してください。

#### Tableau Pulse のインサイト サマリー

Tableau Pulse は、フォローしているメトリクスをすべて確認し、Tableau の AI を活用して最も重要なインサイトを要約します。インサイト サマリーは、大規模言語モデル (LLM) を活用して、パーソナライズされた概要をわかりやすい言葉で示します。Tableau の AI は Einstein Trust Layer 上に構築されているため、データ セキュリティやプライバシーを損なうことなく、信頼できる倫理的でオープンな AI を活用したエクスペリエンスを実現します。詳細については、「[インサイト サマリーで関心のあるメトリクスをハイライト](https://help.tableau.com/current/online/ja-jp/pulse_insights_platform_insight_types.htm#insight-summaries)」を参照してください。

#### Tableau Pluse のメトリクス レイヤー

メトリックス レイヤーは、データの唯一かつ真実の情報源を提供します。メトリクスの定義を作成して、メトリクスのベースとなるコア メタデータを指定し、フィルターや時間のオプションを調整して、異なるフォロワー グループのメトリクスを作成します。詳細については、[Tableau Pulse でメトリクスを作成する](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm)を参照してください。

#### Tableau Pulse が推奨するダッシュボードのメトリクス

Tableau ダッシュボードに表示される推奨メトリクスを選択すると、メトリクスの作成を手際よく開始できます。詳細については、「[メトリクスをダッシュボードに追加し、ダッシュボードからメトリクスを作成する](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#recommended-metrics)」を参照してください。

#### Tableau Pulse の導入設定

Tableau Pulse を単一のユーザー グループに対して展開するか、Tableau サイトのすべてのユーザーに対して展開するかを選択します。詳細については、[Tableau Pulse をサイトに展開する](https://help.tableau.com/current/online/ja-jp/pulse_set_up.htm#site-setting)を参照してください。

#### Tableau Pulse のインサイト サマリーの設定

インサイト サマリーは、Tableau Pulse の導入に使用したサイト設定とは関係なくオンまたはオフにできます。詳細については、「[Tableau Pulse における Tableau の AI](https://help.tableau.com/current/online/ja-jp/pulse_set_up.htm#tableau-ai)」を参照してください。

#### Tableau Pulse の会計カレンダーのサポート

Tableau Pulse は、データ ソースまたはデータ ソース内の特定のフィールドに設定された会計カレンダーを反映するようになりました。詳細については、「[会計カレンダーとメトリクスの連携方法](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#fiscal)」を参照してください。

#### Tableau Pulse の管理者インサイト

管理者インサイトのサイト コンテンツ、ユーザー、サブスクリプション データ ソースに Tableau Puse メタデータが追加されました。管理者はこれらのデータ ソースを使用して、サイトの定義とメトリクスについての理解を深めることができます。詳細については、[管理者インサイトを使用したカスタム ビューの作成](https://help.tableau.com/current/online/ja-jp/adminview_insights.htm)を参照してください。

#### Tableau Pulse のプライマリ時間比較

メトリクス定義の一部としてプライマリ時間比較を設定できるようになりました。この比較は、その定義に基づくすべてのメトリクスによってダイジェストとインサイトで使用されます。詳細については、「[メトリクス値の定義](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#Define)」を参照してください。