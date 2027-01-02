---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8b0b72752905d060880f1f91cfec656f3aff90a68b34e3117cdfcfd6f38527fc
title: Slack Connector のバージョン 2.x へのアップグレードおよび移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/slack-connector/latest/slack-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/jp/slack-connector/latest/slack-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 20574710af02811d12b54cbb3c090fd1d066310c54cc9b2f9a3c79393b0cbca7
description: MuleSoft Documentation Site
products:
  - Slack Connector
release: "2.0"
latest: true
---
# Slack Connector のバージョン 2.x へのアップグレードおよび移行

Slack 用 Anypoint Connector (Slack Connector) をバージョン 2.x にアップグレードします。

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
<p>1.0</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.x</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#このリリースでの変更)このリリースでの変更

このリリースには、次の変更が含まれています。

- このコネクタには ​**Upload File**​ 操作がなくなりました。これは、Slack の ​`files.upload`​ API メソッドが非推奨になったためです。詳細は、 [Slack API ドキュメント](https://api.slack.com/methods/files.upload)​を参照してください。
- ファイルをアップロードするために、このコネクタには新しい ​**Get upload url**​ 操作と ​**Complete Upload External**​ 操作が含まれるようになりました。
    
    これらの操作についての詳細は、​[「Get Upload URL」](https://docs.mulesoft.com/jp/slack-connector/latest/slack-connector-reference#GetFilesUploadUrl)​と​[「Complete Upload External」](https://docs.mulesoft.com/jp/slack-connector/latest/slack-connector-reference#CreateFilesCompleteuploadExternal)​を参照してください。
    
    これらの操作の使用方法の例は、​[「Slack チャンネルへのファイルのアップロード (ファイルパスを使用)」](https://docs.mulesoft.com/jp/slack-connector/latest/slack-connector-examples#upload-file-to-channel)​と​[「Slack チャンネルへのファイルテキストコンテンツのアップロード」](https://docs.mulesoft.com/jp/slack-connector/latest/slack-connector-examples#upload-file-text-content-to-channel)​を参照してください。
- Slack Connector 設定ウィンドウで、​**\[TLS\]**​ タブが ​**\[Security (セキュリティ)\]**​ タブに名称変更されました。

## [](#アップグレード前提条件)アップグレード前提条件

アップグレードを実行する前に、復元する必要がある場合に備えて、ファイル、データ、および設定のバックアップを作成します。

## [](#アップグレード手順)アップグレード手順

以下の手順でアップグレードを実行します。

1. Anypoint Studio で、Mule プロジェクトを作成します。
2. **\[Mule Palette (Mule パレット)\]**​ で、​**\[Search in Exchange (Exchange 内を検索)\]**​ をクリックします。
3. **\[Add Dependencies to Project (連動関係をプロジェクトに追加)\]**​ で、検索項目に「​`slack`​」と入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ で、​**\[Slack\]**​ を選択して ​**\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。
6. Mule プロジェクトの ​`pom.xml`​ ファイルで Slack Connector 連動関係のバージョンが 2 であることを確認します。

Studio はコネクタを自動的にアップグレードします。

### [](#アップグレードを確認する)アップグレードを確認する

コネクタの最新バージョンをインストールしたら、アップグレードを確認します。

1. Studio の ​**\[Problems (問題)\]**​ または ​**\[Console (コンソール)\]**​ ビューでエラーがないことを確認します。
2. プロジェクトの ​`pom.xml`​ ファイルに問題がないことを確認します。
3. 接続をテストして、操作が機能することを確認します。

### [](#アップグレードの取り消し)アップグレードの取り消し

以前のバージョンの Slack Connector に戻す必要がある場合、プロジェクトの ​`pom.xml`​ ファイルの mule-slack 連動関係バージョンを前のバージョンに変更します。

Anypoint Studio でプロジェクトの ​`pom.xml`​ ファイルを更新する必要があります。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)