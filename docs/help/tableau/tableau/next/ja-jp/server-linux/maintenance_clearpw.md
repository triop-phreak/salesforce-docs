---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 36c84b667ae28b34b873d6de4981131427ffbc8f5ad5ca0c86c3cb38b722d478
title: 保存されたデータ接続パスワードのクリア
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/maintenance_clearpw.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/maintenance_clearpw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3f4f7b249f4af9f2c9eebf352cfc3aa22870299684b41ffb347ec661acdb9c95
description: Clear saved data connection passwords for all Tableau Server users.
---
[メイン コンテンツに進む](#main-content)

# 保存されたデータ接続パスワードのクリア

サーバー管理者が、ユーザーによるデータ ソース パスワードの保存を許可すると、サーバー ユーザーは複数のアクセスとブラウザーをまたいでデータ ソースのパスワードを保存できるようになり、データ ソースに接続するたびに認証資格情報を入力するよう求められなくなります。

すべての Tableau Server ユーザーのデータ ソース パスワードをリセットできます。ユーザーが次回データベース認証を必要とするビューにアクセスしたときに、データ ソースへのサインインを強制できます。サーバー ユーザーは [\[ユーザー設定\]](https://help.tableau.com/current/pro/desktop/ja-jp/useracct.htm) ページを使用して、個別に保存されているデータ接続パスワードをクリアすることもできます。

### すべてのサーバー ユーザーの保存されているデータ接続パスワードをクリアにするには:

1. 単一サイト サーバーでは、\[設定\] > \[全般\] をクリックします。複数サイト サーバーでは、\[すべてのサイトを管理\]、\[設定\] > \[全般\] の順にクリックします。
    
    ![Tableau サイト設定ページの \[全般\] タブ。](Img/maintenance1a.png)
2. 保存された認証資格情報\] から、\[保存されたすべての認証資格情報の削除\] をクリックします。
    
    ![保存された認証資格情報の設定。保存されたすべての認証資格情報をクリアするボタンが強調表示されています。](/tableau/next/ja-jp/server-linux/ja-jp/Img/maintenance5.png)