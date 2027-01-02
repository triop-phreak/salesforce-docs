---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ddb9a32bda3aeb196bc18d9dccacd5219b3a5ce2c10f5fe2d8f999417fe3c75c
title: FTP Connector のバージョン 2.0 へのアップグレードおよび移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/ftp-connector/2.0/ftp-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/jp/ftp-connector/2.0/ftp-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cbd0ea83fbb823b80681bd786bb3092f88b091e7357264e8cb99c89e30d78dc5
description: MuleSoft Documentation Site
products:
  - FTP Connector
release: "2.0"
latest: true
---
# FTP Connector のバージョン 2.0 へのアップグレードおよび移行

FTP 用 Anypoint Connector (FTP Connector) をバージョン 2.x.x にアップグレードします。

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
<p>1.8.x</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.0.x</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#このリリースでの変更)このリリースでの変更

このリリースには、次の変更が含まれています。

- `mule-file-commons`​ モジュール連動関係が削除され、FTP Connector がスタンドアロンコネクタになりました。
- **List**​ 操作は、ファイルコンテンツではなくファイルパスを返すようになりました。
- ファイルコンテンツが読み取られなくなったため、​**List**​ 操作には ​**\[Time Between Size Check (サイズ確認の時間間隔)\]**​ 項目と ​**\[Time Between Size Check Unit (サイズ確認の時間間隔の単位)\]**​ 項目が含まれなくなりました。

## [](#要件)要件

アップグレードを実行する前に、次の要件を満たしていることを確認します。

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
</tbody>
</table>

## [](#アップグレード前提条件)アップグレード前提条件

アップグレードを実行する前に、以前のバージョンに復元する必要がある場合に備えて、ファイル、データ、および設定のバックアップを作成します。

## [](#アップグレード手順)アップグレード手順

以下の手順でアップグレードを実行します。

1. Anypoint Studio で、Mule プロジェクトを作成します。
2. **\[Mule Palette (Mule パレット)\]**​ で、​**\[Search in Exchange (Exchange 内を検索)\]**​ をクリックします。
3. **\[Add Dependencies to Project (連動関係をプロジェクトに追加)\]**​ で、検索項目に「​`ftp`​」と入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ で、​**\[FTP\]**​ を選択して ​**\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。
6. Mule プロジェクトの ​`pom.xml`​ ファイルで FTP Connector 連動関係のバージョンが 2.0 であることを確認します。

Studio はコネクタを自動的にアップグレードします。

## [](#アップグレード後の手順)アップグレード後の手順

コネクタの最新バージョンをインストールしたら、このバージョンのコネクタのエラーコードに関する軽微な変更に対処するようにエラー処理が更新されていることを確認します。

## [](#アップグレードを確認する)アップグレードを確認する

コネクタの最新バージョンをインストールしたら、次の手順に従ってアップグレードを確認します。

1. Studio の ​**\[Problems (問題)\]**​ または ​**\[Console (コンソール)\]**​ ビューでエラーがないことを確認します。
2. プロジェクトの ​`pom.xml`​ ファイルに問題がないことを確認します。
3. 接続をテストして、操作が機能することを確認します。

## [](#アップグレードの復元)アップグレードの復元

以前のバージョンの FTP Connector に戻す必要がある場合、プロジェクトの ​`pom.xml`​ ファイルの ​`mule-ftp-connector`​ 連動関係バージョンを前のバージョンに変更します。

Anypoint Studio でプロジェクトの ​`pom.xml`​ ファイルを更新する必要があります。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)