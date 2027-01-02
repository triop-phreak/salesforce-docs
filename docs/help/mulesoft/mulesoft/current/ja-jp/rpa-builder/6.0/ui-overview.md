---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 38a6cded1549b72b9392dc02cca41ca745b5ec5a7a0b4000e7bb7806619e724c
title: RPA Builder UI の概要
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.0/ui-overview.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.0/ui-overview
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ecb377fa29033793313e446a8c5bf0a08b584556ce4b7bbed3c72f1ae98eeb6d
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.0"
latest: false
---
# RPA Builder UI の概要

RPA Builder のユーザーインターフェースのメイン領域は次のようになっています。

![概要ウィンドウペイン](/mulesoft/current/ja-jp/rpa-builder/6.0/_images/rpa-builder-ui-overview.png)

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

**Open MuleSoft RPA Builder Log (MuleSoft RPA Builder ログを開く)**​ このメニュー項目では、デフォルトのテキストエディターで RPA Builder のログファイルを開きます。このログは、RPA Builder が最後に起動されてからのすべての関連イベントの昇順のリストが含まれるテキストファイルです。実行システムに関する情報も含まれます。

**Open Regex Tester (正規表現テスターを開く)**​ このダイアログを使用して、正規表現を作成してテストします。さまざまな​_アクションステップ_​から ​_\[Regex Tester (正規表現テスター)\]_​ に直接アクセスすることもできます。「Using Regular Expressions (正規表現の使用)」のセクションには、このダイアログと一般的な正規表現に関する詳細な説明が記載されています。

**Templates Manager (テンプレートマネージャー)**​ このメニュー項目では、​_テンプレートマネージャー_​が開きます。これにより、これまでに RPA Builder で作成されたすべてのテンプレートの概要を確認できます。ウィンドウの左側にあるテンプレート名をクリックすると、そのテンプレートのコンテンツのプレビューが開きます。個別のテンプレートを削除するには ​_\[Delete (削除)\]_​ ボタンを使用します。「Save selected Workflow Objects as template (選択したワークフローオブジェクトをテンプレートとして保存)」というセクションで、テンプレートを作成して編集する方法を確認できます。

![テンプレートの例](/mulesoft/current/ja-jp/rpa-builder/6.0/_images/getting-started-installation-and-first-use-application-overview-image3.png)

### [](#オプション)オプション

_\[Options (オプション)\]_​ メニューには ​_\[General (一般)\]_​、​_\[Autosave (自動保存)\]_​、​_\[Repository (リポジトリ)\]_​、​_\[Visibility (表示)\]_​ の 4 つのサブメニューがあります。いずれかのメニュー項目をクリックすると、タブが選択された状態でウィザードが自動的に開きます。

![オプション 「General (一般)」](/mulesoft/current/ja-jp/rpa-builder/6.0/_images/rpa-builder-options-general.png)

**General timeout default for new projects (新しいプロジェクトの一般的なタイムアウトのデフォルト)**

このプロパティが含まれるすべての​_アクションステップ_​で同じタイムアウトを使用する場合は、ここに値を入力できます。

タイムアウトとは、障害が発生した場合にエラーを報告する前に​_アクションステップ_​が待機する期間です。

この値は、プロジェクトの新規作成時の初期化のみに使用され、各​_アクションステップ_​内でその​_アクションステップ_​のみで有効な値に置き換えることができます。

すでに作成済みのワークフロー全体のデフォルトのタイムアウト値を変更する場合は、​_\[Workflow Properties (ワークフロープロパティ)\]_​ の ​_\[Default Timeout \[sec\] (デフォルトのタイムアウト \[秒\])\]_​ 設定を使用してください。

**Use All Users as project home location (プロジェクトホームの場所としてすべてのユーザーを使用)**

このオプションを設定すると、すべてのプロジェクト、ほとんどの一般的なオプションと、ワークフローの印刷の ​_\[Page Setup… (ページセットアップ…)\]_​ および ​_\[Print Template Settings (印刷テンプレート設定)\]_​ が ​`C:\Users\Public\Documents\MuleSoft\RPA​` フォルダーに保存されます。このオプションを設定しなかった場合、これらの設定は各ユーザーの `​C:\Users\[UserName.Domain]\Documents\MuleSoft\RPA`​ フォルダーに保存されます。

**Open last project on start (起動時に前回のプロジェクトを開く)**​ このオプションを選択すると、RPA Builder を起動したときに、前回開いていたプロジェクトが再読み込みされ、表示されます。

![オプション 「Autosave (自動保存)」](/mulesoft/current/ja-jp/rpa-builder/6.0/_images/rpa-builder-options-autosave.png)

**Autosave on script run (スクリプト実行時に自動保存)**

このオプションを選択すると、各ローカル実行前にワークフローが自動的に保存されます。

**Common Autosave (一般的な自動保存)**

このオプションをアクティブ化すると、プロジェクトは数分間隔で自動的に保存されます。

RPA Builder では常にすべてのワークフローを含めてビジネスプロセス全体が保存されます。

![オプション 「Repository (リポジトリ)」、50%、50%](/mulesoft/current/ja-jp/rpa-builder/6.0/_images/repository-settings.png)

_\[Repository Settings (リポジトリ設定)\]_​ の詳細な説明は、​[「Connect RPA Builder with RPA Manager (RPA Builder と RPA Manager の接続)」](https://docs.mulesoft.com/jp/rpa-builder/6.0/install-and-configure#connect-with-rpa-manager)​で確認できます。

![オプション 「Visibility (表示)」](/mulesoft/current/ja-jp/rpa-builder/6.0/_images/rpa-builder-options-visibility.png)

**Show Action Step descriptions (アクションステップの説明を表示)**​ (デフォルト: オフ) このオプションを使用して、RPA Builder のワークベンチで各ワークフロー要素の説明の表示と非表示を切り替えることができます。これは、常に表示されるプロパティとツールチップの各要素の説明の表示には影響しません。このオプションは、​_\[Show Action Step descriptions (アクションステップの説明を表示)\]_​ ボタンまたはショートカット CTRL+D を使用して変更することもできます。この設定は、ユーザーごとに保存されます。

**Show system parameters dialog (システムパラメーターダイアログを表示)**

このオプションを設定すると、新しいアクティビティワークフローを作成したときに必ずシステムパラメーターが表示されます。これらは、メニュー ​_\[View (表示)\]_​ → ​_\[Show System Parameters (システムパラメーターを表示)\]_​ を使用して表示することもできます。

## [](#エクスプローラーペイン)エクスプローラーペイン

左側にあるこのウィンドウペインには、​_\[Toolbox (ツールボックス)\]_​、​_\[Project (プロジェクト)\]_​、​_\[Activity Library (アクティビティライブラリ)\]_​、​_\[Repository (リポジトリ)\]_​、​_\[Outline (概要)\]_​ の各ビューが含まれる 5 つのタブがあります。

これらのビューのいずれかが表示されていない場合は、メニューバーから \[View (ビュー)\] メニューを使用すればいつでも再表示できます。

**_\[Toolbox (ツールボックス)\]_**​ には​_アクションステップ_​や​_制御ブロック_​など、​_ワークフロー_​に挿入可能なすべての要素のリストが含まれています。

要素はカテゴリに整理されているため、適切な要素を簡単に見つけることができます。要素の横にある星のマークをクリックすれば、​_\[Favorites (お気に入り)\]_​ カテゴリに追加できます。

要素はドラッグアンドドロップを使用してワークフローに挿入できます。

各要素の詳細な説明は​[「Toolbox (ツールボックス)」](https://docs.mulesoft.com/jp/rpa-builder/6.0/toolbox)​セクションで確認できます。

_\[Filter (検索条件)\]_​ 項目にテキストを入力すると、​_\[Toolbox (ツールボックス)\]_​ のコンテンツが、その名前にこのテキストが含まれる要素のみに絞り込まれます。

検索条件は大文字と小文字を区別しません。

**_\[Project (プロジェクト)\]_**​ タブにはプロジェクトのすべての読み込み済みワークフローのリストが含まれています。いずれかのワークフローをクリックすると、ワークベンチにも表示されます。これにより、簡単にワークフロー間で切り替えることができます。

ワークフローを右クリックすると、コンテキストメニューが開き、追加の機能が提供されます。

- **Edit Workflow Properties (ワークフロープロパティを編集)**​ 選択したワークフローの \[Properties (プロパティ)\] ペインを開きます。
- **Clear Run Results marking (実行結果のマーキングをクリア)**​ 選択したプロジェクトの \[Workbench (ワークベンチ)\] ビューの警告とエラーのマーキングをクリアします。これらのマーキングは、ローカルワークフロー実行の失敗後、または分析パッケージのインポート後に表示されます。
- **Open Workflow Location (ワークフローの場所を開く)**​ 選択したワークフローが含まれるフォルダーを開きます。

ビジネスプロセスを保存するためにリポジトリを使用している場合、​**_\[Repository Explorer (リポジトリエクスプローラー)\]_**​ タブにはすべての使用可能なビジネスプロセスのリストが表示されます。これらのビジネスプロセスはダウンロードして編集できます。

**_\[Activity Library (アクティビティライブラリ)\]_**​ を使用する場合は、ここですべての使用可能なアクティビティテンプレートを表示して削除できます。

**_\[Workflow Outline (ワークフローの概要)\]_**​ は、開いているワークフローの短縮ビューです。

要素をダブルクリックすれば \[Workbench (ワークベンチ)\] ペインでマークできます。

要素を右クリックすると、コンテキストメニューが開きます。

- **Run Wizard (ウィザードを実行)**​ 選択した要素のウィザードを開きます。
- **Delete (削除)**​ 選択した要素を削除します。
- **Expand all (すべてを展開)**​ ​_\[Document Outline (ドキュメントの概要)\]_​ とワークベンチでビューを展開してすべての要素を表示します。
- **Collapse all (すべて折りたたむ)**​ ​_\[Document Outline (ドキュメントの概要)\]_​ とワークベンチでビューを折りたたんで高度な要素のみを表示します。

## [](#ワークフロー実行結果)ワークフロー実行結果

_\[Workflow Run Results (ワークフロー実行結果)\]_​ セクションには前回実行されたアクティビティワークフローに関する詳細な情報が表示されます。

## [](#project-status-プロジェクト状況)Project Status (プロジェクト状況)

\[Project Status (プロジェクト状況)\] セクションでは、プロジェクトの検証およびスクリプト生成に関する詳細な情報が提供されます。

## [](#workflow-properties-ワークフロープロパティ-グリッド)\[Workflow Properties (ワークフロープロパティ)\] グリッド

_\[Workflow_​ ​_Properties (ワークフロープロパティ)\]_​ グリッドは画面の右側にあります。初期ビューでは​_自動非表示_​に設定されていますが、​_ワークフロー_​を開くか作成するとすぐに展開されます。​_\[Workbench (ワークベンチ)\]_​ 内の現在の選択のすべてのプロパティが表示されます。

要素をクリックすると、説明がペインの下部に表示されます。

_\[Filter (検索条件)\]_​ 項目にテキストを入力すると、表示されるプロパティが、入力下テキストが含まれるプロパティのみに絞り込まれます。