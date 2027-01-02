---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 31c50514cc03d2a34b72112d26e7411607486c182b7d2272c0657044b985b744
title: キャッシュ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.4/tuning-caching.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.4/tuning-caching
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9b1c48ef8bdae05a0412a485a2c7d15d4f65950b9aa2e0108c727954ab7a1614
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.4"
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

- [Cache スコープ](https://docs.mulesoft.com/jp/mule-runtime/4.4/cache-scope)
- [HTTP キャッシュ](https://docs.mulesoft.com/gateway/latest/policies-included-http-caching)