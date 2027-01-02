---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2184bb1327ce7fa8e3eca2bce91d3b28bf000f7b0e44be5eb2a543ffeab592c0
title: Workday Connector 14.x へのアップグレード - Mule 4
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/workday-connector/14.0/workday-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/jp/workday-connector/14.0/workday-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 37ceff5a673997066d99d406aa9fee16f52afe424ab32e48ed3f03544b991573
description: MuleSoft Documentation Site
products:
  - Workday Connector
release: "14.0"
latest: false
---
# Workday Connector 14.x へのアップグレード - Mule 4

Workday 用 Anypoint Connector (Workday Connector) をバージョン 14.x.x にアップグレードします。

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
<p>13.x</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>14.x</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#変更内容)変更内容

### [](#14-x)14.x

- Workday API が 36.0 にアップグレードされました。
- Workday Scheduling Web サービスを呼び出すための ​**Scheduling**​ 操作が追加されました。

## [](#アップグレード前提条件)アップグレード前提条件

Workday Connector をバージョン 13.x からバージョン 14.x にアップグレードする前に、以下の作業を行う必要があります。

1. コネクタを以前のバージョンに復元する必要がある場合に備えて、ファイル、データ、設定のバックアップを作成します。
2. Workday Connector 14.x をインストールして、以前に Workday Connector 13.x に含まれていた Workday 操作を置き換えます。

## [](#アップグレード手順)アップグレード手順

Workday Connector 13.x から Workday Connector 14.x にアップグレードする手順は、次のとおりです。

1. Studio で Mule プロジェクトを作成します。
2. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[Search in Exchange (Exchange 内を検索)\]**​ をクリックします。
3. **\[Add Dependencies to Project (連動関係をプロジェクトに追加)\]**​ ウィンドウで、検索項目に「​`workday`​」と入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ セクションで、​**\[Workday Connector (Workday Connector)\]**​ を選択し、​**\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。
6. `pom.xml`​ ファイルで ​`workday-connector`​ 連動関係のバージョンが ​`14.0.0`​ であることを確認します。

Studio はコネクタを自動的にアップグレードします。

## [](#アップグレードを確認する)アップグレードを確認する

コネクタの最新バージョンをインストールしたら、次の手順に従ってアップグレードを確認します。

1. Studio の ​**\[Problems (問題)\]**​ または ​**\[Console (コンソール)\]**​ ビューでエラーがないことを確認します。
2. プロジェクトの ​`pom.xml`​ ファイルをチェックして、問題がないことを確認します。
3. 接続をテストして、操作が機能することを確認します。

## [](#トラブルシューティング)トラブルシューティング

パラメーターおよびメタデータのキャッシュに問題がある場合は、Studio を再起動してください。

## [](#アップグレードの復元)アップグレードの復元

以前のバージョンの Workday Connector に戻す必要がある場合、プロジェクトの ​`pom.xml`​ ファイルの ​`workday-connector`​ 連動関係バージョンを前のバージョン ​`14.x.x`​ に変更します。

Studio でプロジェクトの ​`pom.xml`​ ファイルを更新する必要があります。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)