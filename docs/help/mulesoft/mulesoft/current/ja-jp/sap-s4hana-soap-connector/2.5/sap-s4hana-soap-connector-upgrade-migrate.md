---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5bde563490b0179dfd3340fa0d51fb72661b52088c560af88ff050799fbc136b
title: SAP S/4HANA SOAP Connector の 2.x へのアップグレードおよび移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/sap-s4hana-soap-connector/2.5/sap-s4hana-soap-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/jp/sap-s4hana-soap-connector/2.5/sap-s4hana-soap-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b84d718915d1d0d72791f5a1c680fd6a83823749ff167671ebfb748900249fe9
description: MuleSoft Documentation Site
products:
  - SAP S/4HANA SOAP Connector
release: "2.5"
latest: false
---
# SAP S/4HANA SOAP Connector の 2.x へのアップグレードおよび移行

OAuth 2.0 認証を使用して SAP S/4HANA SOAP に接続することで強化されるセキュリティを活用できるように、SAP S/4HANA SOAP 用 Anypoint Connector をアップグレードします。

## [](#サポートされているアップグレードパス)サポートされているアップグレードパス

これは、バージョン 1.0.0 からバージョン 2.x.x への直接アップグレードです。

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
<p>1.0.0</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.x.x</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#このリリースでの変更)このリリースでの変更

- OAuth 2.0 がサポートされます。  
    **\[OAuth 2.0 Application Connection Provider (OAuth 2.0 アプリケーション接続プロバイダー)\]**​ オプションが ​**\[Connection (接続)\]**​ 種別に追加されました。この接続種別の設定パラメーターについては、​[「SAP S/4HANA SOAP Connector リファレンス」](https://docs.mulesoft.com/jp/sap-s4hana-soap-connector/2.5/sap-s4hana-soap-connector-reference)​を参照してください。
- Mule Runtime Engine (Mule) 4.2.1 以降が必要です。
- 基本パッケージ名は ​`com.mulesoft.connector.sap.s4hana.soap`​ に変更され、エクスポートされたすべてのクラスが異なる完全修飾名を持つようになりました。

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
2. **\[Mule Palette (Mule パレット)\]**​ で、​**\[Search in Exchange (Exchange 内を検索)\]**​ をクリックします。
3. **\[Add Dependencies to Project (連動関係をプロジェクトに追加)\]**​ で、検索項目に「​`SAP S/4HANA SOAP`​」と入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ で、​**\[SAP S/4HANA SOAP Connector\]**​ を選択し、​**\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。
6. Mule プロジェクトの ​`pom.xml`​ ファイルで ​`mule-sap-s4hana-soap-cloud-connector`​ 連動関係のバージョンがアップグレードしたバージョンであることを確認します。

Studio はコネクタを自動的にアップグレードします。

## [](#アップグレード後の手順)アップグレード後の手順

コネクタの最新バージョンをインストールしたら、アップグレードを確認します。

1. Studio の ​**\[Problems (問題)\]**​ または ​**\[Console (コンソール)\]**​ ビューでエラーがないことを確認します。
2. プロジェクトの ​`pom.xml`​ ファイルに問題がないことを確認します。
3. 接続をテストして、操作が機能することを確認します。

## [](#トラブルシューティング)トラブルシューティング

パラメーターおよびメタデータのキャッシュに問題がある場合は、Studio を再起動してください。

## [](#アップグレードの復元)アップグレードの復元

以前のバージョンの SAP S/4HANA SOAP Connector に戻す必要がある場合、プロジェクトの ​`pom.xml`​ の ​`mule-sap-s4hana-soap-cloud-connector`​ 連動関係バージョン 2.x.x を以前のバージョンに変更します。

## [](#関連情報)関連情報

[MuleSoft ヘルプセンター](https://help.mulesoft.com)