---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3bb21f903d291693ba6da4f8610f491acb538c1a3dc1aec2c430ec82b6f4490d
title: Amazon SNS Connector のバージョン 4.7 へのアップグレードおよび移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amazon-sns-connector/4.7/amazon-sns-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/jp/amazon-sns-connector/4.7/amazon-sns-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 402cff6ee62058d14999251aea0478d6416af9ee7c9496afaa02e512b0cdce93
description: MuleSoft Documentation Site
products:
  - Amazon SNS Connector
release: "4.7"
latest: true
---
# Amazon SNS Connector のバージョン 4.7 へのアップグレードおよび移行

## [](#サポートされているアップグレードパス)サポートされているアップグレードパス

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">開始バージョン</th>
<th class="tableblock halign-left valign-top">終了バージョン</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.6.x</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.7.x</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#変更)変更

### [](#4-7)4.7

- FIFO トピックのサポートが追加されました。これにより、Amazon SQS FIFO キューを使用したメッセージの厳密な順序とメッセージの重複排除が提供されます。

### [](#4-6)4.6

- 新しい通知オプションが追加されました。​**\[Phone number (電話番号)\]**​ パラメーターを使用して、指定した電話番号にテキストメッセージを送信します。このオプションは、既存の通知オプションである ​**\[Target Arn (対象 ARN)\]**​ と ​**\[Topic Arn (トピック ARN)\]**​ に加えて提供されます。

### [](#4-5)4.5

- TLS、カスタム SNS、および STS エンドポイントの設定機能を追加。
- `aws-java-sdk`​ を 1.11.611 から 1.11.969 にアップグレード。
- `aws-connector-commons`​ を 2.0.0 から 2.3.0 にアップグレード。

## [](#要件)要件

アップグレードを実行する前に、システムが次の要件を満たしていることを確認します。

<table class="tableblock frame-all grid-all fit-content spread">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon Java SDK for RDS</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.11.969</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Java</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.8.0_x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Studio</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7.1 以降</p></td>
</tr>
</tbody>
</table>

パッチ更新の更新された互換性情報については、​[「Amazon SNS Connector リリースノート」](https://docs.mulesoft.com/jp/release-notes/connector/amazon-sns-connector-release-notes-mule-4)​を参照してください。

## [](#アップグレード前提条件)アップグレード前提条件

アップグレードを実行する前に、以前のバージョンに復元する必要がある場合に備えて、ファイル、データ、および設定のバックアップを作成します。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)