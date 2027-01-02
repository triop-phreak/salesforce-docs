---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6ab1ebeb8aaae82faf86cde53ea9400444ad98b24acc4056d15e79e562397eb2
title: Tableau Mobile を使い始める
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/mobile/mobile-user/tableau_mobile_get_started.md
canonical_url: https://help.tableau.com/current/mobile/mobile-user/ja-jp/tableau_mobile_get_started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eb65267dc545867965bd675ec0e042d31adb5b8f6234a37bbdc1aaadaecb8110
description: "ヒント: 組織に Tableau Mobile を導入することが目的の場合は、「Tableau Mobile 展開ガイド」を参照してください。"
---
[メイン コンテンツに進む](#main-content)

# Tableau Mobile を使い始める

> [!TIP]
> 
> **ヒント:** 組織に Tableau Mobile を導入することが目的の場合は、「[Tableau Mobile 展開ガイド](https://help.tableau.com/current/mobile/mobile-admin/ja-jp/admin_mobile_intro.htm)」を参照してください。

## リリース ノート

### 2026 年 10 月に追加

#### 音声で Tableau Mobile を操作する

音声コマンドを使用して Tableau コンテンツを探索したり、通知やアラートを確認したりできるようになりました。これらのコマンドは現在 iOS でのみ使用できます。これらのコマンドを使用するには、まず iOS の VoiceOver をオンにします。音声コマンドの完全なリストについては、[音声コマンドを使用したナビゲーション (iOS のみ)](https://help.tableau.com/current/mobile/mobile-user/ja-jp/tableau_mobile_explore.htm#voice)を参照してください。

**警告:** iOS 27 にアップグレードすると、Tableau Server または Tableau Cloud にサインインできなくなる可能性があります。詳細については、[「iOS 27 で Tableau Mobile へのサインインに失敗する場合がある」](https://help.salesforce.com/s/articleView?id=005460854&type=1)を参照してください。

### 2026 年 8 月の追加

#### スクリーン リーダーのサマリーを使用してメトリクス チャートを理解

スクリーン リーダーの AI サマリーを設定すると、Tableau Mobile はデバイス上の AI 機能を使用して、Tableau Pulse メトリクスのスパークライン チャートの説明を生成できます。説明にはチャートのビジュアル要素に関する重要な詳細が含まれているため、iOS では VoiceOver、Android では TalkBack を使用して、データを理解できるようになります。ユーザーのデータはその AI プロバイダーに送信されません。これらの説明は暗号化され、デバイス上に安全に保存されます。Tableau Mobile の設定を変更する方法については、[設定の変更またはサイトの切り替え](#Change)を参照してください。

#### Tableau Mobile for Workspace ONE アプリの廃止に備える

モバイル アプリケーション管理システム向けの Tableau Mobile for Workspace ONE アプリは廃止されます。Tableau Mobile for Workspace ONE アプリを使用している場合は、別のアプリへの移行について管理者にお問い合わせください。アプリの廃止の詳細については、「[モバイル アプリケーション管理を使用してアプリを展開する](https://help.tableau.com/current/mobile/mobile-admin/ja-jp/admin_mobile_intro.htm#deploy-the-app-with-mobile-application-management)」を参照してください。

### 2026 年 7 月の追加

#### ダーク モードでメトリクスを表示

\[Tableau Pulse\] タブでは、Tableau Mobile に設定したテーマが使用されるようになりました。テーマは Tableau Mobile の設定で変更できます。

1. 画面の左上隅にあるメニュー アイコン (☰) を選択します。
2. \[設定\] を選択します。
3. \[テーマ\] で \[ダーク モード\] を選択します。

![メトリクスが表示されるダーク モードの Pulse タブ](/tableau/current/ja-jp/mobile/mobile-user/ja-jp/Img/pulse_dark_mode_mobile.png)

#### データの詳細の調査

Tableau Mobile でデータの詳細にアクセスできるようになりました。\[データの詳細\] には、ビューで使用されるデータ ソースとフィールドに関する情報のほか、そのビューの使用状況に関する情報が含まれます。データの詳細にアクセスするには、ビューで \[アクション\] (⋯) メニューを選択し、\[データの詳細を表示\] を選択します。

データ詳細は Tableau Catalog の一部です。データの詳細を表示するには、お使いの Tableau ライセンスに Data Management が含まれており、管理者がサイトの Tableau Catalog を有効にしている必要があります。詳細については、[「Tableau Catalog について」](https://help.tableau.com/current/online/ja-jp/dm_catalog_overview.htm)を参照してください。

![ダッシュボードの \[データの詳細\] メニュー オプション](Img/mobile_data_details1.png) ![シートのビューを示すデータの詳細](/tableau/current/ja-jp/mobile/mobile-user/ja-jp/Img/mobile_data_details2.png)

#### デバイスがロックされているときにメトリクスを同期します (iOS のみ)。

新しい Tableau Mobile の \[システム アクセス\] 設定をオンにすると、デバイスがロックされている場合でも、Pulse メトリクス ウィジェットがデータと同期できるようになります。この設定をオンにしない場合、ウィジェットはデバイスのロックが解除されているときにのみ同期できます。ウィジェットの詳細については、[ホーム画面にメトリクスを表示するように Tableau ウィジェットを構成する](https://help.tableau.com/current/mobile/mobile-user/ja-jp/tableau_mobile_interact.htm#widget)を参照してください。

管理者は、`DisableSystemAccessWhenLocked` AppConfig 設定でこの設定を適用できます。詳細については、[「AppConfig を使用して Tableau Mobile をカスタマイズする」](https://help.tableau.com/current/mobile/mobile-admin/ja-jp/admin_mobile_ace.htm)を参照してください。

この設定は iOS デバイス用です。Android デバイスは、追加の設定を行わなくてもロック状態でデータと同期できます。

1. 画面の左上隅にあるメニュー アイコン (☰) を選択します。
2. \[ウィジェット オプション\] を選択します。
3. 画面の右上隅にある設定アイコンを選択します。
4. \[システム アクセス\] トグルをオンにします。

![ウィジェット設定画面でのシステム アクセス設定](/tableau/current/ja-jp/mobile/mobile-user/ja-jp/Img/mobile_system_access.png)

### 2026 年 5 月の追加

#### ワークブック内のシート間をスワイプする

複数のシートがあるワークブックで、3 本指のスワイプでシート間を移動できるようになりました。特定のシートに切り替える場合でも、ヘッダーの \[ビュー\] アイコンを使用してそのシートを選択できます。

![Superstore ワークブックでのシート間のスワイプ](/tableau/current/ja-jp/mobile/mobile-user/ja-jp/Img/mobile_switch_sheets.gif)

### 2026 年 4 月の追加

#### ホーム画面で Pulse メトリクスを監視する

お気に入りの Pulse メトリクスを継続的に監視するには、Tableau ウィジェットをホーム画面に追加します。ウィジェットに Pulse メトリクスを表示するには、メトリクスをお気に入りとして追加し、ウィジェットがデータにアクセスできるようにアプリ設定を調整する必要があります。ウィジェットの設定を構成してメトリクスを選択する方法については、「[ホーム画面にメトリクスを表示するように Tableau ウィジェットを構成する](https://help.tableau.com/current/mobile/mobile-user/ja-jp/tableau_mobile_interact.htm#widget)」を参照してください。

![通話時間と待機時間のメトリクスを表示するウィジェット](/tableau/current/ja-jp/mobile/mobile-user/ja-jp/Img/pulse_mobile_widget.png)

### 2026 年 1 月の追加

#### メトリクスのアラートをオフにする

フォローしているメトリクスが好ましくないしきい値の範囲を超えた場合、または好ましくない傾向が新たに現れた場合に、アラートを受信します。特定のメトリクスに対するアラートを受信したくない場合は、そのメトリクスのアラートをオフにします。アラートをオフにするには、そのメトリクスのアクション (⋯) メニューを選択し、\[アラートをオフにする\] を選択します。または、アラートを左にスワイプして、\[オフにする\] を選択します。

![左にスワイプしてアラートをオフにします。](/tableau/current/ja-jp/mobile/mobile-user/ja-jp/Img/pulse_mobile_turn_off_alert.png)

アラートをオフにしたメトリクスのリストを表示するには、Pulse ホーム画面の右上隅にあるアラート アイコンを選択し、\[アラート オフ\] タブを選択します。アラートを再度受信する場合は、メトリクスを左にスワイプし、\[オンにする\] を選択します。

### 2025 年 11 月の追加

#### メトリクスの重要な変更に関するプッシュ通知を受信する

Tableau Mobile は、フォローしているメトリクスに対する好ましくない変化を検出したときに、アラートをプッシュ通知として送信するようになりました。これらのアラートには、メトリクスが好ましくないしきい値の範囲を超えたときや、不利な傾向が新たに検出されたときの通知が含まれます。アラートをタップすると、データに対するこれらの変化の詳細が表示されます。

![好ましくない傾向に関するモバイル通知](/tableau/current/ja-jp/mobile/mobile-user/ja-jp/Img/pulse_mobile_push_notification.png)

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

### 2025 年 8 月の追加

#### Tableau Pulse の推奨事項を探索

\[Pulse\] タブの \[推奨\] セクションを確認して、トレンドのメトリクスを探索します。推奨のヘッダーを選択すると、さらに多くの推奨事項が表示された画面に変わります。Tableau+ ライセンス エディションのサイトでは、拡張 Q&A で尋ねる推奨質問も表示されます。これらの推奨事項の見え方の詳細については、「[Tableau Pulse の推奨事項の表示と非表示を切り替える](https://help.tableau.com/current/mobile/mobile-user/ja-jp/tableau_mobile_interact.htm#pulse-recommendations)」を参照してください。

![Tableau Pulse メトリクスの推奨事項](/tableau/current/ja-jp/mobile/mobile-user/ja-jp/Img/pulse_mobile_recommendations.png)

#### Snowflake に接続されたビジュアライゼーションに簡単にアクセス

Snowflake データ ソースへの接続を促すビジュアライゼーションの場合、Tableau Mobile がアプリで認証を処理するようになったため、認証のためにブラウザーを開く必要はありません。Snowflake 接続の設定の詳細については、「[Snowflake 接続の OAuth の設定](https://help.tableau.com/current/pro/desktop/ja-jp/snowflake_oauth.htm)」を参照してください。

### 2025 年 5 月の追加

#### メトリクスのフォロワーの追加と削除

Tableau Mobile の \[Pulse\] タブでメトリクスのフォロワーを管理できるようになりました。以前は、自分でメトリクスをフォローまたはフォロー解除することはできましたが、他のユーザーをフォロワーとして追加することはできませんでした。

Tableau Pulse のある既存のメトリクスに対するフィルターを変更するとき、その一連のフィルターを使用すると新しいメトリクスを作成できます (まだ存在しない場合)。以前のメトリクスのフォロワーは引き継がれません。フォロワーを追加して、他の人が新しいメトリクスを追跡できるようにします。詳細については、「[フォロワーの管理](https://help.tableau.com/current/mobile/mobile-user/ja-jp/tableau_mobile_interact.htm#followers)」を参照してください。

### 2025 年 4 月の追加

#### インサイトのサマリーからメトリクスをミュートする

Tableau Pulse では、タブの上部にインサイトのサマリーが表示され、フォローしているメトリクスからの主要なインサイトが強調表示されます。Tableau Pulse でこのサマリーに特定のメトリクスに関する情報を含めたくない場合は、それらのメトリクスをミュートすることができます。ミュートされたメトリクスは、フォローしているメトリクス セクションとダイジェストに表示されます。また、ミュートは、いつでも解除できます。

メトリクスをミュートするには、\[Tableau Pulse\] タブでメトリクスのアクション (...) メニューをタップし、\[Mute from Insights Summary (インサイトのサマリーからミュートする)\] を選択します。メトリクスは、次回インサイトのサマリーが更新されたときにミュートされます。この変更は、メールおよび Slack ダイジェストのインサイト サマリーと、Tableau Mobile と Tableau Cloud に表示されるサマリーに適用されます。詳細については、「[ホームページとダイジェストをカスタマイズする](https://help.tableau.com/current/online/ja-jp/pulse_explore_metrics.htm#Grouping)」を参照してください。

![メトリクスのミュートのオプション](/tableau/current/ja-jp/mobile/mobile-user/ja-jp/Img/pulse_mobile_muting.png)

#### メトリクスのフィルターを調整する

Tableau Pulse メトリクスのディメンションでフィルターを適用できるようになりました。以前は、これらのフィルターを Tableau Mobile で表示できましたが、調整することはできませんでした。詳細については、「[メトリクスのフィルターを調整する](https://help.tableau.com/current/mobile/mobile-user/ja-jp/tableau_mobile_interact.htm#time-filter)」を参照してください。

![メトリクスのフィルターの調整](/tableau/current/ja-jp/mobile/mobile-user/ja-jp/Img/pulse_mobile_filters.png)

### 2025 年 3 月の追加

#### 新たな好ましくない傾向に関するアラートを受け取る

ユーザーがフォローしているメトリクスのデータに関して新たな好ましくない傾向が Tableau Pulse によって検出されると、ユーザーは、通知をモバイル デバイスで受け取ります。詳細については、「[Tableau Pulse インサイトに関するアラートを受け取る](https://help.tableau.com/current/online/ja-jp/pulse_alerts.htm)」を参照してください。

![Tableau Pulse が検出した新たな好ましくない傾向の通知](/tableau/current/ja-jp/mobile/mobile-user/ja-jp/Img/pulse_mobile_alert.png)

#### 「拡張 Q&A」(Tableau+、英語のみ) でさらに多くのインサイトを見つける

「拡張 Q&A (ディスカバー)」を使用すると、ビジネス クリティカルなメトリクスのグループ全体からインサイトを簡単に見つけて、\[Discover (ディスカバー)\] ページでさらに深く掘り下げることができます。Tableau の AI が活用されているため、データに関して、自分の言葉で質問して回答を得ることができます。

Tableau Pulse のメトリクスがデータ ソース、定義、または時間範囲別にグループ化されている場合、「発見」は統計アルゴリズムを使用して、グループ化されたメトリクスを調べ、関連性があるインサイト、興味深いインサイト、調査する価値のあるインサイトを明らかにします。

「拡張 Q&A (ディスカバー)」は、Tableau+ プレミアム機能として利用できます。Tableau Mobile で「拡張 Q&A」にアクセスするには、メトリクスのグループで \[Explore More (さらに調べる)\] を選択します。詳細については、「[Tableau Pulse で質問してインサイトを発見する](https://help.tableau.com/current/online/ja-jp/pulse_ask_discover_qa.htm)」を参照してください。

![Tableau Pulse の「拡張 Q&A」](/tableau/current/ja-jp/mobile/mobile-user/ja-jp/Img/pulse_mobile_discover.png)

### 2024 年 12 月の追加

#### スマートフォンで Pulse のメトリクスをもっと見る

Pulse タブのレイアウトが刷新され、画面に表示されるメトリクスが増えたため、データの概要をすばやく把握できるようになりました。これは、スマートフォンで利用できるコンパクトなレイアウトです。

![5 つのメトリクスが表示された Tableau Mobile Pulse タブ](/tableau/current/ja-jp/mobile/mobile-user/ja-jp/Img/pulse_mobile_home_revamp_multi_metrics.png)

### 2024 年 10 月の追加

#### Tableau Cloud サイト間の切り替え

複数の Tableau Cloud サイトのメンバーであるユーザーは、サイトの切り替えを利用できるようになりました。サイトの切り替え方法については、[設定の変更またはサイトの切り替え](#Change)を参照してください。管理するサイト間の切り替えを容易にする方法については、[「Tableau Cloud でユーザーがサイトを簡単に切り替えられるようにする」](https://help.tableau.com/current/mobile/mobile-admin/ja-jp/admin_mobile_sso.htm#switch)を参照してください。

### 2024 年 9 月の追加

#### Pulse タブのカスタマイズ (Tableau+ のみ)

メトリクスを並べ替えたりグループ化したりすることで、Pulse タブをカスタマイズし、最も重要なメトリクスを簡単に見つけられるようになりました。詳細については、[Pulse タブのカスタマイズ](https://help.tableau.com/current/mobile/mobile-user/ja-jp/tableau_mobile_interact.htm#sort)を参照してください。

### 2024 年 7 月の追加

#### Pulse をスタート ページとして設定する

Tableau Mobile で、\[Pulse\]、\[探索\]、または \[ホーム\] タブをスタート ページとして設定できるようになりました。詳細については、「[スタート ページの設定](https://help.tableau.com/current/mobile/mobile-user/ja-jp/tableau_mobile_explore.htm#start)」を参照してください。

#### メトリクスの時間フィルターを変更する

フォローしているメトリクスを表示するときに、時間フィルターを調整して、さまざまな期間のデータを表示できるようになりました。詳細については、「[メトリクスのフィルターを調整する](https://help.tableau.com/current/mobile/mobile-user/ja-jp/tableau_mobile_interact.htm#time-filter)」を参照してください。

### 2024 年 6 月の追加

#### Tableau Pulse のリマインダー

データをチェックし忘れたことはありませんか? Tableau Mobile では、最近 Tableau Pulse を開いていない場合にリマインダーが送信されるようになったため、インサイトを見逃すことがなくなりました。Tableau Mobile のデバイスの通知設定を調整することで、このリマインダーをオンまたはオフにすることができます。

2024 年 3 月の追加

#### Tableau Pulse でデータを追跡してインサイトを発見する

Tableau Pulse は Tableau Cloud サイトでのみ使用できます。Tableau Mobile では、フォローしている Tableau Pulse メトリクスが表示されるため、外出中でもパーソナライズされたインサイトにアクセスできます。詳細については、「[Tableau Pulse の最新のメトリクスを把握する](https://help.tableau.com/current/mobile/mobile-user/ja-jp/tableau_mobile_interact.htm#pulse)」を参照してください。Tableau Mobile で Tableau Pulse にアクセスするには、管理者がサイトで Tableau Pulse をオンにする必要があります。

2024 年 1 月に追加

#### Tableau Pulse のベータ版をお試しください

Tableau Pulse は現在、Tableau Mobile のベータ版として利用可能です。Tableau Pulse を使用すると、フォローしているメトリクスを追跡してインサイトを発見し、データに関する質問への回答を得ることができます。詳細については、「[Tableau Pulse の最新のメトリクスを把握する](https://help.tableau.com/current/mobile/mobile-user/ja-jp/tableau_mobile_interact.htm#pulse)」を参照してください。

2023 年 3 月の追加

#### テーマをダーク モードに変更する

Tableau Mobile に新しいダーク モード テーマを追加しました。ダーク モードをオンにするには、\[設定\] > \[テーマ\].を選択します。システムの既定 (システム レベルで設定されている場合は、ダーク モードの環境設定が反映されます)、ライト モード、ダーク モードの中から選択します。

![テーマの設定](/tableau/current/ja-jp/mobile/mobile-user/ja-jp/Img/mobile_dark_mode.png)

#### 参照元データとの連動

Tableau Mobile でビジュアライゼーションの参照元データを表示すると、フィールドでフィルターできるインタラクティブなテーブルが表示されるようになりました。参照元データを表示するには、ビューのアクション (…) メニューから、\[ダウンロード\] > \[データ\] を選択します。

Tableau Mobile の \[データの表示\] のオプションは、Tableau Cloud または Tableau Server にあるオプションと同じですが、モバイル画面用に最適化されています。新しい \[データの表示\] のエクスペリエンスを表示するには、Tableau Cloud または Tableau Server バージョン 2023.1 以降に接続されている必要があります。\[データの表示\] で表示されるデータとそのカスタマイズ方法については、「[参照元データの表示](https://help.tableau.com/current/pro/desktop/ja-jp/inspectdata_viewdata.htm)」を参照してください。

2022 年 10 月の追加

#### より迅速にリンクを開く方法

ビューやメトリクスへのリンクを開くときに、コンテンツに移動する前に、関連サイトにサインインするためのオプションが自動的に表示されるようになりました。以前は、サインインしていなかった場合、エラーが表示され、サイトに手動でサインインする必要がありました。詳細については、「[ビューとメトリクスへの外部 リンクを開く](https://help.tableau.com/current/mobile/mobile-user/ja-jp/tableau_mobile_interact.htm#deep-links)」を参照してください。

## Tableau Mobile について

Tableau Mobile は、外出先から Tableau サイトにアクセスできるようにするための Tableau Cloud および Tableau Server のコンパニオン アプリです。Tableau Mobile は Android と iOS で利用でき、オフラインの場合でも、サイトのコンテンツを操作してデータ インサイトを見つけることができます。

![モバイル ホーム画面](/tableau/current/ja-jp/mobile/mobile-user/ja-jp/Img/mobile_home.png)

Tableau Mobile では Viz を表示できますが、作成することはできません。Viz を作成するには、Web ブラウザーで Tableau Cloud または Tableau Server を使用してください。

### Tableau Mobile を入手する

[![Google Play で入手する](https://help.tableau.com/tableau/current/ja-jp/mobile/mobile-user/ja-jp/Img/mobile_google_play.png)](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp)[![App Store からダウンロードする](https://help.tableau.com/tableau/current/ja-jp/mobile/mobile-user/ja-jp/Img/mobile_app_store.png)](https://apps.apple.com/us/app/tableau-mobile/id434633927)

オペレーティング システムと Tableau のバージョン要件については、「[Tableau Mobile の技術仕様](https://www.tableau.com/ja-jp/products/techspecs#mobile)」を参照してください。

## サインイン

Tableau Mobile を使用するには、Tableau Server または Tableau Cloud のアカウントにサインインする必要があります。アカウントがない場合は、[Tableau Cloud のトライアル版に登録](https://www.tableau.com/ja-jp/products/cloud-bi)できます。

サインインする前に、必要に応じて、会社の VPN に接続していることを確認します。サインインで問題が繰り返し発生する場合は、Tableau 管理者に問い合わせてください。認証方法は、ご利用の Tableau 環境によって異なります。

### Tableau Server と Tableau Cloud

Web ブラウザーを使用して Tableau サイトにアクセスします。Tableau Server と Tableau Cloud のどちらを使用しているかを確認するには、アドレス バーの URL を次の例と比較してください。

- Tableau Server 上のサイト: `https://my-server/#/site/my-site/home`
- Tableau Cloud 上のサイト: `https://10az.online.tableau.com/#/site/my-site/home`

Tableau Mobile アプリでは Tableau Public (https://public.tableau.com) にサインインできません。ただし、モバイル ブラウザーを使用すると [Tableau Public Web サイト](https://public.tableau.com)にアクセスできます。

### Tableau Server にサインインします

1. Tableau Mobile でサインイン画面が表示されない場合は、\[はじめに\] を選択します。
2. \[サーバー URL\] フィールドに Tableau Server.の URL を入力します。サーバー名は `https://` や `http://` で始め、`/#` の記号の前まで入力してください。たとえば、`https://my-server` のように使用します。
    
    **注:** URL の `https://` や `http://` を省略すると、Tableau Mobile ではセキュリティで保護された (HTTPS) 接続のみを試行します。
    
    `http://` を省略すると、サーバーを検証できず、通信の機密性を保持できないため、HTTP は使用されません。お使いのサーバーで HTTP を使用している場合、そのサーバーに接続するには URL の先頭に `http://` を入力する必要があります。
    
    また、管理者が追加したカスタム サーバーの一覧が表示されることもあります。それらのサーバーから、サインインするサーバーを選択します。
3. \[サーバーに接続\] を選択します。
    
    サーバーのサインイン画面が表示されます。サインインできない場合は、Tableau 管理者にサポートを求めてください。

### Tableau Cloud にサインインします

1. Tableau Mobile でサインイン画面が表示されない場合は、\[はじめに\] を選択します。
2. \[Connect to (接続先)\]Tableau Cloud を選択します。
3. Tableau Cloud のサインイン画面が表示されます。サインインできない場合は、Tableau 管理者にサポートを求めてください。

## 設定の変更またはサイトの切り替え

1. ページの左上隅にあるメニュー アイコンを選択します。
2. アプリの既定を変更するには、\[設定\] を選択します。
    
    ![Tableau Mobile の設定を開く](/tableau/current/ja-jp/mobile/mobile-user/ja-jp/Img/tableau_mobile_settings.gif)
3. \[サイトの切り替え\] を選択し、切り替える先のサイトを選択します。切り替えたいサイトがリストにない場合は、\[サインアウト\] を選択してから、新しいサイトにサインインします。
    
    ![\[サイトの切り替え\] メニュー オプション](Img/tableau_mobile_site_switch.png)