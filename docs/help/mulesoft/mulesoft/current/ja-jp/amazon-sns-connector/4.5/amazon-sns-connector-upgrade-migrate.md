---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0eb480a9cc95c6808ec9114ddd0a8626a5a8bb7a3b584dbcb0902b3de3000cb9
title: Amazon SNS Connector のバージョン 4.5 へのアップグレードおよび移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amazon-sns-connector/4.5/amazon-sns-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/jp/amazon-sns-connector/4.5/amazon-sns-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fbe538ae1eb3878b6076a0b40f25045267600446e5e6a12786b0cf05111124e4
description: MuleSoft Documentation Site
products:
  - Amazon SNS Connector
release: "4.5"
latest: false
---
# Amazon SNS Connector のバージョン 4.5 へのアップグレードおよび移行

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
<p>4.3.1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.5.x</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#このリリースでの変更)このリリースでの変更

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
<td class="tableblock halign-left valign-top"><p class="tableblock">7.0 以降</p></td>
</tr>
</tbody>
</table>

パッチ更新の更新された互換性情報については、​[「Amazon SNS Connector リリースノート」](https://docs.mulesoft.com/jp/release-notes/connector/amazon-sns-connector-release-notes-mule-4)​を参照してください。

## [](#アップグレード前提条件)アップグレード前提条件

アップグレードを実行する前に、以前のバージョンに復元する必要がある場合に備えて、ファイル、データ、および設定のバックアップを作成します。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)