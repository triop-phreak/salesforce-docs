---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b23064951529487c287d189501a8e110b6ba9511845942fd5c8c8066aeb03acf
title: Spring 設定用のプレースホルダーの作成
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.6/mule-app-property-placeholders-spring.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.6/mule-app-property-placeholders-spring
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 859a617a7e019794aedbdc47f3da3e87ff3fb1b0c9086491d2e34583823aae7b
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.6"
latest: false
---
# Spring 設定用のプレースホルダーの作成

Mule アプリケーションの Spring Module はすべての種類の Spring 設定を使用できます。Spring プロパティプレースホルダーは ​`.properties`​ ファイル (たとえば、​`spring-properties.properties`​) で設定できます。このファイルは、Spring Module と完全に相互運用可能です。

このファイルのプロパティは次の形式になります。

springPropertyA=springPropertyAValue
springPropertyB=springPropertyBValue

Anypoint Studio では、ファイルは Mule アプリケーションのプロジェクトディレクトリに保存する必要があります。

- `/src/main/resources`

設定プロパティと呼ばれるグローバル要素を通じて ​`.properties`​ ファイルを Mule アプリケーションに追加できます。この要素の XML は次のようになります。

`<configuration-properties file="spring-properties.properties" doc:name="Spring Property Placeholders" doc:id="07ee5c11-bc54-4d55-91b8-ce02f743cb7a" />`

YAML ファイルを使用して Spring プロパティプレースホルダーを作成することはできませんが、Spring 以外のモジュールでは可能です。

## [](#関連情報)関連情報

- [プロパティの設定](https://docs.mulesoft.com/jp/mule-runtime/4.6/configuring-properties)
- [Mule アプリケーション用のプロパティプレースホルダーの作成](https://docs.mulesoft.com/jp/mule-runtime/4.6/mule-app-properties-to-configure)