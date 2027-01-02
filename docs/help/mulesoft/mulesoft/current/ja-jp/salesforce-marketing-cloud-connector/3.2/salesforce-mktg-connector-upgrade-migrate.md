---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b0ca315b4abab6f756f401d40103ae36436180da9fe3f0244572ec2217bd5a49
title: Salesforce Marketing Cloud Connector の 3.x へのアップグレードおよび移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/salesforce-marketing-cloud-connector/3.2/salesforce-mktg-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/jp/salesforce-marketing-cloud-connector/3.2/salesforce-mktg-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d772de115eea291b3bcbe713ff57cfcb4f254c7aa0b35c11207bc87897e8502c
description: MuleSoft Documentation Site
products:
  - Salesforce Marketing Cloud Connector
release: "3.2"
latest: false
---
# Salesforce Marketing Cloud Connector の 3.x へのアップグレードおよび移行

Salesforce Marketing Cloud 用 Anypoint Connector (Salesforce Marketing Cloud Connector) をバージョン 3.x にアップグレードします。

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
<p>2.2.x</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3.x</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#このリリースでの変更)このリリースでの変更

このリリースには、次の変更が含まれています。

- FuelSDK のサポートの廃止
    
    API に対して SOAP 要求を実行する場合にコネクタで Mule HTTP クライアントが使用されるようになりました。
- サポートされる接続種別の変更
- Upsert entities 操作の変更
- 一部の操作の削除とより少ない操作への機能のグループ化

## [](#接続種別の変更)接続種別の変更

このリリースには、接続種別の次の変更が含まれています。

- OAuth クライアントログイン情報認証の使用のサポートの追加
- OAuth ユーザー名/パスワード認証種別の削除 (この認証種別は Salesforce Marketing Cloud で非推奨になったため)

## [](#操作の変更)操作の変更

Upsert entities 操作を使用する場合のコネクタの要求種別が \[Update (更新)\] から \[Create (作成)\] に変更されました。名前は同じままで、要求種別のみが変更されました。

## [](#削除された操作)削除された操作

Salesforce Marketing Cloud 3.x には、2.x バージョンと同じ機能がありますが、より少ない操作でこの機能が実装されています。

次の操作は、Salesforce Marketing Cloud Connector から削除されました。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">削除された操作</th>
<th class="tableblock halign-left valign-top">この機能の実現する方法</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Configure Create</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[Action (アクション)] パラメーターを [​<code>Create</code>​ (作成)] に指定して action 操作を設定する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Configure Update</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[Action (アクション)] パラメーターを [​<code>Update</code>​ (作成)] に指定して action 操作を設定する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Configure Delete</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[Action (アクション)] パラメーターを [​<code>Delete</code>​ (作成)] に指定して action 操作を設定する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Perform Start</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[Action (アクション)] パラメーターを [​<code>Start</code>​ (開始)] に指定して action 操作を実行する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Perform Stop</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[Action (アクション)] パラメーターを [​<code>Stop</code>​ (開始)] に指定して action 操作を実行する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Perform Get Max Count</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[Action (アクション)] パラメーターを [​<code>Get Max Count</code>​ (開始)] に指定して action 操作を実行する</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#操作のメタデータの変更)操作のメタデータの変更

キー、入力メタデータ、出力メタデータに変更はありません。

## [](#アップグレード前提条件)アップグレード前提条件

アップグレードを実行する前に、次の作業を行う必要があります。

1. 以前のバージョンに復元する必要がある場合に備えて、ファイル、データ、設定のバックアップを作成します。
2. Salesforce Marketing Cloud Connector v3.x.x をインストールします。

## [](#アップグレード手順)アップグレード手順

Salesforce Marketing Cloud Connector v2.2.x から Salesforce Marketing Cloud Connector v3.x.x にアップグレードする手順は、次のとおりです。

1. Anypoint Studio で、Mule プロジェクトを作成します。
2. \[Mule Palette (Mule パレット)\] ビューで、​**\[Search in Exchange (Exchange 内を検索)\]**​ をクリックします。
3. **\[Add Dependencies to Project (連動関係をプロジェクトに追加)\]**​ ウィンドウで、検索項目に「​`Salesforce Marketing Cloud 3`​」と入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ セクションで、​**\[Salesforce Marketing Cloud Connector\]**​ を選択し、​**\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。
6. `pom.xml`​ ファイルで ​`mule-sfdc-marketing-cloud-connector`​ 連動関係バージョンが ​`3.x.x`​ であることを確認します。ここで、最初の ​`x`​ はマイナーリリース番号であり、2 番目の ​`x`​ はパッチリリース番号です。

Studio はコネクタを自動的にアップグレードします。

## [](#アップグレードを確認する)アップグレードを確認する

コネクタの最新バージョンをインストールしたら、次の手順に従ってアップグレードを確認します。

1. Studio の ​**\[Problems (問題)\]**​ または ​**\[Console (コンソール)\]**​ ビューでエラーがないことを確認します。
2. プロジェクトの ​`pom.xml`​ ファイルをチェックして、問題がないことを確認します。
3. 接続をテストして、操作が機能することを確認します。

## [](#トラブルシューティング)トラブルシューティング

パラメーターやメタデータのキャッシュに問題がある場合は、Studio を再起動してください。

## [](#アップグレードの復元)アップグレードの復元

以前のバージョンの Salesforce Marketing Cloud Connector に戻す必要がある場合、プロジェクトの ​`pom.xml`​ ファイルの ​`mule-sfdc-marketing-cloud-connector`​ 連動関係バージョンを前のバージョン ​`3.x.x`​ に変更します。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)