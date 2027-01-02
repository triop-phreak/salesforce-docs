---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7d70c67ada09ca8b1385f9c1b5392d162c02d3a550d0dc9b69c9e3eba299f9e7
title: インストールのジャンプスタート
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/jumpstart.md
canonical_url: https://help.tableau.com/current/server/ja-jp/jumpstart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5066cbd7b4c7a241de8b03093fdeeaad6be123d0746a308a1077b70372562d41
description: Perform a basic, quick-start installation of Tableau Server.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# インストールのジャンプスタート

このトピックでは、基本的な、Tableau Server のクイック スタート インストールを実行するために必要なステップを提示します。ここに説明されている構成の目的とは、Tableau Server をインストールする際の最も迅速でシンプルな道を提示することです。この手順は、Tableau Server インストールと管理の練習、実際のサーバー展開前のユーザー体験のために使用してください。

**重要**: 本番環境に Tableau Server を展開する際は、この手順を唯一のリソースとしては使用しないでください。Tableau Server を本番環境に展開するには、[Tableau Server のインストールと構成](https://help.tableau.com/current/server/ja-jp/install_config_top.htm)のコンテンツを参照してください。

このトピック内の手順では、ローカル アイデンティティ ストアを使用して Tableau Server for Windows のインスタンスをインストールします。

## はじめる前に

[インストールの前に...](https://help.tableau.com/current/server/ja-jp/requ.htm)のトピックを確認してください。ここでの手順は、要件に準拠するハードウェアに、そのトピックで指定された環境要件に従って Windows をインストールしていることを前提とします。

インストールするコンピューターは[Tableau Server の最小ハードウェア要件と推奨事項](https://help.tableau.com/current/server/ja-jp/server_hardware_min.htm)に指定されている最小ハードウェア要件を満たさなくてはならないことに注意してください。セットアップ プログラムは、最小ハードウェア要件を満たさないシステムに Tableau Server をインストールしません。

## ステップ 1: Tableau Server のインストールと Tableau サービス マネージャーの起動

1. インストール ファイルをダブルクリックします。
2. 画面の手順に従ってセットアップを完了し、アプリケーションをインストールします。
    
    ![ファイル パスを変更できる設定からの画像](/tableau/current/ja-jp/server/ja-jp/Img/tsm-install-path.png)
    
    既定のインストール パスは `C:\Program Files\Tableau\Tableau Server` です。参照するか、新しいパスを入力することにより、別の場所 (別のドライブを含む) を選択できます。
    
    Windows Defender ファイアウォールによるメッセージが表示される場合は、\[アクセスを許可\] をクリックします。インストールを完了するためにこの手順を複数回実行する必要が生じる場合があります。
3. \[次へ\] をクリックします。
    
    ![インストール タイプを変更できる設定からの画像](/tableau/current/ja-jp/server/ja-jp/Img/tsm-install-type.png)
    
    \[Server installation type (サーバー インストールのタイプ)\] ページで、サーバー インストールの最初のノードをインストールするか、マルチノード インストールで追加ノードをインストールするかを指定できます。マルチノード Tableau Server をインストールしている場合を除き、これを既定 (\[Tableau Server の新しいインストールを作成します。\]) から変更する必要はありません。マルチノード Tableau Server をインストールしている場合は、[追加のノードのインストールと構成](https://help.tableau.com/current/server/ja-jp/install_additional_nodes.htm)を参照してください。
4. \[次へ\] をクリックします。
    
    ![インストール タイプを変更できる設定からの画像](/tableau/current/ja-jp/server/ja-jp/Img/tsm-install-activation-type.png)
    
    \[Product Activation Type (プロダクト アクティベーションのタイプ)\] ページで、ATR (実行承認) サービスを使用してアクティブ化するかどうかを選択し、Tableau Server\[インストール\] をクリックします。
5. インストールが完了したら、\[完了\] をクリックします。セットアップにより、Tableau Server をインストールしているコンピューターで TSM 構成 Web ページが開かれます。

## ステップ 2: Tableau Server のライセンス認証と登録

Tableau Server を構成する前に、ライセンス認証して登録する必要があります。詳細については、[Tableau Server のライセンス認証と登録](https://help.tableau.com/current/server/ja-jp/activate.htm)を参照してください。

1. [Tableau サービス マネージャーの Web UI へのサインイン](https://help.tableau.com/current/server/ja-jp/sign_in_tsm.htm)。
2. **\[ライセンス認証\]** ページで、プロダクト キーを入力するか貼り付け、**\[Activate Product Key (プロダクト キーのアクティブ化)\]** をクリックします。
    
    プロダクト キーをアクティブにすると、**\[Activated Product Keys (アクティブ化されたプロダクト キー)\]** の下にプロダクト キーが表示されます。
    
    ![Tableau Server の有効化画面。20 文字のライセンス プロダクト キーを入力するフィールドがあります。](/tableau/current/ja-jp/server/ja-jp/Img/install_01_activate.png)
3. 別のプロダクト キーをアクティブにするには、新しいプロダクト キーを入力し、\[Activate Product Key (プロダクト キーのアクティブ化)\] をクリックします。プロダクト キーをアクティブにすると、\[Activated Product Keys (アクティブ化されたプロダクト キー)\] の下にプロダクト キーが表示されます。
4. プロダクト キーをアクティブにしたら、\[次へ\] をクリックします。
    
    **注:** アクティブにしたプロダクト キーに必要な容量がない場合 (コアが足りない場合や、Viewer ロールのプロダクト キーのみの場合など) は、Tableau サービス マネージャーのダイアログ ボックスに 「不十分なライセンスが適用されました」というメッセージが表示されます。\[Activate Another Product Key (別のプロダクト キーのアクティブ化)\] をクリックして、別のプロダクト キーを追加し、Tableau Server インストールの容量を増やします。
    
    ![Tableau Server 展開のプロダクト キーの有効化が不十分であるという通知。](/tableau/current/ja-jp/server/ja-jp/Img/install_01_insufficient_product_keys.png)
5. \[登録\] ページで情報をフィールドに入力し、\[登録\] をクリックします。
    
    ![Tableau Server 有効化ウィザードの登録手順。連絡先情報、会社情報、地域の詳細を入力するための必須フィールドがあります。](/tableau/current/ja-jp/server/ja-jp/Img/install_02_register.png)

## ステップ 3: ローカル アイデンティティ ストアの構成

アイデンティティ ストア設定を構成しなくてはなりません。この手順では、アイデンティティ ストアをローカル認証に設定することでインストールを簡易化します。これらの既定設定のカスタマイズについて詳細は、[初期ノード設定の構成](https://help.tableau.com/current/server/ja-jp/config_general.htm)を参照してください。

![インストール設定をカスタマイズできる設定フォーム。](/tableau/current/ja-jp/server/ja-jp/Img/config_setup_default_win.png)

このページのオプションを構成したら、\[初期化\] をクリックします。

初期化プロセスにはしばらく時間がかかる場合があります。初期化が完了したら、以下のページが表示されます。

![初期化完了成功ダイアログ。](/tableau/current/ja-jp/server/ja-jp/Img/config_setup_initialize_complete.png)

## ステップ 4: 管理者アカウントの追加

Tableau Server のライセンス認証の最終ステップは、初期管理者アカウントの追加です。管理者には、ユーザー、グループ、プロジェクトの管理機能など、サーバーに対するすべてのアクセス権が与えられます。その他の詳細は、[管理者アカウントの追加](https://help.tableau.com/current/server/ja-jp/startup.htm)に記載されています。

Tableau Server で初期化が完了すると、インストール プログラムにより Tableau Server 管理者の作成ページが表示されます。

管理者アカウントで使用する名前とパスワードを指定します。

リモートでインストールを進めている場合には、Tableau Server をインストールしている物理 PC で TSM にサインインする必要があります。または、PC にリモートで接続し、シェルより tabcmd [initialuser](https://help.tableau.com/current/server/ja-jp/tabcmd_cmd.htm#initialu) コマンドを実行することもできます。

このステップで作成した管理者アカウントを使用して Tableau Server 管理者 Web ページにアクセスします。[Tableau Server 管理者エリアへのサインイン](https://help.tableau.com/current/server/ja-jp/sign_in_server_admin.htm)を参照してください。

## ステップ 5: インストールの検証

これはオプションのステップですが、Tableau Server がインストールされて適切に稼動していることを組み込みの[管理ビュー](https://help.tableau.com/current/server/ja-jp/adminview.htm) で検証する便利な方法です。