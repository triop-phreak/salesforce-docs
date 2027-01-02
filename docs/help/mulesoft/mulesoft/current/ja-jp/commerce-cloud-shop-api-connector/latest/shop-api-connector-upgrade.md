---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3abead0f7bcdcd3fa339791ba6fb2df7064a3ff50ef7488a78cb2fcfb1a3c7ed
title: Commerce Cloud B2C Shop Connector のバージョン 2.1 へのアップグレードおよび移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/commerce-cloud-shop-api-connector/latest/shop-api-connector-upgrade.md
canonical_url: https://docs.mulesoft.com/jp/commerce-cloud-shop-api-connector/latest/shop-api-connector-upgrade
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 237f50d6adc9b51b2feea9d0a409cc6df2dd93503015ad221de636c184ae11b4
description: MuleSoft Documentation Site
products:
  - Salesforce Commerce Cloud B2C Shop API Connector
release: "2.1"
latest: true
---
# Commerce Cloud B2C Shop Connector のバージョン 2.1 へのアップグレードおよび移行

Salesforce Commerce Cloud B2C Shop API 用 Anypoint Connector (B2C Shop Connector) をアップグレードして、Shopper Customer API バージョン 0.0.24 で提供される機能を利用します。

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
<p>1.x.x</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.x.x</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#このリリースでの変更)このリリースでの変更

- 最新の Salesforce Commerce B2C Shop API でコネクタが更新されています。
- 以前のバージョンのコネクタで機能しなかった Shopper Customer エンドポイントが修正されています。

## [](#アップグレード前提条件)アップグレード前提条件

アップグレードを実行する前に、復元する必要がある場合に備えて、ファイル、データ、および設定のバックアップを作成する必要があります。

## [](#アップグレード手順)アップグレード手順

以下の手順でアップグレードを実行します。

1. Anypoint Studio で、Mule プロジェクトを作成します。
2. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[Search in Exchange (Exchange 内を検索)\]**​ をクリックします。
3. **\[Add Dependencies to Project (連動関係をプロジェクトに追加)\]**​ で、検索項目に「​`commerce cloud b2c shop`​」と入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ で、​**\[<コネクタ>\]**​ を選択して ​**\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。
6. Mule プロジェクトの ​`pom.xml`​ ファイルで <コネクタ> 連動関係バージョンが <最新バージョン> であることを確認します。

Studio はコネクタを自動的にアップグレードします。

### [](#アップグレードを確認する)アップグレードを確認する

コネクタの最新バージョンをインストールしたら、次の手順に従ってアップグレードを確認します。

1. Studio の ​**\[Problems (問題)\]**​ または ​**\[Console (コンソール)\]**​ ビューでエラーがないことを確認します。
2. プロジェクトの ​`pom.xml`​ ファイルに問題がないことを確認します。
3. 接続をテストして、操作が機能することを確認します。

## [](#トラブルシューティング)トラブルシューティング

アップグレード時に一般的な既知の問題やエラーが発生する場合、トラブルシューティングのヒントを提供します。

### [](#アップグレードの復元)アップグレードの復元

以前のバージョンの B2C Shop Connector に戻す必要がある場合、プロジェクトの ​`pom.xml`​ ファイルの ​`connector-name-dependency`​ 連動関係バージョンを前のバージョンに変更します。

Anypoint Studio でプロジェクトの ​`pom.xml`​ ファイルを更新する必要があります。