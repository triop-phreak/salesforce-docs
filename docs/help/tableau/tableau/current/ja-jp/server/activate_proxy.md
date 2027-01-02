---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5a8871ebc81eabf484bf551f939292f0235cab44f02e7d87dcf6b067c33e0e05
title: フォワード プロキシを使用したプロダクト キー操作の構成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/activate_proxy.md
canonical_url: https://help.tableau.com/current/server/ja-jp/activate_proxy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e26e8ac2a99146cd9f1a47a852e9525e7730294108dc20e4020bcfef4eebe35a
description: Activate, refresh, or deactivate Tableau Server product keys when the host uses a forward proxy.
---
[メイン コンテンツに進む](#main-content)

# フォワード プロキシを使用したプロダクト キー操作の構成

Tableau Server がインストールされているコンピューターがフォワード プロキシ サーバーを使用して接続するよう構成されている場合、このトピックの手順を実行し、Tableau Server のプロダクト キーのライセンスを認証、更新、または解除する必要があります。

または、オフラインでプロダクト キーをライセンス認証できます。[オフラインでの Tableau Server の有効化](https://help.tableau.com/current/server/ja-jp/activate_off.htm)を参照してください。

Tableau Server インストールのプロダクト キー情報にアクセスして構成するには、Windows サービスである **Tableau Server 管理コントローラー**を実行サービス アカウントで実行する必要があります。通常動作では、このサービスはネットワーク サービス システム アカウントで実行されます。この手順では、**Tableau Server 管理コントローラー** サービスでのログオンのために使用する一時アカウントとして実行サービス アカウントを指定する方法を説明しています。プロダクト キー操作の実行に成功したら、ログオン認証資格情報をネットワーク サービス システム アカウントに戻す必要があります。

## はじめる前に

- Tableau Server の分散展開を実行している場合は、クラスタ内の最初のノードでこのトピックの手順を実行してください。
- この手順を実行するには、実行サービス アカウントの名前とパスワードを把握している必要があります。[実行サービス アカウントの変更](https://help.tableau.com/current/server/ja-jp/runas_acct.htm)を参照してください。
- フォワード プロキシ構成を確認します。以下の手順は、Tableau Server を実行している Windows コンピューターで \[インターネット プロパティ\] を使用してフォワード プロキシを設定している組織向けのものです。[Tableau Server のプロキシとロード バランサーの設定](https://help.tableau.com/current/server/ja-jp/proxy.htm)を参照してください。

## ステップ 1: プロキシ構成の確認

1. Tableau Server がインストールされているか、またはインストールする予定のコンピューターにログオンします。
2. \[ローカル エリア ネットワーク (LAN) 設定\] ダイアログ ボックスを開きます。(このダイアログ ボックスにすばやく到達する方法は、Windows の \[スタート\] メニューから `Internet Options` を検索することです。\[インターネット プロパティ\] ダイアログ ボックスで、\[接続\] タブをクリックし、\[LAN 設定\] をクリックします)。
3. \[プロキシ サーバー\] で \[LAN にプロキシ サーバーを使用する\] が選択されており、プロキシ サーバーのアドレスのポートが指定されていることを確認します。
    
    ![ローカル エリア ネットワークを設定するためのオプションを含むダイアログ。](/tableau/current/ja-jp/server/ja-jp/Img/proxy_forward_ie_lan_settings_config.png)

## ステップ 2: Tableau Server 管理コントローラー サービスのログオン アカウントの一時的な変更

1. 上記のステップ 1 で確認したコンピューターにログオンします。
2. サービス (ローカル) Microsoft 管理コンソールを開きます。(このコンソールにすばやくアクセスするには、Windows の \[スタート\] メニューから `Services` を検索します)。
3. **\[Tableau Server 管理コントローラー\]** を右クリックし、\[プロパティ\] をクリックします。**\[Tableau Server 管理コントローラーのプロパティ\]** ページで \[ログオン\] タブをクリックします。
4. \[ログオン\] タブで `Network Service` を実行サービス アカウントに変更します。パスワードを入力し、\[OK\] をクリックします。
5. サービス (ローカル) Microsoft 管理コンソールで **\[Tableau Server 管理コントローラー\]** を右クリックし、\[再起動\] をクリックします。

## ステップ 3: Tableau Server 有効化サービスのログオン アカウントの一時的な変更

**注:** このステップは、バージョン 2023.1.3 以降、2022.3.7 以降、2022.1.15 以降に適用されます。これらのバージョン以降では、従来の有効化メソッドを使用している場合でも、有効化サービスがインストールされます。

1. 上記のステップ 1 で確認したコンピューターにログオンします。
2. Microsoft 管理コンソールを開きます。(このコンソールにすばやくアクセスするには、Windows の \[スタート\] メニューから `Services` を検索します)。
3. **\[Tableau Server Activation Service (Tableau Server 有効化サービス)\] を**右クリックし、\[プロパティ\] をクリックします。
4. **\[Tableau Server Activation Service Properties (Tableau Server 有効化サービスのプロパティ)\]** ページで \[ログオン\] タブをクリックします。
5. \[ログオン\] タブで `Local System account` を実行サービス アカウントに変更します。パスワードを入力し、\[OK\] をクリックします。
6. サービス (ローカル) Microsoft 管理コンソールで **\[Tableau Server Activation Service (Tableau Server 有効化サービス)\]** を右クリックし、\[再起動\] をクリックします。

## ステップ 4: Tableau プロダクト キーの有効化、更新、または無効化

実行サービス アカウントで Tableau Server 管理コントローラーの実行中に、Tableau プロダクト キーのライセンス認証、更新、またはライセンス認証の解除を行うことができます。

- セットアップ プロセスの一環としてライセンス認証するには、[Tableau Server のライセンス認証と登録](https://help.tableau.com/current/server/ja-jp/activate.htm)を参照してください。
- プロダクト キーを更新するには、[プロダクト キーの有効期限と属性の更新](https://help.tableau.com/current/server/ja-jp/license_refresh.htm)を参照してください。
- プロダクト キーのライセンス認証を解除するには、[tsm licenses deactivate](https://help.tableau.com/current/server/ja-jp/cli_licenses_tsm.htm#TSMDeactivate)を参照してください。

## ステップ 5: ログオン アカウントをネットワーク サービスに戻す (管理コントローラ)

プロダクト キー操作が完了したら、Tableau Server 管理コントローラーのログオン アカウントを `Network Service` アカウントに戻す必要があります。

管理コントローラのログオン アカウントを元に戻します。

1. サービス (ローカル) Microsoft 管理コンソールを開きます。
2. **\[Tableau Server 管理コントローラー\]** を右クリックし、\[プロパティ\] をクリックします。**\[Tableau Server 管理コントローラーのプロパティ\]** ページで \[ログオン\] タブをクリックします。
3. \[ログオン\] タブで \[参照\] ボタンをクリックします。
4. \[ユーザーの選択\] ダイアログ ボックスで「`Network Service`」と入力してから \[OK\] をクリックして名前を解決し、\[ログオン\] タブに戻ります。
5. \[ログオン\] タブで `Network Service` アカウントからパスワードを消去し、\[OK\] をクリックします。
6. サービス (ローカル) Microsoft 管理コンソールで **\[Tableau Server 管理コントローラー\]** を右クリックし、\[再起動\] をクリックします。

## ステップ 6: ログオン アカウントをローカル システム アカウントに戻す (有効化サービス)

Tableau Server 有効化サービスのログオン アカウントを変更した場合 (上記のステップ 3)、プロダクト キーの操作を完了した後に、ログオン アカウントを `Network Service` アカウントに戻す必要があります。

有効化サービスのログオン アカウントを以下の手順で元に戻します。

1. サービス (ローカル) Microsoft 管理コンソールを開きます。
2. **\[Tableau Server Activation Service (Tableau Server 有効化サービス)\]** を右クリックし、\[プロパティ\] をクリックします。
3. \[Tableau Server Activation Service Properties (Tableau Server 有効化サービスのプロパティ)\] ページで \[ログオン\] タブをクリックします。
4. \[ログオン\] タブで、\[ローカル システム アカウント\] を選択し、\[OK\] をクリックします。
5. サービス (ローカル) Microsoft 管理コンソールで **\[Tableau Server Activation Service (Tableau Server 有効化サービス)\]** を右クリックし、\[再起動\] をクリックします。