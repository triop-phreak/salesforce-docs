---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b89d8022e90274014349ee944f3b85bdfab6bff2054d29f5c3ea1f82861a9d2c
title: APIkit for OData v2 Module リファレンス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/apikit/latest/apikit-odatav2-extension-reference.md
canonical_url: https://docs.mulesoft.com/jp/apikit/latest/apikit-odatav2-extension-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d93b5234e151c984cf1a41e4b6a95f0fd0f0b4d6cb9c2f4d18ed7811a199dc22
description: MuleSoft Documentation Site
products:
  - APIkit
release: 4.x
latest: true
---
# APIkit for OData v2 Module リファレンス

APIkit for OData v2 の連動関係、名前空間、スキーマ情報に関する基礎を学び、コラボレーション、アプリケーションの構築、コードベースの管理を行います。

## [](#連動関係情報)連動関係情報

APIkit for REST モジュール連動関係を使用して、APIkit for OData v2 拡張機能を宣言します。

<dependency>
    <groupId>org.mule.modules</groupId>
    <artifactId>mule-module-apikit-odata</artifactId>
    <version>2.2.0</version> **(1)**
    <classifier>mule-plugin</classifier>
</dependency>
<dependency>
    <groupId>org.mule.modules</groupId>
    <artifactId>mule-apikit-module</artifactId>
    <version>1.8.3</version> **(1)**
    <classifier>mule-plugin</classifier>
</dependency>

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>このツールは、互換性を保証するためにスキャフォールディングを行うときに、各連動関係の適切なバージョンを決定します。連動関係のバージョンを手動で設定すると、問題が発生する可能性があります。各コンポーネントを最新バージョンにアップグレードする前に、 <a href="https://docs.mulesoft.com/release-notes/apikit/apikit-release-notes">APIkit リリースノート</a>​を参照してください。</td></tr></tbody></table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Anypoint Studio プラグインを更新して、ツールが適切な連動関係の組み合わせを決定できるようにします。</td></tr></tbody></table>

## [](#名前空間とスキーマ)名前空間とスキーマ

xmlns:apikit="http://www.mulesoft.org/schema/mule/mule-apikit"
xsi:schemaLocation="http://www.mulesoft.org/schema/mule/mule-apikit http://www.mulesoft.org/schema/mule/mule-apikit/current/mule-apikit.xsd"

## [](#関連情報)関連情報

- [APIkit for REST Module リファレンス](https://docs.mulesoft.com/jp/apikit/latest/apikit-4-xml-reference)