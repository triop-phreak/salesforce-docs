---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 46c533daacfb218e4fa55953847a41019e8839910896be95627cdd91aff9ff1c
title: Amazon S3 - アップグレードおよび移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amazon-s3-connector/5.6/amazon-s3-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/jp/amazon-s3-connector/5.6/amazon-s3-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: beeb832abf1b5eef17378e342cf37873e8445db02199117eb29698c021056472
description: MuleSoft Documentation Site
products:
  - Amazon S3 Connector
release: "5.6"
latest: false
---
# Amazon S3 - アップグレードおよび移行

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
<td class="tableblock halign-left valign-top"><p class="tableblock">5.4.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">5.5.0</p></td>
</tr>
</tbody>
</table>

## [](#このリリースでの変更)このリリースでの変更

- AWS の一時的なログイン情報の使用をサポートするため、\[Session Token (セッショントークン)\] 項目をコネクタ設定に追加。
- `aws-connector-commons`​ を 2.1.1 から 2.2.0 にアップグレード。

### [](#要件)要件

アップグレードを実行する前に、システムが次の互換性要件を満たしていることを確認します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">AWS SDK for Java</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.11.649</p></td>
</tr>
</tbody>
</table>

## [](#アップグレード前提条件)アップグレード前提条件

アップグレードを実行する前に、以前のバージョンに復元する必要がある場合に備えて、ファイル、データ、および設定のバックアップを作成します。

## [](#アップグレード手順)アップグレード手順

次の手順に従って、バージョン 5.5.0 へのアップグレードを実行します。

- 現在のバージョンをダウンロードする。
- データをインポートする。
- 設定を更新する。

## [](#関連情報)関連情報

[MuleSoft ヘルプセンター](https://help.mulesoft.com)