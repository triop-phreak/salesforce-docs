---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9e4f40f40c6f91fe9d453d1aa98c8508fcc439c27150db50a74c20478030538e
title: HTTP 401 - 承認されていません
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/trusted_auth_trouble_401.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/trusted_auth_trouble_401.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 53614a2e6b546ea7a4954d29f2d77e30e949fc0092a8a2a5f544d707986f2d5d
description: Understand the HTTP 401 Not Authorized error in trusted authentication.
---
[メイン コンテンツに進む](#main-content)

# HTTP 401 - 承認されていません

**401- Not Authorized error** というエラーが表示される場合は、次のいずれかの理由が考えられます。 

- Active Directory で SSPI を使用するように Tableau Server を構成した可能性があります。Web サーバーで SSPI が使用されている場合、信頼できる認証を設定する必要はありません。ビューを埋め込むと、ユーザーは Tableau Server のライセンス ユーザーおよび Active Directory のメンバーであればアクセスできるようになります。詳細については、[tsm authentication sspi <commands>](https://help.tableau.com/v0.0/server/ja-jp/cli_authentication_tsm.htm#TSMSspi)を参照してください。
    
    **注:** SSPI は、Tableau Server for Windows でのみ構成できます。
- または、Tableau Server を展開した後に **302 - リダイレクト エラー**が表示された場合、クライアントの URL を構成するために記述した信頼できるチケット コードが、2 部構成のチケット URL 形式を考慮して更新されていない可能性があります。詳細については、[Tableau Server からのチケットの取得](https://help.tableau.com/v0.0/server/ja-jp/trusted_auth_webrequ.htm)を参照してください。