---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: db1dbaefd37f7dea3eb716e612aadfd17862e21d56b24cd14e32f9efc2f2b355
title: Runtime Fabric の健全性詳細の表示
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/1.13/view-health.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/1.13/view-health
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2bf99bb4377ff480340d86f983acb4cbf21b4d8de48cbcba46c78bd28b788678
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "1.13"
latest: false
---
# Runtime Fabric の健全性詳細の表示

Anypoint Runtime Manager を使用して、Anypoint Runtime Fabric クラスターの健全性を表示できます。

## [](#健全性の詳細)健全性の詳細

Runtime Fabric バージョン 1.5 以降:

1. \[Runtime Manager\] に移動し、​**\[Runtime Fabric\]**​ を選択します。
2. Runtime Fabric クラスターの名前を選択して、管理ページを開きます。
3. **\[Health Details (健全性の詳細)\]**​ を選択します。
    
    **\[Health Details (健全性の詳細)\]**​ セクションには、Runtime Fabric クラスター設定が本番環境や開発環境の要件を満たしているか、あるいはどちらの要件も満たしていないかが表示されます。設定が本番環境と開発環境のどちらの最小要件も満たしていない場合は ​`Not supported`​ と表示されます。

VM/ベアメタルの Runtime Fabric を使用している場合、オペレーションセンターを使用して、パフォーマンスや Runtime Fabric クラスターの健全性に関する追加の情報を表示できます。詳細は、​[「オペレーションセンターを使用した Runtime Fabric の監視」](https://docs.mulesoft.com/jp/runtime-fabric/1.13/using-opscenter)​を参照してください。