---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a77d65d720aa0c5a7b1cec9685f2438f44313c760c7eff8770126ec03f4b590a
title: サブスクリプションのカスタム スケジュールを可能にする
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/schedule_enable_custom.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/schedule_enable_custom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4384a7f307ab84c14283b72f4f54f1c5576e84b8bc317d17b277726371d5df7c
description: Enable custom subscription schedules per site on Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# サブスクリプションのカスタム スケジュールを可能にする

サブスクリプションのカスタム スケジュールにより、ユーザーはサーバー管理者が定義した固定スケジュールを使うのではなく、自身で定義したスケジュールに基づいてメール メッセージを受信できます。サブスクリプションのカスタム スケジュールは 2017 年 3 月依頼 Tableau Cloud のユーザーにご利用いただいています。これらのスケジュールは Tableau Server バージョン 2018.2 ではサイトごとベースで可能になりました。サブスクリプションのカスタム スケジュールを可能にすることは、この変更を行うサイトにおいて永久的な変更です。カスタム スケジュールを有効にしないサイトでは、サーバー管理者が定義した固定スケジュールが残ります。

## カスタム スケジュールを有効にする

カスタム スケジュールを一つまたは複数のサイトで有効にする前に、まず Tableau Server でカスタム スケジュールを有効にして、次にそのサーバーの一つまたは複数のサイトでカスタム スケジュールを有効にします。Tableau Server でサブスクリプションを有効にする詳細については、[サブスクリプションのサーバー設定](https://help.tableau.com/v0.0/server-linux/ja-jp/subscribe.htm)を参照してください。

**ステップ 1: Tableau Server でカスタム スケジュールを有効にする**

Tableau 管理者パーミッションでコマンド プロンプトを開き、次のコマンドを実行します。

```
tsm configuration set -k features.SelfServiceSchedules -v true
tsm pending-changes apply
```

この操作は Tableau Server を再起動します。

**ステップ 2: でカスタム スケジュールをサイトで有効にする**

1. Web ブラウザー を使用して Tableau Server にサーバー管理者としてログインする。
    
    ```
    https://<hostname>/#/login
    ```
2. サイトの **\[サイト設定\]** ページを閲覧して、カスタム スケジュールを有効にします。
    
    1. **\[全サイト\]** をクリックし、ドロップダウンリストからサイトの一つを選択します。
    2. **\[設定\]** をクリックします。
    3. **\[全般\]** タブの、**\[サブスクリプション\]**の下で、以下のチェックボックスを選択します。**\[管理者作成の固定 スケジュールからユーザー作成のカスタム スケジュールに永久に変換\]** **(これは取り消しできません)**。
    4. **\[保存\]** をクリックします。

カスタム スケジュールがサイトで有効になると、サブスクリプションにある全固定スケジュールが、同等のカスタム スケジュールに変換されます。