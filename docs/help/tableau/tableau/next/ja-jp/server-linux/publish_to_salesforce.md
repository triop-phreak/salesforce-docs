---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3b592cfa3c3a777337a33e297b78f5495d580981511949ea9dd275efa40d80ec
title: ビューを Salesforce にパブリッシュする
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/publish_to_salesforce.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/publish_to_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 94b929c8976d5cb46029126ea0491518d55e5d269e9133b518bba05b7e92eb03
description: Publish Tableau views to a Salesforce CRM Analytics app or Lightning page.
products:
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# ビューを Salesforce にパブリッシュする

ビューを CRM Analytics アプリまたは Salesforce Lightning ページにパブリッシュすることにより、ビューを Tableau Cloud または Tableau Server から Salesforce エコシステムに直接取り込むことができます。

詳細については、Salesforce ヘルプの[「Tableau コンテンツを CRM Analytics にパブリッシュする」](https://help.salesforce.com/s/articleView?id=sf.bi_publish_tableau_online.htm&language=ja_JP&type=5)を参照してください。

## 前提条件

必要なライセンス、アカウント設定、パーミッションなど、[前提条件](https://help.salesforce.com/s/articleView?id=sf.bi_tableauviews_setup_prereq.htm&type=5)の完全なリストについては、Salesforce ヘルプを参照してください。

## ビューを Salesforce にパブリッシュする

ダッシュボード、シート、ストーリーなど、1 つ以上のビューを選択します。次に、編集または管理するアクセス権を持つ CRM Analytics アプリのリストから宛先を選択します。

1. Salesforce にパブリッシュするビューを選択します。

**注:** Salesforce にパブリッシュするビューは、一度に最大 25 個まで選択できます。

3. \[アクション\] で、\[Publish to Salesforce (Salesforce にパブリッシュ)\] を選択します。
4. パブリッシュに使用する Salesforce 認証資格情報を選択します。
5. パブリッシュする宛先アプリを選択します。表示できるのは、Salesforce ユーザーとしてサインインして編集または管理できるアプリのみです。
  
![選択可能なアプリのリストを表示する Salesforce ダイアログにパブリッシュします。](/tableau/next/ja-jp/server-linux/ja-jp/Img/publish-to-salesforce-dialog.png)  
9. \[パブリッシュ\] をクリックします。

## Salesforce にパブリッシュしたビューを表示できるユーザー

ビューを Salesforce にパブリッシュすると、選択した CRM Analytics アプリまたは Lightning ページにアクセスできるユーザーは誰でもコンテンツが存在することを確認できます。ただし、ビューを表示できるのは、既存の Tableau パーミッションを使用してサインインしているユーザーのみです。