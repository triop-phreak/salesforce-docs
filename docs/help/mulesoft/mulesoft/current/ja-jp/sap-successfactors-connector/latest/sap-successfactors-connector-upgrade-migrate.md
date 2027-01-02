---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ae80f41c8a536f84630582899bcea0c270804e36d44d6009afc48a1d745235c2
title: SAP SuccessFactors Connector のバージョン 5.0 へのアップグレードおよび移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/sap-successfactors-connector/latest/sap-successfactors-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/jp/sap-successfactors-connector/latest/sap-successfactors-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 66ae24f7e08b73fb676d20b767e219f7cd2b053bb0b16e4d1ea8aa4e8c1c13be
description: MuleSoft Documentation Site
products:
  - SAP SuccessFactors Connector
release: "5.0"
latest: true
---
# SAP SuccessFactors Connector のバージョン 5.0 へのアップグレードおよび移行

SAP SuccessFactors 用 Anypoint Connector (SuccessFactors Connector) をバージョン 5.x にアップグレードします。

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
<p>4.x</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>5.x</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#このリリースでの変更)このリリースでの変更

SAP SuccessFactors Connector 5.0には次の変更内容が含まれます。

- 基本認証は非推奨になりました。
- \[OAuth SAML Bearer Assertion Authentication (OAuth SAML ベアラーアサーション認証)\] では次のようになりました。
    
    - **「X.509 証明書からの非公開キー。」**​項目と​**「認証 URL。」**​項目が削除されました。
        
        キーストアファイルの生成方法についての詳細は、​[「キーストアファイルの生成」](https://docs.mulesoft.com/jp/sap-successfactors-connector/latest/sap-successfactors-connector-config-topics#generate-keystore)​を参照してください。
    - **\[Key store (キーストア)\]**​ 項目、​**\[Store password (ストアパスワード)\]**​ 項目、​**\[Type (型)\]**​ 項目、​**\[Certificate alias (証明書の別名)\]**​ 項目が追加されました。
    - **\[Scopes (スコープ)\]**​ が ​**\[Advanced (詳細)\]**​ タブから ​**\[General (一般)\]**​ タブに移動されました。

## [](#アップグレード前提条件)アップグレード前提条件

アップグレードを実行する前に、復元する必要がある場合に備えて、ファイル、データ、および設定のバックアップを作成する必要があります。

## [](#アップグレード手順)アップグレード手順

以下の手順でアップグレードを実行します。

1. Anypoint Studio で、Mule プロジェクトを作成します。
2. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[Search in Exchange (Exchange 内を検索)\]**​ をクリックします。
3. **\[Add Dependencies to Project (連動関係をプロジェクトに追加)\]**​ で、検索項目に「​`successfactors`​」と入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ で、​**\[SuccessFactors\]**​ を選択して ​**\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。
6. Mule プロジェクトの ​`pom.xml`​ ファイルで SAP SuccessFactors Connector の連動関係のバージョンが ​`5.0.0`​ であることを確認します。

Studio はコネクタを自動的にアップグレードします。

### [](#アップグレードを確認する)アップグレードを確認する

コネクタの最新バージョンをインストールしたら、次の手順に従ってアップグレードを確認します。

1. Studio の ​**\[Problems (問題)\]**​ または ​**\[Console (コンソール)\]**​ ビューでエラーがないことを確認します。
2. プロジェクトの ​`pom.xml`​ ファイルに問題がないことを確認します。
3. 接続をテストして、操作が機能することを確認します。

## [](#トラブルシューティング)トラブルシューティング

パラメーターのキャッシュおよびメタデータのキャッシュで問題がある場合、Anypoint Studio の再起動をお試しください。

### [](#アップグレードの復元)アップグレードの復元

前のバージョンの SAP SuccessFactors Connector に戻す必要がある場合、プロジェクトの ​`pom.xml`​ で ​`sap-successfactors-connector`​ 連動関係バージョン ​`5.0.0`​ を前のバージョンに変更します。

Anypoint Studio でプロジェクトの ​`pom.xml`​ を更新する必要があります。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [SAP SuccessFactors Connector リファレンス](https://docs.mulesoft.com/jp/sap-successfactors-connector/latest/sap-successfactors-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)