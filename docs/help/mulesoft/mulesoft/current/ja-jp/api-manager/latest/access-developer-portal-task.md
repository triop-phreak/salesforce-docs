---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 10181fa9248090dc1ed25de962e92c47717f4e849eb36a3c61b3021a7910eee9
title: アセットポータルおよび開発者ポータルへのアクセス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-manager/latest/access-developer-portal-task.md
canonical_url: https://docs.mulesoft.com/jp/api-manager/latest/access-developer-portal-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: aaef21132dc341e80c9196ab52e27bc83031b95bace94fab0fc2907670c27504
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
# アセットポータルおよび開発者ポータルへのアクセス

システム管理者は API のリソースとメソッドを表示し、Anypoint Exchange (Exchange) からの他の詳細 (パブリッシュ日、モッキングサービスなど) にアクセスできます。API はアセットポータル (非公開) または公開ポータルで表示できます。

## [](#アセットポータルへのアクセス)アセットポータルへのアクセス

アセットポータルにアクセスする前に、次のいずれかの条件を満たしていることを確認します。

- ポータルが組織の公開開発者ポータルにリストされている。
- ポータルは非公開であるが、ポータル閲覧者アクセス権がある。

アセットポータルにアクセスする手順は、次のとおりです。

1. **\[Anypoint Platform\]**​ > ​**\[API Manager\]**​ に移動します。
2. **\[API Administration (API 管理)\]**​ で、アクセスする API インスタンスの名前をクリックします。
3. **\[Actions (アクション)\]**​ をクリックして ​**\[View API in Exchange (Exchange で API を表示)\]**​ を選択します。
    
    選択したアセットのポータルが Exchange ウィンドウに表示されます。ポータルを共有して Anypoint Exchange で​[ポータルを公開](https://docs.mulesoft.com/jp/exchange/about-portals)​することもできます。

## [](#公開ポータルへのアクセス)公開ポータルへのアクセス

組織の公開ポータルにアクセスする手順は、次のとおりです。

1. **\[Exchange\]**​ > ​**\[Public portal (公開ポータル)\]**​ に移動します。
2. 開発者ポータルページから、アクセスするアセットを選択します。

## [](#関連情報)関連情報

- [Anypoint Platform 開発者ポータル](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/)