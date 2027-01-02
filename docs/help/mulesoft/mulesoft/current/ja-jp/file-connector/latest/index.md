---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6e67b2dd333e26e9cbfaebfc279007adf2a588e29e277c5e5275f364ef010882
title: File Connector
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/file-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/jp/file-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ded8711694a40a745ad6946edabc61967e96d59948151ede49726f9dc4b1b77f
description: MuleSoft Documentation Site
products:
  - File Connector
release: "1.5"
latest: true
---
# File Connector

ファイル用 Anypoint Connector (File Connector) では、ローカルにマウントされたファイルシステムのファイルとフォルダーを管理します。このコネクタの主な機能は次のとおりです。

- ファイルの読み取りやディレクトリのコンテンツの完全なリストの作成をオンデマンドで実行する機能。
- 一般的なファイル操作のサポート (ディレクトリの作成、ファイルの読み取り、書き込み、コピー、移動、名前変更、削除、リスト作成など)。
- ファイルのロックのサポート。
- ファイル一致機能。
- FTP Connector および SFTP Connector と一貫性のある設計。

## [](#ファイル属性の表現)ファイル属性の表現

Mule 4 のペイロードおよび属性のメッセージ構造では、データがさまざまな場所に移動するため、そのペイロードがファイルのコンテンツになります。属性により、ペイロードに関するメタデータと、ファイル名、パス、サイズ、タイムスタンプなどの情報を含むオブジェクトが提供されます。FTP Connector および SFTP Connector の場合、これらの属性は​_ファイル属性_​と呼ばれます。

Mule メッセージでは、ペイロードを表現する形式を記述するエンコードと MIME タイプを指定します。ファイル属性は、ファイルのエンコードおよび MIME タイプを記述します。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio (Studio) を使用した Mule アプリケーションの作成

アプリケーションを作成するには、Anypoint Platform および Anypoint Studio へのアクセスが必要です。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [File Connector リファレンス](https://docs.mulesoft.com/jp/file-connector/latest/file-documentation)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)