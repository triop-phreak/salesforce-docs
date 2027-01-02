---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6ee8df58d6c13faa41345d8be094bb95983a948dc0732164bfec449a94e69e60
title: HTTP 401 - 承認されていません
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/trusted_auth_trouble_401.md
canonical_url: https://help.tableau.com/current/server/ja-jp/trusted_auth_trouble_401.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 86e406d8bdf36825f62e666d8139df0d134cde0422f26377cfd3f4edd2e9ceca
description: Understand the HTTP 401 Not Authorized error in trusted authentication.
---
[メイン コンテンツに進む](#main-content)

# HTTP 401 - 承認されていません

**401- Not Authorized error** というエラーが表示される場合は、次のいずれかの理由が考えられます。 

- Active Directory で SSPI を使用するように Tableau Server を構成した可能性があります。Web サーバーで SSPI が使用されている場合、信頼できる認証を設定する必要はありません。ビューを埋め込むと、ユーザーは Tableau Server のライセンス ユーザーおよび Active Directory のメンバーであればアクセスできるようになります。詳細については、[tsm authentication sspi <commands>](https://help.tableau.com/current/server/ja-jp/cli_authentication_tsm.htm#TSMSspi)を参照してください。
    
    **注:** SSPI は、Tableau Server for Windows でのみ構成できます。
- または、Tableau Server を展開した後に **302 - リダイレクト エラー**が表示された場合、クライアントの URL を構成するために記述した信頼できるチケット コードが、2 部構成のチケット URL 形式を考慮して更新されていない可能性があります。詳細については、[Tableau Server からのチケットの取得](https://help.tableau.com/current/server/ja-jp/trusted_auth_webrequ.htm)を参照してください。