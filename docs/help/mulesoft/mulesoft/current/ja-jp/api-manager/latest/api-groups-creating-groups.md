---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 640b58a99e7ca47ed875d005c4f855a7ccaf5e3140f95f4baab16f5bec8460f4
title: API グループの作成と API インスタンスの追加
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-manager/latest/api-groups-creating-groups.md
canonical_url: https://docs.mulesoft.com/jp/api-manager/latest/api-groups-creating-groups
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 425f78aca7043d26d3f975480f5bd80168479f5dd49625fe5082ff1f3758225e
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
# API グループの作成と API インスタンスの追加

一連の API をパッケージ化するには、最初に API グループを作成してから、関連する API インスタンスをグループに追加します。API グループをコンシューマーが検出できるようにするには、それを Exchange にパブリッシュする必要があります。

次の情報を使用して、API グループを作成します。API グループの作成、そのグループの最初のバージョンの作成、最初のグループインスタンスの作成を行います。さらに、API インスタンスを API グループインスタンスに追加します。

API グループインスタンスを作成した環境 (本番環境、Sandbox など) に基づいて、API グループインスタンスに API インスタンスを追加できます。たとえば、本番環境で API グループインスタンスを作成した場合、本番環境からのみ API インスタンスを API グループインスタンスに追加できます。

次の手順を使用して API グループを作成します。

1. [API グループの作成](#create-api-groups)
    
    コンシューマーによって使用可能な API グループを作成する最初のステップは、API グループを作成することです。
2. [新しい API グループへの API インスタンスの追加](#adding-api-instances-to-groups)
    
    API グループを作成したら、最初にこのグループに API インスタンスを追加します。

## [](#タスクの前提条件)タスクの前提条件

開始する前に、以下が必要です。

- 組織またはビジネスグループ内に少なくとも 1 つの API インスタンス
    
    それがない場合、リスト内で必要な組織またはビジネスグループを見つけることができません。
- API グループを作成するための「API Group Administrator (API グループ管理者)」権限

## [](#create-api-groups)API グループの作成

組織レベルで API グループを作成します。

API グループを作成する手順は、次のとおりです。

1. **\[Anypoint Platform\]**​ > ​**\[API Manager\]**​ に移動します。
2. **\[API Groups (API グループ)\]**​ > ​**\[Create API Group (API グループを作成)\]**​ をクリックします。
3. **\[API Group name (API グループ名)\]**​ 項目で、作成する API グループの名前 (例: `Social Chatter`​) を指定します。
4. **\[API Group version (API グループバージョン)\]**​ 項目で、API グループのバージョン (例: `v1`​) を指定します。
5. 必要に応じて、​**\[API Group instance label (API グループインスタンス表示ラベル)\]**​ 項目で、API グループの表示ラベル (内部的に使用する場合の例: `Internal`​) を指定します。
6. **\[Continue (続行)\]**​ をクリックします。

**\[Creating a new group (新規グループの作成)\]**​ ページが表示されます。これで、API グループに ​[API インスタンスを追加](#adding-api-instances-to-groups)​する準備が整いました。

## [](#adding-api-instances-to-groups)API グループへの API インスタンスの追加

バンドルするグループに API インスタンスを追加するまで、API グループは機能しません。API インスタンスを API グループに追加する場合、以下を追加できます。

- 同じビジネスグループまたは組織に属する API インスタンスのみ
- API グループインスタンスと同じ環境種別に属する API インスタンスのみ
- 同じ ID プロバイダー (IdP) に属する API インスタンスのみ
    
    API グループインスタンスに IdP を混在させることはできません。

新しい API グループに新しい API インスタンスを追加する手順は、次のとおりです。

1. **\[Creating a new group (新規グループの作成)\]**​ ページで、​**\[Select environment (環境を選択)\]**​ ドロップダウンリストから環境を選択します。
2. **\[Select an API (API を選択)\]**​ リストから、追加する API インスタンスを選択します。
3. **\[Select a version / instance (バージョン/インスタンスを選択)\]**​ リストから、グループに追加する API インスタンスのバージョンを選択します。
4. API グループに追加の API インスタンスを含める場合、​**\[Add (追加)\]**​ をクリックして詳細を指定します。
5. API インスタンスと API グループが異なるビジネスグループに属している場合:
    
    1. **\[Add Organization (組織を追加)\]**​ をクリックします。
    2. API インスタンスを使用できる組織またはビジネスグループを選択し、​**\[Add (追加)\]**​ をクリックします。
    3. 追加する環境、API インスタンス、およびバージョンを選択します。
6. **\[Save (保存)\]**​ をクリックします。
    
    これで、API インスタンスが API グループに追加されます。

## [](#関連情報)関連情報

- [API グループ](https://docs.mulesoft.com/jp/api-manager/latest/api-groups-landing-page)
- [API グループの変更](https://docs.mulesoft.com/jp/api-manager/latest/api-groups-modifying-groups)
- [Exchange への API グループのパブリッシュ](https://docs.mulesoft.com/jp/api-manager/latest/api-groups-publishing-to-exchange)
- [API グループの非推奨化](https://docs.mulesoft.com/jp/api-manager/latest/api-groups-deprecating-groups)
- [API グループの削除](https://docs.mulesoft.com/jp/api-manager/latest/api-groups-deleting-groups)