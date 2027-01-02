---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cbfc09e515de07289cdf083f717cc1eba23bd1b73398f69231c5189763c54fea
title: RPA Builder UI の概要
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.2/ui-overview.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.2/ui-overview
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4fe987132eb659e103a5b9c38adb3ffbffda1c0c6d98f288a70cae67aa080667
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.2"
latest: false
---
# RPA Builder UI の概要

RPA Builder のユーザーインターフェースのメイン領域は次のようになっています。

![概要ウィンドウペイン](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/rpa-builder-ui-overview.png)

1. エクスプローラーペイン
2. メニューバー
3. BPMN エディター
4. ワークフロープロパティペイン
5. ワークベンチ
6. ワークフロー実行結果
    
    ワークフロー実行結果に加えて、この領域ではプロセスの状況も確認できます。

RPA Builder のほとんどのビジュアル要素にはツールチップが用意されています。ボタンや設定の役割を確認するには、マウスポインターを置いてしばらく待ちます。

## [](#メニューバー)メニューバー

メニューバーには、プロジェクトの保存、アップロード、検証を行うためのアイコンがあります。その他のアイコンは、RPA Builder のさまざまなビューへのショートカットです。

### [](#ツール)ツール

- **Open MuleSoft RPA Builder Log (MuleSoft RPA Builder ログを開く)**
    
    このメニュー項目では、デフォルトのテキストエディターで RPA Builder のログファイルを開きます。このログは、RPA Builder が最後に起動されてからのすべての関連イベントの昇順のリストが含まれるテキストファイルです。実行システムに関する情報も含まれます。
- **Open Regex Tester (正規表現テスターを開く)**
    
    このダイアログを使用して、正規表現を作成してテストします。さまざまな​_アクションステップ_​から ​_\[Regex Tester (正規表現テスター)\]_​ に直接アクセスすることもできます。「Using Regular Expressions (正規表現の使用)」のセクションには、このダイアログと一般的な正規表現に関する詳細な説明が記載されています。
- **Generate OAuth Refresh Token (OAuth 更新トークンを生成)**
    
    このメニュー項目を使用して、Mail Session (Outlook with OAuth) アクションステップで使用できる OAuth トークンを生成します。このオプションでは、認証サーバーにログインするための OAuth ログイン情報を指定してトークンを生成する \[OAuth Token Creator (OAuth トークンクリエイター)\] が開きます。
- **Templates Manager (テンプレートマネージャー)**
    
    このメニュー項目では、​_テンプレートマネージャー_​が開きます。これにより、これまでに RPA Builder で作成されたすべてのテンプレートの概要を確認できます。ウィンドウの左側にあるテンプレート名をクリックすると、そのテンプレートのコンテンツのプレビューが開きます。個別のテンプレートを削除するには ​_\[Delete (削除)\]_​ ボタンを使用します。「Save selected Workflow Objects as template (選択したワークフローオブジェクトをテンプレートとして保存)」というセクションで、テンプレートを作成して編集する方法を確認できます。

![テンプレートの例](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/getting-started-installation-and-first-use-application-overview-image3.png)

### [](#オプション)オプション

RPA Builder ツールバーのメニューの ​**\[Options (オプション)\]**​ には、4 つのサブメニューがあります。

- **General (一般)**
- **Autosave (自動保存)**
- **Repository (リポジトリ)**
- **Visibility (表示)**

これらのメニュー項目のいずれかをクリックすると、選択されたタブでウィザードが開きます。

#### [](#一般)一般

**\[General (一般)\]**​ オプションメニューには、次の設定があります。

![オプション 「General (一般)」](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/rpa-builder-options-general.png)

- **Default Settings (デフォルト設定)**
    
    - **General timeout default for new projects (新しいプロジェクトの一般的なタイムアウトのデフォルト)**
        
        このプロパティが含まれるすべての​_アクションステップ_​で同じタイムアウトを使用する場合は、ここに値を入力できます。
        
        タイムアウトとは、障害が発生した場合にエラーを報告する前に​_アクションステップ_​が待機する期間です。
        
        この値は、プロジェクトの新規作成時の初期化のみに使用され、各​_アクションステップ_​内でその​_アクションステップ_​のみで有効な値に置き換えることができます。
        
        すでに作成済みのワークフロー全体のデフォルトのタイムアウト値を変更する場合は、​_\[Workflow Properties (ワークフロープロパティ)\]_​ の ​_\[Default Timeout \[sec\] (デフォルトのタイムアウト \[秒\])\]_​ 設定を使用してください。
    - **Save Projects and Settings in All Users Folder (All Users フォルダーにプロジェクトと設定を保存)**
        
        このオプションを設定すると、すべてのプロジェクト、ほとんどの一般的なオプションと、ワークフローの印刷の ​_\[Page Setup… (ページセットアップ…)\]_​ および ​_\[Print Template Settings (印刷テンプレート設定)\]_​ が ​`C:\Users\Public\Documents\MuleSoft\RPA​` フォルダーに保存されます。このオプションを設定しなかった場合、これらの設定は各ユーザーの `​C:\Users\[UserName.Domain]\Documents\MuleSoft\RPA`​ フォルダーに保存されます。
    - **Open last project on start (起動時に前回のプロジェクトを開く)**
        
        このオプションを選択すると、RPA Builder を起動したときに、前回開いていたプロジェクトが再読み込みされ、表示されます。

#### [](#autosave-自動保存)Autosave (自動保存)

**\[Autosave (自動保存)\]**​ オプションメニューには、次の設定があります。

![オプション 「Autosave (自動保存)」](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/rpa-builder-options-autosave.png)

- **Autosave on script run (スクリプト実行時に自動保存)**
    
    このオプションを選択すると、RPA Builder によって各ローカル実行前にワークフローが保存されます。
- **Common Autosave (一般的な自動保存)**
    
    - **Activated (アクティブ)**
        
        このオプションを選択すると、RPA Builder によって ​**\[Time between savings, min (保存間隔 (分))\]**​ で定義した間隔でプロジェクトが自動的にされます。
        
        RPA Builder では常にすべてのワークフローを含めてビジネスプロセス全体が保存されます。
    - **Time between savings, min (保存間隔 (分))**
        
        \[common autosave (一般的な自動保存)\] がアクティブ化されている場合に RPA Builder によってプロジェクトが自動的に保存される間隔 (分)。

#### [](#repository-リポジトリ)Repository (リポジトリ)

**\[Repository (リポジトリ)\]**​ オプションメニューには、次の設定があります。

![オプション 「Repository (リポジトリ)」、50%、50%](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/repository-settings.png)

- **Repository Settings (リポジトリ設定)**
    
    - **RPA Manager Address (RPA Manager アドレス)**
        
        RPA Builder が接続する RPA Manager インスタンスの URL アドレス。この値の一部としてプロトコル (​`https://`​) を指定しないでください。
    - **User Name (ユーザー名)**
        
        RPA Builder がログインするときに使用する RPA Manager のユーザー名。
    - **Password (パスワード)**
        
        RPA Builder がログインするときに使用する RPA Manager のパスワード。
    - **Save Password (パスワードを保存)**
        
        リポジトリへの接続に使用するパスワードを RPA Builder で保存する場合、このオプションを選択します。
    - **Use HTTPS (HTTPS を使用)**
        
        HTTPS を使用してリポジトリを接続するには、このオプションを選択します。
    - **Auto-Connect to Repository (リポジトリに自動接続)**
        
        起動中に RPA Builder からリポジトリに接続する場合、このオプションを選択します。
- **\[Proxy (プロキシ)\] 設定**
    
    - **Use System Proxy Settings (システムのプロキシ設定を使用)**
        
        システムで設定されたプロキシ設定を使用するには、このオプションを選択します。
    - **Manual Proxy Configuration (手動プロキシ設定)**
        
        プロキシを手動で設定するには、このオプションを選択します。
    - **Proxy Address (プロキシアドレス)**
        
        **\[Manual Proxy Configuration (手動プロキシ設定)\]**​ が選択されている場合に使用するプロキシアドレス。
        
        プロキシに接続する場合に使用するプロトコルをアドレスの一部として指定します。例: `http://your.proxy.host:1234/`
    - **Use Authentication (認証を使用)**
        
        指定されたプロキシで認証が必要な場合、このオプションを選択します。
    - **User Name (ユーザー名)**
        
        プロキシで認証するためのユーザー名。
    - **Password (パスワード)**
        
        プロキシで認証するためのパスワード。
- **Test Connection (接続をテスト)**
    
    定義された設定を使用して、リポジトリとの接続をテストします。

#### [](#表示)表示

**\[Visibility (表示)\]**​ オプションメニューには、次の設定があります。

![オプション 「Visibility (表示)」](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/rpa-builder-options-visibility.png)

- **General Visibility (一般的な表示)**
    
    - **Show Action Step descriptions (アクションステップの説明を表示)**
        
        (デフォルト: オフ) このオプションを使用して、RPA Builder のワークベンチで各ワークフロー要素の説明の表示と非表示を切り替えることができます。これは、常に表示されるプロパティとツールチップの各要素の説明の表示には影響しません。このオプションは、​_\[Show Action Step descriptions (アクションステップの説明を表示)\]_​ ボタンまたはショートカット CTRL+D を使用して変更することもできます。この設定は、ユーザーごとに保存されます。
    - **Show system parameters dialog (システムパラメーターダイアログを表示)**
        
        このオプションを設定すると、新しいアクティビティワークフローを作成したときに必ずシステムパラメーターが表示されます。これらは、メニュー ​_\[View (表示)\]_​ → ​_\[Show System Parameters (システムパラメーターを表示)\]_​ を使用して表示することもできます。

## [](#エクスプローラーペイン)エクスプローラーペイン

エクスプローラーペインには ​_\[Toolbox (ツールボックス)\]_​、​_\[Project (プロジェクト)\]_​、​_\[Activity Library (アクティビティライブラリ)\]_​、​_\[Repository (リポジトリ)\]_​、​_\[Outline (概要)\]_​ の 5 つのタブが含まれます。

これらのビューのいずれかが表示されていない場合は、メニューバーから \[View (ビュー)\] メニューを使用すればいつでも再表示できます。

**_\[Toolbox (ツールボックス)\]_**​ には​_アクションステップ_​や​_制御ブロック_​など、​_ワークフロー_​に挿入可能なすべての要素のリストが含まれています。

要素はカテゴリに整理されているため、適切な要素を簡単に見つけることができます。要素の横にある星のマークをクリックすれば、​_\[Favorites (お気に入り)\]_​ カテゴリに追加できます。

要素はドラッグアンドドロップを使用してワークフローに挿入できます。

各要素の詳細な説明は​[「Toolbox (ツールボックス)」](https://docs.mulesoft.com/jp/rpa-builder/6.2/toolbox)​セクションで確認できます。

_\[Filter (検索条件)\]_​ 項目にテキストを入力すると、​_\[Toolbox (ツールボックス)\]_​ のコンテンツが、その名前にこのテキストが含まれる要素のみに絞り込まれます。

検索条件は大文字と小文字を区別しません。

**_\[Project (プロジェクト)\]_**​ タブにはプロジェクトのすべての読み込み済みワークフローのリストが含まれています。いずれかのワークフローをクリックすると、ワークベンチにも表示されます。これにより、簡単にワークフロー間で切り替えることができます。

ワークフローを右クリックすると、コンテキストメニューが開き、追加の機能が提供されます。

- **Edit Workflow Properties (ワークフロープロパティを編集)**​ 選択したワークフローの \[Properties (プロパティ)\] ペインを開きます。
- **Clear Run Results marking (実行結果のマーキングをクリア)**​ 選択したプロジェクトの \[Workbench (ワークベンチ)\] ビューの警告とエラーのマーキングをクリアします。これらのマーキングは、ローカルワークフロー実行の失敗後、または分析パッケージのインポート後に表示されます。
- **Open Workflow Location (ワークフローの場所を開く)**​ 選択したワークフローが含まれるフォルダーを開きます。

ビジネスプロセスを保存するためにリポジトリを使用している場合、​**_\[Repository Explorer (リポジトリエクスプローラー)\]_**​ タブにはすべての使用可能なビジネスプロセスのリストが表示されます。これらのビジネスプロセスはダウンロードして編集できます。

**_\[Activity Library (アクティビティライブラリ)\]_**​ を使用する場合は、ここですべての使用可能なアクティビティテンプレートを表示して削除できます。

アクティビティライブラリの使用法についての詳細は、​[「Using the Activity Library (アクティビティライブラリの使用)」](https://docs.mulesoft.com/jp/rpa-builder/6.2/activity-library)​を参照してください。

**_\[Workflow Outline (ワークフローの概要)\]_**​ は、開いているワークフローの短縮ビューです。

要素をダブルクリックすれば \[Workbench (ワークベンチ)\] ペインでマークできます。

要素を右クリックすると、コンテキストメニューが開きます。

- **Run Wizard (ウィザードを実行)**​ 選択した要素のウィザードを開きます。
- **Delete (削除)**​ 選択した要素を削除します。
- **Expand all (すべてを展開)**​ ​_\[Document Outline (ドキュメントの概要)\]_​ とワークベンチでビューを展開してすべての要素を表示します。
- **Collapse all (すべて折りたたむ)**​ ​_\[Document Outline (ドキュメントの概要)\]_​ とワークベンチでビューを折りたたんで高度な要素のみを表示します。

## [](#ワークフロー実行結果)ワークフロー実行結果

_\[Workflow Run Results (ワークフロー実行結果)\]_​ セクションには前回実行されたアクティビティワークフローに関する詳細な情報が表示されます。

詳細は、​[「\[Workflow Run Results (ワークフロー実行結果)](https://docs.mulesoft.com/jp/rpa-builder/6.2/running-workflows-and-using-workflow-run-results#workflow-run-results) パネル」\]​を参照してください。

## [](#project-status-プロジェクト状況)Project Status (プロジェクト状況)

\[Project Status (プロジェクト状況)\] セクションでは、プロジェクトの検証およびスクリプト生成に関する詳細な情報が提供されます。

## [](#workflow-properties-ワークフロープロパティ-グリッド)\[Workflow Properties (ワークフロープロパティ)\] グリッド

_\[Workflow_​ ​_Properties (ワークフロープロパティ)\]_​ グリッドは画面の右側にあります。初期ビューでは​_自動非表示_​に設定されていますが、​_ワークフロー_​を開くか作成するとすぐに展開されます。​_\[Workbench (ワークベンチ)\]_​ 内の現在の選択のすべてのプロパティが表示されます。

要素をクリックすると、説明がペインの下部に表示されます。

_\[Filter (検索条件)\]_​ 項目にテキストを入力すると、表示されるプロパティが、入力下テキストが含まれるプロパティのみに絞り込まれます。