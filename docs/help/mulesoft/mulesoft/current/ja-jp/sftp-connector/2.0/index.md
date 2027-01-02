---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d3f8c245d0c0e371e38234a20fbee2a135fddf244c5defc0f83500285240528a
title: SFTP Connector
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/sftp-connector/2.0/index.md
canonical_url: https://docs.mulesoft.com/jp/sftp-connector/2.0/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 82526e5bf6ad65329e4cc65a09ac8a8e996490dae4d9684bdb816f90bc72cfb0
description: MuleSoft Documentation Site
products:
  - SFTP Connector
release: "2.0"
latest: false
---
# SFTP Connector

SFTP 用 Anypoint Connector (SFTP Connector) により、SFTP サーバーのファイルおよびフォルダーにアクセスできます。SFTP Connector の操作は、SFTP (Secure File Transfer Protocol) プロトコルを介したファイル転送を管理します。このコネクタの主な機能は次のとおりです。

- ファイルの読み取りやディレクトリのコンテンツのリストの作成をオンデマンドで実行する機能。
- ディレクトリの作成や、ファイルのコピー、移動、名前変更、削除など、一般的な SFTP 操作のサポート。
- ファイルのロックのサポート。
- ファイル一致機能。
- File Connector および FTP Connector の設計と一貫性のある設計。
    
    これらのコネクタで同じ一連の操作を使用でき、動作も同じです。

## [](#ファイル属性の表現)ファイル属性の表現

Mule 4 のペイロードおよび属性のメッセージ構造では、データがさまざまな場所に移動するため、そのペイロードがファイルのコンテンツになります。属性により、ペイロードに関するメタデータと、ファイル名、パス、サイズ、タイムスタンプなどの情報を含むオブジェクトが提供されます。FTP Connector および SFTP Connector の場合、これらの属性は​_ファイル属性_​として知られています。

Mule メッセージには、エンコードおよび MIME 種別の概念が含まれます。これらは、ペイロードを表現する形式を記述します。ファイル属性は、ファイルのエンコードおよび MIME 種別を記述します。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio (Studio) を使用した Mule アプリケーションの作成

アプリケーションを作成するには、Anypoint Platform および Anypoint Studio へのアクセスが必要です。

## [](#次のステップ)次のステップ

前提条件を満たしたら、​[Anypoint Studio](https://docs.mulesoft.com/jp/sftp-connector/2.0/sftp-studio)​ で独自のアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)