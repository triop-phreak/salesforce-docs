---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8d1fde6c772d0a6f52376e873558d44a6020e95ceead5cf4882c078bdb9ce148
title: Mule Maven プラグインを使用したドライバー表示の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/db-connector/1.13/database-connector-driver-configuration.md
canonical_url: https://docs.mulesoft.com/jp/db-connector/1.13/database-connector-driver-configuration
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 33c9df41aa9d505c964b5cd356ecb688e6b8fe607b353f2f779e4888e8b614a3
description: MuleSoft Documentation Site
products:
  - Database Connector
release: "1.13"
latest: false
---
# Mule Maven プラグインを使用したドライバー表示の設定

Anypoint Studio では、ほとんどのケースで問題なくデータベースドライバーの連動関係をセットアップできますが、クラスローディング分離メカニズムの関係上、ドライバークラスの表示を適切にセットアップするためには Mule Maven プラグインを使用しなければならないシナリオもあります。

## [](#アプリケーション全体のドライバー表示の設定)アプリケーション全体のドライバー表示の設定

追加のデータベースドライバー連動関係を設定して、ドライバーが Mule アプリケーション内のすべてのコンポーネントで表示されるようにする方法は、『Mule Maven プラグイン』ドキュメントの​[「共有ライブラリの設定」](https://docs.mulesoft.com/mule-runtime/latest/mmp-concept#configure-shared-libraries)​のセクションを参照してください。

## [](#コネクタのみでのドライバー表示の設定)コネクタのみでのドライバー表示の設定

連動関係の競合リスクがあり、Database Connector とドライバーの連動関係を同じクラスローダーに含める必要があるために、ドライバーがコネクタでのみ表示されるようにする方法は、『Mule Maven プラグイン』ドキュメントの​[「追加プラグイン連動関係の設定」](https://docs.mulesoft.com/mule-runtime/latest/mmp-concept#configure-plugin-dependencies)​のセクションを参照してください。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">ドライバーは、データベースと接続するコンポーネントのクラスローダーのスコープ内に存在する必要があるため、どのコンポーネントがデータベースと接続する必要があるのかを明確にしてください。たとえば、Mule アプリケーションがデータソース参照接続を使用して Spring Bean データソース定義を対象としている場合は、データベースではなく、Spring のクラスローダーがデータベースライブラリを必要とします。追加のアプリケーション連動関係は、​<em>共有ライブラリ</em>​を使用して設定します。</td></tr></tbody></table>

## [](#関連情報)関連情報

- [Mule Maven プラグイン](https://docs.mulesoft.com/mule-runtime/latest/mmp-concept)
- [Database Connector リファレンス](https://docs.mulesoft.com/jp/db-connector/1.13/database-documentation)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)