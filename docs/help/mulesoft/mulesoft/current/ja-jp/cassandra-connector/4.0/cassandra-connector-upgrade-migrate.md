---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bbad6049e9f15835a7c1984a118e0291c11de16ba86aa4f88b303646fbd71745
title: Cassandra Connector のバージョン 4.x へのアップグレードおよび移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cassandra-connector/4.0/cassandra-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/jp/cassandra-connector/4.0/cassandra-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1dba9982f4bd45a5e98e6f4453d7570df1d0c4476446374f1c602938c97d5190
description: MuleSoft Documentation Site
products:
  - Apache Cassandra Connector
release: "4.0"
latest: false
---
# Cassandra Connector のバージョン 4.x へのアップグレードおよび移行

Cassandra Connector をバージョン 4.x にアップグレードして相互 TLS 認証を使用します。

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

## [](#このリリースの新機能)このリリースの新機能

このリリースでは、相互 TLS 認証がサポートされます。

## [](#このリリースでの変更)このリリースでの変更

このリリースには、次の変更が含まれています。

- 設定から ​**\[SSL\]**​ 項目を削除し、​**\[TLS\]**​ に置換
- エラー処理とエラー種別をリファクタリング

## [](#アップグレード前提条件)アップグレード前提条件

アップグレードを実行する前に、復元する必要がある場合に備えて、ファイル、データ、および設定のバックアップを作成します。

## [](#アップグレード手順)アップグレード手順

以下の手順でアップグレードを実行します。

1. Anypoint Studio で、Mule プロジェクトを作成します。
2. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[Search in Exchange (Exchange 内を検索)\]**​ をクリックします。
3. **\[Add Dependencies to Project (連動関係をプロジェクトに追加)\]**​ で、検索項目に「​`cassandra`​」と入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ で、​**\[Cassandra\]**​ を選択して ​**\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。
6. Mule プロジェクトの ​`pom.xml`​ ファイルで Cassandra Connector 連動関係のバージョンが ​`<4.0.0>`​ であることを確認します。

Studio はコネクタを自動的にアップグレードします。

### [](#アップグレードを確認する)アップグレードを確認する

コネクタの最新バージョンをインストールしたら、次の手順に従ってアップグレードを確認します。

1. Studio の ​**\[Problems (問題)\]**​ または ​**\[Console (コンソール)\]**​ ビューでエラーがないことを確認します。
2. プロジェクトの ​`pom.xml`​ ファイルに問題がないことを確認します。
3. 接続をテストして、操作が機能することを確認します。

## [](#アップグレードの復元)アップグレードの復元

以前のバージョンの Cassandra Connector に戻す必要がある場合、プロジェクトの ​`pom.xml`​ ファイルの ​`cassandra-connector`​ 連動関係バージョンを前のバージョンに変更します。

Anypoint Studio でプロジェクトの ​`pom.xml`​ ファイルを更新する必要があります。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)