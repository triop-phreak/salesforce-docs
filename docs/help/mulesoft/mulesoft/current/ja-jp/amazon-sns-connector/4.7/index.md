---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b6d1bba728fe8eb0a4209eab77222c4e2f42573b5a0dea6264ab1fe7ede06bfd
title: Amazon SNS Connector 4.7 - はじめに
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amazon-sns-connector/4.7/index.md
canonical_url: https://docs.mulesoft.com/jp/amazon-sns-connector/4.7/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6edc68998c56fa05c7c49390fcaeba52003ecbf6f45ae1f56379daf2f41ce499
description: MuleSoft Documentation Site
products:
  - Amazon SNS Connector
release: "4.7"
latest: true
---
# Amazon SNS Connector 4.7 - はじめに

Amazon SNS 用 Anypoint Connector (Amazon SNS Connector) を使用すると、Amazon Simple Notification Service (Amazon SNS) API に接続できます。これにより、分散型 Web 対応アプリケーションをビルドできます。Mule アプリケーションは、Amazon SNS Connector を使用して、複数の配信プロトコルで簡単にリアルタイム通知メッセージを目的のサブスクライバーにプッシュできます。

リリースノート: [Amazon SNS Connector リリースノート](https://docs.mulesoft.com/jp/release-notes/connector/amazon-sns-connector-release-notes-mule-4)​ Exchange: [Anypoint Exchange の Amazon SNS Connector](https://anypoint.mulesoft.com/exchange/com.mulesoft.connectors/mule-amazon-sns-connector)

## [](#コネクタについて)コネクタについて

Anypoint Connector は、Salesforce、Amazon SNS、ServiceNow、Twitter などの外部システムの API やリソースに接続できる Mule Runtime Engine の拡張機能です。

## [](#始める前に)始める前に

アプリケーションを作成する前に、次の作業を行う必要があります。

- Amazon SNS の対象リソースおよび Anypoint Platform へのアクセス権を取得する。
- Anypoint Studio を使用した Mule アプリケーションの作成方法を理解する。
- AWS Identity and Access Management (IAM) のログイン情報を取得する。

### [](#互換性)互換性

Amazon SNS Connector は、以下と互換性があります。

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">アプリケーション/サービス</th>
<th class="tableblock halign-left valign-top">バージョン</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule Runtime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.1.x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AWS SDK for Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1.11.969</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1.8.0_x</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Studio</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>7.0 以上</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#次のステップ)次のステップ

前提条件を満たしたら、​[Anypoint Studio](https://docs.mulesoft.com/jp/amazon-sns-connector/4.7/amazon-sns-connector-studio)​ でアプリケーションを作成できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)