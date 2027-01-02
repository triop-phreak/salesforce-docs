---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 61bb46fcf85d8741357172ba0be245d406ddb5eab3dd238291ed1d393cda7221
title: ユーザー インターフェイスから登録してアクティブ化する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/desktopdeploy/desktop_deploy_activate_license.md
canonical_url: https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_activate_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 21285ea0675ebcae3a37dae877f4f4bc0af620238aa51218d24968a7fe8a29fb
description: Register and activate Tableau Desktop from the UI, including offline activation.
products:
  - Tableau Desktop
  - Tableau Prep
---
[メイン コンテンツに進む](#main-content)

# ユーザー インターフェイスから登録してアクティブ化する

インストール プロセスが完了したら、次のステップとして、製品の登録とアクティブ化を行います。

**注：**Tableau Desktop Free Edition を有効化する必要はありませんが、登録するには Tableau.com へのサインインが求められます。

次のいずれかの方法でライセンスをアクティブ化できます。

- **ユーザー インターフェイスから**: このトピックの手順に従います。以前に保存したプロダクト キーが必要です。製品をインストールするコンピューターにインターネット アクセスがある場合、インストール プロセスで製品をライセンス認証する手順を行います。
- **ログインベースのライセンス管理 を使用**: ログインベースのライセンス管理が有効なプロダクト キーを用いて Tableau Server を使用している場合は、ワン クリックで Tableau Desktop および Tableau Prep Builder をアクティブ化できます。詳細については、「[ログインベースのライセンス管理](https://help.tableau.com/current/server/ja-jp/license_lblm.htm)」を参照してください。
- **オフラインでインストールする**: インターネット アクセスがないコンピューターに製品をインストールする場合、または会社のファイアウォールやプロキシにより `licensing.tableau.com` サイトへのアクセスが制限される場合、[製品をオフラインでアクティブ化する](#offline)の追加手順に従ってライセンス認証プロセスを完了します。Tableau Prep Builder をオフラインで有効化するには、Tableau Desktop を使用する必要があります。
- **コマンド ラインから**: 手順については、「[Tableau Desktop および Tableau Prep Builder の有効化](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_automate.htm#license)」および「[Tableau Desktop および Tableau Prep Builder の登録](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_automate.htm#register)」を参照してください。
- **オンラインでアクティブ化する**: Tableau Cloud を持っている場合は、Tableau Cloud にサインインして Tableau Desktop または Tableau Prep Builder をアクティブ化して使用します。詳細については、「[Tableau Cloud サイトのアクティブ化](https://www.tableau.com/ja-jp/support/online-admin/license-based-management)」を参照してください。

**注**: プロダクト キーを移動または非アクティブにするには、「[プロダクト キーの移動または有効化の解除](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_move_or_deactivate.htm)」を参照してください。[プロダクト キーの移動または有効化の解除](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_move_or_deactivate.htm)

Tableau Cloud のお客様または LBLM (ログインベースのライセンス管理) が有効な Tableau Server のお客様である場合、または Creator ライセンスを購入している場合は、次のステップに従います。

1. インストール プロセスの完了後、Tableau Desktop を開きます。それにより、製品の登録およびライセンス認証を行う Tableau 登録画面が表示されます。
2. 登録画面で各フィールドの入力を行い、\[Tableau のライセンス認証\] をクリックします。
    
    ![Tableau Prep Builder トライアル登録フォーム。](/tableau/current/ja-jp/desktopdeploy/ja-jp/Img/OfflineActivation_ActivateDialogRegTab.png)
3. 以下のいずれかのオプションを選択します。
    
    - Tableau を無料で使用する: いつでも Tableau Desktop Free Edition を使用できます。有料ライセンスをいつでも有効化して、共有やパブリッシュを含むすべての機能にアクセスします。
    - \[プロダクト キーによってライセンス認証する\]: ユーザー インターフェイスを使用してライセンス認証を行い、プロダクト キーを所有している場合は、このオプションを使用します。
    - \[サーバーへのサインインによってライセンス認証する\]: ログインベースのライセンス管理 を使用して製品をライセンス認証している場合は、このオプションを使用します。
    
    ![プロダクト キーの使用またはサーバーへのサインインのオプションがある Tableau 有効化画面](/tableau/current/ja-jp/desktopdeploy/ja-jp/Img/desktop_deploy_offline_act.png)

- **Tableau を無料で使用する**: 無償版の Tableau Desktop をインストールするには、Tableau アカウントにサインインするか、Tableau アカウントを作成します。
- **プロダクト キーを使用してアクティブ化する**: プロダクト キーを使用してアクティブ化する場合は、\[Enter product key (プロダクトキーの入力)\] フィールドの既存のテキストをすべて削除します。プロダクト キーを (「[プロダクト キーを探す](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_product_key.htm)」の手順で保存した場所から) コピーしてテキスト ボックスに貼り付け、\[アクティブ化\] をクリックします。
    
    ![プロダクト キーを要求する Tableau 有効化ページ。](/tableau/current/ja-jp/desktopdeploy/ja-jp/Img/desktop_activation_product_key.png)
    
    アクティブ化プロセスを完了するための 2 番目の画面が表示されます。\[続行する\] をクリックしてプロセスを完了します。
    
    ![Tableau が正常に有効化されたことを確認する緑色のチェックマーク。](/tableau/current/ja-jp/desktopdeploy/ja-jp/Img/desktop_activation_success.png)
    
    Tableau がそのプロダクト キーを認証するサイトに接続できない場合、ライセンス認証を完了できないため、オフラインで製品をライセンス認証する必要があります。[製品をオフラインでアクティブ化する](#offline)の手順に従って、ライセンス認証プロセスを完了します。

- **サーバーにサインインしてアクティブ化する**: ログインベースのライセンス管理 を使用してアクティブ化する場合は、サーバーの URL を入力し、\[接続\] をクリックします。
    
    ![サーバー アドレスを入力するフィールドと、接続またはキャンセルするためのボタンがある Tableau サーバー サインイン ウィンドウ。](/tableau/current/ja-jp/desktopdeploy/ja-jp/Img/desktop_deploy_activate_reg.png)
    
    サーバーにサインインしたら、必要に応じて登録ページの入力を行い、\[登録\] をクリックします。
    
    ![ユーザー名とパスワードのフィールドと、サインイン ボタンを備えた Tableau サインイン ページ。](/tableau/current/ja-jp/desktopdeploy/ja-jp/Img/desktop_activate_lblm2.png)

- **Tableau Cloud のサーバーにサインインしてアクティブ化する**: Tableau Cloud を使用してアクティブ化する場合は、Tableau Cloud をクリックします。
    
    ![サーバー アドレスを入力するフィールドと、接続またはキャンセルするためのボタンがある Tableau サーバー サインイン ウィンドウ。](/tableau/current/ja-jp/desktopdeploy/ja-jp/Img/desktop_deploy_activate_reg.png)
    
    Tableau Cloud アカウントにサインインします。
    
    ![ユーザーがメール アドレスを入力してサインインするためのフォームを表示する Tableau Cloud ログイン画面。](/tableau/current/ja-jp/desktopdeploy/ja-jp/Img/desktop_deploy_activate_cloud.png)

1. Tableau Prep Builder を起動します。
2. \[ライセンス認証\] ページで、次のいずれかのオプションを選択します。
    
    - \[試用を開始する\]: プロダクト キーを所有していないが、Tableau Prep Builder を試用してみたい場合、このオプションを選択します 。
    - \[プロダクト キーによってライセンス認証する\]: ユーザー インターフェイスを使用してライセンス認証を行い、プロダクト キーを所有している場合は、このオプションを使用します。
    - \[サーバーへのサインインによってライセンス認証する\]: ログインベースのライセンス管理 を使用して製品をライセンス認証している場合は、このオプションを使用します。
    - \[ライセンスの購入\]: Tableau Web サイトに移動してライセンスを購入するには、このオプションを選択します。
    
    ![ソフトウェアを有効化する方法が説明されているTableau Prep Builder の有効化ウィンドウ。](/tableau/current/ja-jp/desktopdeploy/ja-jp/Img/prep_activate.png)

- **プロダクト キーを使用してアクティブ化する**: プロダクト キーを使用してアクティブ化している場合、\[Enter product key (プロダクト キーの入力)\] フィールド 内の既存のテキストを削除し、プロダクト キーを (「[プロダクト キーを探す](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_product_key.htm)」の手順でプロダクト キーを保存した場所から) コピーしてテキスト ボックスに貼り付け、\[アクティブ化\] をクリックします。

> ![Tableau Prep Builder プロダクト キーの有効化ダイアログ。](/tableau/current/ja-jp/desktopdeploy/ja-jp/Img/prep_productkey.png)

> 登録フォームに入力し、\[登録\] をクリックします。
> 
> ![Tableau Prep Builder トライアル登録フォーム。](/tableau/current/ja-jp/desktopdeploy/ja-jp/Img/OfflineActivation_ActivateDialogRegPrep.png)

- **ログインベースのライセンス管理 を使用してアクティブ化する**: ログインベースのライセンス管理 を使用してアクティブ化する場合は、Tableau Server または Tableau Cloud の URL を入力し、\[接続\] をクリックします。

> ![製品を有効化するためのサーバー URL の入力を求める Tableau Prep Builder の有効化画面。](/tableau/current/ja-jp/desktopdeploy/ja-jp/Img/desktop_deploy_prep_activate.png)

> サーバーにサインインします。

> ![ユーザー名とパスワードのフィールドと、サインイン ボタンを備えた Tableau サインイン ページ。](/tableau/current/ja-jp/desktopdeploy/ja-jp/Img/desktop_activate_lblm2.png)
> 
> Tableau Cloud のお客様は、Cloud サーバーにサインインするようにリダイレクトされます。
> 
> ![ユーザーがメール アドレスを入力してサインインするためのフォームを表示する Tableau Cloud ログイン画面。](/tableau/current/ja-jp/desktopdeploy/ja-jp/Img/desktop_deploy_activate_cloud.png)

> 必要に応じて登録ページに入力し、\[登録\] をクリックします。登録が完了すると、Tableau Prep Builder が開き、データの準備を開始できます。

> Tableau Prep Builder を初めてご利用の方へ最初のフローを構築する方法について、[「入門用チュートリアル」](https://help.tableau.com/current/prep/ja-jp/help.htm#prep_get_started.htm)で学習してください。

## 製品をオフラインでアクティブ化する

**注:** Apple Silicon インストーラーは、現在 Tableau Desktop と Tableau Prep Builder のオフラインでの有効化をサポートしていません。この機能は将来リリースされる予定です。オフラインで有効化する必要がある場合は、Intel ベースのインストーラーを使用してください。

インターネット アクセスがないコンピューターに製品をインストールする場合、または会社のファイアウォールやプロキシにより `licensing.tableau.com` サイトへのアクセスが制限される場合、以下のステップを完了して製品をライセンス認証する必要があります。この手順のすべてのステップを完了するには、インターネットにアクセスできる別のコンピュータへのアクセス権が必要です。

バージョンをアップグレードしていて、前回オフラインでの有効化を完了してから (Tableau Desktop のみ) メンテナンス料金を支払っている場合、オフラインでの有効化を続行する前に [Tableau カスタマー サービス](mailto:customerservice@tableau.com)にメールでお問い合わせのうえ、更新されたプロダクト キーを取得してください。

Tableau Prep Builder をオフラインで有効化するには、プロダクト キーとバージョン 2018.1 以降の Tableau Desktop がオフライン状態の同一コンピューターにインストールされている必要があります。

1. \[Activate Tableau (Tableau のアクティブ化)\] ダイアログで \[Activate with a product key (プロダクト キーでアクティブ化\] をクリックします。
    
    ![プロダクト キーの使用またはサーバーへのサインインのオプションがある Tableau 有効化画面](/tableau/current/ja-jp/desktopdeploy/ja-jp/Img/desktop_deploy_offline_act.png)
2. プロダクト キーを入力し、\[アクティブ化\] をクリックします。
    
    ![Tableau 有効化ウィンドウ。プロダクト キーを入力してソフトウェアを有効化します。Tableau サポートのサイトへのリンクが提供されています。](/tableau/current/ja-jp/desktopdeploy/ja-jp/Img/Offline_activate_prod_key.png)
3. オフラインのライセンス認証に使用できるファイルを保存するように求めるプロンプトが表示されます。\[保存\] をクリックします。
    
    ![Tableau 有効化エラー メッセージ。](/tableau/current/ja-jp/desktopdeploy/ja-jp/Img/OfflineActivation_SaveDialog.png)
    
    **注:** ファイアウォールやプロキシの制約によりオフラインでのライセンス認証プロセスを実行している場合、ライセンス認証ファイルを保存するためのプロンプトは表示されない場合があります。その場合、ライセンス認証ファイルを保存するよう求めるプロンプトが表示されるよう、コンピューターをネットワークから手動で切断してからこの手順を再開します。
4. インターネット アクセスのあるコンピュータから到達できる場所にファイルを保存します。既定のファイル名 (`offline.tlq`) を使用します。
5. **\[終了\]** をクリックします。
6. インターネットにアクセスできるコンピューターから Web ブラウザーを開き、Tableau Web サイトの [\[ライセンス認証\]](http://www.tableau.com/ja-jp/support/activation) ページに移動します。
7. オフラインのライセンス認証の手順を完了し、`offline.tlq` ファイルの送信と `activation.tlf` ファイルの作成を行います。
8. `activation.tlf` ファイルを保存して、Tableau Desktop をインストールしたコンピューターにこのファイルをコピーします。
9. オフラインのコンピューターで、`activation.tlf` ファイルをダブルクリックしてオフラインでのライセンス認証を実行します。

1. Tableau Desktop を起動します。
2. トップ メニューより、\[ヘルプ\] > \[プロダクト キーの管理\] を選択します。
3. \[プロダクト キーの管理\] ダイアログで \[ライセンス認証\] をクリックします。
    
    ![\[有効化\] ボタンが強調表示された \[プロダクト キーの管理\] ダイアログ ボックス。](Img/prep_offlineactivate.png)
4. \[Activate with a product key (プロダクト キーでアクティブ化\] をクリックして、Tableau Prep Builder のプロダクト キーを入力し、**\[アクティブ化\]** をクリックします。
    
    ![プロダクト キーの使用またはサーバーへのサインインのオプションがある Tableau 有効化画面](/tableau/current/ja-jp/desktopdeploy/ja-jp/Img/desktop_deploy_offline_act.png)
5. Tableau Desktop は、オフラインであることを検出し、以下のメッセージを表示します。\[保存\] をクリックし、ライセンス認証ファイルを作成します。
    
    ![製品を有効化できなかったことを示すオフラインの Tableau Prep 有効化ウィンドウ。](/tableau/current/ja-jp/desktopdeploy/ja-jp/Img/prep_offline_activation2.png)
6. このファイルはオフラインのコンピューターからアクセス可能な場所に保存してください。既定のファイル名 (`offline.tlq`) を使用します。
7. インターネットにアクセスできるコンピューターから Web ブラウザーを開き、Tableau Web サイトの [\[ライセンス認証\]](http://www.tableau.com/ja-jp/support/activation) ページに移動します。
8. 指示に従って、作成したばかりの (`offline.tlq`) ファイルを選択し、これをアップロードして `activation.tlf` ファイルを作成します。このファイルは Tableau Prep Builder のライセンス認証に必要です。
    
    ![オフラインの Tableau Prep 有効化のトラブルシューティング手順。](/tableau/current/ja-jp/desktopdeploy/ja-jp/Img/prep_offline_activation3.png)
9. \[ライセンス認証ファイルのアップロード\] をクリックします。アップロードが成功したという確認ダイアログが表示されます。
    
    ![オフラインの Tableau Prep 有効化成功の確認メッセージ。](/tableau/current/ja-jp/desktopdeploy/ja-jp/Img/prep_offline_activation4.png)
10. 確認ダイアログでリンクをクリックしてライセンス認証ファイルをダウンロードし、ライセンス認証プロセスを完了します。
11. インストールしたコンピューターTableau Prep Builderに activation.tlf ファイルをコピーします。
12. オフラインのコンピューターで、activation tlf ファイルをダブルクリックしてオフラインでのアクティブ化を実行します。
13. Tableau Desktop を閉じます。
14. Tableau Prep Builder を起動します。製品を登録するために、登録プロセス フォームに入力するようにメッセージが表示されます。既に Tableau 製品を登録している場合、このフィールドは自動的に入力されることがあります。