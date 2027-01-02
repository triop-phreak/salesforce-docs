---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b83799ffb3742a6b4478b09a18fca97b9db88789417ab31d46035cb1b076902d
title: ダッシュボード ベースのカスタム ポータル
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/portal_dashboard.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/portal_dashboard.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7ac0e1111b0d77cb68de317642a4d52084ef1455dace1030f59f73737ae8b433
description: Build a dashboard-based custom portal to create a branded content experience.
---
[メイン コンテンツに進む](#main-content)

# ダッシュボード ベースのカスタム ポータル

**注:** この概要は、Tableau のビジョナリである Mark Jackson の作品の影響を受けています。プロセスの詳細については、[マークのブログをチェックしてください](http://ugamarkj.blogspot.sg/2013/12/customizing-tableau-server-experience.html)。

[Tableau Cloud または Tableau Server の標準のインターフェイス](https://help.tableau.com/current/pro/desktop/ja-jp/navigating.htm)は多くの組織に適していますが、会社ブランドの体験を作成したいが API 開発者スキルを持っていないという場合は、Tableau ダッシュボードに基づいたカスタム ポータルの作成を検討してください。カスタム ポータルを使用することで特定の部門やジョブのロールに関するコンテンツを整理したり、データをより完全に操作するのに役立つ研修を組み込むこともできます。Tableau コンテンツの量が増えるにつれ、カスタム ポータルがユーザーを必要とするデータへ直接導き、簡単に詳しく探索できるよう、関連するビューや Tableau Server 検索へのアクセスを提供します。

## ポータル デザインのスケッチを描く

Tableau の外で、紙やワイヤーフレーム作成アプリケーションを使用して始めます。組織の構造と、各ユーザーのグループに適用される Tableau ビューの数を考慮してください。コンテンツにすぐにたどり着く、1 レベルのナビゲーションを単純に必要としていますか? または、別のユーザーやレポート タイプのグループへのナビゲーション リンクを提供するメイン ページから開始し、次に、関連ダッシュボードやビューが入った 2 番目のレベルへと進める必要がありますか?

![医療従事者、施設、および関連データの相互接続性を示す図。](/tableau/current/ja-jp/server-linux/ja-jp/Img/portal_sketch.png)

重要な利害関係者やデータ コンシューマーからデザインについて同意が得られたら、次の段階に進むことができます。

## ロゴおよびナビゲーション エレメント用の画像を収集する

最初のモックアップを微調整しながらイメージについて考え始め、次に、それらをクリップアートのライブラリや承認済みブランド グラフィックから収集するか、Photoshop or SnagIt などのアプリケーションでゼロから作成します。一般的なグラフ タイプのナビゲーション サムネイルを作成する予定がある場合は、PowerPoint も優れたソースです。

![ヘルス グループ ポータルのロゴ。](/tableau/current/ja-jp/server-linux/ja-jp/Img/portal_logo.png)

## ダッシュボードのレイアウト テキスト、イメージ、および選択されたシート

異なるデバイスでのエレメントの予測可能な配置や拡大縮小を行うため、[タイル レイアウト](https://help.tableau.com/current/pro/desktop/ja-jp/dashboards_organize_floatingandtiled.htm#Tiled_vs._Floating_Layouts)を使用して、ポータル用にダッシュボードを含むワークブックを作成します。次に、テキストおよび画像オブジェクト、ポータルの最前線でハイライトさせるデータ ビューシートの追加を開始します。これらのダッシュボード エレメントの間の隙間を調節するため、空白オブジェクトを挿入してサイズを調節します。詳細については、[「ダッシュボードの作成」](https://help.tableau.com/current/pro/desktop/ja-jp/dashboards_create.htm#Add_objects)を参照してください。

**ヒント:** 人気のあるコンテンツや最近作成されたコンテンツを示す動的なエレメントについては、[カスタム管理ビュー](https://help.tableau.com/current/server/ja-jp/adminview_postgres.htm)に基づいてシートを含めます。

## ダッシュボード エレメントをコンテンツにリンクさせる

ポータルに 2 番目のナビゲーション レベルがある場合は、[フィルター アクション](https://help.tableau.com/current/pro/desktop/ja-jp/actions_filter.htm)を使用して、メインのダッシュボードからセカンダリ ダッシュボードを示します。データ ビューを直接開くリンクを作成するには、イメージ オブジェクトを右クリックして \[URL の設定\] を選択します(以下の例では、色の付いた矢印および付随するテキストは、ビュー URL へのリンクです)。データ ソースが事前に読み込まれた空のビューをポイントして、ユーザーに Web 作成ワークスペースで新しい Tableau コンテンツを作成するよう促すこともできます。

**ヒント:** テキスト オブジェクトにハイパーリンクを追加するには、フル URL を含めます (`http://www.tableau.com` など)。

![ヘルス グループのデータ ポータルを表示する Web ページ。地理データを探索し、カスタム ビューを作成する機能を提供しています。](/tableau/current/ja-jp/server-linux/ja-jp/Img/portal_final.png)

## ポータルのパブリッシュ、テストおよび微調整

ワークブックをサーバーにパブリッシュして、ダッシュボード URL をユーザーに配布します。ポータル デザインは、データ分析と同様に、周期的プロセスです。この時点でポータルはまだ未開のため、体験を継続的に改善できるよう、ユーザー フィードバックの収集を開始します

**ヒント:** 仕上げに、Tableau ツールバーを非表示にして、ポータルにカスタムの外観を与えます。ダッシュボード URL の最後のクエスチョン マークの後に、「`:embed=y&amp;:toolbar=n`」を追加します