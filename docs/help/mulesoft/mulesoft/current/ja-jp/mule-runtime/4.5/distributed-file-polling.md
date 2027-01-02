---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f78776b4f83de69cc97f126c9f77b505f8932e03080d1cc4687b984d2e11addd
title: 分散ファイルのポーリング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.5/distributed-file-polling.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.5/distributed-file-polling
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e6f5a9fe77d997157a562f448179af9edeb47dab6526127e452058e30560375e
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.5"
latest: false
---
# 分散ファイルのポーリング

**_Enterprise Edition_**

ファイルコネクタや FTP Connector など、ディレクトリをポーリングし、ポーリングしたディレクトリにファイルが作成されたときにその特定のファイルを読み取るコネクタがあります。このファイルは、Mule 高可用性 (HA) クラスターに属するノードのファイルシステムなどのリモートファイルシステムに存在できます。

Mule 4 の分散ファイルポーリングでは、すべてのクラスターノードのファイルをポーリングできます。デフォルトで有効になっているこの機能は、次のコネクタで使用されます。

- [ファイルコネクタ](https://docs.mulesoft.com/jp/file-connector/latest/)
- [FTP Connector](https://docs.mulesoft.com/ftp-connector/latest/)
- [SFTP Connector](https://docs.mulesoft.com/sftp-connector/latest/)

プライマリノード (​`@PrimaryNodeOnly`​) からのみポーリングするようにコネクタを設定できます。この場合、Mule Runtime Engine で設定されたデフォルト設定は無視されます。この機能は、Mule 4.x でのみ使用できます。

## [](#関連情報)関連情報

- [手動によるクラスターの作成および管理](https://docs.mulesoft.com/jp/mule-runtime/4.5/creating-and-managing-a-cluster-manually)
- [Mule 高可用性 (HA) クラスター](https://docs.mulesoft.com/jp/mule-runtime/4.5/mule-high-availability-ha-clusters)
- [ファイルコネクタの移行](https://docs.mulesoft.com/jp/mule-runtime/4.5/migration-connectors-file)
- [FTP および SFTP Connector の移行](https://docs.mulesoft.com/jp/mule-runtime/4.5/migration-connectors-ftp-sftp)