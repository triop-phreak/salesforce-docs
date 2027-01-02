---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e771cd534081be4e9784b6af4c0e9418fff96596b9623f80d344413b1670222b
title: 登録済みクライアントアプリケーションのクライアントログイン情報の取得
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-manager/latest/access-client-app-id-task.md
canonical_url: https://docs.mulesoft.com/jp/api-manager/latest/access-client-app-id-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f628a21885961769a824dbf9ec64583a2cee79d96675363337b78c8b0413290a
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
# 登録済みクライアントアプリケーションのクライアントログイン情報の取得

[登録済みクライアントアプリケーション](https://docs.mulesoft.com/jp/exchange/to-request-access)​のオーナーは、アプリケーションと API の間でコントラクトを作成した後で API にアクセスするときに、クライアント ID とクライアントシークレットの提供が求められる場合があります。

クライアント ID とクライアントシークレットログイン情報の提供は、その API に適用されるポリシーに基づいて要求されます。たとえば、API オーナーがクライアント ID 適用ポリシーを適用している場合は、アプリケーションのクライアント ID と、必要に応じて API にアクセスするためのクライアントシークレットを提供する必要があります。

ログイン情報にアクセスするには、ルート組織のシステム管理者権限があるか、クライアントアプリケーションのオーナーである必要があります。

クライアントアプリケーションのログイン情報を取得する手順は、次のとおりです。

1. **\[Anypoint Platform\]**​ > ​**\[API Manager\]**​ に移動します。
2. **\[Client Applications (クライアントアプリケーション)\]**​ をクリックします。
3. 詳細ペインから、クライアントのログイン情報を確認するアプリケーションをクリックします。
    
    ウィンドウに、選択したアプリケーションのクライアント ID とクライアントシークレットのログイン情報が表示されます。
4. または、登録済みクライアントアプリケーションのクライアント ID のみを取得する必要がある場合は、適切なバージョンの API を選択し、​**\[Contracts (コントラクト)\]**​ をクリックします。
    
    アプリケーションオーナーは、API Manager へのアクセス権を持っていない場合には Exchange で​[アプリケーションログイン情報](https://docs.mulesoft.com/jp/exchange/about-my-applications)​を表示できます。
5. 詳細を表示するには、特定の API コントラクトをクリックします。

## [](#関連情報)関連情報

- [クライアントアプリケーションの登録](https://docs.mulesoft.com/jp/exchange/to-request-access) [https://docs.mulesoft.com/exchange/about-my-applications](https://docs.mulesoft.com/exchange/about-my-applications)