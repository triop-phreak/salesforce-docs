---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f904528681c248198e78e57fad5d2120e9b27170f2bfc4031ef3ed9e777cdedc
title: Tableau Server へのライセンスの追加
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/capacity_add.md
canonical_url: https://help.tableau.com/current/server/ja-jp/capacity_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1f9771f99733949045033f638d0a61afbcb4e8d5b7cde5e28813b18181bcb31d
description: Add user or core capacity to Tableau Server by activating a new product key with existing keys.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server へのライセンスの追加

ユーザー数 (ユーザー ベースのライセンスの場合) またはコア数 (コア ベースのライセンスの場合) を増やすには、Tableau Server インストールに容量を追加しなければならない場合があります。

Tableau は、既存の Tableau Server インストールに容量を追加する新しいプロダクト キーを提供します。付与されているライセンスと組み合わせて使用するには、このキーをライセンス認証し、既存のプロダクト キーと一緒に使用する必要があります。各機能 (例: 「データ管理」) とライセンス タイプ (例: 「Explorer」) には、キーが必要です。キーとライセンスの関係の詳細については [tsm licenses list](https://help.tableau.com/current/server/ja-jp/cli_licenses_tsm.htm#TSMLicenseList) を参照してください。

次の手順にしたがって、Tableau Server にプロダクト キーを追加します。

Tableau Server がインターネットに接続されていない場合は、オフラインアクティベーションを実行する必要があります。[オフラインでの Tableau Server の有効化](https://help.tableau.com/current/server/ja-jp/activate_off.htm)を参照してください。

**注:** Tableau Server バージョン 2021.1 以降にアップグレードした場合、容量を追加するときに Tableau Server を再起動する必要はありません。詳細については、[ゼロ ダウンタイム のライセンス発行](https://help.tableau.com/current/server/ja-jp/license_zero_downtime.htm)を参照してください。

1. Tableau Server を実行しているコンピューターがフォワード プロキシ経由でインターネットに接続するように構成されている場合は、続行する前に[フォワード プロキシを使用したプロダクト キー操作の構成](https://help.tableau.com/current/server/ja-jp/activate_proxy.htm)のトピックの手順に従ってください。
2. ブラウザーで TSM を開きます。
    
    `https://<tsm-computer-name>:8850`
3. \[構成\] タブで \[ライセンス発行\] をクリックし、\[ライセンス認証\] をクリックします。
    
    ![Tableau Server ライセンスとその有効期限の一覧を表示するライセンス設定ページ。](/tableau/current/ja-jp/server/ja-jp/Img/licensing.png)
4. 新しいプロダクト キーを入力するか貼り付け、**\[ライセンス認証\]** をクリックします。
    
    ![20 桁の Tableau Server プロダクト キーを入力するためのフィールドがあるライセンス有効化のポップアップ。](/tableau/current/ja-jp/server/ja-jp/Img/license-activate02_tsm.png)
5. ライセンスをアクティブ化した後、Tableau への登録を求められる場合があります。\[登録\] ページで情報をフィールドに入力し、\[登録\] をクリックします。
    
    ![Tableau Server 有効化ウィザードの登録手順。連絡先情報、会社情報、地域の詳細を入力するための必須フィールドがあります。](/tableau/current/ja-jp/server/ja-jp/Img/install_02_register.png)

1. Tableau Server を実行しているコンピューターがフォワード プロキシ経由でインターネットに接続するように構成されている場合は、続行する前に[フォワード プロキシを使用したプロダクト キー操作の構成](https://help.tableau.com/current/server/ja-jp/activate_proxy.htm)のトピックの手順に従ってください。
2. プロダクト キーをコンピューターにコピーします。
3. 次のコマンドを実行します。
    
    `tsm licenses activate --license-key <license key>`
4. ライセンスをアクティブ化した後、Tableau Server の登録が必要になる場合があります。登録するには、登録ファイルを作成して `tsm register` コマンドを使用してオプションとしてこれを渡します。
    
    1. 次のコマンドを実行して編集可能なテンプレートを生成します。
        
        `tsm register --template > /path/to/<registration_file>.json`
    2. 完成した登録ファイルを作成するために、テンプレート ファイルを編集します。
        
        次の例は、必要な形式で作成された登録ファイルです。
        
        {
         "zip" : "97403",
         "country" : "USA",
         "city" : "Springfield",
         "last\_name" : "Simpson",
         "industry" : "Energy",
         "eula" : "yes",
         "title" : "Safety Inspection Engineer",
         "phone" : "5558675309",
         "company" : "Example",
         "state" : "OR",
         "department" : "Engineering",
         "first\_name" : "Homer",
         "email" : "homer@example.com"
        }
    3. ファイルの変更を保存したら、`--file` オプションでこのファイルを渡し、Tableau Server を登録します。
        
        `tsm register --file /path/to/<registration_file>.json`
        
        例:
        
        `tsm register --file C:\Users\mwatson\Documents\tableau-reg-file.json`