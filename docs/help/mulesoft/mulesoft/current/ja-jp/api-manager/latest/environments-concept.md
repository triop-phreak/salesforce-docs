---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 82f1cf8295a44b82e781d2dbb1f2475c132c7e10799d9b7e103386aaef30c972
title: 環境の概念の確認
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-manager/latest/environments-concept.md
canonical_url: https://docs.mulesoft.com/jp/api-manager/latest/environments-concept
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 696b4a363759d8260ff8b0b022b76ec8bf42bf01f3fd141a5396c2be1f2068f1
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
# 環境の概念の確認

Anypoint Platform の戦略コンポーネントの環境がサポートされるようになり、バージョン名を作成して環境を反映させる必要がなくなりました。システム管理者は、環境ごとに権限を付与します。環境アクセス権限を付与されたユーザーは、特定の環境内の操作にフルアクセスできます。

![環境 Sandbox が選択された 「API Manager」 の 「API Administration (API 管理)」。](/mulesoft/current/ja-jp/api-manager/latest/_images/environment3.png)

API Manager 環境管理者は、API Manager 内のアクションにのみ関連します。「API Manager 環境管理」権限では、次の操作を実行できます。

- 自分の API を作成および変更したり、他のユーザーが作成した API を変更したりする
- ポリシーを適用する
- SLA を定義する
- アラートを作成する

組織のシステム管理者は、以下のリンクされたトピックの説明に従って権限をユーザーに付与します。

API Manager に移動すると、デフォルト環境の名前が記載された環境コントロールが表示されます。この例のデフォルト環境は、Sandbox です。

![環境 Sandbox が選択された 「API Manager」 の 「API Administration (API 管理)」。](/mulesoft/current/ja-jp/api-manager/latest/_images/environment3.png)

環境コントロールをクリックすると、本番環境と Sandbox 環境のリストが表示されます。

Autodiscovery を介して Mule Runtime を API Manager に接続するには、次のいずれかのログイン情報のペアを指定する必要があります。

- 環境のクライアント ID とクライアントシークレット
- API を登録した組織のクライアント ID とクライアントシークレット
- API を登録した組織の親のクライアント ID とクライアントシークレット。
    
    たとえば、親ビジネスグループ (BG) として ABC 社、その親の子として ABC-BG1 および ABC-BG2 があるとします。ABC のログイン情報を使用して、ABC-BG1 API を追跡できます。
    
    - ABC
        
        - ABC-BG1
        - ABC-BG2

## [](#未分類の-api-および権限の概念の確認)未分類の API および権限の概念の確認

以前のバージョンの API Manager から API Manager 2.x に API をアップグレードすると、API が未分類の環境に含まれる可能性があります。環境に関連付けていない他の API (Design Center で作成した API、Exchange にパブリッシュした API、Exchange から管理するようにセットアップした API など) も、API Manager で未分類として表示されます。API を管理するには、API を分類する必要があります。API を分類するまで、以前のリリースのユーザー権限がすべての操作に適用されます。分類後、ユーザーに付与する環境ごとの権限が適用されます。

## [](#関連情報)関連情報

- [環境](https://docs.mulesoft.com/jp/access-management/environments)
- [API Manager における環境への API インスタンスの分類](https://docs.mulesoft.com/jp/api-manager/latest/classify-api-task)
- [環境にアクセスするための権限の付与](https://docs.mulesoft.com/jp/api-manager/latest/environment-permission-task)
- [API ゲートウェイの API 自動検出の概念の確認](https://docs.mulesoft.com/jp/mule-gateway/mule-gateway-autodiscovery-overview)
- [Mule 4 アプリケーションでの Mule ゲートウェイの API 自動検出の設定](https://docs.mulesoft.com/jp/mule-gateway/mule-gateway-config-autodiscovery-mule4)
- [Mule 3 アプリケーションでの Mule ゲートウェイの API 自動検出の設定](https://docs.mulesoft.com/jp/mule-gateway/mule-gateway-config-autodiscovery-mule3)