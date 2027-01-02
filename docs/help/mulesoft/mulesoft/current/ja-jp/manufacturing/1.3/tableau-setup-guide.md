---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5650ce9a617573c4331a0df44a7850a053a8eb98f561fc41055755cf0c1dd19a
title: 生産保全に関する Tableau セットアップガイド
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/manufacturing/1.3/tableau-setup-guide.md
canonical_url: https://docs.mulesoft.com/jp/manufacturing/1.3/tableau-setup-guide
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8dd40dd73fb6ccb82075e1f48bd1a523b271d8d2c2defea872e1dada826b40a7
description: MuleSoft Documentation Site
products:
  - Manufacturing
release: "1.3"
latest: false
---
# 生産保全に関する Tableau セットアップガイド

## [](#前提条件)前提条件

1. ユーザーに Amazon Redshift 接続がある必要があります。
2. Tableau Desktop がダウンロードおよびインストールされている必要があります。
3. ユーザーが Tableau Online にアクセスできる必要があります。

## [](#tableau-desktop-をダウンロードおよびインストールする手順)Tableau Desktop をダウンロードおよびインストールする手順

1. [Tableau Desktop の \[Downloads (ダウンロード)](https://www.tableau.com/support/releases)\] からダウンロードおよびインストールします。
2. Mac または Windows から Tableau Desktop アプリケーションを開きます。
3. **\[Help (ヘルプ)\]**​ ボタンをクリックし、​**\[Manage Product Key (製品キーを管理)\]**​ を選択します。
4. **\[Activate (有効化)\]**​ をクリックします。
5. サーバーの詳細を入力して接続します。
6. ユーザー名とパスワードを入力します。
7. 詳細を認証して、Tableau が正常に有効化されたことを確認します。

## [](#ワークブックを-tableau-desktop-にインポートする手順)ワークブックを Tableau Desktop にインポートする手順

1. **\[File (ファイル)\]**​ タブをクリックし、​**\[Import Workbook (ワークブックをインポート)\]**​ を選択して ​`mfg-tableau-workorders-exp-api/src/main/resources/workbook/FactoryEquipmentDashboard.twbx`​ ファイルを参照し、​**\[Open (開く)\]**​ ボタンをクリックします。
2. Amazon Redshift 接続の詳細を編集します。

![mfg-edit-redshift.png](https://www.mulesoft.com/ext/solutions/images/mfg-edit-redshift.png)

## [](#作業指示を作成する手順)作業指示を作成する手順

1. **\[Submit a Work Order (作業指示を送信)\]**​ ダイアログボックスで、ユーザーは、優先度やマシン ID を管理したり、作業指示を送信した理由を入力したりできます。  
    \+ ​![mfg-submit-work-order.png](https://www.mulesoft.com/ext/solutions/images/mfg-submit-work-order.png)​
2. **\[Create Work Order (作業指示を作成)\]**​ をクリックします。これにより、Service Cloud にケースが作成されます。

## [](#ワークブックを-tableau-online-に公開する手順)ワークブックを Tableau Online に公開する手順。

1. **\[Server (サーバー)\]**​ をクリックし、​**\[Publish Workbook (ワークブックを公開)\]**​ を選択します。
2. **\[Connect (接続)\]**​ をクリックし、サインインするためのメールアドレスとパスワードを入力します。  
      
    ![mfg-tableau-online-publish.png](https://www.mulesoft.com/ext/solutions/images/mfg-tableau-online-publish.png)
3. **\[Publish Workbook to Tableau Online (ワークブックを Tableau Online に公開)\]**​ ウィンドウで、​**\[Name (名前)\]**​ および ​**\[Description (説明)\]**​ 項目を入力します。
4. **\[Publish (公開)\]**​ ボタンをクリックします。

## [](#tableau-online-でアラートを作成する手順)Tableau Online でアラートを作成する手順

1. [Tableau Online](https://sso.online.tableau.com/public/idp/SSO) にログインします。
2. **\[Watch (監視)\]**​ をクリックして ​**\[Alerts (アラート)\]**​ を選択します。  
      
    ![mfg-tableau-online-alert.png](https://www.mulesoft.com/ext/solutions/images/mfg-tableau-online-alert.png)
3. 右側にある ​**\[Create (作成)\]**​ ボタンをクリックします。これにより、\[Create Alert (アラートを作成)\] ダイアログボックスが開きます。
4. ユーザーは、条件やしきい値を選択したり、件名の詳細を入力したり、アラート条件 (日次など) を選択したりできます。
5. ユーザーは、​**\[Recipients (受信者)\]**​ 項目に受信者の詳細を入力し、​**\[Create Alert (アラートを作成)\]**​ をクリックできます。
6. アラートが受信者に送信されます。

![mfg-email-alert.png](https://www.mulesoft.com/ext/solutions/images/mfg-email-alert.png)

## [](#関連情報)関連情報

- [前提条件](https://docs.mulesoft.com/jp/manufacturing/1.3/prerequisites)
- [MuleSoft Accelerator for Manufacturing](https://docs.mulesoft.com/jp/manufacturing/1.3/)