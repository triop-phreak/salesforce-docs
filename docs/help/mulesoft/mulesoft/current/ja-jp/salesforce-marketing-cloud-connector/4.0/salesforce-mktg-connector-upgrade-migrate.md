---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a5748b3166a29388b92ffb02f6edad55ffcae6ccb1c68cfa76f5f61da3764863
title: Salesforce Marketing Cloud Connector の 4.x へのアップグレードおよび移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/salesforce-marketing-cloud-connector/4.0/salesforce-mktg-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/jp/salesforce-marketing-cloud-connector/4.0/salesforce-mktg-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 66bd5676c418813c5c40bf0f35a31a5a6d9d56a25b04ce3eff7f5f1ffed42920
description: MuleSoft Documentation Site
products:
  - Salesforce Marketing Cloud Connector
release: "4.0"
latest: false
---
# Salesforce Marketing Cloud Connector の 4.x へのアップグレードおよび移行

Salesforce Marketing Cloud 用 Anypoint Connector (Salesforce Marketing Cloud Connector) をバージョン 4.x にアップグレードします。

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
<p>3.x</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.x</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#このリリースでの変更)このリリースでの変更

- コネクタは、​**Account Id (取引先 ID)**​ 項目を指定することで複数の子組織をサポートするようになりました。
- `SFDC-MARKETING-CLOUD:THROTTLED`​ エラーが削除されました。

## [](#アップグレード前提条件)アップグレード前提条件

アップグレードを実行する前に、次の作業を行う必要があります。

1. 以前のバージョンに復元する必要がある場合に備えて、ファイル、データ、設定のバックアップを作成します。
2. Salesforce Marketing Cloud Connector 4.x.x をインストールします。

## [](#アップグレード手順)アップグレード手順

Salesforce Marketing Cloud Connector 3.x.x から Salesforce Marketing Cloud Connector 4.x.x にアップグレードする手順は、次のとおりです。

1. Anypoint Studio で、Mule プロジェクトを作成します。
2. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[Search in Exchange (Exchange 内を検索)\]**​ をクリックします。
3. **\[Add Dependencies to Project (連動関係をプロジェクトに追加)\]**​ ウィンドウで、検索項目に「​`Salesforce Marketing Cloud`​」と入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ セクションで、​**\[Salesforce Marketing Cloud Connector\]**​ を選択し、​**\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。
6. `pom.xml`​ ファイルで ​`mule-sfdc-marketing-cloud-connector`​ 連動関係バージョンが ​`4.x.x`​ であることを確認します。ここで、最初の ​`x`​ はマイナーリリース番号であり、2 番目の ​`x`​ はパッチリリース番号です。

Studio はコネクタを自動的にアップグレードします。

## [](#アップグレードを確認する)アップグレードを確認する

コネクタの最新バージョンをインストールしたら、次の手順に従ってアップグレードを確認します。

1. Studio の ​**\[Problems (問題)\]**​ または ​**\[Console (コンソール)\]**​ ビューでエラーがないことを確認します。
2. プロジェクトの ​`pom.xml`​ ファイルをチェックして、問題がないことを確認します。
3. 接続をテストして、操作が機能することを確認します。

## [](#トラブルシューティング)トラブルシューティング

パラメーターやメタデータのキャッシュに問題がある場合は、Studio を再起動してください。

## [](#アップグレードの復元)アップグレードの復元

以前のバージョンの Salesforce Marketing Cloud Connector に戻す必要がある場合、プロジェクトの ​`pom.xml`​ ファイルの ​`mule-sfdc-marketing-cloud-connector`​ 連動関係バージョンを前のバージョン ​`4.x.x`​ に変更します。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)