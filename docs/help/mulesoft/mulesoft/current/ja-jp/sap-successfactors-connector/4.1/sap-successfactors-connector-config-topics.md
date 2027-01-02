---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cb6cc532446116f8573ed49ce8f3dc69b17740b7e908c2567e73424085af2179
title: SAP SuccessFactors 4.1 - 追加設定情報
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/sap-successfactors-connector/4.1/sap-successfactors-connector-config-topics.md
canonical_url: https://docs.mulesoft.com/jp/sap-successfactors-connector/4.1/sap-successfactors-connector-config-topics
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2fe204eea50b3285368f0081fac64a9705ec7f5728fe793861f2eabe1d089469
description: MuleSoft Documentation Site
products:
  - SAP SuccessFactors Connector
release: "4.1"
latest: false
---
# SAP SuccessFactors 4.1 - 追加設定情報

検索条件としてクエリを使用するなど、SAP SuccessFactors 用 Anypoint Connector (SuccessFactors Connector) の追加設定を実行します。

## [](#検索条件としてクエリを使用する)検索条件としてクエリを使用する

指定された種別のエンティティに対してクエリを実行するように ​**Query**​ 操作を設定する手順は、次のとおりです。

1. キャンバスで ​**\[Query\]**​ 操作を選択します。
2. **\[General (一般)\]**​ プロパティタブの ​**\[Filter (検索条件)\]**​ ドロップダウンから ​**\[Query value (クエリ値)\]**​ を選択します。
3. **\[Value (値)\]**​ 項目で、 [「ODATA URI Conventions (ODATA URI 変換)」](https://www.odata.org/documentation/odata-version-2-0/uri-conventions/)​サイトの項目 4.5 で説明されている形式を使用して検索条件オプションを入力します。
4. リストから ​**\[Entity set name (エンティティセット名)\]**​ を選択します。

いくつかのクエリ例を以下に示します。

- `startswith(username, 'Mule') eq true`
- `startswith(username, 'JA') eq true or endswith(username, 'n3') eq true`
- `username eq 'Mike'`

**\[Query value (クエリ値)\]**​ は ​**\[Filter (検索条件)\]**​ 項目でのみ使用されます。実際のクエリはコネクタによってビルドされます。

## [](#次のステップ)次のステップ

コネクタの設定が完了したら、​[例](https://docs.mulesoft.com/jp/sap-successfactors-connector/4.1/sap-successfactors-connector-examples)​を試すことができます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)