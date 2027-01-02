---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 69a282783b6895ce7f321ce1c6c46dee859dc88f3a422e858163357f89413a6d
title: FTP Connector
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/ftp-connector/1.8/index.md
canonical_url: https://docs.mulesoft.com/jp/ftp-connector/1.8/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5ad1f95592dc376ed38c66deee5c4776aef3aa362344c6af2ace75b281ecc8c7
description: MuleSoft Documentation Site
products:
  - FTP Connector
release: "1.8"
latest: false
---
# FTP Connector

サポートカテゴリ: [Select (セレクト)](https://www.mulesoft.com/legal/versioning-back-support-policy#anypoint-connectors)

FTP 用 Anypoint Connector (FTP Connector) により、FTP サーバーのファイルおよびフォルダーにアクセスできます。FTP Connector の操作では、FTP (File Transfer Protocol) プロトコルを使用してファイル転送を管理します。このコネクタの主な機能は次のとおりです。

- ファイルの読み取りやディレクトリのコンテンツの完全なリストの作成をオンデマンドで実行する機能。
- 一般的な FTP 操作のサポート (ディレクトリの作成、ファイルのコピー、移動、名前変更、削除など)。
- ファイルのロックのサポート。
- ファイル一致機能。
- File Connector および FTP Connector と一貫性のある設計。
    
    これらの 2 つのコネクタを使用して同じ一連の操作を使用でき、動作も同じです。

## [](#ファイル属性の表現)ファイル属性の表現

Mule 4 のペイロードおよび属性のメッセージ構造では、データがさまざまな場所に移動するため、そのペイロードがファイルのコンテンツになります。属性により、ペイロードに関するメタデータと、ファイル名、パス、サイズ、タイムスタンプなどの情報を含むオブジェクトが提供されます。FTP Connector および SFTP Connector の場合、これらの属性は​_ファイル属性_​として知られています。

Mule 4 では、メッセージは​_ファイルコンテンツ_​ (ペイロード) と​_ファイル属性_​ (ファイルの名前、パス、サイズ、タイムスタンプなどのペイロードに関するメタデータ) で構成されます。ファイル属性では、ファイルのエンコードおよび MIME タイプを含めることで、ペイロードが表現されている形式も記述します。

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
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)