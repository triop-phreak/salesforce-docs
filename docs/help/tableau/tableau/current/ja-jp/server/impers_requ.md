---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 188e6034d61a39b0ddc0991a37af26ac08c400736675c3d17ec79cb19471dc47
title: 擬装の要件
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/impers_requ.md
canonical_url: https://help.tableau.com/current/server/ja-jp/impers_requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf7e3e0ae61915a4297bfeeb93726cda20216e0bc57d90a940a6ec5fcba81979
description: Understand the requirements for using SQL Server impersonation in Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# 擬装の要件

この機能を使用するための要件は次のとおりです。

- **SQL Server へのライブ接続のみ:** 偽装は、SQL Server データベースのバージョン 2005 以降にライブ接続されているビューに対してのみ使用できます。
- **個別のデータベース アカウント:** ビューにアクセスする各ユーザーは、ビューの接続先である SQL Server データベースに明示的な個別のアカウントを持っている必要があります。Active Directory (AD) グループのメンバーは偽装できません。たとえば、Jane Smith が AD グループ「Sales (販売)」のメンバーであり、そのデータベース管理者が SQL Server データベースに AD グループ「Sales (販売)」を追加した場合、Jane を偽装することはできません。
- **認証資格情報と認証タイプの一致:** 各 Tableau ユーザー アカウントの認証資格情報およびその Tableau ユーザー認証タイプが、SQL Server データベースの認証資格情報および認証タイプと一致する必要があります。たとえば、Jane Smith の Tableau Server ユーザー アカウントが `MyCo\jsmith` である場合、SQL Server データベース上のユーザー名も `MyCo\jsmith` である必要があります。SQL Server は、Windows 統合認証を使用している必要があります。
- **SQL Server の前提条件:** SQL Server では、データ セキュリティを確保するビューであるデータ セキュリティ テーブルが必要であり、データベース ユーザーがそのビューを使用することを要求することをお勧めします。
- **SQL IMPERSONATE アカウント:** 上記のデータベース ユーザーに対する IMPERSONATE パーミッションを持つ SQL Server データベース アカウントが必要です。これは、sysadmin の役割を持つアカウント、または各ユーザー アカウントに対する IMPERSONATE パーミッションを与えられているアカウントのいずれかです ([EXECUTE AS に関する MSDN の記事](http://msdn.microsoft.com/ja-jp/library/ms181362.aspx)を参照)。SQL Server アカウントは、次のいずれかである必要があります。
    
    - Tableau Server 実行サービス アカウント。[実行サービス アカウントでの擬装](https://help.tableau.com/current/server/ja-jp/impers_runas.htm)を参照してください。
    - ワークブック パブリッシャーのアカウント。[埋め込み SQL 認証資格情報の擬装](https://help.tableau.com/current/server/ja-jp/impers_SQL.htm)を参照してください。