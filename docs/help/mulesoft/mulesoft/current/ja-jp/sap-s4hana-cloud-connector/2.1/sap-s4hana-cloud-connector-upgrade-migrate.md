---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 29f40cbb7847c5ae5335fd7b5eda8cd2719a5c1a68da1f5132767c0f304fed25
title: SAP S/4HANA OData Cloud Connector の 2.0 へのアップグレード - Mule 4
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/sap-s4hana-cloud-connector/2.1/sap-s4hana-cloud-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/jp/sap-s4hana-cloud-connector/2.1/sap-s4hana-cloud-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9d273efdd6195db4deceba72c95baf1d94ea80871a4dbe44ed8251a871f36e2d
description: MuleSoft Documentation Site
products:
  - SAP S/4HANA OData Connector
release: "2.1"
latest: false
---
# SAP S/4HANA OData Cloud Connector の 2.0 へのアップグレード - Mule 4

SAP S/4HANA OData への接続に OAuth 2.0 認証を使用することによるセキュリティ強化を活用するには、SAP S/4HANA OData Cloud 用 Anypoint Connector をアップグレードします。

## [](#サポートされているアップグレードパス)サポートされているアップグレードパス

これは、バージョン 1.2.1 からバージョン 2.0.0 への直接アップグレードです。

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
<p>1.2.1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.0.0</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#このリリースでの変更)このリリースでの変更

- OAuth 2.0 がサポートされます。  
    **\[OAuth 2.0 Application Connection Provider (OAuth 2.0 アプリケーション接続プロバイダー)\]**​ オプションが **\[Connection (接続)\]**​ 種別に追加されました。この接続種別の設定パラメーターについては、[「SAP S/4HANA OData Cloud Connector リファレンス」](https://docs.mulesoft.com/jp/sap-s4hana-cloud-connector/2.1/sap-s4hana-cloud-connector-reference)​を参照してください。
- Mule Runtime Engine (Mule) 4.2.1 以降が必要です。
- **\[Service directory (サービスディレクトリ)\]**​ 項目のデフォルト値は削除されました。
- ベースパッケージが変更されているため、エクスポートされるすべてのクラスで異なる完全修飾名を持つようになりました。
- コネクタの JAR のグループ ID が変更されました。

## [](#要件と制限事項)要件と制限事項

最新バージョンにアップグレードする前に、次の要件と制限事項に注意する必要があります。

### [](#要件)要件

Mule 4.2.1 以降を使用している必要があります。

### [](#制限事項)制限事項

このアップグレードによって後方互換性が失われます。

## [](#アップグレード前提条件)アップグレード前提条件

アップグレードする前に、復元する必要がある場合に備えて、ファイル、データ、および設定のバックアップを作成します。

## [](#アップグレード手順)アップグレード手順

以下の手順でアップグレードを実行します。

1. Anypoint Studio で、Mule プロジェクトを作成します。
2. **\[Mule Palette (Mule パレット)\]**​ で、**\[Search in Exchange (Exchange 内を検索)\]**​ をクリックします。
3. **\[Add Dependencies to Project (連動関係をプロジェクトに追加)\]**​ で、検索項目に「`SAP S/4HANA OData`​」と入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ で、**\[SAP S/4HANA OData Cloud Connector (SAP S/4HANA OData Cloud Connector)\]**​ を選択し、**\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。
6. Mule プロジェクトの `pom.xml`​ ファイルで `mule-sap-s4hana-cloud-connector`​ 連動関係のバージョンが 2.0.0 であることを確認します。

Studio はコネクタを自動的にアップグレードします。

## [](#アップグレード後の手順)アップグレード後の手順

コネクタの最新バージョンをインストールしたら、アップグレードを確認します。

1. Studio の **\[Problems (問題)\]**​ または **\[Console (コンソール)\]**​ ビューでエラーがないことを確認します。
2. プロジェクトの `pom.xml`​ ファイルに問題がないことを確認します。
3. 接続をテストして、操作が機能することを確認します。

## [](#トラブルシューティング)トラブルシューティング

パラメーターおよびメタデータのキャッシュに問題がある場合は、Studio を再起動してください。

## [](#アップグレードの復元)アップグレードの復元

以前のバージョンの SAP S/4HANA OData Cloud Connector に戻す必要がある場合、プロジェクトの `pom.xml`​ の `mule-sap-s4hana-cloud-connector`​ 連動関係バージョン 2.0.0 を戻すバージョンに変更します。

## [](#関連情報)関連情報

[MuleSoft ヘルプセンター](https://help.mulesoft.com)