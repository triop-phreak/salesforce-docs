---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3ef8a050ca68ab58206cb4581fff0d58ad9ed2db6175fe69d7b5cba421a9606f
title: SAP S/4HANA OData Connector の 2.x へのアップグレードおよび移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/sap-s4hana-cloud-connector/latest/sap-s4hana-cloud-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/jp/sap-s4hana-cloud-connector/latest/sap-s4hana-cloud-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f47bfbf515a9c1975b090766b484dcd958dd5dac26ac14e0dd4eca859aef58e6
description: MuleSoft Documentation Site
products:
  - SAP S/4HANA OData Connector
release: "2.9"
latest: true
---
# SAP S/4HANA OData Connector の 2.x へのアップグレードおよび移行

SAP S/4HANA OData への接続に OAuth 2.0 認証を使用することによるセキュリティ強化を活用するには、SAP S/4HANA OData 用 Anypoint Connector (SAP S/4HANA OData Connector) をアップグレードします。

## [](#サポートされているアップグレードパス)サポートされているアップグレードパス

これは、バージョン 1.2.1 からバージョン 2.x.x への直接アップグレードです。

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
<p>2.x.x</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#変更内容)変更内容

### [](#2-9)2.9

- **Batch update entity**​ 操作で EDM 型が GUID の項目の OData v4 URI に適切な構文が使用されるようになりました。
- コネクタで適切なエラー種別がスローされるようになりました。
    
    - 操作で無効な検索条件が指定されている場合に、コネクタで ​`S4HANA:INVALID_ENTITY`​ ではなく ​`S4HANA:INVALID_FILTER`​ がスローされるようになりました。
    - 認証の問題 (ユーザー名、パスワード、または URL が正しくないなど) がある場合、コネクタで ​`S4HANA:NO_SUCH_SERVICE`​ ではなく ​`S4HANA:UNAUTHORIZED`​ がスローされるようになりました。
- サービスリストが空の場合に、コネクタで各操作の前にサービス検出がプロアクティブに再トリガーされるようになりました。

### [](#2-8)2.8

- SAP S/4HANA OData Connector で、​**Query**​ 操作の以前のページネーションロジック (バージョン 2.6.2 以前) のサポートが提供されるようになりました。 この変更に対応するために、\[Legacy Pagination (従来のページネーション)\] チェックボックスが ​**Query**​ 操作の \[Advanced (高度)\] タブに追加されています。

### [](#2-7)2.7

- SAP S/4HANA OData Connector では、OData API v2 に加えて OData API v4 のサポートが提供されるようになりました。  
    OData API v4 をサポートするために、コネクタの接続種別に新しい ​**\[OData v4 service discovery relative path (OData v4 サービス検出相対パス)\]**​ 項目が追加されました。​**\[OData v4 service discovery relative path (OData v4 サービス検出相対パス)\]**​ 項目については、​[「SAP S/4HANA OData Connector リファレンス」](https://docs.mulesoft.com/jp/sap-s4hana-cloud-connector/latest/sap-s4hana-cloud-connector-reference)​を参照してください。

### [](#2-6)2.6

コネクタでカスタム名前空間がサポートされるようになりました。カスタム名前空間をサポートするために、コネクタに接続種別の新しい ​**\[Scoped service discovery relative path (スコープ設定されたサービス検出相対パス)\]**​ および ​**\[Services attributes (サービス属性)\]**​ 項目と新しい ​**\[Service Attribute (サービス属性)\]**​ 種別が追加されました。

カスタム名前空間を使用して、カスタムオブジェクトやカスタム開発 (プログラム、関数モジュール、テーブルなど) を定義および整理できます。カスタム名前空間の命名規則では、​`Z`​ または ​`Y`​ の後に識別子が続きます。たとえば、顧客データを管理するカスタムプログラムがある場合、​`ZCUST`​ というカスタム名前空間を作成して、顧客データに関連するすべてのカスタムプログラムを整理できます。

カスタム名前空間を使用すると、カスタムオブジェクトやカスタム開発をより適切に管理して、SAP 標準オブジェクトまたはカスタムオブジェクトの命名が他の組織と競合しないようにでき、システムのメンテナンス性とアップグレード性を改善できます。

### [](#2-5)2.5

新しい ​**Batch Upsert Custom Business Object**​ 操作と変更された ​**Batch update entity**​ 操作を使用して、カスタムビジネスオブジェクトをサポートできるようになりました。

### [](#2-4)2.4

S/4HANA サービスのメタデータの設定可能キャッシュがサポートされ、すべての操作コールでメタデータ要求を実行することがなくなったためパフォーマンスが向上しました。

### [](#2-3)2.3

リソース変更要求 (POST 要求など) の前の CSRF トークンの自動取得を有効または無効にできるようになりました。

### [](#2-2)2.2

自分で応答、クライアント、接続のタイムアウトパラメーターを設定できるようになりました。

### [](#2-1)2.1

SAP S/4HANA OData Connector で、SAP S/4HANA オンプレミスによって公開されている OData API がサポートされるようになりました。

### [](#2-0)2.0

- OAuth 2.0 がサポートされるようになりました。  
    **\[OAuth 2.0 Application Connection Provider (OAuth 2.0 アプリケーション接続プロバイダー)\]**​ オプションが ​**\[Connection (接続)\]**​ 種別に追加されました。この接続種別の設定パラメーターについては、​[「SAP S/4HANA OData Connector リファレンス」](https://docs.mulesoft.com/jp/sap-s4hana-cloud-connector/latest/sap-s4hana-cloud-connector-reference)​を参照してください。
- Mule Runtime Engine (Mule) 4.2.1 以降が必要です。
- **\[Service directory (サービスディレクトリ)\]**​ 項目のデフォルト値が削除されました。
- ベースパッケージが変更されているため、エクスポートされるすべてのクラスで異なる完全修飾名を持つようになりました。
- コネクタの JAR のグループ ID が変更されました。

## [](#要件と制限事項)要件と制限事項

最新バージョンにアップグレードする前に、次の要件と制限事項に注意する必要があります。

### [](#要件)要件

Mule 4.2.1 以降を使用する必要があります。

### [](#制限事項)制限事項

このアップグレードによって 1.x.x バージョンのコネクタとの後方互換性が失われます。

## [](#アップグレード前提条件)アップグレード前提条件

アップグレードする前に、復元する必要がある場合に備えて、ファイル、データ、および設定のバックアップを作成します。

## [](#アップグレード手順)アップグレード手順

以下の手順でアップグレードを実行します。

1. Anypoint Studio で、Mule プロジェクトを作成します。
2. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[Search in Exchange (Exchange 内を検索)\]**​ をクリックします。
3. **\[Add Dependencies to Project (連動関係をプロジェクトに追加)\]**​ で、検索項目に「​`sap s/4hana odata`​」と入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ で、​**\[SAP S/4HANA OData Connector\]**​ を選択し、​**\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。
6. Mule プロジェクトの ​`pom.xml`​ ファイルで ​`mule-sap-s4hana-cloud-connector`​ 連動関係のバージョンが使用しているコネクタのバージョンに更新されていることを確認します。

Studio はコネクタを自動的にアップグレードします。

## [](#アップグレード後の手順)アップグレード後の手順

コネクタの最新バージョンをインストールしたら、アップグレードを確認します。

1. Studio の ​**\[Problems (問題)\]**​ または ​**\[Console (コンソール)\]**​ ビューでエラーがないことを確認します。
2. プロジェクトの ​`pom.xml`​ ファイルに問題がないことを確認します。
3. 接続をテストして、操作が機能することを確認します。

## [](#トラブルシューティング)トラブルシューティング

パラメーターおよびメタデータのキャッシュに問題がある場合は、Studio を再起動してください。

## [](#アップグレードの復元)アップグレードの復元

以前のバージョンの SAP S/4HANA OData Connector に戻す必要がある場合、プロジェクトの ​`pom.xml`​ の ​`mule-sap-s4hana-cloud-connector`​ 連動関係バージョンを戻すバージョンに変更します。

## [](#関連情報)関連情報

[MuleSoft ヘルプセンター](https://help.mulesoft.com)