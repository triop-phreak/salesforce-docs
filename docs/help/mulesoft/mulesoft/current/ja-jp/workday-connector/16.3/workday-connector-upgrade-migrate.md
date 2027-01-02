---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ff09e9751b84bed4c3f5b45d2de401d0977e2fa8823fc662bb03cc01afd3a23e
title: Workday Connector の 16.x へのアップグレードおよび移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/workday-connector/16.3/workday-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/jp/workday-connector/16.3/workday-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1d4775ddd53abb6f0b78b85da7886a1d30bcc9c47b6892133db3748a746de85b
description: MuleSoft Documentation Site
products:
  - Workday Connector
release: "16.3"
latest: false
---
# Workday Connector の 16.x へのアップグレードおよび移行

Workday 用 Anypoint Connector (Workday Connector) をバージョン 16.x.x にアップグレードします。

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
<p>15.x</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>16.x</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#変更内容)変更内容

### [](#16-x)16.x

- コネクタは Workday API バージョン 40.0 にアップグレードされます。
- コネクタは ​**ACA Partner Integrations**​ 操作と ​**Student Transfer Credit**​ 操作をサポートするようになりました。
- コネクタは新しい ​`WORKDAY:BAD_REQUEST`​ エラーをスローするようになりました。
- 報告されたセキュリティの脆弱性に対処するために、com.fasterxml.jackson.core ライブラリがバージョン 2.15.0-rc1 にアップグレードされました。
- 報告されたセキュリティの脆弱性に対処するために、mule-soap-engine ライブラリがバージョン 1.7.2 にアップグレードされました。
- 報告されたセキュリティの脆弱性に対処するために、org-springframework ライブラリがバージョン 5.3.27 にアップグレードされました。

## [](#アップグレード前提条件)アップグレード前提条件

Workday Connector をバージョン 15.x からバージョン 16.x にアップグレードする前に、以下の作業を行う必要があります。

1. コネクタを以前のバージョンに復元する必要がある場合に備えて、ファイル、データ、設定のバックアップを作成します。
2. Workday Connector 16.x をインストールして、以前に Workday Connector 15.x に含まれていた Workday 操作を置き換えます。

## [](#アップグレード手順)アップグレード手順

Workday Connector 15.x から Workday Connector 16.x にアップグレードする手順は、次のとおりです。

1. Studio で Mule プロジェクトを作成します。
2. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[Search in Exchange (Exchange 内を検索)\]**​ をクリックします。
3. **\[Add Dependencies to Project (連動関係をプロジェクトに追加)\]**​ ウィンドウで、検索項目に「​`workday`​」と入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ セクションで、​**\[Workday Connector\]**​ を選択し、​**\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。
6. `pom.xml`​ ファイルで ​`workday-connector`​ 連動関係のバージョンが ​`16.0.0`​ であることを確認します。

Studio はコネクタを自動的にアップグレードします。

## [](#アップグレードを確認する)アップグレードを確認する

コネクタの最新バージョンをインストールしたら、次の手順に従ってアップグレードを確認します。

1. Studio の ​**\[Problems (問題)\]**​ または ​**\[Console (コンソール)\]**​ ビューでエラーがないことを確認します。
2. プロジェクトの ​`pom.xml`​ ファイルをチェックして、問題がないことを確認します。
3. 接続をテストして、操作が機能することを確認します。

## [](#トラブルシューティング)トラブルシューティング

パラメーターおよびメタデータのキャッシュに問題がある場合は、Studio を再起動してください。

## [](#アップグレードの復元)アップグレードの復元

以前のバージョンの Workday Connector に戻す必要がある場合、プロジェクトの ​`pom.xml`​ ファイルの ​`workday-connector`​ 連動関係バージョンを前のバージョン ​`16.x.x`​ に変更します。

Studio でプロジェクトの ​`pom.xml`​ ファイルを更新する必要があります。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)