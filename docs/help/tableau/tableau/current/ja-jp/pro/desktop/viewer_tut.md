---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 64a9d1e894a4ca6be2fb9364b05b718d988671efec7b0ae05cd59f4574dfc7cb
title: Tableau Web ビューでできること
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/viewer_tut.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/viewer_tut.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 76977659969d660d747d26c649bc3546dec414e383a426b1fede77f5b65a3171
description: Learn what you can do with an interactive Tableau web view.
products:
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# Tableau Web ビューでできること

これまでデータ グラフを含むプレゼン、メール、文書を幾百も見てきたことでしょう。それらは静的で退屈です。第一に、データの時刻が変化しません。第二に、何か疑問があるなら、グラフの作成者に尋ねないといけません...見つけることができればの話ですが。

Tableau は違います。だれかが Web ビューのリンクを送ってくる場合、ほとんどの場合、利用可能な最新データが表示され、さらに重要な点として、それを_操作_できます。深く掘り下げたり、疑問が生じたときに答えを見つけたいと思いますか? Web ブラウザーでビューをクリックするだけなので、とても簡単です。

Tableau Web ビューでは何ができますか? たくさんのことができます!

**注:** 最も一般的なビューの操作方法を取り上げます。ビューの作成者がこれらの機能の一部のみを有効にする場合があります。

## データが損傷することはあるか?

全くありません。ビューを操作するとき、一時的に_外観_を変更しているにすぎません。同じユーザーや同僚が次にビューを開くときには、元の表示と全く同じ外観になります。参照元データは常に安全な状態に保たれるため、好きなように操作していただけます。

## Tableau Agent にサポートを求める

見ている内容がよくわからないときは、Tableau Agent を試してみましょう。Tableau Agent は特定の環境でのみ利用可能であるため、ビューアーとして有効にする必要があります。ただし、ツールバーに \[Tableau Agent\] アイコン ![Tableau Agent のアイコン](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/tab_gai_desktop_agent_icon.png) が表示されている場合は、アイコンをクリックして条件に同意し、データ探索を開始してください。見ている内容に応じて、概要やインサイトを尋ねたり、データについて具体的な質問をしたりできる場合があります。Tableau Agent を使用してもデータに悪影響が及ぶことはありませんので、ぜひお試しください。Tleau Agent を使用して Viz を作成する方法については、「[Tableau Agent を使用してデータを探索する](https://help.tableau.com/current/online/ja-jp/web_author_einstein.htm)」を参照してください。ダッシュボードで Tableau Agent を使用する方法については、[「ダッシュボードの Tableau Agent (ベータ版)」](https://help.tableau.com/current/online/en-us/dashboard_narratives_overview.htm)を参照してください。

## データのフィルターと並べ替え

表示されているデータで切り捨てや再配置を行い、関心のあるデータに注目が集まるようにしたいですか? 簡単ないくつかのオプションがあります。

#### データのフィルター

多くのビュー作成者は、表示可能なデータを特定の日付範囲、地域、カテゴリーに制限できるフィルターを追加します。これらを表示するとき、必要に応じ、それらのフィルターを自由にクリックしたり、ドラッグしてください。

![Viewer は Tableau Cloud 上でデータをフィルタリングできます。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/viewer_filters.gif)  
上の画像をクリックするとアニメーションが再生されます。

#### データの並べ替え

データの表を閲覧しており、それをアルファベット順または数値順に並べ替える必要がある場合、列ヘッダーにカーソルを合わせ、並べ替えアイコンをクリックするだけです。

![Viewer は Tableau Cloud 上でデータを並べ替えることができます。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/viewer_sort.gif)  
上の画像をクリックするとアニメーションが再生されます。

## 特定データ ポイントの詳細の表示

ビューでマウスを移動するとき、各データポイント、つまり_マーク_の詳細を明らかにするツールヒントが表示されることがよくあります。マークには多くの形状がありますが、マップ、棒グラフ、表での外観は次のようになります。

![Viewer はマークの上にカーソルを置くと、Tableau Cloud でツールヒントを表示できます。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/viewer_mark_map.gif)  
上の画像をクリックするとアニメーションが再生されます。

![詳細をマークする](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/viewer_mark_barchart.png)

![詳細をマークする](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/viewer_mark_table.png)

## 参照元データの表示

好奇心の強い人であれば、ビジュアルの背後にある数字についてさらに理解するために、要約されたソース データを閲覧したいと考えるかもしれません。ビュー作成者によりパーミッションが付与される場合、ビュー内のマークをクリックし、\[データの表示\] をクリックできます。

![Viewer は Tableau Cloud で参照元のデータを表示できます。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/viewer_underlying_data.gif)  
上の画像をクリックするとアニメーションが再生されます。

## データのコラボレーション

データは、他のユーザーと探索するとさらに有意義なものとなります。

#### コメントの追加

すばやく質問したり、インサイトを共有したりするには、ツールバーの \[コメント\] アイコンをクリックします。発言を、自分が行ったフィルターや他の変更を反映するビューのスナップショットと結び付けることができます。

![ビューのコメント](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/viewer_comments.png)

#### リンクの共有

データを直接扱う興奮を共有したいと思いますか? ツールバーの \[共有\] をクリックしてビューのリンクをコピーし、メールやインスタントメッセージで組織で Tableau アカウントを持つユーザーに送信することができます。

![\[共有\] ボタン](Img/shareview_menu.png)

![リンクの共有](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/share_link.png)

#### スケジュールに従ってビューをメールで受信する

定期的なスケジュールでビューに関するメールを自動受信するには (毎週の会議の前など)、ツールバーで \[Watch (視聴)\] > \[サブスクリプション\] をクリックします。

![\[サブスクライブ\] ボタン](Img/subscribe_toolbar.png)

**注:** データがビジネスの重要なしきい値を超えたときにユーザーに通知するデータ主導アラートなど、他のユーザーが向けに調整したビューもメールで受信することができます。

## ビューのダウンロード

Tableau のインタラクティブな Web ビューの機能について見てきました。とはいえ、ブラウザー外でそのデータを見せる必要がある場合もあります。ビューの作成者からパーミッションが付与されている場合は、ツールバーの \[ダウンロード\] アイコンをクリックすると、現在の外観のビューを反映した .png、.pdf、または .pptx の静的ファイルが作成されます。

![\[ダウンロード\] ボタン](Img/export1_92.png)

## 最近アクセスしたビューの検索

興味深いビューを見つけたのに、後になってそれがどこにあったかを忘れるとしても心配はいりません。Tableau はユーザーを追跡しています。\[最近使用したサイト\] ページには最近アクセスした 12 のビューがあるので、それをナビゲーション パネルから開くことができます。

![ナビゲーション パネルの \[最近使用したサイト\]](Img/recent_views.png)

また、数はさらに少なくなりますが、最近アクセスしたビューの一部をホーム ページから確認することもできます。

## お気に入りへのビューの追加

組織の Tableau コンテンツが増大するにつれ、大切なデータを簡単に見つけたいと思うことでしょう。お気に入りにビューを追加するには、ヘッダーの星アイコンをクリックします。

![ヘッダーの星アイコン](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/viewer_add_favorite.png)

お気に入りに戻るには、ナビゲーション パネルから \[お気に入り\] ページを開きます。

Tableau Server または Tableau Cloud で選択するお気に入りは Tableau Mobile アプリにも表示されるため (その逆も同じ)、外出先でも重要なデータにすぐにアクセスできます。

## おめでとうございます、データの第一人者です!

どれほど簡単かご覧いただけましたか? これで Web ビューについて熟知することができたので、ご自身の会社で利用可能なすべての Tableau コンテンツの探索を開始しましょう。疑問に回答し、インサイトを共有しましょう。十分に使いこなしていただけることでしょう。

### 関連項目

[Tableau サイトの概要](https://help.tableau.com/current/pro/desktop/ja-jp/navigating.htm)

[Web 上での共有と共同作業](https://help.tableau.com/current/pro/desktop/ja-jp/share_collaborate.htm)

[ビューのズームとパン、マークの選択](https://help.tableau.com/current/pro/desktop/ja-jp/inspectdata_pan_zoom.htm)