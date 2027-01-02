---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cfe41dfd6a48ef767598bd8ba2327b37239728f1fb35ae6f1dc2228649ce854d
title: FTP Connector
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/ftp-connector/1.5/index.md
canonical_url: https://docs.mulesoft.com/jp/ftp-connector/1.5/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 37988dd73b5aa6ea07701e723eaec3a06e05d10d656b34edf15e7507d596af69
description: MuleSoft Documentation Site
products:
  - FTP Connector
release: "1.5"
latest: false
---
# FTP Connector

FTP 用 Anypoint Connector (FTP Connector) により、FTP サーバーのファイルおよびフォルダーにアクセスできます。FTP Connector の操作では、FTP (File Transfer Protocol) プロトコルを使用してファイル転送を管理します。このコネクタの主な機能は次のとおりです。

- ファイルの読み取りやディレクトリコンテンツの完全なリストの作成をオンデマンドで実行する機能。
- 一般的な FTP 操作のサポート (ディレクトリの作成、ファイルのコピー、移動、名前変更、削除など)。
- ファイルのロックのサポート。
- ファイル一致機能。
- File Connector および FTP Connector と一貫性のある設計。
    
    これらの 2 つのコネクタを使用して同じ一連の操作を使用でき、動作も同じです。

## [](#ファイル属性の表現)ファイル属性の表現

Mule 4 のペイロードおよび属性のメッセージ構造では、データがさまざまな場所に移動するため、そのペイロードがファイルのコンテンツになります。属性により、ペイロードに関するメタデータと、ファイル名、パス、サイズ、タイムスタンプなどの情報を含むオブジェクトが提供されます。FTP Connector および SFTP Connector の場合、これらの属性は​_ファイル属性_​として知られています。

Mule 4 では、メッセージは​_ファイルコンテンツ_​ (ペイロード) と​_ファイル属性_​ (ファイルの名前、パス、サイズ、タイムスタンプなどのペイロードに関するメタデータ) で構成されます。ファイル属性では、ファイルのエンコーディングおよび MIME タイプを含めることで、ペイロードが表現されている形式も記述します。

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