---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f61eddeee06399eca51f2df54c86655c33d97337d9b5fe6f8ad1c04ffc9881cb
title: 分散ファイルのポーリング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.6/distributed-file-polling.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.6/distributed-file-polling
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0c02cf28bf6c04b71bfe066ce7440b03aed5d479d15b5029eac7ca21c754ecb6
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.6"
latest: false
---
# 分散ファイルのポーリング

**_Enterprise Edition_**

File Connector や FTP Connector など、ディレクトリをポーリングし、ポーリングしたディレクトリにファイルが作成されたときにその特定のファイルを読み取るコネクタがあります。このファイルは、Mule 高可用性 (HA) クラスターに属するノードのファイルシステムなどのリモートファイルシステムに存在できます。

Mule 4 の分散ファイルポーリングでは、すべてのクラスターノードのファイルをポーリングできます。デフォルトで有効になっているこの機能は、次のコネクタで使用されます。

- [File Connector](https://docs.mulesoft.com/jp/file-connector/latest/)
- [FTP Connector](https://docs.mulesoft.com/ftp-connector/latest/)
- [SFTP Connector](https://docs.mulesoft.com/sftp-connector/latest/)

プライマリノード (​`@PrimaryNodeOnly`​) からのみポーリングするようにコネクタを設定できます。この場合、Mule Runtime Engine で設定されたデフォルト設定は無視されます。この機能は、Mule 4.x でのみ使用できます。

## [](#関連情報)関連情報

- [手動によるクラスターの作成および管理](https://docs.mulesoft.com/jp/mule-runtime/4.6/creating-and-managing-a-cluster-manually)
- [Mule 高可用性 (HA) クラスター](https://docs.mulesoft.com/jp/mule-runtime/4.6/mule-high-availability-ha-clusters)
- [File Connector の移行](https://docs.mulesoft.com/jp/mule-runtime/4.6/migration-connectors-file)
- [FTP および SFTP Connector の移行](https://docs.mulesoft.com/jp/mule-runtime/4.6/migration-connectors-ftp-sftp)