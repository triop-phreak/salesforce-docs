---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8bd974c67281d7e8a7912bbfd198c5d6f10212a973467696f30198dffc110016
title: API インスタンスの設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/exchange/to-configure-api-settings.md
canonical_url: https://docs.mulesoft.com/jp/exchange/to-configure-api-settings
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 735562a580f8703252af6605b3c9a63ab662da0f71f93d82ef3fe904c866a42c
description: MuleSoft Documentation Site
products:
  - Exchange
latest: true
---
# API インスタンスの設定

Anypoint Exchange を使用して、API インスタンスが非公開 Exchange インスタンスまたは Exchange 公開ポータルで公開か非公開かを設定します。たとえば、API に関連付けられ、API Manager を使用して設定されたプロキシまたはポリシーの公開または非公開表示を設定します。

API Manager で Exchange から API を登録すると、その API のインスタンスがナビゲーションバーの \[API Instances (API インスタンス)\] リストに表示されます。

Exchange では、Anypoint Platform 以外の別の API 管理プログラムによって管理される API の API インスタンスも宣言されます。

各 API インスタンスの表示は非公開か公開のいずれかです。アセットがユーザーと共有されている場合、またはアクセス権を付与する Anypoint Platform 権限をユーザーが持っている場合、そのユーザーは非公開 API インスタンスを表示できます。Exchange 公開ポータルにアクセスするすべてのユーザーは、すべての公開 API インスタンスを表示できます。Exchange 公開ポータルのすべての API インスタンスは参照のみです。

非公開 Exchange インスタンスでは、アセット管理者は API インスタンスの表示を変更したり、インスタンスを追加、編集、削除したりするアクセス権を持っています。

REST API では、API 機能をテストするためのデータを使用したモッキングサービスが提供されます。モッキングサービスは常に公開です。

## [](#関連情報)関連情報

- [API へのコールのシミュレーション](https://docs.mulesoft.com/design-center/design-mocking-service)