---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 366d5ae39b0b2fae078992ae484ea16848424c1a9ea0a444cf00bfaaa90c85b6
title: Tableau Server のライセンス認証と登録
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/activate.md
canonical_url: https://help.tableau.com/current/server/ja-jp/activate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b577997984f9b349da141ab787a63923ae05b568f94e4c8c1a0ebbc79462193
description: Activate and register Tableau Server with a product key to enable it and assign user license levels.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server のライセンス認証と登録

Tableau Server を使用するには、アクティブ化して登録する必要があります。

Tableau Server には、サーバーをライセンス認証し、ユーザーに割り当て可能なライセンス レベルの数を指定するプロダクト キーが少なくとも 1 つ必要です。 [カスタマー ポータル](https://customer.tableau.com/)からプロダクト キーにアクセスできます。

オフラインのコンピューターで Tableau Server をライセンス認証する必要がある場合は、[オフラインでの Tableau Server の有効化](https://help.tableau.com/current/server/ja-jp/activate_off.htm)を参照してください。追加のプロダクト キーをライセンス認証して既存の Tableau Server インストールに容量を追加する必要がある場合は[Tableau Server へのライセンスの追加](https://help.tableau.com/current/server/ja-jp/capacity_add.htm)を参照してください。

## 前提条件

このトピックの手順を実行する前に、[Tableau Server のインストールと構成](https://help.tableau.com/current/server/ja-jp/install_config_top.htm)の指示に従って、次の前提条件を満たしてください。

- [TSM のインストール](https://help.tableau.com/current/server/ja-jp/setup.htm)
- TSM はポート 8850 を使用します。ローカル ファイアウォールを実行している場合は、ポート 8850 を開きます。
- [フォワード プロキシを使用したプロダクト キー操作の構成](https://help.tableau.com/current/server/ja-jp/activate_proxy.htm)

1. Tableau Server をインストールしているコンピューターがフォワード プロキシを使用してインターネットに接続するよう構成されている場合、続行する前に、[フォワード プロキシを使用したプロダクト キー操作の構成](https://help.tableau.com/current/server/ja-jp/activate_proxy.htm)のトピックの手順に従ってください。
2. [Tableau サービス マネージャーの Web UI へのサインイン](https://help.tableau.com/current/server/ja-jp/sign_in_tsm.htm)。
    
    使用するアカウントには、TSM をインストールするコンピューターに対する管理者権限が必要です。
3. **\[ライセンス認証\]** ページで、プロダクト キーを入力するか貼り付け、**\[Activate Product Key (プロダクト キーのアクティブ化)\]** をクリックします。
    
    **注:** 2023.3.0 より前のバージョンでは、試用版ライセンスをアクティブ化するオプションが表示されます。このオプションはバージョン 2023.3.0 から廃止されました。Tableau Server を試すためのオプションについては、アカウント担当者にお問い合わせください。
    
    プロダクト キーをアクティブにすると、**\[Activated Product Keys (アクティブ化されたプロダクト キー)\]** の下にプロダクト キーが表示されます。
    
    ![Tableau Server の有効化画面。20 文字のライセンス プロダクト キーを入力するフィールドがあります。](/tableau/current/ja-jp/server/ja-jp/Img/install_01_activate.png)
4. 別のプロダクト キーをアクティブにするには、今入力したキーを上書きして新しいプロダクト キーを追加し、\[Activate Product Key (プロダクト キーのアクティブ化)\] をクリックします。プロダクト キーをアクティブにすると、\[Activated Product Keys (アクティブ化されたプロダクト キー)\] の下にプロダクト キーが表示されます。完了するまで、この方法でプロダクトキーを追加していきます。
5. プロダクト キーをアクティブにしたら、\[次へ\] をクリックします。
    
    **注:** アクティブにしたプロダクト キーに必要な容量がない場合 (コアが足りない場合や、Viewer ロールのプロダクト キーのみの場合など) は、Tableau サービス マネージャーのダイアログ ボックスに 「不十分なライセンスが適用されました」というメッセージが表示されます。\[Activate Another Product Key (別のプロダクト キーのアクティブ化)\] をクリックして、別のプロダクト キーを追加し、Tableau Server インストールの容量を増やします。
    
    ![Tableau Server 展開のプロダクト キーの有効化が不十分であるという通知。](/tableau/current/ja-jp/server/ja-jp/Img/install_01_insufficient_product_keys.png)
6. \[登録\] ページで情報をフィールドに入力し、\[登録\] をクリックします。
    
    ![Tableau Server 有効化ウィザードの登録手順。連絡先情報、会社情報、地域の詳細を入力するための必須フィールドがあります。](/tableau/current/ja-jp/server/ja-jp/Img/install_02_register.png)

### フォワード プロキシの構成

Tableau Server をインストールしているコンピューターがフォワード プロキシを使用してインターネットに接続するよう構成されている場合、続行する前に、[フォワード プロキシを使用したプロダクト キー操作の構成](https://help.tableau.com/current/server/ja-jp/activate_proxy.htm)のトピックの手順に従ってください。

### Tableau Server をライセンス認証する

本番環境用に Tableau Server をライセンス認証するには、プロダクト キーが必要です。

プロダクト キーをライセンス認証するには、次のコマンドを実行します。

```
tsm licenses activate -k <product key>
```

2 週間のトライアル版をライセンス認証するには、次のコマンドを実行します。

```
tsm licenses activate -t
```

Tableau をライセンス認証できない場合は、次のようなエラー メッセージが表示されます。

License Server not available

[オフラインでの Tableau Server の有効化](https://help.tableau.com/current/server/ja-jp/activate_off.htm)を参照してください。

**TSM コマンドを実行しようとするとアクセス拒否エラーが表示される場合はどうすればいいですか?**

Tableau Server をインストールしている Windows コンピューターで使用しているアカウントが、ローカル管理者グループのメンバーであることを確認します。

### Tableau Server の登録

ライセンス認証ができたら、Tableau Server を登録する必要があります。登録するには、登録ファイルを作成して `tsm register` コマンドを使用してオプションとしてこれを渡します。

1. 次のコマンドを実行して編集可能なテンプレートを生成します。
    
    `tsm register --template > /path/to/<registration_file>.json`
2. 完成した登録ファイルを作成するために、テンプレート ファイルを編集します。
    
    次の例は、必要な形式で作成された登録ファイルです。
    
    ```
    {
        "first_name" : "Andrew",
        "last_name" : "Smith",
        "phone" : "311-555-2368",
        "email" : "andrew.smith@mycompany.com",
        "company" : "My Company",
        "industry" : "Finance",
        "company_employees" : "500",			
        "department" : "Engineering",
        "title" : "Senior Manager",
        "city" : "Kirkland",
        "state" : "WA",
        "zip" : "98034",
        "country" : "United States",
        "opt_in" : "false",
        "eula" : "accept"
    }
    ```
    
    **注:**
    
    - `opt_in` フィールドは、Tableau からのマーケティングに関するお知らせを受信するための環境設定を示します。多くの国では、既定値は `false` に設定されています。国固有の法律によって、このフィールドの既定値が影響を受ける可能性があります。詳細については、Salesforce Web サイトの「[プライバシー情報](https://www.salesforce.com/ap/company/privacy/)」を参照してください。
    - `eula` フィールドは、ユーザーがエンド ユーザー ライセンス契約 (EULA) に同意することを確認するためのものです。既定値は `accept` です。Tableau Server を使用するには、EULA に同意する必要があります。同意しない場合、Tableau Server を実行できません。
3. ファイルの変更を保存したら、`--file` オプションでこのファイルを渡し、Tableau Server を登録します。
    
    `tsm register --file /path/to/<registration_file>.json`
    
    例:
    
    `tsm register --file C:\Users\mwatson\Documents\tableau-reg-file.json`

Data Management または Advanced Management のプロダクト キーがある場合、追加機能を使用するために、そのキーをアクティブ化する必要があります。これらのライセンスのプロダクト キーは、サーバーで少なくとも 1 つの容量のプロダクト キーをアクティブにした後にのみアクティブにする必要があります。

- Tableau データ管理 のライセンス情報については、[データ管理 のライセンス](https://help.tableau.com/current/server/ja-jp/dm_license.htm)を参照してください。
- Tableau Advanced Management のライセンス情報については、[Tableau Server 上の Tableau Advanced Management について](https://help.tableau.com/current/server/ja-jp/itm_intro.htm)を参照してください。

## 次の手順

- [初期ノード設定の構成](https://help.tableau.com/current/server/ja-jp/config_general.htm)

## このセクションの他の記事