---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ef6a84f69a0cbbaf10902016fc0938a2d07035107811b4a3785856f0467de5a0
title: Salesforce Connector の 11.x へのアップグレードおよび移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/salesforce-connector/11.2/salesforce-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/jp/salesforce-connector/11.2/salesforce-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 61ffea5b8cfa47ede9f689eccb0555dd3cbcfe85bb3ccb862665938a42ed6bad
description: MuleSoft Documentation Site
products:
  - Salesforce Connector
release: "11.2"
latest: true
---
# Salesforce Connector の 11.x へのアップグレードおよび移行

Salesforce 用 Anypoint Connector (Salesforce Connector) をバージョン 10.x からバージョン 11.x にアップグレードします。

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
<p>10.x</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>11.2</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#変更)変更

### [](#11-2)11.2

- Salesforce Connector で Salesforce API v64.0 がサポートされるようになりました。

### [](#11-1)11.1

- Salesforce Connector で Salesforce API v62.0 と v63.0 がサポートされるようになりました。

### [](#11-0)11.0

このリリースには、次の変更が含まれています。

- **\[OAuth Client Credentials (OAuth クライアントログイン情報)\]**​ 接続種別が追加されました。
- **Subscribe Channel Listener**​ ソースが削除されました。代わりに、​`ONLY_NEW`​ 再生オプションを使用して ​**Replay Channel Listener**​ ソースを使用します。
- **Subscribe Topic Listener**​ ソースが削除されました。代わりに、​`ONLY_NEW`​ 再生オプションを使用して ​**Replay Topic Listener**​ ソースを使用します。
- 非推奨になった ​**Query Result Stream**​ 操作が削除されました。代わりに、次の操作の両方を使用します。
    
    - 特定のバッチの結果 ID のリストを返す ​**Query Result List**​ 操作。
    - 送信された BatchInfo の特定の結果 ID のクエリ結果を含む InputStream を返す ​**Query Result Stream by Id**​ 操作。

## [](#アップグレード前提条件)アップグレード前提条件

アップグレードを実行する前に、次の作業を行う必要があります。

1. 以前のバージョンに復元する必要がある場合に備えて、ファイル、データ、設定のバックアップを作成します。
2. Salesforce Connector 11.x をインストールし、以前に Salesforce Connector 10.x に含まれていた Salesforce 操作を置き換えます。

## [](#アップグレード手順)アップグレード手順

Salesforce Connector v10.x から Salesforce Connector v11.x にアップグレードする手順は、次のとおりです。

1. Anypoint Studio で、Mule プロジェクトを作成します。
2. \[Mule Palette (Mule パレット)\] ビューで、​**\[Search in Exchange (Exchange 内を検索)\]**​ をクリックします。
3. **\[Add Dependencies to Project (連動関係をプロジェクトに追加)\]**​ ウィンドウで、検索項目に「​`Salesforce`​」と入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ セクションで、​**\[Salesforce Connector - Mule 4\]**​ を選択し、​**\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。
6. `pom.xml`​ ファイルで ​`salesforce-connector`​ 連動関係バージョンが ​`11.x.x`​ であることを確認します。ここで ​`x.x`​ はマイナーリリースとパッチバージョン番号です。たとえば、v11.0 にアップグレードする場合、​`pom.xml`​ファイルの連動関係バージョンは ​`11.0.0`​ です。

Studio はコネクタを自動的にアップグレードします。

## [](#アップグレードを確認する)アップグレードを確認する

コネクタの最新バージョンをインストールしたら、次の手順に従ってアップグレードを確認します。

1. Studio の ​**\[Problems (問題)\]**​ または ​**\[Console (コンソール)\]**​ ビューでエラーがないことを確認します。
2. プロジェクトの ​`pom.xml`​ ファイルをチェックして、問題がないことを確認します。
3. 接続をテストして、操作が機能することを確認します。

## [](#トラブルシューティング)トラブルシューティング

パラメーターおよびメタデータのキャッシュに問題がある場合は、Studio を再起動してください。

## [](#アップグレードの復元)アップグレードの復元

以前のバージョンの Salesforce Connector に戻す必要がある場合、プロジェクトの ​`pom.xml`​ ファイルの ​`salesforce-connector`​ 連動関係バージョンを以前のバージョンに変更します。

Anypoint Studio でプロジェクトの ​`pom.xml`​ ファイルを更新する必要があります。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)