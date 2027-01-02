---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d5eb9857ca06363c55dec801bef609f432f45a311467bc26de23ce6d31d6a299
title: ドメインサポート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/domain-support-concept.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/domain-support-concept
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5b17193fc6a98d43e2cfeac05fc0b513d542b94918d364070414b11318327912
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# ドメインサポート

Anypoint Studio を使用すると、同じドメインを実装する異なる Mule アプリケーション間でグローバル設定を共有するように Mule ドメインの作成、編集、維持ができます。

Mule ドメイン設定エディターには 2 つの異なるタブが表示されます。

- Global Element (グローバル要素)  
    ここでは、グローバル設定を定義でき、ドメインはこのグローバル設定を他のアプリケーションで再利用できるようにします。
- Configuration XML (設定 XML)  
    このタブでは、オートコンプリートを使用して、Mule ドメインの設定 XML コードを編集できます。

Mule ドメイン内のすべてのモジュールは、その下のすべての Mule アプリケーションによって自動的に継承されます。  
Mule ドメインとアプリケーション間のモジュールバージョンが一致している必要があります。Mule ドメインにすでに存在するモジュールは Mule アプリケーションに追加できません。

Mule ドメインは、Studio ワークスペースで使用できるか、アプリケーションの POM ファイルで宣言された Nexus リポジトリにデプロイされている必要があります。

Mule ドメインを Nexus リポジトリにインストールして Mule アプリケーションへの連動関係として設定すると、Anypoint Studio は自動的に Mule ドメインのモジュールを解決してアプリケーションプロジェクトに追加することができます。ただし、リモートの Mule ドメインプロジェクトを Anypoint Studio から操作する場合は、以下の制限に注意してください。

- リモートの Mule ドメインのグローバル要素は編集できません。
- リモートの Mule ドメインのモジュールは編集できません。
- リモートの Mule ドメインで定義されたグローバル要素からテスト接続を実行することはできません。

ドメインはワークスペース内のオープンプロジェクトである場合にのみ編集できます。

## [](#関連情報)関連情報

- [Mule ドメインの設計](https://docs.mulesoft.com/jp/studio/7.x/domain-studio-tasks)
- [プロジェクトへのモジュールの追加](https://docs.mulesoft.com/jp/studio/7.x/add-modules-in-studio-to)