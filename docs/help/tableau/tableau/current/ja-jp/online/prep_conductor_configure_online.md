---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c39c77a9968806bf87fef16adcb05db299eb691b3ebf88fa4c5d8e0d558bdb62
title: Tableau Prep Conductor の Tableau Cloud サイトでの有効化
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/prep_conductor_configure_online.md
canonical_url: https://help.tableau.com/current/online/ja-jp/prep_conductor_configure_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c0ae934162fcb708e95cbe5aea9a651e7a39b5e6499b584f17061dd5644f158f
description: Verify Tableau Prep Conductor is enabled on your Tableau Cloud site.
products:
  - Tableau Prep
  - Tableau Data Management
---
[メイン コンテンツに進む](#main-content)

# Tableau Prep Conductor の Tableau Cloud サイトでの有効化

データ管理 を購入すると、Prep Conductor が Tableau Cloud サイトで自動的に有効になります。データ管理 を購入する方法の詳細については、アカウント マネージャーに問い合わせてください。

## Tableau Prep Conductor が有効であることの確認

1. Tableau Prep Builder から、**\[サーバー\]** > **\[サインイン\]** の順に選択して Tableau Cloud にサインインします。
    
    サイトが Tableau 認証を使用するよう設定されている場合は、Tableau Cloud で使用するユーザー名 (メール アドレス) とパスワードを入力し、\[サインイン\] をクリックします。Tableau 認証で多要素認証 (MFA) が有効になっている場合、MFA 登録プロセス中に選択した検証方法を使用して ID を検証するように求められます。Tableau Cloud にサインインする場合、または初めて MFA を登録する場合は、「[多要素認証の登録](https://help.tableau.com/current/online/ja-jp/to_signin.htm#mfa_register_user)」を参照してください。
    
    ID が検証されたら、サイトにリダイレクトされます。
2. いずれかのフローを開きます。
3. **\[スケジュールされたタスク\]** タブがあるかどうかを確認します。タブが表示されている場合は、Prep Conductor が有効になっています。