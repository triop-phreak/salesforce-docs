---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e2142490ecd44a6589dd2415b4cdd82d67d7537a255c896b2f4598ab96483b93
title: Amazon SNS Connector 4.5 - はじめに
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amazon-sns-connector/4.5/index.md
canonical_url: https://docs.mulesoft.com/jp/amazon-sns-connector/4.5/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 74d684b120d7c9eeac19dfa1f3dbf29a8008ba392477493c240dd881f5566e46
description: MuleSoft Documentation Site
products:
  - Amazon SNS Connector
release: "4.5"
latest: false
---
# Amazon SNS Connector 4.5 - はじめに

Amazon SNS Connector v4.5

Amazon SNS 用 Anypoint Connector (Amazon SNS Connector) を使用すると、Amazon Simple Notification Service (Amazon SNS) API に接続できます。これにより、分散型 Web 対応アプリケーションをビルドできます。Mule アプリケーションは、Amazon SNS Connector を使用して、複数の配信プロトコルで簡単にリアルタイム通知メッセージを目的のサブスクライバーにプッシュできます。

リリースノート: [Amazon SNS Connector リリースノート](https://docs.mulesoft.com/jp/release-notes/connector/amazon-sns-connector-release-notes-mule-4)​ Exchange: [Anypoint Exchange の Amazon SNS Connector](https://anypoint.mulesoft.com/exchange/com.mulesoft.connectors/mule-amazon-sns-connector)

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">このコネクタでは、FIFO キューは使用できません。標準キューへのパブリッシュのみが可能です。</td></tr></tbody></table>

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

## [](#対象者)対象者

- 初心者ユーザー
    
    Mule アプリケーションを作成するには、​[「Studio 設定」](https://docs.mulesoft.com/jp/amazon-sns-connector/4.5/amazon-sns-connector-studio)​を参照してください。AWS Identity and Access Management (IAM) ユーザーが Amazon SNS Connector を使用するために必要な権限を確認するには、​[「追加設定情報」](https://docs.mulesoft.com/jp/amazon-sns-connector/4.5/amazon-sns-connector-config-topics)​を参照してください。
    
    [「例」](https://docs.mulesoft.com/jp/amazon-sns-connector/4.5/amazon-sns-connector-examples)​トピックには、このコネクタを使用するための 1 つ以上のユースケースがあります。
- パワーユーザー
    
    [「XML と Maven のサポート」](https://docs.mulesoft.com/jp/amazon-sns-connector/4.5/amazon-sns-connector-xml-maven)​、​[「追加設定情報」](https://docs.mulesoft.com/jp/amazon-sns-connector/4.5/amazon-sns-connector-config-topics)​、および​[「例」](https://docs.mulesoft.com/jp/amazon-sns-connector/4.5/amazon-sns-connector-examples)​トピックを参照してください。

## [](#次のステップ)次のステップ

前提条件を満たしたら、​[Anypoint Studio](https://docs.mulesoft.com/jp/amazon-sns-connector/4.5/amazon-sns-connector-studio)​ でアプリケーションを作成できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)