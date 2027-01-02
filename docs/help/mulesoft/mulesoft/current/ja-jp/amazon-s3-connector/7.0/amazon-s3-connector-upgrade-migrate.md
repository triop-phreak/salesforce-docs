---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 34f9132983b1821d9b9bcdf8ce9d4809457711b3dcb416e3353d7b327e4def9b
title: Amazon S3 Connector のバージョン 7.x へのアップグレードおよび移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amazon-s3-connector/7.0/amazon-s3-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/jp/amazon-s3-connector/7.0/amazon-s3-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a0d444ed0cd2b0363b738cf77462d83fffc994c6002e16b47d035ab18953d5d1
description: MuleSoft Documentation Site
products:
  - Amazon S3 Connector
release: "7.0"
latest: false
---
# Amazon S3 Connector のバージョン 7.x へのアップグレードおよび移行

Amazon S3 用 Anypoint Connector (Amazon S3 Connector) をバージョン 7.x にアップグレードします。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">6.x</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7.x</p></td>
</tr>
</tbody>
</table>

## [](#このリリースでの変更)このリリースでの変更

- AWS SDK がバージョン 2.28.28 にアップグレードされました。

## [](#要件)要件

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AWS SDK for Java</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.28.28</p></td>
</tr>
</tbody>
</table>

## [](#アップグレード前提条件)アップグレード前提条件

アップグレードを実行する前に、以前のバージョンに復元する必要がある場合に備えて、ファイル、データ、および設定のバックアップを作成します。

## [](#アップグレード手順)アップグレード手順

次の手順に従って、バージョン 7.x へのアップグレードを実行します。

1. Anypoint Studio で、Mule プロジェクトを作成します。
2. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[Search in Exchange (Exchange 内を検索)\]**​ をクリックします。
3. **\[Add Dependencies to Project (連動関係をプロジェクトに追加)\]**​ で、検索項目に「​`amazon s3`​」と入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ で、​**\[Amazon S3\]**​ を選択して ​**\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。
6. Mule プロジェクトの ​`pom.xml`​ ファイルで Amazon S3 連動関係のバージョンが 7.x であることを確認します。

Studio はコネクタを自動的にアップグレードします。

## [](#アップグレード後の手順)アップグレード後の手順

コネクタの最新バージョンをインストールしたら、このバージョンのコネクタのエラーコードに関する軽微な変更に対処するようにエラー処理が更新されていることを確認します。

## [](#アップグレードを確認する)アップグレードを確認する

コネクタの最新バージョンをインストールしたら、次の手順に従ってアップグレードを確認します。

1. Studio の ​**\[Problems (問題)\]**​ または ​**\[Console (コンソール)\]**​ ビューでエラーがないことを確認します。
2. プロジェクトの ​`pom.xml`​ ファイルに問題がないことを確認します。
3. 接続をテストして、操作が機能することを確認します。

## [](#アップグレードの復元)アップグレードの復元

以前のバージョンの Amazon S3 に戻す必要がある場合、プロジェクトの ​`pom.xml`​ ファイルの ​`mule-amazon-s3`​ 連動関係バージョンを以前のバージョンに変更します。

Anypoint Studio でプロジェクトの ​`pom.xml`​ ファイルを更新する必要があります。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)