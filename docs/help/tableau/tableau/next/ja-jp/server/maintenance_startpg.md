---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 00778a158f3ddc77b8ab74595552c9b8ee56fd0dd53088396626b7fe03f51c7c
title: すべてのユーザーの既定のスタート ページの設定
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/maintenance_startpg.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/maintenance_startpg.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 454b81d9d3d6ffa191684e7ca2ef9d2de84bd67643eda6a7ec6bc608779b1273
description: Set the default start page for all users on a Tableau Cloud site.
---
[メイン コンテンツに進む](#main-content)

# すべてのユーザーの既定のスタート ページの設定

新しい展開でユーザーが Tableau Server Web 作成環境にサインインすると、役割ベースのウェルカム バナーが表示される \[ホーム\] 画面に移動します。\[ホーム\] には、最近のビュー、お気に入り、サイトで最も表示されたコンテンツも表示されます。サーバー管理者はユーザーの既定ランディング ページをサーバーおよびサイト レベルで変更できます。たとえば、すべてのワークブックを表示でき、ユーザーがサインインすると、アクセス権のあるワークブックが表示されます。

### すべてのユーザーの既定のスタート ページを設定するには

1. ユーザーがサイトにサインインする際に、既定ページとしたいページやフィルターされたビューを表示します。
2. ページの右上エリアにあるプロフィール アイコンを選択します。
3. 次のユーザーの既定のスタート ページを設定するには:
    
    - サイト上のすべてのユーザー: \[スタート ページとして設定\]、\[このサイトのユーザー用\] を順にクリックします。
    - サーバー上のすべてのユーザー: \[スタート ページとして設定\]、\[すべてのサーバー ユーザー用\] を順にクリックします。
    
    ![すべてのサーバー ユーザーのスタート ページを設定するメニュー。](/tableau/next/ja-jp/server/ja-jp/Img/maintenance_set_defaultpg.png)

## ユーザーが設定したスタート ページと階層

ユーザーはプロフィール アイコンから独自のスタート ページを設定し、アカウント設定でスタート ページをリセットすることができます ([「プロファイルおよびアカウント設定へのアクセス」](https://help.tableau.com/current/pro/desktop/ja-jp/help.htm#useracct.htm)を参照)。

ユーザーが独自のスタート ページを設定する場合、サーバー管理者によって設定されたスタート ページは上書きされます。次回ユーザーがサインインするときに、設定したスタート ページにランディングします。サーバー管理者がサーバーとサイトの両方にスタート ページを設定する場合、ユーザーには既定で自分で設定したスタート ページ、次にサイトのスタート ページ、次にサーバーのスタート ページが表示されます。ユーザーも管理者もスタート ページを設定していない場合、ユーザーには既定でホームが表示されます。