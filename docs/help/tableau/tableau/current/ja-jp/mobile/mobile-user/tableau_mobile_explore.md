---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d21f7b75e1143c3db8cdb55a116526f6b5b06a9c85883e79b9520a03c924333e
title: Tableau Mobile でコンテンツを探索する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/mobile/mobile-user/tableau_mobile_explore.md
canonical_url: https://help.tableau.com/current/mobile/mobile-user/ja-jp/tableau_mobile_explore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 742d115b6c96f66c8b72bd25194166d185f37793351c77919f8143e9895c3b8b
description: "[ホーム] を選択すると、最近のお気に入り、最新情報、おすすめ、共有コンテンツを表示できます。チャンネル名の右側にある青い数字を選択すると、各タイプの項目がさらに表示されます。"
---
[メイン コンテンツに進む](#main-content)

# Tableau Mobile でコンテンツを探索する

## コンテンツの概要を確認する

\[ホーム\] を選択すると、最近のお気に入り、最新情報、おすすめ、共有コンテンツを表示できます。チャンネル名の右側にある青い数字を選択すると、各タイプの項目がさらに表示されます。

![ホーム画面](/tableau/current/ja-jp/mobile/mobile-user/ja-jp/Img/mobile_home.png)

### お気に入りにアクセスする

ホーム画面で、\[お気に入り\] の横の番号を選択すると、お気に入りのすべてのコンテンツにアクセスできます。画面の右上隅にある表示モード アイコンを使用して、グリッド ビューとリスト ビューを切り替えます。

![表示モードの切り替え](/tableau/current/ja-jp/mobile/mobile-user/ja-jp/Img/mobile_favorites_mode.png)

お気に入りのビューとワークブックは、オフライン プレビューとして利用できます。さらに、\[お気に入り\] に追加したコレクションのビューとワークブックはオフラインで利用できます。詳細については、「[オフラインのワークブックとビューを操作する](https://help.tableau.com/current/mobile/mobile-user/ja-jp/tableau_mobile_interact.htm#previews)」を参照してください。

#### お気に入りを整理する

お気に入りを並べ替えて、最も重要なコンテンツを最初に配置します。アイテムを長押しして選択し、それを新しい位置にドラッグします。アイテムはグリッド ビューとリスト ビュー内の両方で移動できます。作成したカスタム順序は、Tableau Mobile と Tableau Server 間、または Tableau Mobile と Tableau Cloud 間で保持されます。

![新しい位置にドラッグされているお気に入りカード](/tableau/current/ja-jp/mobile/mobile-user/ja-jp/Img/mobile_reorder_favorites.gif)

### コレクションをチェックする

自分で作成したコレクションまたは他のユーザーがアクセスを許可したコレクションは、ホーム画面に表示されます。Tableau Mobile を使用すると、コレクション内のアイテムを表示できますが、コレクションを管理したり、コレクションにアイテムを追加したりするには、Web ブラウザーで Tableau Cloud または Tableau Server を使用します。コレクションの詳細については、「[コレクション内のアイテムを整理する](https://help.tableau.com/current/pro/desktop/ja-jp/collections.htm)」を参照してください。

### 共有コンテンツの検索

Tableau Server や Tableau Cloud の \[共有\] ダイアログを使用して、他のユーザーとプロジェクト、ワークブック、ビューを共有すると、自分のホーム画面の \[自分と共有\] チャネルにそれらのコンテンツが表示されます。メールやメッセージング アプリでリンクを送信することにより Tableau の外部でコンテンツを共有された場合は、このチャネルには表示されません。

カスタム ビューや元のビューなど、複数バージョンのビューが共有された場合は、ビューをタップした後、複数の共有バージョンの中から選択することができます。その他のタイプのコンテンツでは、表示されるインスタンスは 1 つだけです。また、表示されている共有者は、そのアイテムを共有した最新の人物です。

## 通知を確認する

誰かがあなたとコンテンツを共有したり、コメントであなたがメンションされたり、あなたが所有するコンテンツに重要なステータスの更新が発生したりすると、通知が届きます。通知アイコンのドットは、新しい通知があることを示しています。

![赤い点が付いた通知ベル](/tableau/current/ja-jp/mobile/mobile-user/ja-jp/Img/mobile_icons_notifications.png)

\[通知\] タブで、折りたたまれた通知をタップすると、メッセージ全体を表示できます。通知にリンクされているコンテンツを Tableau Mobile で利用できる場合は、通知に \[開く\] ボタンが表示されます。通知の種類によっては、フローやデータ ソースなど、Tableau Mobile で利用できないコンテンツにリンクされている場合があります。これらのアイテムを管理するには、Web ブラウザーで Tableau Server または Tableau Cloud にサインインして通知を表示します。

## プロジェクトのコンテンツを探索する

\[**検索**\] を選択して、お使いのサイトの Tableau コンテンツを参照します。上位プロジェクトの一覧から開始します。いずれかを選択すると、下位のサブプロジェクト、ワークブック、およびビューにアクセスできます。

> [!TIP]
> 
> **ヒント:** すべてのプロジェクト、ワークブック、およびビューを表示するには、画面右側の青色の数字を選択します。

![\[教育\] フォルダー内のプロジェクト、ワークブック、ビューのリスト。](Img/tableau_mobile_projects.png)

ワークブックを開くと、そのワークブックのビューのすべてのサムネイルから選択できます。ワークブックに含まれるビューが 1 つのみの場合は、そのビューが直ちに開きます。(この既定値は[アプリの設定](#Change)で上書きできます)。

![2 つのダッシュボードを備えたキャンパス多様性ワークブック](/tableau/current/ja-jp/mobile/mobile-user/ja-jp/Img/tableau_mobile_workbook.png)

ワークブック内で個別のビューを確認する場合は、ビューのアイコンを選択すると、別のビューをすばやく開くことができます。3 本の指でビュー間をスワイプすることもできます。

![ドロップダウン メニューには、「キャンパス多様性」と「大学」の 2 つのワークブックが表示されています。](/tableau/current/ja-jp/mobile/mobile-user/ja-jp/Img/tableau_mobile_view_selector.png)

**注:** モバイル画面上の限られた領域を最大限に活用するため、ワークブックがパブリッシュされたときに \[シートをタブとして表示\] が選択されている場合でも、ビューがこのメニューに表示されます。

### おすすめのコンテンツを見つける

また、\[探索\] 画面で推奨事項を確認できるため、関連するコンテンツを簡単に見つけることができます。トレンドをチェックしたり、閲覧履歴に基づいてパーソナライズされたおすすめを確認したりできます。おすすめに関連性がない場合は、非表示にできます。詳細については、[「Tableau サイトでおすすめビューを見つける」](https://help.tableau.com/current/pro/desktop/ja-jp/recommendations.htm)を参照してください。

![Recommendation description](/tableau/current/ja-jp/mobile/mobile-user/ja-jp/Img/mobile_recommendation.png)

## コンテンツを検索する

検索を実行すると、プロジェクトナビゲーションの画面と同じように、プロジェクト、ワークブック、およびビューごとに並べ替えた結果が表示されます。

![検索バー](/tableau/current/ja-jp/mobile/mobile-user/ja-jp/Img/tableau_mobile_search.png)

## スタート ページの設定

スタート ページをホーム、探索、または Pulse を表示するように設定することも、Tableau サイトに既定のスタート ページが設定されている場合は、Tableau Mobile でそのスタート ページを使用するように設定することもできます。Pulse は、Tableau Cloud サイトに接続している場合にのみオプションとして利用できます。

1. ページの左上隅にあるメニュー アイコンを選択します。
2. \[設定\] を選択します。  
    ![Tableau Mobile の設定を開く](/tableau/current/ja-jp/mobile/mobile-user/ja-jp/Img/tableau_mobile_settings.gif)
3. スタート ページの横で、現在設定されているタブまたはページを選択します。
4. スタート ページのオプションを選択してから、\[OK\] を選択します。

### 既定のスタート ページを設定する

既定のスタート ページは、Tableau Cloud または Tableau Server で設定されているページです。アプリを起動したときに特定のプロジェクト、コレクション、ワークブック、ビュー、またはお気に入りを表示したい場合は、Web ブラウザーで Tableau サイトにアクセスして設定できます。また、Tableau 管理者は、サイト上のすべてのユーザーに対してこのページを設定することができます。

#### 独自のスタート ページを設定する

Web ブラウザーを使用して Tableau Cloud または Tableau Server にサインインし、「[スタート ページの変更](https://help.tableau.com/current/pro/desktop/ja-jp/useracct.htm#change-your-start-page)」の手順に従います。独自に設定したスタート ページは、管理者が設定したページよりも優先されます。

#### 管理者としてスタート ページを設定する

ユーザーのスタート ページを設定する場合は、Web ブラウザーを使用して Tableau Cloud または Tableau Server にサインインし、「[すべてのユーザーの既定のスタート ページの設定](https://help.tableau.com/current/server/ja-jp/maintenance_startpg.htm)」の手順に従います。

### スタート ページにアクセスする

サインインすると、スタート ページ (設定されている場合) に移動し、そのページは Tableau Mobile で利用できるようになります。Tableau Mobile のスタート ページは、\[ホーム\]、\[探索\]、\[Pulse\] タブ、または特定のプロジェクト、コレクション、ワークブック、ビュー、お気に入りにすることができます。スタート ページに、Tableau Mobile で使用できない Tableau Server または Tableau Cloud のコンテンツ (データ ソースやフローなど) が設定されている場合、そのコンテンツは Tableau Mobile を起動しても表示されません。

Tableau サイトの既定のページに設定されているスタート ページの場合、ホーム画面でスタート ページ カードを選択することで、いつでもこのページに戻ることができます。

![ホームのスタート ページ カード](/tableau/current/ja-jp/mobile/mobile-user/ja-jp/Img/mobile_start_page.png)

## 音声コマンドを使用したナビゲーション (iOS のみ)

音声コマンドを使用して、コンテンツを探索したり、通知やアラートを確認したりできます。Tableau Mobile で音声コマンドを使用するには、iOS 用の VoiceOver がオンになっていることを確認してください。

| アクション | 音声コマンド |
| --- | --- |
| Tableau Mobile を開く | 「Tableau を開く」  
「Tableau を起動して」 |
| コンテンツに移動 | 「Tableau のコンテンツに移動」  
「Tableau でワークブックを開いて」  
  
特定のコンテンツを開くには、後続の質問に回答してください。  
「どのワークブックまたはダッシュボードですか?」 |
| お気に入りに移動 | 「Tableau でお気に入りを開いて」  
「Tableau でお気に入りを表示」 |
| 推奨情報に移動 | 「Tableau で自分の推奨情報を開く」  
「Tableau で私の推奨情報を表示して」 |
| コレクションに移動 | 「Tableau で私のコレクションを開いて」  
「Tableau で自分のコレクションを表示する」 |
| 最近使ったアイテムに移動 | 「Tableau で最近使用したアイテムを開く」  
「Tableau で最近使った項目を表示して」 |
| 通知に移動 | 「Tableau で通知を開いて」  
「Tableau で私の通知を表示」 |
| Pulse メトリクスに移動 | 「Tableau で私のトップ メトリクスは何ですか?」  
「Tableau で自分の上位のメトリクスを表示する」 |
| Pulse アラートに移動 | 「Tableau のアラートを表示して」  
「Tableau で自分のアラートを表示」 |