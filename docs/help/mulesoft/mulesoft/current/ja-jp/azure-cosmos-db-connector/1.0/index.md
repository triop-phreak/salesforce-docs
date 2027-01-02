---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f4788ea9c2d6483346a2f9510c3a3eb84eb76f1129889efcf1ab07a4e4b5fcb1
title: Azure Cosmos DB Connector 1.0
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/azure-cosmos-db-connector/1.0/index.md
canonical_url: https://docs.mulesoft.com/jp/azure-cosmos-db-connector/1.0/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8b16dd2b7c63abcdeed355a1e1c044e1f47f540baae7f202279e12eafdf51de5
description: MuleSoft Documentation Site
products:
  - Azure Cosmos DB Connector
release: "1.0"
latest: true
---
# Azure Cosmos DB Connector 1.0

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>可能な場合は、Equality の会社の値に一致するように、含めない用語を変更しました。顧客の実装に対する影響を回避するために、一部の用語は変更されていません。</p>
</div>
</td>
</tr>
</tbody></table>

Azure Cosmos DB 用 Anypoint Connector (Azure Cosmos DB Connector) により、基本的な Azure Cosmos DB 操作を使用して、Azure Cosmos DB システムでオブジェクトを作成したり、オブジェクトにアクセスしたりできるようになります。

互換性と修正された問題については、「Azure Cosmos DB Connector リリースノート」を参照してください。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Azure Cosmos DB API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio を使用した Mule アプリケーションの作成方法

アプリケーションを作成する前に、以下が必要です。

- Azure Cosmos DB の対象リソースにアクセスするためのログイン情報
- Anypoint Platform
- Anypoint Studio バージョン 7.3.5 以降

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

Azure Cosmos DB Connector の一般的なユースケースのいくつかを次に挙げます。

- ドキュメントのサポート
    
    - ドキュメントの作成または更新
    - ドキュメントの削除
    - 特定のドキュメントまたはすべてのドキュメントの取得
    - ドキュメントの置換
    - ドキュメントの照会
- ストアドプロシージャーのサポート
    
    - ストアドプロシージャーの作成
    - ストアドプロシージャーの削除
    - ストアドプロシージャーの実行
    - ストアドプロシージャーの取得 (リスト表示)
    - ストアドプロシージャーの置換
- 権限のサポート
    
    - 権限の作成
    - 権限の削除
    - 権限の取得
    - 権限のリスト
    - 権限の置換

## [](#接続種別)接続種別

Azure Cosmos DB 接続では、次の認証種別を使用します。

- キートークン認証
    
    フルアクセスキートークンを提供します。
- リソーストークン認証
    
    マスターキーへの直接アクセスを許可することなく、ユーザーのアカウントでリソースへの一時的な (1 ～ 5 時間の) 制限付きアクセスを提供します。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Azure Cosmos DB Connector リファレンス](https://docs.mulesoft.com/jp/azure-cosmos-db-connector/1.0/azure-cosmos-db-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)