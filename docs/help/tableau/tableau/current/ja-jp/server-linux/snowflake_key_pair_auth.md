---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b30ce1eb8a89d5dc215c39574194797b5a11885b9018fc3f6c8807aed57b5790
title: キーペア認証のための Snowflake の設定
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/snowflake_key_pair_auth.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/snowflake_key_pair_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5041169afbabc30641221ec927e8d3d78cbabbafa586bc54a940bc66e8c88a38
description: Configure Tableau for Snowflake key-pair authentication.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# キーペア認証用に Tableau を構成する

キーペア認証で保護された Snowflake データ ソースを使用して Tableau Desktop または Tableau Prep から Tableau Cloud または Tableau Server サイトにワークブックまたはフローをパブリッシュするには、それらの認証資格情報に対応するようにそのサイトを設定する必要があります。これには、Snowflake キーペア認証の新規または更新した認証情報の詳細を、アカウント設定の \[保存済み認証資格情報\] セクションに追加する必要があります。

**注**

- Snowflake への接続にキーペア認証を使用するには、バージョン 3.4.0 以降の Open Database Connectivity ドライバーを Snowflake からインストールする必要があります。
- この認証用のキーを作成するには、OpenSSL バージョン 3.x 以降を使用する必要があります。
- キーペア認証で保護された Snowflake データを使用する Tableau Desktop の各インスタンスでは、データへの接続の一環としてユーザーがキー ファイルを提供する必要があります。詳細については、[「Snowflake」](https://help.tableau.com/current/pro/desktop/ja-jp/examples_snowflake.htm)を参照してください。
- キーペア認証を含むワークブック、データ ソース、Prep フローは、Tableau Desktop または Tableau Prep Builder から Tableau Cloud または Tableau Server にパブリッシュする必要があります。
- キーペア認証は、現在、次の場合にサポートされていません。
    
    - ワークブックまたはデータ ソースの Web オーサリング (Web 上の既存のパブリッシュされたワークブックやデータ ソースの編集を含む)。
    - Web での Prep のオーサリング (Web 上の既存の Prep フローの編集を含む)
    - 仮想接続 (VConn)

## キーペア認証の詳細を追加する

1. Tableau Cloud または Tableau Server にサインインし、\[マイ アカウント設定\] ページに移動します。
2. \[セキュリティ\] セクションで \[データ ソースの保存済み認証資格情報\] を見つけます。
3. \[Snowflake\] の横にある \[追加\] をクリックします。
4. \[新しい保存済み認証資格情報の追加\] ウィンドウで \[キーペア認証\] を選択し、\[追加\] をクリックします。
5. \[キーペア認証資格情報の追加\] ウィンドウで、Snowflake サーバー、ロール (オプション)、およびこれらの認証資格情報に関連付けられたユーザー名を入力します。
    
    注: ロールとユーザー名は大文字と小文字が区別され、Tableau Cloud または Tableau Server の \[マイ アカウント設定\] > \[Snowflake キー ペア情報\] に保存されているものと一致する必要があります。
6. \[秘密鍵ファイル\] で、\[ファイルを選択\] をクリックし、秘密鍵が含まれている .p8 ファイルを選択します。
7. (オプション) キーにパスワードまたはパスフレーズが関連付けられている場合は、\[パスワード\] フィールドに入力して \[追加\] をクリックします。

これで、キーペア認証で保護されたワークブックとフローを Tableau Desktop または Tableau Prep Builder から自分のサイトに共有する準備ができました。

## 関連項目

- [Snowflake](https://help.tableau.com/current/pro/desktop/ja-jp/examples_snowflake.htm) - Snowflake への接続を設定し、データを取得して分析する方法を学習します。