---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 775189c91df190e65dbd89182c313417b9591bc7f745289d1ad4532c17915938
title: キャッシュ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.3/tuning-caching.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.3/tuning-caching
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ce41d26e42d97fc08ee9b14f5900b058292934bad4da7506dc056492c6d64685
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.3"
latest: false
---
# キャッシュ

キャッシュするタイミングや使用するキャッシュ戦略など、データの主要な側面を見極めることで、処理のパフォーマンスを高めることができます。

- データを呼び出す頻度は高いか? 結果が反復されることが多いか?
- データソースとキャッシュ情報の一貫性を維持できるか?  
    最低でもキャッシュが更新されるまでの間。

Mule Runtime Engine (Mule) では、Cache スコープや HTTP キャッシュ API ゲートウェイポリシーなど、カスタマイズ可能な戦略によってニーズに合わせたキャッシュ処理を実現できます。どちらの戦略も、処理負荷、特にリモートホストとのネットワークインタラクションを減らすことで、同じデータを頻繁に要求するアプリケーションに役立ちます。

Cache スコープは、デフォルトのメモリ内キャッシュがメモリリソースをすべてコンシュームしてしまうような本番環境に適しています。これを回避するには、慎重に定義されたストレージポリシーと有効期限ポリシーによるオブジェクトストアキャッシュ設定を使用します。

## [](#関連情報)関連情報

- [Cache スコープ](https://docs.mulesoft.com/jp/mule-runtime/4.3/cache-scope)
- [HTTP キャッシュ](https://docs.mulesoft.com/gateway/latest/policies-included-http-caching)