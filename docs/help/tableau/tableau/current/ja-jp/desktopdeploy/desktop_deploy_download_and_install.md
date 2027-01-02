---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 47d9ec74e4a1f32bbfbedfa5343286a404c5a569eadf4dc69236abd06fbf9940
title: ユーザー インターフェイスからのインストール
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/desktopdeploy/desktop_deploy_download_and_install.md
canonical_url: https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_download_and_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 71053ab1b60a69845878c69022e81f124433886062922c5ce7905f24bef177b4
description: Install Tableau Desktop, Prep Builder, or Public Edition from the user interface.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Public
---
[メイン コンテンツに進む](#main-content)

# ユーザー インターフェイスからのインストール

このセクションの記事では、ユーザー インターフェイスから Tableau Desktop または Tableau Prep Builder をインストールする方法について説明します。また、有効化を必要としない Tableau Desktop Public Edition をインストールするための手順も記載しています。

製品をアクティブ化する方法については、次を参照してください。

- コマンド ラインからは、[コマンド ラインからのインストール](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_automate.htm)を参照してください。
- ユーザー インターフェイスからは、「[ユーザー インターフェイスから登録してアクティブ化する](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_activate_license.htm)」を参照してください。

**注**: アップグレードする場合、アップグレードの準備の詳細については、[Tableau Desktop および Tableau Prep Builder のアップグレード](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_upgrade.htm)を参照してください。

インストール時に、Tableau で表示言語とリポジトリの場所の既定の設定が構成されます。これらの設定を変更する場合は、インストールが完了した後に実行できます。また、Tableau では、利用状況レポートや自動製品更新 (Tableau Desktop のみ) などの特定の機能が既定で有効になっています。これらの機能をオフにする方法については、[インストール後のインストール設定の変更](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_setting_changes.htm)を参照してください。

## はじめる前に

- **インストーラー**: Tableau Desktop、Tableau Desktop Public Edition、Tableau Prep Builder、Tableau Reader のインストーラーの場所とダウンロード方法については、「[インストーラーを探す](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_download.htm)
- サーバー**との互換性**: Tableau 製品は、常に同時にリリースされるとは限りません。新しいバージョンの Tableau Desktop をインストールするときは、Tableau Server との互換性があることを確認してください。「[互換性の問題の検出と解決](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_compatibility.htm)」を参照してください。
- **Tableau Desktop と Tableau Prep Builder を同じコンピューターにインストールする**: Tableau Prep Builder は、Tableau Desktop と連携して動作するように設計されています。Tableau Prep Builder は、Tableau Desktop と同じコンピューターにインストールすることをお勧めします。
- **Tableau Server を実行しているコンピューターに Tableau Prep Builder をインストールしないでください**: Tableau Server リソース マネージャー (SRM) は、Tableau Server プロトコル サーバー プロセスと Tableau Prep Builder プロトコル サーバー プロセスを区別できません。コンピューター リソースが枯渇した場合、SRM は Tableau Prep Builder に属しているプロトコル サーバー プロセスを終了する場合があり、これには復元メカニズムがありません。
- **Windows インストーラーの要件**: Tableau Desktop または Tableau Prep Builder のインストールに Windows インストーラー (`.msi` ファイル) が必要な展開ツールを使用している場合、[Windows (MSI) インストーラーの解凍と実行](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_automate.htm#msi)の指示に従い、Tableau インストーラー `.msi` ファイルから `.exe` ファイルを解凍してください。

## Tableau Desktop のインストール

1. 管理者として、Tableau Desktop をインストールするコンピューターにログインします。
2. 使用しているオペレーティング システムに応じて、次のいずれかを実行します。
    
    - **Windows の場合**:インストーラーを実行し、プロンプトに従います。
    - **Mac の場合**: ディスク イメージ ファイル (.DMG) を開きインストーラー パッケージ (.PKG) をダブルクリックしてインストールを開始します。
    
    多くのデータ ソース用のドライバーは、Tableau Desktop のインストール時に、自動的にインストールされません。詳細については、[データベース ドライバー](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_intro.htm#Data_source_drivers)を参照してください。
3. 利用状況レポートを有効または無効にするには、オペレーティング システムで以下の手順を完了します。
    
    このオプションにより、製品を向上させるための利用状況パターンのデータ収集が許可されます。このオプションとインストール後にこれをオフにする方法の詳細については、[利用状況レポートをオフにする](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_setting_changes.htm#usage)を参照してください。収集するデータのタイプについては、[「Tableau 製品の使用状況データ」](https://www.tableau.com/ja-jp/product-usage-data)を参照してください。
    
    **Windows**
    
    - 利用状況データの提供をオプト アウトするには、\[製品の使用状況データを送信しない\] チェック ボックスをオンにします。
    
    **Mac**
    
    - \[インストール タイプ\] ステップのインストール ウィザードの左下で \[カスタマイズ\] をクリックします。製品利用状況データの送信をオプト アウトするには、\[製品の使用状況データを送信しない\] チェック ボックスをオンにします。
4. (オプション) Windows の場合、インストールをカスタマイズするには、\[インストール\] のようこそ画面で \[カスタマイズ\] をクリックして次のオプションのいずれかを変更します。
    
    **Windows**
    
    ![Tableau 2023.2 セットアップ ウィンドウにカスタム インストール オプションが表示されています。](/tableau/current/ja-jp/desktopdeploy/ja-jp/Img/desktop_deploy_install_win_23_2.png)
    
    - インストールの場所: 別の場所を指定してインストールします。
        
        **重要**: インストール場所にカスタム ディレクトリを指定し、同じ場所にその後のリリースをインストールする予定がある場合は、インストール先にバージョン固有のサブフォルダーを指定する必要があります。指定しない場合は、まず以前のバージョンをアンインストールする必要があります。同じサブディレクトリでの複数のバージョンのサイドバイサイド インストールはサポートされていません。
    - **デスクトップ ショートカットの作成**: Tableau でデスクトップ ショートカットの自動作成を行わない場合は、このチェック ボックスをオフにします。
    - **\[スタート\] メニュー ショートカットの作成**: Tableau のショートカットを \[スタート\] メニューに自動で追加しない場合は、このチェック ボックスをオフにします。
    - Tableau 製品更新の確認: 製品更新機能を無効にする場合は、このチェック ボックスをオフにします。この機能は、メンテナンス更新やインストールを自動で行う場合に選択します。インストール時にこのオプションを無効にすると、ユーザーのメニュー オプションも無効になります。製品更新機能の詳細については、[Tableau Desktop 製品の更新の制御](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_product_updates_admin.htm)を参照してください。
    
    **Mac**
    
    ![Tableau Desktop カスタム インストール パッケージの Mac 用オプション。](/tableau/current/ja-jp/desktopdeploy/ja-jp/Img/desktop_deploy_install_mac23_2.png)
    
    - デスクトップ ショートカットの作成: Tableau Prep Builder のデスクトップ ショートカットの自動作成を行う場合は、このチェック ボックスをオンにします。
    - 製品利用状況データを送信しない: 製品利用状況データの送信をオプトアウトする場合は、このチェック ボックスをオンにします。
    - Enable extensions (拡張機能を有効にする): Tableau およびサードパーティの開発者が作成した Web アプリケーションを使用してダッシュボード機能を拡張するダッシュボード拡張機能をオプトアウトする場合は、このチェック ボックスをオフにします。
    - Enable network-enabled extensions (ネットワーク対応の拡張機能を有効にする): ネットワーク対応のダッシュボード拡張機能をオプトアウトする場合は、このチェック ボックスをオフにします。ネットワーク対応ダッシュボード拡張機能は、ローカル ネットワークの内部または外部に配置でき、Web サーバー上で実行されます。
    
    **注**: PostgreSQL ドライバーのみ、自動的にインストールされます。他のデータベース ドライバーが必要な場合は、[「ドライバーのダウンロード」](https://www.tableau.com/ja-jp/support/drivers)ページからインストールできます。詳細については、[データベース ドライバー](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_intro.htm#Data_source_drivers)を参照してください。
5. インストールを開始するには、\[インストール\] をクリックします。問題が発生した場合は、[Tableau Desktop または Tableau Prep Builder 導入環境のトラブルシューティング](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_troubleshoot.htm)を参照してください。
6. Windows 環境の場合、\[スタート\] メニューまたはデスクトップ ショートカットを追加すると、\[スタート\] メニューまたはデスクトップから製品を起動できます。実行可能ファイルから製品を起動するには、インストール ディレクトリ (既定では、 `C:\Program Files\Tableau\Tableau <_version_>\bin`) に移動し、`tableau.exe` を選択します。

## Tableau Prep Builder のインストール

1. Tableau Prep Builder をインストールするコンピューターに管理者としてログインします。
2. 使用しているオペレーティング システムに応じて、次のいずれかを実行します。
    
    - **Windows の場合**:インストーラーを実行し、プロンプトに従います。
    - **Mac の場合**: ディスク イメージ ファイル (.DMG) を開き、インストーラー パッケージ (.PKG) をダブルクリックしてインストールを開始します。
3. プロンプトが表示されたら、ライセンス契約に同意してからインストールを続行します。
4. 利用状況レポートを有効または無効にするには、オペレーティング システムで以下の手順を完了します。
    
    このオプションにより、製品を向上させるための利用状況パターンのデータ収集が許可されます。このオプションとインストール後にこれをオフにする方法の詳細については、[利用状況レポートをオフにする](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_setting_changes.htm#usage)を参照してください。収集するデータのタイプについては、[「Tableau 製品の使用状況データ」](https://www.tableau.com/ja-jp/product-usage-data)を参照してください。
    
    **Windows**
    
    - 利用状況データの提供をオプト アウトするには、\[製品の使用状況データを送信しない\] チェック ボックスをオンにします。
    
    **Mac**
    
    - \[インストール タイプ\] ステップのインストール ウィザードの左下で \[カスタマイズ\] をクリックします。製品利用状況データの送信をオプト アウトするには、\[製品の使用状況データを送信しない\] チェック ボックスをオンにします。
5. (オプション) インストールをカスタマイズするには、Windows では \[インストール\] のようこそ画面で、Mac では \[インストール タイプ\] ステップで \[カスタマイズ\] をクリックして次のオプションのいずれかを変更します。
    
    **Windows**
    
    ![インストールをカスタマイズするためのオプションを表示する Tableau Prep Builder セットアップ ウィンドウ。](/tableau/current/ja-jp/desktopdeploy/ja-jp/Img/desktop_deploy_install_prep_mac_23_2.png)
    
    - インストールの場所: 異なる場所を指定して Tableau Prep Builder をインストールします。
    - デスクトップ ショートカットの作成: Tableau Prep Builder のデスクトップ ショートカットの自動作成を行わない場合は、このチェック ボックスをオフにします。
    - \[スタート\] メニュー ショートカットの作成: Tableau Prep Builder のショートカットを \[スタート\] メニューに自動的に追加しない場合は、このチェック ボックスをオフにします。
    - エラー レポート作成の有効化: Tableau Prep Builder に問題が起き、予想外にシャットダウンした場合、クラッシュ ダンプ ファイルとログが生成され、\[マイ Tableau Prep Builder リポジトリ\] > \[ログ\] および \[マイ Tableau Prep Builder リポジトリ\] > \[ログ\] > \[crashdumps\] ファイルに格納されます。
        
        インストール時にこのオプションをオフにするには、インストール時にこのチェック ボックスをオフにします。インストール後にこのオプションをオフにするには、[エラー レポートをオフにする](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_setting_changes.htm#error_off)を参照してください。
    - > [!IMPORTANT]
        > 
        > **重要:**Tableau Prep Builder は 64 ビットでのみ使用できます。32 ビット ドライバーが既にインストールされている場合は、Tableau Prep Builder を使用してデータに接続するために、それらのドライバーの 64 ビット バージョンをインストールする必要があります。
    
    **Mac**
    
    ![Tableau Prep Builder カスタム インストール パッケージの Mac 用オプション。](/tableau/current/ja-jp/desktopdeploy/ja-jp/Img/desktop_deploy_install_prep_23_2.png)
    
    - デスクトップ ショートカットの作成: Tableau Prep Builder のデスクトップ ショートカットの自動作成を行う場合は、このチェック ボックスをオンにします。
    - 製品利用状況データを送信しない: 製品利用状況データの送信をオプトアウトするには、このチェック ボックスをオンにします。
    - クラッシュ復元の有効化: ファイルの復元をオフにするには、このチェック ボックスをオフにします。クラッシュが発生した場合、フロー ファイルは自動的に保存されません。インストール後にこのオプションを管理する方法の詳細については、[ファイルの復元をオフにする](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_setting_changes.htm#autosave_off)を参照してください。
6. 製品インストールを開始するには、\[インストール\] をクリックします。
7. Windows 環境の場合、\[スタート\] メニューまたはデスクトップ ショートカットを追加すると、\[スタート\] メニューまたはデスクトップから製品を起動できます。実行可能ファイルから製品を起動するには、インストール ディレクトリ (既定では、 `C:\Program Files\Tableau\Tableau Prep Builder<_version_`) に移動し、`Tableau Prep Builder.exe` を選択します。

## Tableau Desktop Public Edition のインストール

1. Tableau Desktop Public Edition をインストールするコンピューターに管理者としてログインします。
2. 使用しているオペレーティング システムに応じて、次のいずれかを実行します。
    
    - **Windows の場合**:インストーラーを実行し、プロンプトに従います。
    - **Mac の場合**: ディスク イメージ ファイル (.DMG) を開き、インストーラー パッケージ (.PKG) をダブルクリックしてインストールを開始します。
3. \[ようこそ\] 画面で、製品が Tableau Desktop Public Edition であることを確認し、ライセンス契約に同意してインストールを続行します。
    
    ![ライセンス条項に同意するように求める Tableau Desktop Public Edition のセットアップ ウィンドウ。](/tableau/current/ja-jp/desktopdeploy/ja-jp/Img/desktop_deploy_install_pub.png)
4. 利用状況レポートを有効または無効にするには、オペレーティング システムで以下の手順を完了します。
    
    このオプションにより、製品を向上させるための利用状況パターンのデータ収集が許可されます。このオプションとインストール後にこれをオフにする方法の詳細については、[利用状況レポートをオフにする](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_setting_changes.htm#usage)を参照してください。収集するデータのタイプについては、[「Tableau 製品の使用状況データ」](https://www.tableau.com/ja-jp/product-usage-data)を参照してください。
    
    **Windows**
    
    - 利用状況データの提供をオプト アウトするには、\[製品の使用状況データを送信しない\] チェック ボックスをオンにします。
    
    **Mac**
    
    - \[インストール タイプ\] ステップのインストール ウィザードの左下で \[カスタマイズ\] をクリックします。製品利用状況データの送信をオプト アウトするには、\[製品の使用状況データを送信しない\] チェック ボックスをオンにします。
5. (オプション) インストールをカスタマイズするには、Windows では \[インストール\] のようこそ画面で、Mac では \[インストール タイプ\] ステップで \[カスタマイズ\] をクリックして次のオプションのいずれかを変更します。
    
    **Windows**
    
    ![インストール オプションが表示された Tableau Public 2023.2 セットアップ ウィンドウ。](/tableau/current/ja-jp/desktopdeploy/ja-jp/Img/desktop_deploy_install_pub_cust.png)
    
    - インストールの場所: 異なる場所を指定して Tableau Prep Builder をインストールします。
    - デスクトップ ショートカットの作成: Tableau Desktop Public Edition のデスクトップ ショートカットを自動的に作成しない場合は、このチェック ボックスをオフにします。
    - \[スタート\] メニュー ショートカットの作成: Tableau Desktop Public Edition の \[スタート\] メニュー ショートカットを自動的に作成しない場合は、このチェック ボックスをオフにします。
    - Tableau 製品更新の確認: 製品更新機能を無効にする場合は、このチェック ボックスをオフにします。この機能は、メンテナンス更新やインストールを自動で行う場合に選択します。インストール時にこのオプションを無効にすると、ユーザーのメニュー オプションも無効になります。
    
    **Mac**
    
    ![インストール オプションが表示された Tableau Public インストール画面。](/tableau/current/ja-jp/desktopdeploy/ja-jp/Img/desktop_deploy_install_pub_mac_23_2.png)
    
    - デスクトップ ショートカットの作成: Tableau Prep Builder のデスクトップ ショートカットの自動作成を行う場合は、このチェック ボックスをオンにします。
    - 製品利用状況データを送信しない: 製品利用状況データの送信をオプトアウトする場合は、このチェック ボックスをオンにします。
6. 製品インストールを開始するには、\[インストール\] をクリックします。

## このセクションの他の記事