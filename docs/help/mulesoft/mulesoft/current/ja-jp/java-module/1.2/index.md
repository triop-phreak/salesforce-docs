---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f4895784a85ec1668c66ddcb64422481263aeaa3a312f1a5f7a517bc5553e014
title: Java Module 1.2
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/java-module/1.2/index.md
canonical_url: https://docs.mulesoft.com/jp/java-module/1.2/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 87bbe0254debbb48e48c1b2778d8e88a1c72ac8f831797733ac75c7badcd9944
description: MuleSoft Documentation Site
products:
  - Java Module
release: "1.2"
latest: false
---
# Java Module 1.2

リリースノート: [Java Module リリースノート](https://docs.mulesoft.com/jp/release-notes/connector/java-module)​  
Exchange: [Java Module](https://www.mulesoft.com/exchange/org.mule.module/mule-java-module/)

Mule 4 は、次の目的で構築されています。

- カスタムコードの必要性を最小限に抑える。
- Java に関する知識や理解を不要にする。

ただし、次のような一部の高度なユースケースでは、カスタム Java コードとのインテグレーションが必要です。

- ライブラリ (税額計算ライブラリなど) を再利用する場合。
- 組織の標準である正規オブジェクトモデルを再利用する場合。
- Java を使用してカスタムロジックを実行する場合。

Mule 3 では、Java クラスのインスタンスを作成して Java メソッドを実行する場合、MEL が架け橋になります。Mule 4 では、MEL の代わりに DataWeave という関数型言語が導入され、Java との相互作用が変化しています。 関数型言語は入力引数に副次的な影響を及ぼさないため、DataWeave がランダムなオブジェクトインスタンスでランダムなインスタンスメソッドを実行するのは理にかなったことではありません。 そのため、純粋な DataWeave では、Java Module を使用しない静的 Java メソッドのみのコールがサポートされています。

## [](#java-module-と-scripting-module)Java Module と Scripting Module

Java Module を使用することも、​[Scripting Module](https://docs.mulesoft.com/jp/scripting-module/latest/)​ を使用して Groovy コードを実行することもできます。ただし、Scripting Module では、DataSense サポート、ユーザーインターフェースサポート、各クラスで使用可能なメソッドの視覚的補助、オートコンプリートなどは提供されません。​[「Java インテグレーション」](https://docs.mulesoft.com/mule-runtime/latest/)​を参照してください。

## [](#関連情報)関連情報

- [クラスのインスタンスの作成](https://docs.mulesoft.com/jp/java-module/1.2/java-create-instance)
- [メソッドの呼び出し](https://docs.mulesoft.com/jp/java-module/1.2/java-invoke-method)
- [クラスのインスタンスのテスト](https://docs.mulesoft.com/jp/java-module/1.2/java-instanceof)
- [Throwable の処理](https://docs.mulesoft.com/jp/java-module/1.2/java-throwable)
- [Java Module リファレンス](https://docs.mulesoft.com/jp/java-module/1.2/java-reference)
- [Java Module の引数変換](https://docs.mulesoft.com/jp/java-module/1.2/java-argument-transformation)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)