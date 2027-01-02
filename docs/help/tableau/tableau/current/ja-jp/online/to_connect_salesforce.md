---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8a9a8701b10002597691bba7ea767723bc3226a7392d899b60b067439c74a0c
title: Salesforce データを使用したワークブックの作成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/to_connect_salesforce.md
canonical_url: https://help.tableau.com/current/online/ja-jp/to_connect_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f527d8fed4a328cb9f760eb39bd155961139616cad9a2150e9057577214f0494
description: Create workbooks with Salesforce data on Tableau Cloud.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Salesforce データを使用したワークブックの作成

Tableau で Salesforce データをすぐに作成して分析できます。Tableau Cloud サイトから直接 Salesforce にサインインし、探索するクラウドを選択します。Tableau は、Salesforce データを統合して、すぐに使用できるスターター ワークブックとデータ ソースを備えたプロジェクトを作成します。それらを自分で探索するか、サイトの他のユーザーと共有するかを選択します。

## Salesforce プロジェクトに含まれる内容

Salesforce プロジェクトには、Salesforce データを使用して作成されたスターター ワークブックとデータ ソースが含まれています。スターター ワークブックを使用して、非営利、売上、サービス クラウドに関する質問にすばやく回答するか、Salesforce 管理者インサイトに接続して組織の使用傾向を確認します。

![チームのオープンな販売パイプラインを表示するチャートとフィルターを備えたダッシュボード。](/tableau/current/ja-jp/online/ja-jp/Img/connect_salesforce_starter.png)

### Nonprofit Cloud

Nonprofit Cloud に接続して、組織のプログラムを分析し、効果を促進します。

スターター ワークブックには、_非営利のケース管理 - サービスの提供とスタッフの能力_、_非営利のケース管理の評価_、_非営利のケース管理の登録_、_非営利のケース管理のインテイク_、および_非営利の資金調達の概要_が含まれています。

### セールス クラウド

セールス クラウドに接続すると、セールス ファネルを視覚化し、セールス チームをより適切にサポートできます。

_アカウント トラッキング_、_オープン パイプライン_、_商談の概要_、_商談のトラッキング_、_四半期ごとの販売実績_、_トップ アカウント_、_マーケティング リード_などのスターター ワークブックが含まれています。

### Salesforce 管理者インサイト

Salesforce 管理者インサイトに接続して、使用傾向と組織とのエンゲージメントを視覚化します。

_Salesforce 管理者インサイト_のスターター ワークブックが含まれています。

### サービス クラウド

サービス クラウドに接続すると、重要なサービスの指標とケースを分析および調査できます。

_サービスの概要_、_ケースのトラッキング_などのスターター ワークブックが含まれています。

## Salesforce への接続

Salesforce データへは簡単に接続できます。サインインして探索するクラウドを選択すると、Tableau は新しいプロジェクトを作成し、ワークブックとデータ ソースをサイトにパブリッシュします。パブリッシュのプロセスが完了すると、他と同じように[結果のワークブックを編集](https://help.tableau.com/current/pro/desktop/ja-jp/help.htm#web_author_build_view.htm)し、要件に合わせてすぐにカスタマイズできます。

Salesforce に接続するには、サイト管理者 Creator サイト ロールを持つ管理者であり、Salesforce インスタンスへの API アクセス権を持っている必要があります。API アクセスを行うには、Salesforce Professional Edition 以降が必要です。詳細については、[ユーザーのサイト ロールの設定](https://help.tableau.com/current/online/ja-jp/users_site_roles.htm)を参照してください。

1. Tableau Cloud サイトに管理者としてサインインし、\[設定\] > \[統合\] を選択します。
2. \[統合\] タブで、\[Salesforce データに接続\] をクリックし、プロンプトに答えて Salesforce へのアクセスを承認します。
3. \[Salesforce に接続\] ダイアログ ウィンドウで、探索するクラウドを選択します。
4. プロジェクトの名前と初期パーミッションを指定します。**管理者のみ**のパーミッションを設定するか、**デフォルトプロジェクトからパーミッションを継承**するかを選択できます。詳細については、[パーミッション](https://help.tableau.com/current/online/ja-jp/permissions.htm)を参照してください。
5. 選択した内容を確認して、\[パブリッシュ\] をクリックします。

これで、新しいプロジェクトを作成し、スターター ワークブックをパブリッシュしました。Tableau が Salesforce データの抽出を準備している間、ワークブックに表示されるサンプル データでレイアウトを確認することができます。Salesforce データが更新され、ワークブックに追加されると、メールが届きます。

**注:** データ ソースのサイズによっては、抽出の作成に時間がかかる場合があります。Salesforce 抽出のステータスは、[抽出でのバックグラウンド タスク](https://help.tableau.com/current/online/ja-jp/adminview_backgrnd.htm)の管理ビューで表示できます。

アクセスできるプロジェクトやその他のコンテンツを表示するには、ナビゲーション メニューから \[探索\] をクリックします。

![Tableau Cloud の Salesforce プロジェクト フォルダー。](/tableau/current/ja-jp/online/ja-jp/Img/connect_salesforce_project.png)

### 既存の Salesforce 認証情報の使用

すでに Salesforce に接続している場合は、既存の認証資格情報を使用してスターター ワークブックをさらに作成できます。

\[統合\] タブで、\[Salesforce データに接続\] をクリックし、使用する Salesforce の認証資格情報をドロップダウン メニューから選択します。Tableau は、ワークブックがサイトにパブリッシュされるたびに新しいプロジェクトを作成します。

**注:** ワークブックは、Salesforce 認証資格情報が埋め込まれた状態でサイトに公開されます。ワークブックを表示するパーミッションを持つすべてのユーザーは、この認証資格情報に基づいてデータを表示できます。

![Salesforce データへ接続するオプション。](/tableau/current/ja-jp/online/ja-jp/Img/connect_salesforce_credentials.png)

## データを最新の状態に保つための更新スケジュール

ワークブックを表示したりデータ ソースに接続したりするときに確実に最新の情報を表示するには、更新をスケジュールする必要があります。デフォルトでは、スターター ワークブックのパブリッシュ時に作成された Salesforce データ抽出は、自動的に更新されません。更新スケジュールの詳細については、[Tableau Cloud での更新のスケジュール](https://help.tableau.com/current/online/ja-jp/schedule_add.htm)を参照してください。

以下の手順に従って、抽出の更新をスケジュールします。

1. Tableau Cloud で、Salesforce コンテンツを含むプロジェクトに移動します。
2. 更新するデータ ソースを選択し、\[アクション\] をクリックして、\[抽出の更新...\] を選択します。
3. \[抽出更新の作成\] ダイアログ ウィンドウで、**\[更新タイプ\]** と **\[更新頻度\]** を選択し、\[作成\] をクリックします。

## サブスクリプション

Salesforce ワークブックを自動的にサブスクライブし、データが更新されるたびに通知メールを受け取ります。サブスクリプションの設定を更新する場合は、「[ビューまたはワークブックへのサブスクリプションの作成](https://help.tableau.com/current/online/ja-jp/subscribe_user.htm)を参照してください。

## プロジェクト、ワークブック、データ ソースのパーミッションの変更

Salesforce データに接続すると、Salesforce のプロジェクト、ワークブック、およびサイトで公開されているデータ ソースを操作する方法を選択できます。パーミッションを使用すると、スターター コンテンツにアクセスして独自のワークブックを作成できるユーザーを適切に指定できます。サイトのパーミッションを設定する方法については、「[パーミッション](https://help.tableau.com/current/online/ja-jp/permissions.htm)」を参照してください。

## Tableau Cloud のワークブックの作成

Salesforce データ ソースを使用すると、Tableau Cloud の Web オーサリングを介して新しいワークブックを作成したり、「データに聞く」を使用してビジュアライゼーションを自動的にクエリおよび作成したりできます。

- **Webオーサリング:** Tableau Cloud で直接データに接続し、独自のカスタム データのビジュアライゼーションを探索および作成できます。詳細については、Tableau Desktop ヘルプの[「Creator: Web 作成入門」](https://help.tableau.com/current/pro/desktop/ja-jp/getstarted_web_authoring.htm)を参照してください。
- **データに聞く:** 質問を入力するだけでデータと対話し、それに応じたデータのビジュアライゼーションを自動的に確認できます。詳細については、Tableau Desktop ヘルプの[「「データに聞く」を使用してビューを自動的に作成する」](https://help.tableau.com/current/pro/desktop/ja-jp/ask_data.htm)を参照してください。

## フィールド名の置換による灰色ビューの修正

組織が Salesforce データのデータ構造をカスタマイズしている場合、データが読み込まれた後、変更したデータ構造をスターター ワークブックで一致させる必要がある場合があります。たとえば、組織が Salesforce のフィールド名を「アカウント」から「顧客」に変更した場合、以下のようにスターター ワークブックで対応する変更を行い、ビューが灰色にならないようにする必要があります。

![グレー表示された販売実績ダッシュボード。](/tableau/current/ja-jp/online/ja-jp/Img/jumpstarts_grayed_out.png)

灰色表示されたビューを修正するには、以下を行います。

1. ダッシュボードの上で \[編集\] をクリックします。
2. 灰色のシートに直接移動します。
3. 左側にある \[データ\] ペインで、赤い感嘆符 (!) が横に付いているフィールド名を探します。この感嘆符は、組織では別の名前を使用していることを示しています。
4. これらのフィールドをそれぞれ右クリックし、\[参照の置換\] を選択します。その後、正しいフィールド名をリストから選択します。

![参照を置き換えるオプションが強調表示された、メジャーから展開されたコンテキスト メニュー。](/tableau/current/ja-jp/online/ja-jp/Img/jumpstarts_replace_references.png)