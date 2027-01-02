---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9218924cc02efa484d27f228dd524d741c75437f31497d83472195149217391c
title: API コントラクトの取り消しと削除
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-manager/latest/remove-client-app-latest-task.md
canonical_url: https://docs.mulesoft.com/jp/api-manager/latest/remove-client-app-latest-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 98688c754892035dacb414e555ac490dbb4b1982025eaa496d51c913b17f26e1
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
# API コントラクトの取り消しと削除

ルート組織のシステム管理者は、アプリケーションによる API へのアクセスを可能にしているコントラクトを取り消したり削除したりできます。コントラクトを取り消した場合は、いつでも復元できます。

コントラクトを削除すると、承認済みのコントラクトが Anypoint Exchange から削除されます。コントラクトを取り消すと、クライアントアプリケーションは API にアクセスできなくなります。コントラクトを取り消した場合は、いつでも復元したり削除したりできます。コントラクトを削除するには、先に取り消す必要があります。

アプリケーションのコントラクトを削除するには、次の手順を実行します。

1. **\[Anypoint Platform\]**​ > ​**\[API Manager\]**​ に移動します。
2. **\[API Administration (API 管理)\]**​ で、アクセスを取り消す API インスタンスの名前をクリックします。
3. `<api version>:<api instance or label>`​ のリンクをクリックします (例: `v1:16046365`​)。
4. **\[Contracts (コントラクト)\]**​ をクリックします。
5. アクセスを取り消すアプリケーションの ​**\[Revoke (取り消し)\]**​ をクリックします。
    
    **\[Restore (復元)\]**​ オプションと ​**\[Delete (削除)\]**​ オプションが表示されます。
6. コントラクトを削除するには、​**\[削除\]**​ をクリックします。

## [](#関連情報)関連情報

- [Exchange からの API インスタンスへのアクセス権の要求](https://docs.mulesoft.com/jp/exchange/to-request-access)
- [API インスタンスコントラクトの削除](#)
- [クライアントアプリケーションのクライアント ID とクライアントシークレットログイン情報の取得](https://docs.mulesoft.com/jp/api-manager/latest/access-client-app-id-task)