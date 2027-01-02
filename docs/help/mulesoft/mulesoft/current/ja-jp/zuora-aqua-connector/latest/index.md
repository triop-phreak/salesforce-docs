---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cb0d38f2b6b9addbcb809ed139f62e614e727df95c2d0f8b641c815e5c25e194
title: Zuora AQuA Connector
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/zuora-aqua-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/jp/zuora-aqua-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3595db0647ac452553ded63844388caa6f37592357a7335f36b09b59a5ac0343
description: MuleSoft Documentation Site
products:
  - Zuora AQuA Connector
release: "1.0"
latest: true
---
# Zuora AQuA Connector

Zuora AQuA Connector v1.0.0

Zuora AQuA 用 Anypoint Connector (Zuora AQuA Connector) は、REST Connect 2.0 を使用して生成されるスマートコネクタです。Zuora AQuA Connector により、Zuora プラットフォームに接続して、Zuora AQuA API が提供するすべての機能を使用できます。機能の一例は次のとおりです。

- バッチクエリの作成
- ID によるバッチクエリジョブの削除
- ジョブ ID を使用した集計クエリの取得
- パートナープロジェクト ID によるバッチクエリジョブパートナープロジェクトの取得
- ファイル ID によるファイルの取得

Zuora AQuA API のメソッドおよびパラメーターについての詳細は、 [Zuora AQuA API のドキュメント](https://knowledgecenter.zuora.com/DC_Developers/AB_Aggregate_Query_API)​を参照してください。

## [](#コネクタについて)コネクタについて

Anypoint Connector とは、Salesforce、Zuora AQuA、ServiceNow、Twitter などの外部システムの API やリソースに接続できる Mule Runtime Engine (Mule) 拡張機能です。

## [](#始める前に)始める前に

Zuora AQuA Connector を使用するには、Zuora AQuA、Mule、Anypoint Connector、Anypoint Studio、Mule の概念、Mule フローの要素、グローバル要素に精通していることが必要です。

アプリケーションを作成する前に、Zuora AQuA の対象リソースおよび Anypoint Platform へのアクセス権を持っている必要があります。Anypoint Studio を使用して Mule アプリケーションを作成する方法を理解しておく必要があります。

### [](#互換性)互換性

<table class="tableblock frame-all grid-all fit-content">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">アプリケーション/サービス</th>
<th class="tableblock halign-left valign-top">バージョン</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Studio</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7.1.2 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Zuora</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">R249</p></td>
</tr>
</tbody>
</table>

## [](#次のステップ)次のステップ

このトピックを読み終えたら、​[Anypoint Studio](https://docs.mulesoft.com/jp/zuora-aqua-connector/latest/zuora-aqua-connector-studio)​ を使用してアプリケーションを作成する準備は完了です。

## [](#関連情報)関連情報

- [Anypoint Exchange の Zuora AQuA Connector](https://www.mulesoft.com/exchange/com.mulesoft.connectors/mule-zuora-aqua-connector/)
- [Zuora AQuA リリースノート](https://docs.mulesoft.com/jp/release-notes/connector/zuora-aqua-release-notes-mule-4)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
- [REST Connect Connector ジェネレーター](https://docs.mulesoft.com/jp/exchange/to-deploy-using-rest-connect)